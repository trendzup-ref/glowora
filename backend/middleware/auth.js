const config = require('../config');
const { parseCookies, verifySignedCookieValue, hashToken, sanitizeUserRow, sendJson } = require('../security');

function extractRawToken(req, cookieName = config.SESSION_COOKIE_NAME, allowBearer = true) {
  const cookies = parseCookies(req.headers.cookie);
  const cookieVal = cookies[cookieName];
  if (cookieVal) {
    const rawFromCookie = verifySignedCookieValue(cookieVal);
    if (rawFromCookie) return rawFromCookie;
  }
  if (allowBearer) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const bearer = authHeader.slice(7).trim();
      if (bearer) return bearer;
    }
  }
  return null;
}

async function resolveAuth(req, db) {
  req.user = null;
  req.sessionId = null;
  const rawToken = extractRawToken(req, config.SESSION_COOKIE_NAME, true);
  if (!rawToken) return null;

  const tokenHash = hashToken(rawToken);
  const nowIso = new Date().toISOString();
  const sess = await db.prepare(`
    SELECT s.id AS session_id, s.expires_at, u.*
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > ? AND u.is_active = 1
  `).get(tokenHash, nowIso);

  if (!sess) return null;

  const profile = await db.prepare('SELECT * FROM user_profiles WHERE user_id = ?').get(sess.id);
  const skinPrefs = await db.prepare('SELECT * FROM skin_preferences WHERE user_id = ?').get(sess.id);
  req.sessionId = sess.session_id;
  req.user = sanitizeUserRow(sess, profile, skinPrefs);
  return req.user;
}

async function resolveAdminAuth(req, db) {
  req.adminUser = null;
  req.adminSessionId = null;
  const rawToken = extractRawToken(req, config.ADMIN_SESSION_COOKIE_NAME, false);
  if (!rawToken) return null;

  const tokenHash = hashToken(rawToken);
  const nowIso = new Date().toISOString();
  const sess = await db.prepare(`
    SELECT s.id AS session_id, s.expires_at, u.*
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > ? AND u.is_active = 1 AND u.role = 'admin'
  `).get(tokenHash, nowIso);

  if (!sess) return null;

  const profile = await db.prepare('SELECT * FROM user_profiles WHERE user_id = ?').get(sess.id);
  const skinPrefs = await db.prepare('SELECT * FROM skin_preferences WHERE user_id = ?').get(sess.id);
  req.adminSessionId = sess.session_id;
  req.adminUser = sanitizeUserRow(sess, profile, skinPrefs);
  return req.adminUser;
}

function requireAuth(req, res) {
  if (!req.user) {
    sendJson(res, 401, { error: 'Authentication required. Please sign in.' });
    return false;
  }
  return true;
}

function requireAdmin(req, res) {
  if (!req.adminUser) {
    sendJson(res, 401, { error: 'Admin authentication required. Please sign in at /admin/login.' });
    return false;
  }
  if (req.adminUser.role !== 'admin') {
    sendJson(res, 403, { error: 'Administrator privileges required.' });
    return false;
  }
  return true;
}

module.exports = { resolveAuth, resolveAdminAuth, requireAuth, requireAdmin };
