const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  content.split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) return;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  });
}

loadEnvFile(path.join(ROOT_DIR, '.env'));

const IS_VERCEL = Boolean(process.env.VERCEL);
const NODE_ENV = process.env.NODE_ENV || 'development';
const DATABASE_URL = (
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  ''
).trim();
const USE_POSTGRES = Boolean(DATABASE_URL);
const SESSION_SECRET = process.env.GLOWORA_SESSION_SECRET ||
  (NODE_ENV === 'production' && !IS_VERCEL
    ? (() => { throw new Error('GLOWORA_SESSION_SECRET is required in production'); })()
    : crypto.createHash('sha256').update(ROOT_DIR + (process.env.VERCEL_URL || 'local-dev')).digest('hex'));

const rawDbPath = (process.env.GLOWORA_DB_PATH || '').trim();
const resolvedDbPath = IS_VERCEL
  ? (rawDbPath && rawDbPath.startsWith('/tmp') ? rawDbPath : '/tmp/glowora.db')
  : path.resolve(ROOT_DIR, rawDbPath || './data/glowora.db');

module.exports = {
  ROOT_DIR,
  PORT: Number(process.env.PORT) || 3000,
  NODE_ENV,
  IS_PROD: NODE_ENV === 'production',
  IS_VERCEL,
  DATABASE_URL,
  USE_POSTGRES,
  DB_SSL: process.env.PGSSLMODE !== 'disable',
  DB_PATH: resolvedDbPath,
  UPLOADS_DIR: IS_VERCEL ? '/tmp/uploads' : path.join(ROOT_DIR, 'assets', 'uploads'),
  SESSION_SECRET,
  SESSION_COOKIE_NAME: 'glowora_session',
  ADMIN_SESSION_COOKIE_NAME: 'glowora_admin_session',
  SESSION_TTL_MS: 7 * 24 * 60 * 60 * 1000,
  RESET_TTL_MS: 30 * 60 * 1000,
  ALLOW_PASSWORD_RESET_PREVIEW: process.env.ALLOW_PASSWORD_RESET_PREVIEW === 'true' || NODE_ENV !== 'production',
  CORS_ORIGINS: (process.env.GLOWORA_CORS_ORIGINS || 'http://localhost:3000,http://127.0.0.1:3000')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean),
  SEED_ON_BOOT: process.env.GLOWORA_SEED_ON_BOOT !== 'false',
  SEED_ADMIN_EMAIL: process.env.SEED_ADMIN_EMAIL || 'admin@glowora.com',
  SEED_ADMIN_PASSWORD: process.env.SEED_ADMIN_PASSWORD || 'GloworaAdmin#2026',
  RAZORPAY_KEY_ID: (process.env.RAZORPAY_KEY_ID || '').trim(),
  RAZORPAY_KEY_SECRET: (process.env.RAZORPAY_KEY_SECRET || '').trim(),
  RAZORPAY_WEBHOOK_SECRET: (process.env.RAZORPAY_WEBHOOK_SECRET || '').trim(),
  RAZORPAY_USD_TO_INR_RATE: Math.max(1, Number(process.env.RAZORPAY_USD_TO_INR_RATE || 84)),
  PAYPAL_CLIENT_ID: (process.env.PAYPAL_CLIENT_ID || '').trim(),
  PAYPAL_CLIENT_SECRET: (process.env.PAYPAL_CLIENT_SECRET || '').trim(),
  PAYPAL_MODE: (process.env.PAYPAL_MODE || 'sandbox').trim().toLowerCase() === 'live' ? 'live' : 'sandbox',
  PAYPAL_API_BASE: (process.env.PAYPAL_MODE || 'sandbox').trim().toLowerCase() === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com'
};
