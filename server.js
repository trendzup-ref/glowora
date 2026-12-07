const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const config = require('./backend/config');
const { getDb } = require('./backend/db/connection');
const { runMigrations } = require('./backend/db/schema');
const { seedDatabase } = require('./backend/db/seed');
const { resolveAuth, resolveAdminAuth } = require('./backend/middleware/auth');
const { sendJson } = require('./backend/security');

const { handleAuthRoutes } = require('./backend/routes/auth');
const { handleAdminAuthRoutes } = require('./backend/routes/adminAuth');
const { handleProfileRoutes } = require('./backend/routes/profile');
const { handleCatalogRoutes } = require('./backend/routes/catalog');
const { handleRoutineRoutes } = require('./backend/routes/routine');
const { handleCommerceRoutes } = require('./backend/routes/commerce');
const { handlePaymentRoutes } = require('./backend/routes/payments');
const { handleAdminRoutes } = require('./backend/routes/admin');

const BASE_DIR = __dirname;
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

const BLOCKED_PREFIXES = ['/backend/', '/data/', '/.env', '/node_modules/', '/scratch/', '/package'];

let initPromise = null;

async function initializeDatabase() {
  const db = getDb();
  await runMigrations(db);
  if (config.SEED_ON_BOOT) {
    await seedDatabase(db);
  }
  return db;
}

async function getReadyDb() {
  if (!initPromise) {
    initPromise = initializeDatabase().catch(err => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

function applyCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (origin && (config.CORS_ORIGINS.includes('*') || config.CORS_ORIGINS.includes(origin))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
}

function createGloworaRequestHandler(dbInstance = null) {
  let db = dbInstance;

  return async (req, res) => {
    try {
      applyCorsHeaders(req, res);

      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
      }

      const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const pathname = decodeURIComponent(urlObj.pathname);
      const needsDb = pathname.startsWith('/api/') || pathname.toLowerCase().startsWith('/admin');

      if (needsDb) {
        if (config.IS_VERCEL && !config.USE_POSTGRES) {
          return sendJson(res, 503, {
            error: 'Cloud PostgreSQL database is not configured. Set DATABASE_URL (Neon or Supabase PostgreSQL) in Vercel Environment Variables.'
          });
        }
        if (!db) {
          db = await getReadyDb();
        }
      }

      // Health endpoint for deployment monitoring
      if (req.method === 'GET' && pathname === '/api/health') {
        const dbCheck = await db.prepare('SELECT 1 AS ok').get();
        return sendJson(res, 200, {
          status: 'healthy',
          environment: config.NODE_ENV,
          database: dbCheck && Number(dbCheck.ok) === 1 ? 'connected' : 'error',
          dialect: db.isPostgres ? 'postgresql' : 'sqlite',
          timestamp: new Date().toISOString()
        });
      }

      // Serve DB-stored uploaded assets (cloud-safe, zero local filesystem dependency)
      if (req.method === 'GET' && /^\/api\/assets\/[a-zA-Z0-9_-]+$/.test(pathname)) {
        const assetId = pathname.slice('/api/assets/'.length);
        const asset = await db.prepare('SELECT mime_type, data_base64 FROM uploaded_assets WHERE id = ?').get(assetId);
        if (!asset) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
          res.end('404 Not Found');
          return;
        }
        const buf = Buffer.from(asset.data_base64, 'base64');
        res.writeHead(200, {
          'Content-Type': asset.mime_type || 'image/png',
          'Cache-Control': 'public, max-age=31536000, immutable'
        });
        res.end(buf);
        return;
      }

      // Route /api/* endpoints
      if (pathname.startsWith('/api/')) {
        if (pathname.startsWith('/api/admin')) {
          await resolveAdminAuth(req, db);
          if (await handleAdminAuthRoutes(req, res, pathname, db)) return;
          if (await handleAdminRoutes(req, res, pathname, urlObj, db)) return;
          return sendJson(res, 404, { error: `API endpoint not found: ${req.method} ${pathname}` });
        }

        await resolveAuth(req, db);

        if (await handleAuthRoutes(req, res, pathname, db)) return;
        if (await handleProfileRoutes(req, res, pathname, db)) return;
        if (await handleCatalogRoutes(req, res, pathname, urlObj, db)) return;
        if (await handleRoutineRoutes(req, res, pathname, urlObj, db)) return;
        if (await handlePaymentRoutes(req, res, pathname, urlObj, db)) return;
        if (await handleCommerceRoutes(req, res, pathname, urlObj, db)) return;

        return sendJson(res, 404, { error: `API endpoint not found: ${req.method} ${pathname}` });
      }

      // Dedicated Admin Portal Routes (/admin, /admin/login, /admin/dashboard)
      const cleanAdminPath = pathname.replace(/\/+$/, '').toLowerCase() || '/';
      if (cleanAdminPath === '/admin') {
        const admin = await resolveAdminAuth(req, db);
        res.writeHead(302, {
          Location: admin ? '/admin/dashboard' : '/admin/login',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private'
        });
        res.end();
        return;
      }
      if (cleanAdminPath === '/admin/login') {
        const admin = await resolveAdminAuth(req, db);
        if (admin) {
          res.writeHead(302, {
            Location: '/admin/dashboard',
            'Cache-Control': 'no-store, no-cache, must-revalidate, private'
          });
          res.end();
          return;
        }
        const loginFile = path.resolve(BASE_DIR, 'admin-login.html');
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private'
        });
        fs.createReadStream(loginFile).pipe(res);
        return;
      }
      if (cleanAdminPath === '/admin/dashboard' || cleanAdminPath.startsWith('/admin/dashboard/')) {
        const admin = await resolveAdminAuth(req, db);
        if (!admin) {
          res.writeHead(302, {
            Location: '/admin/login',
            'Cache-Control': 'no-store, no-cache, must-revalidate, private'
          });
          res.end();
          return;
        }
        const dashFile = path.resolve(BASE_DIR, 'admin-dashboard.html');
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private'
        });
        fs.createReadStream(dashFile).pipe(res);
        return;
      }

      // Block access to private server/db/config paths
      const lowerPath = pathname.toLowerCase();
      if (BLOCKED_PREFIXES.some(pref => lowerPath === pref.slice(0, -1) || lowerPath.startsWith(pref)) || lowerPath.endsWith('.db')) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=UTF-8' });
        res.end('403 Forbidden');
        return;
      }

      // Canonicalize trailing slash on SPA collection and brand routes so relative assets resolve cleanly
      if (pathname === '/collections/' || pathname === '/brands/') {
        const targetUrl = pathname.slice(0, -1) + (urlObj.search || '');
        res.writeHead(302, { Location: targetUrl });
        res.end();
        return;
      }

      // Normalize static file path safely
      const normalized = path.posix.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '');
      const lowerNorm = normalized.replace(/\/+$/, '').toLowerCase() || '/';
      const SPA_ROUTES = new Set([
        '/',
        '/shop',
        '/skincare',
        '/bridal-glow',
        '/everyday-glow-kit',
        '/hydration-collection',
        '/makeup',
        '/wishlist',
        '/cart',
        '/account',
        '/dashboard',
        '/collections',
        '/brands',
        '/quiz',
        '/skin-finder',
        '/dossier',
        '/recommendations',
        '/checker',
        '/ingredient-lab',
        '/login',
        '/auth',
        '/journal',
        '/about',
        '/contact'
      ]);
      const isSpaEntry =
        SPA_ROUTES.has(lowerNorm) ||
        /^\/brands\/[a-z0-9-]+$/i.test(lowerNorm) ||
        /^\/product\/[a-z0-9-]+$/i.test(lowerNorm);
      const relative = isSpaEntry ? 'index.html' : normalized.replace(/^\/+/, '');
      const filePath = path.resolve(BASE_DIR, relative);

      if (!filePath.startsWith(BASE_DIR)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=UTF-8' });
        res.end('403 Forbidden');
        return;
      }

      fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
          res.end('404 Not Found');
          return;
        }
        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, {
          'Content-Type': contentType,
          'Cache-Control': config.IS_PROD && ext !== '.html' ? 'public, max-age=3600' : 'no-cache'
        });
        fs.createReadStream(filePath).pipe(res);
      });
    } catch (err) {
      if (!res.headersSent) {
        sendJson(res, err.statusCode || 500, {
          error: config.IS_PROD ? 'Internal server error.' : (err.message || 'Internal server error.')
        });
      }
    }
  };
}

const appHandler = createGloworaRequestHandler();

function createGloworaServer(dbInstance = null) {
  return http.createServer(dbInstance ? createGloworaRequestHandler(dbInstance) : appHandler);
}

if (require.main === module) {
  const server = createGloworaServer();
  server.listen(config.PORT, () => {
    console.log(`Dear Skin Full-Stack Platform (${config.NODE_ENV}) is live at: http://localhost:${config.PORT}`);
  });
}

module.exports = appHandler;
module.exports.createGloworaServer = createGloworaServer;
module.exports.initializeDatabase = initializeDatabase;
