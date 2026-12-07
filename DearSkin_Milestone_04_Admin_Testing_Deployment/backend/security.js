const crypto = require('crypto');
const config = require('./config');

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const keyBuf = Buffer.from(keyHex, 'hex');
    if (derived.length !== keyBuf.length) return false;
    return crypto.timingSafeEqual(derived, keyBuf);
  } catch (_) {
    return false;
  }
}

function generateOpaqueToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString('hex');
}

function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

function signCookieValue(rawToken) {
  const sig = crypto
    .createHmac('sha256', config.SESSION_SECRET)
    .update(rawToken)
    .digest('hex');
  return `${rawToken}.${sig}`;
}

function verifySignedCookieValue(signedVal) {
  if (!signedVal || typeof signedVal !== 'string') return null;
  const dotIdx = signedVal.lastIndexOf('.');
  if (dotIdx <= 0) return null;
  const rawToken = signedVal.slice(0, dotIdx);
  const sig = signedVal.slice(dotIdx + 1);
  const expected = crypto
    .createHmac('sha256', config.SESSION_SECRET)
    .update(rawToken)
    .digest('hex');
  try {
    const sigBuf = Buffer.from(sig, 'hex');
    const expBuf = Buffer.from(expected, 'hex');
    if (sigBuf.length !== expBuf.length) return null;
    return crypto.timingSafeEqual(sigBuf, expBuf) ? rawToken : null;
  } catch (_) {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return cookies;
  cookieHeader.split(';').forEach(part => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    cookies[key] = val;
  });
  return cookies;
}

function buildSessionCookie(rawToken, maxAgeSeconds, cookieName = config.SESSION_COOKIE_NAME) {
  const signed = signCookieValue(rawToken);
  const attrs = [
    `${cookieName}=${encodeURIComponent(signed)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.max(0, Math.floor(maxAgeSeconds))}`
  ];
  if (config.IS_PROD) attrs.push('Secure');
  return attrs.join('; ');
}

function buildClearSessionCookie(cookieName = config.SESSION_COOKIE_NAME) {
  const attrs = [
    `${cookieName}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0'
  ];
  if (config.IS_PROD) attrs.push('Secure');
  return attrs.join('; ');
}

function createRateLimiter({ windowMs = 60 * 1000, max = 30 } = {}) {
  const hits = new Map();
  return function checkRateLimit(key) {
    const now = Date.now();
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, remaining: max - 1, resetAt: now + windowMs };
    }
    entry.count += 1;
    if (entry.count > max) {
      return { allowed: false, remaining: 0, resetAt: entry.resetAt };
    }
    return { allowed: true, remaining: max - entry.count, resetAt: entry.resetAt };
  };
}

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (xff) return String(xff).split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || '127.0.0.1';
}

function readRawBody(req, maxBytes = 512 * 1024) {
  return new Promise((resolve, reject) => {
    let received = 0;
    const chunks = [];
    req.on('data', chunk => {
      received += chunk.length;
      if (received > maxBytes) {
        const err = new Error('Payload too large');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      resolve(Buffer.concat(chunks));
    });
    req.on('error', reject);
  });
}

function readJsonBody(req, maxBytes = 256 * 1024) {
  return new Promise((resolve, reject) => {
    let received = 0;
    const chunks = [];
    req.on('data', chunk => {
      received += chunk.length;
      if (received > maxBytes) {
        const err = new Error('Payload too large');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) return resolve({});
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch (_) {
        const err = new Error('Invalid JSON payload');
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=UTF-8',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(body);
  return true;
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function sanitizeUserRow(userRow, profileRow = null, skinRow = null) {
  if (!userRow) return null;
  return {
    id: userRow.id,
    name: userRow.name,
    email: userRow.email,
    role: userRow.role,
    isActive: Boolean(userRow.is_active),
    createdAt: userRow.created_at,
    shippingAddress: profileRow ? profileRow.shipping_address : '',
    phone: profileRow ? profileRow.phone : '',
    loyaltyPoints: profileRow ? Number(profileRow.loyalty_points || 0) : 0,
    streak: profileRow ? Number(profileRow.streak || 0) : 0,
    newsletterOptIn: profileRow ? Boolean(profileRow.newsletter_opt_in) : false,
    skinType: skinRow ? skinRow.skin_type : 'Combination',
    barrierScore: skinRow ? Number(skinRow.barrier_score || 80) : 80,
    concerns: skinRow && skinRow.concerns_json ? JSON.parse(skinRow.concerns_json) : [],
    ingredientPreferences: skinRow && skinRow.ingredient_prefs_json ? JSON.parse(skinRow.ingredient_prefs_json) : [],
    avoidIngredients: skinRow && skinRow.avoid_ingredients_json ? JSON.parse(skinRow.avoid_ingredients_json) : [],
    quizAnswers: skinRow && skinRow.quiz_answers_json ? JSON.parse(skinRow.quiz_answers_json) : null,
    quizCompletedAt: skinRow ? skinRow.quiz_completed_at : null
  };
}

module.exports = {
  hashPassword,
  verifyPassword,
  generateOpaqueToken,
  hashToken,
  signCookieValue,
  verifySignedCookieValue,
  parseCookies,
  buildSessionCookie,
  buildClearSessionCookie,
  createRateLimiter,
  getClientIp,
  readRawBody,
  readJsonBody,
  sendJson,
  isValidEmail,
  slugify,
  sanitizeUserRow
};
