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
const { requireAuth } = require('../middleware/auth');

const authRateLimit = createRateLimiter({ windowMs: 60 * 1000, max: 20 });
const loginRateLimit = createRateLimiter({ windowMs: 60 * 1000, max: 10 });
const recoveryIpRateLimit = createRateLimiter({ windowMs: 60 * 1000, max: 8 });
const recoveryEmailRateLimit = createRateLimiter({ windowMs: 5 * 60 * 1000, max: 5 });

const PREDEFINED_SECURITY_QUESTIONS = [
  'What was the name of your first school?',
  'What was your childhood nickname?',
  'What is the name of your favourite childhood friend?',
  'What was the first concert you attended?',
  'What is the name of the city where your parents met?',
  "What was your first pet's name?"
];

function normalizeSecurityAnswer(answer) {
  return String(answer || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function isStrongPassword(password) {
  const pwd = String(password || '');
  return pwd.length >= 8 && /[a-z]/.test(pwd) && /[A-Z]/.test(pwd) && /[\d\W_]/.test(pwd);
}

function passwordPolicyError(password) {
  const pwd = String(password || '');
  if (pwd.length < 8) return 'Password must be at least 8 characters long.';
  if (!/[a-z]/.test(pwd) || !/[A-Z]/.test(pwd) || !/[\d\W_]/.test(pwd)) {
    return 'Password must include uppercase, lowercase, and a number or symbol.';
  }
  return null;
}

async function createSessionForUser(db, userId) {
  const rawToken = generateOpaqueToken(32);
  const tokenHash = hashToken(rawToken);
  const sessionId = 'sess-' + generateOpaqueToken(12);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + config.SESSION_TTL_MS).toISOString();

  await db.prepare(`
    INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(sessionId, userId, tokenHash, expiresAt, now.toISOString());

  return rawToken;
}

async function handleAuthRoutes(req, res, pathname, db) {
  // GET /api/auth/security-questions
  if (req.method === 'GET' && pathname === '/api/auth/security-questions') {
    return sendJson(res, 200, { questions: PREDEFINED_SECURITY_QUESTIONS });
  }

  // POST /api/auth/register
  if (req.method === 'POST' && pathname === '/api/auth/register') {
    const ip = getClientIp(req);
    if (!authRateLimit(`reg:${ip}`).allowed) {
      return sendJson(res, 429, { error: 'Too many registration attempts. Please try again shortly.' });
    }

    const body = await readJsonBody(req);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const confirmPassword = String(body.confirmPassword || '');
    const securityQuestions = Array.isArray(body.securityQuestions) ? body.securityQuestions : [];

    if (name.length < 2) {
      return sendJson(res, 400, { error: 'Full name must be at least 2 characters.' });
    }
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: 'Please provide a valid email address.' });
    }
    const pwdErr = passwordPolicyError(password);
    if (pwdErr) {
      return sendJson(res, 400, { error: pwdErr });
    }
    if (password !== confirmPassword) {
      return sendJson(res, 400, { error: 'Passwords do not match.' });
    }
    if (securityQuestions.length !== 2) {
      return sendJson(res, 400, { error: 'Please select and answer two security questions.' });
    }

    const q1Text = String(securityQuestions[0]?.question || '').trim();
    const q2Text = String(securityQuestions[1]?.question || '').trim();
    const a1Norm = normalizeSecurityAnswer(securityQuestions[0]?.answer);
    const a2Norm = normalizeSecurityAnswer(securityQuestions[1]?.answer);

    if (!PREDEFINED_SECURITY_QUESTIONS.includes(q1Text) || !PREDEFINED_SECURITY_QUESTIONS.includes(q2Text)) {
      return sendJson(res, 400, { error: 'Please choose valid security questions from the list.' });
    }
    if (q1Text === q2Text) {
      return sendJson(res, 400, { error: 'Please select two different security questions.' });
    }
    if (a1Norm.length < 2 || a2Norm.length < 2) {
      return sendJson(res, 400, { error: 'Both security answers are required (at least 2 characters).' });
    }

    const existing = await db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return sendJson(res, 409, { error: 'An account with this email address already exists.' });
    }

    const userId = 'usr-' + generateOpaqueToken(10);
    const now = new Date().toISOString();
    const passwordHash = hashPassword(password);
    const ans1Hash = hashPassword(a1Norm);
    const ans2Hash = hashPassword(a2Norm);

    await withTransaction(db, async (tx) => {
      await tx.prepare(`
        INSERT INTO users (id, name, email, password_hash, role, is_active, created_at, updated_at)
        VALUES (?, ?, ?, ?, 'customer', 1, ?, ?)
      `).run(userId, name, email, passwordHash, now, now);

      await tx.prepare(`
        INSERT INTO user_profiles (user_id, shipping_address, phone, loyalty_points, streak, newsletter_opt_in, updated_at)
        VALUES (?, '', '', 100, 1, 1, ?)
      `).run(userId, now);

      await tx.prepare(`
        INSERT INTO skin_preferences (user_id, skin_type, barrier_score, concerns_json, ingredient_prefs_json, avoid_ingredients_json, updated_at)
        VALUES (?, 'Combination', 80, '[]', '[]', '[]', ?)
      `).run(userId, now);

      const insSecQ = tx.prepare(`
        INSERT INTO user_security_questions (id, user_id, question_order, question_text, answer_hash, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `);
      await insSecQ.run('secq-' + generateOpaqueToken(10), userId, 1, q1Text, ans1Hash, now);
      await insSecQ.run('secq-' + generateOpaqueToken(10), userId, 2, q2Text, ans2Hash, now);
    });

    const rawToken = await createSessionForUser(db, userId);
    const userRow = await db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    const profileRow = await db.prepare('SELECT * FROM user_profiles WHERE user_id = ?').get(userId);
    const skinRow = await db.prepare('SELECT * FROM skin_preferences WHERE user_id = ?').get(userId);

    const cookie = buildSessionCookie(rawToken, config.SESSION_TTL_MS / 1000);
    return sendJson(res, 201, {
      message: 'Account created successfully.',
      user: sanitizeUserRow(userRow, profileRow, skinRow)
    }, { 'Set-Cookie': cookie });
  }

  // POST /api/auth/login
  if (req.method === 'POST' && pathname === '/api/auth/login') {
    const ip = getClientIp(req);
    const body = await readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!loginRateLimit(`login:${ip}:${email}`).allowed || !authRateLimit(`login:${ip}`).allowed) {
      return sendJson(res, 429, { error: 'Too many sign-in attempts. Please wait a minute and retry.' });
    }

    if (!isValidEmail(email) || !password) {
      return sendJson(res, 400, { error: 'Valid email and password are required.' });
    }

    const userRow = await db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!userRow || !verifyPassword(password, userRow.password_hash)) {
      return sendJson(res, 401, { error: 'Invalid email or password.' });
    }
    if (!userRow.is_active) {
      return sendJson(res, 403, { error: 'This account has been deactivated. Contact support.' });
    }

    const rawToken = await createSessionForUser(db, userRow.id);
    const profileRow = await db.prepare('SELECT * FROM user_profiles WHERE user_id = ?').get(userRow.id);
    const skinRow = await db.prepare('SELECT * FROM skin_preferences WHERE user_id = ?').get(userRow.id);
    const cookie = buildSessionCookie(rawToken, config.SESSION_TTL_MS / 1000);

    return sendJson(res, 200, {
      message: 'Signed in successfully.',
      user: sanitizeUserRow(userRow, profileRow, skinRow)
    }, { 'Set-Cookie': cookie });
  }

  // POST /api/auth/logout
  if (req.method === 'POST' && pathname === '/api/auth/logout') {
    if (req.sessionId) {
      await db.prepare('DELETE FROM sessions WHERE id = ?').run(req.sessionId);
    }
    return sendJson(res, 200, { message: 'Signed out.' }, { 'Set-Cookie': buildClearSessionCookie() });
  }

  // GET /api/auth/me
  if (req.method === 'GET' && pathname === '/api/auth/me') {
    if (!req.user) {
      return sendJson(res, 200, { authenticated: false, user: null });
    }
    return sendJson(res, 200, { authenticated: true, user: req.user });
  }

  // POST /api/auth/recovery/identify (Step 1: Verify email & return saved security question prompts)
  if (req.method === 'POST' && pathname === '/api/auth/recovery/identify') {
    const ip = getClientIp(req);
    const body = await readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();

    if (!recoveryIpRateLimit(`rec-id:${ip}`).allowed || !recoveryEmailRateLimit(`rec-id:${email}`).allowed) {
      return sendJson(res, 429, { error: 'Too many recovery attempts. Please wait a few minutes before trying again.' });
    }
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' });
    }

    const userRow = await db.prepare(`
      SELECT id FROM users WHERE email = ? AND role = 'customer' AND is_active = 1
    `).get(email);

    if (!userRow) {
      return sendJson(res, 404, { error: 'Unable to initiate recovery for this account. Please verify your email or contact support.' });
    }

    const secRows = await db.prepare(`
      SELECT question_order, question_text
      FROM user_security_questions
      WHERE user_id = ?
      ORDER BY question_order ASC
    `).all(userRow.id);

    if (secRows.length < 2) {
      return sendJson(res, 400, { error: 'Unable to initiate recovery for this account. Please contact support.' });
    }

    return sendJson(res, 200, {
      questions: secRows.map(r => r.question_text)
    });
  }

  // POST /api/auth/recovery/verify (Step 2: Verify both security answers & issue short-lived reset token)
  if (req.method === 'POST' && pathname === '/api/auth/recovery/verify') {
    const ip = getClientIp(req);
    const body = await readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const answers = Array.isArray(body.answers) ? body.answers : [];

    if (!recoveryIpRateLimit(`rec-ver:${ip}`).allowed || !recoveryEmailRateLimit(`rec-ver:${email}`).allowed) {
      return sendJson(res, 429, { error: 'Too many verification attempts. Please wait a few minutes and try again.' });
    }
    if (!isValidEmail(email) || answers.length !== 2) {
      return sendJson(res, 400, { error: 'Valid email and both security answers are required.' });
    }

    const ans1 = normalizeSecurityAnswer(answers[0]);
    const ans2 = normalizeSecurityAnswer(answers[1]);
    if (!ans1 || !ans2) {
      return sendJson(res, 400, { error: 'Please answer both security questions.' });
    }

    const userRow = await db.prepare(`
      SELECT id FROM users WHERE email = ? AND role = 'customer' AND is_active = 1
    `).get(email);
    if (!userRow) {
      return sendJson(res, 401, { error: 'Security verification failed. Please check your answers.' });
    }

    const secRows = await db.prepare(`
      SELECT question_order, answer_hash
      FROM user_security_questions
      WHERE user_id = ?
      ORDER BY question_order ASC
    `).all(userRow.id);

    if (secRows.length < 2) {
      return sendJson(res, 401, { error: 'Security verification failed. Please check your answers.' });
    }

    const ok1 = verifyPassword(ans1, secRows[0].answer_hash);
    const ok2 = verifyPassword(ans2, secRows[1].answer_hash);
    if (!ok1 || !ok2) {
      return sendJson(res, 401, { error: 'One or more security answers do not match our records.' });
    }

    const rawResetToken = generateOpaqueToken(24);
    const resetHash = hashToken(rawResetToken);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 10 * 60 * 1000).toISOString();

    await db.prepare(`
      INSERT INTO password_resets (id, user_id, token_hash, expires_at, created_at)
      VALUES (?, ?, ?, ?, ?)
    `).run('rst-' + generateOpaqueToken(10), userRow.id, resetHash, expiresAt, now.toISOString());

    return sendJson(res, 200, {
      verified: true,
      resetToken: rawResetToken
    });
  }

  // POST /api/auth/recovery/reset (Step 3: Reset password, invalidate all sessions)
  if (req.method === 'POST' && (pathname === '/api/auth/recovery/reset' || pathname === '/api/auth/reset-password')) {
    const ip = getClientIp(req);
    if (!recoveryIpRateLimit(`rec-rst:${ip}`).allowed) {
      return sendJson(res, 429, { error: 'Too many reset attempts. Please try again shortly.' });
    }

    const body = await readJsonBody(req);
    const token = String(body.resetToken || body.token || '').trim();
    const newPassword = String(body.password || '');
    const confirmPassword = String(body.confirmPassword || '');

    if (!token) {
      return sendJson(res, 400, { error: 'Recovery verification has expired. Please restart recovery.' });
    }
    const pwdErr = passwordPolicyError(newPassword);
    if (pwdErr) {
      return sendJson(res, 400, { error: pwdErr });
    }
    if (newPassword !== confirmPassword) {
      return sendJson(res, 400, { error: 'Passwords do not match.' });
    }

    const resetHash = hashToken(token);
    const nowIso = new Date().toISOString();
    const row = await db.prepare(`
      SELECT * FROM password_resets
      WHERE token_hash = ? AND used_at IS NULL AND expires_at > ?
    `).get(resetHash, nowIso);

    if (!row) {
      return sendJson(res, 400, { error: 'Invalid or expired recovery session. Please try again.' });
    }

    await withTransaction(db, async (tx) => {
      await tx.prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?')
        .run(hashPassword(newPassword), nowIso, row.user_id);
      await tx.prepare('UPDATE password_resets SET used_at = ? WHERE id = ?').run(nowIso, row.id);
      await tx.prepare('DELETE FROM sessions WHERE user_id = ?').run(row.user_id);
    });

    return sendJson(res, 200, { message: 'Password updated successfully. You may now sign in.' }, {
      'Set-Cookie': buildClearSessionCookie()
    });
  }

  // Protected check example route
  if (req.method === 'GET' && pathname === '/api/auth/session-status') {
    if (!requireAuth(req, res)) return true;
    return sendJson(res, 200, { authenticated: true, role: req.user.role, userId: req.user.id });
  }

  return false;
}

module.exports = { handleAuthRoutes };
