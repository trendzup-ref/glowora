const config = require('../config');
const { withTransaction } = require('../db/connection');
const {
  hashPassword,
  verifyPassword,
  generateOpaqueToken,
  hashToken,
  buildSessionCookie,
  buildClearSessionCookie,
  createRateLimiter,
  getClientIp,
  readJsonBody,
  sendJson,
  isValidEmail,
  sanitizeUserRow
} = require('../security');

const adminAuthRateLimit = createRateLimiter({ windowMs: 60 * 1000, max: 15 });

async function createAdminSession(db, userId) {
  const rawToken = generateOpaqueToken(32);
  const tokenHash = hashToken(rawToken);
  const sessionId = 'admsess-' + generateOpaqueToken(12);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + config.SESSION_TTL_MS).toISOString();

  await db.prepare(`
    INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(sessionId, userId, tokenHash, expiresAt, now.toISOString());

  return rawToken;
}

async function handleAdminAuthRoutes(req, res, pathname, db) {
  // POST /api/admin/auth/login
  if (req.method === 'POST' && pathname === '/api/admin/auth/login') {
    const ip = getClientIp(req);
    if (!adminAuthRateLimit(`admin-login:${ip}`).allowed) {
      return sendJson(res, 429, { error: 'Too many admin sign-in attempts. Please wait a minute and retry.' });
    }

    const body = await readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!isValidEmail(email) || !password) {
      return sendJson(res, 400, { error: 'Valid administrator email and password are required.' });
    }

    const userRow = await db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!userRow || !verifyPassword(password, userRow.password_hash)) {
      return sendJson(res, 401, { error: 'Invalid administrator email or password.' });
    }
    if (userRow.role !== 'admin') {
      return sendJson(res, 403, { error: 'Access denied. This portal is restricted to Dear Skin administrators.' });
    }
    if (!userRow.is_active) {
      return sendJson(res, 403, { error: 'This administrator account has been deactivated.' });
    }

    const rawToken = await createAdminSession(db, userRow.id);
    const profileRow = await db.prepare('SELECT * FROM user_profiles WHERE user_id = ?').get(userRow.id);
    const skinRow = await db.prepare('SELECT * FROM skin_preferences WHERE user_id = ?').get(userRow.id);
    const cookie = buildSessionCookie(rawToken, config.SESSION_TTL_MS / 1000, config.ADMIN_SESSION_COOKIE_NAME);

    return sendJson(res, 200, {
      message: 'Admin authenticated successfully.',
      admin: sanitizeUserRow(userRow, profileRow, skinRow)
    }, { 'Set-Cookie': cookie });
  }

  // POST /api/admin/auth/logout
  if (req.method === 'POST' && pathname === '/api/admin/auth/logout') {
    if (req.adminSessionId) {
      await db.prepare('DELETE FROM sessions WHERE id = ?').run(req.adminSessionId);
    }
    return sendJson(res, 200, { message: 'Admin signed out.' }, {
      'Set-Cookie': buildClearSessionCookie(config.ADMIN_SESSION_COOKIE_NAME)
    });
  }

  // GET /api/admin/auth/me
  if (req.method === 'GET' && pathname === '/api/admin/auth/me') {
    if (!req.adminUser || req.adminUser.role !== 'admin') {
      return sendJson(res, 200, { authenticated: false, admin: null });
    }
    return sendJson(res, 200, { authenticated: true, admin: req.adminUser });
  }

  // POST /api/admin/auth/forgot-password
  if (req.method === 'POST' && pathname === '/api/admin/auth/forgot-password') {
    const ip = getClientIp(req);
    if (!adminAuthRateLimit(`admin-forgot:${ip}`).allowed) {
      return sendJson(res, 429, { error: 'Too many reset requests. Please try again later.' });
    }

    const body = await readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: 'Please provide a valid administrator email address.' });
    }

    const userRow = await db.prepare("SELECT id, email FROM users WHERE email = ? AND role = 'admin' AND is_active = 1").get(email);
    let resetTokenPreview = null;

    if (userRow) {
      const rawToken = generateOpaqueToken(24);
      const tokenHash = hashToken(rawToken);
      const resetId = 'admrst-' + generateOpaqueToken(8);
      const now = new Date();
      const expiresAt = new Date(now.getTime() + config.RESET_TTL_MS).toISOString();

      await db.prepare(`
        INSERT INTO password_resets (id, user_id, token_hash, expires_at, created_at)
        VALUES (?, ?, ?, ?, ?)
      `).run(resetId, userRow.id, tokenHash, expiresAt, now.toISOString());

      if (config.ALLOW_PASSWORD_RESET_PREVIEW) {
        resetTokenPreview = rawToken;
      }
    }

    return sendJson(res, 200, {
      message: 'If an active administrator account matches this email, a reset token has been generated.',
      ...(resetTokenPreview ? { resetTokenPreview } : {})
    });
  }

  // POST /api/admin/auth/reset-password
  if (req.method === 'POST' && pathname === '/api/admin/auth/reset-password') {
    const body = await readJsonBody(req);
    const token = String(body.token || '').trim();
    const newPassword = String(body.password || '');
    const confirmPassword = String(body.confirmPassword || '');

    if (!token) {
      return sendJson(res, 400, { error: 'Password reset token is required.' });
    }
    if (newPassword.length < 8) {
      return sendJson(res, 400, { error: 'New password must be at least 8 characters long.' });
    }
    if (newPassword !== confirmPassword) {
      return sendJson(res, 400, { error: 'Passwords do not match.' });
    }

    const tokenHash = hashToken(token);
    const nowIso = new Date().toISOString();
    const resetRow = await db.prepare(`
      SELECT pr.*
      FROM password_resets pr
      JOIN users u ON u.id = pr.user_id
      WHERE pr.token_hash = ? AND pr.used_at IS NULL AND pr.expires_at > ? AND u.role = 'admin'
    `).get(tokenHash, nowIso);

    if (!resetRow) {
      return sendJson(res, 400, { error: 'Reset token is invalid or has expired.' });
    }

    const passwordHash = hashPassword(newPassword);
    await withTransaction(db, async (tx) => {
      await tx.prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?')
        .run(passwordHash, nowIso, resetRow.user_id);
      await tx.prepare('UPDATE password_resets SET used_at = ? WHERE id = ?')
        .run(nowIso, resetRow.id);
      await tx.prepare('DELETE FROM sessions WHERE user_id = ?')
        .run(resetRow.user_id);
    });

    return sendJson(res, 200, { message: 'Administrator password updated. Please sign in.' });
  }

  return false;
}

module.exports = { handleAdminAuthRoutes };
