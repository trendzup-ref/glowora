# Glowora Deployment & Operations Guide

## 1. Architecture Summary
- **Runtime**: Node.js `v24+` (uses native `node:http`, `node:crypto`, and built-in `node:sqlite` — no native C++ build toolchains required).
- **Database**: SQLite stored at `GLOWORA_DB_PATH` (default `./data/glowora.db`) in WAL mode with foreign keys enabled.
- **Static & Media Serving**: Served directly by `server.js` from `/index.html` and `/assets/**`. Sensitive directories (`/backend/`, `/data/`, `/.env`) return `403 Forbidden`.
- **Upload Storage**: Admin product uploads are written to `./assets/uploads/` and served at `/assets/uploads/<filename>`.

---

## 2. Environment Variables (`.env`)

Copy `.env.example` to `.env` before production deployment:

| Variable | Required | Default | Description |
|---|---|---|---|
| `NODE_ENV` | Recommended | `development` | Set to `production` in deployed environments (`Secure` cookies, stricter error handling). |
| `PORT` | No | `3000` | HTTP port bound by `server.js`. |
| `GLOWORA_SESSION_SECRET` | **Yes in Prod** | dev fallback | Long random string (`openssl rand -hex 32`) used to sign `glowora_sid` HMAC cookies. |
| `GLOWORA_DB_PATH` | No | `./data/glowora.db` | Path to SQLite database file. Mount persistent storage here in containers. |
| `GLOWORA_CORS_ORIGINS` | No | `http://localhost:3000,http://127.0.0.1:3000` | Comma-separated allowed origins for cross-origin API calls. |
| `ALLOW_PASSWORD_RESET_PREVIEW` | No | `true` in dev, `false` in prod | Controls whether `/api/auth/forgot-password` returns a local token preview in JSON (keep `false` in production once SMTP/email delivery is configured). |
| `GLOWORA_SEED_ON_BOOT` | No | `true` | Runs idempotent seed check on server start if the database is empty. Set `false` after initial provisioning if desired. |
| `SEED_ADMIN_EMAIL` | Optional | `admin@glowora.com` | Initial seeded administrator email when seeding an empty DB. |
| `SEED_ADMIN_PASSWORD` | **Change in Prod** | `GloworaAdmin#2026` | Initial seeded administrator password; rotate immediately after first login or set via secret manager before seeding. |

> **Security Note**: `.env`, `data/*.db`, and database WAL/SHM files are excluded from Git via `.gitignore`. Never commit live credentials or production database files.

---

## 3. Database Setup, Migrations & Seeding

Run manually or during container startup:

```bash
# 1. Create / verify normalized SQLite tables & schema_migrations
npm run migrate

# 2. Seed brands, normalized categories, 29 curated products, ingredients, rules, sample orders & demo users (idempotent)
npm run seed
```

---

## 4. Running Locally (Development & Production Simulation)

```bash
# Install devDependencies (TypeScript check) if not yet installed
npm install

# Verify static JS & TypeScript checks
npm run build

# Start development server
npm start

# Simulate production mode locally
NODE_ENV=production PORT=3000 GLOWORA_SESSION_SECRET="replace-with-strong-secret" node server.js
```

Verify server & DB health:
```bash
curl http://localhost:3000/api/health
# Expected: {"status":"ok","database":"connected","timestamp":"..."}
```

---

## 5. Docker Deployment

Build and run with persistent volumes for SQLite data and uploaded media:

```bash
# Build image
docker build -t glowora-platform .

# Run container with persistent DB & uploads volumes
docker run -d \
  --name glowora \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e GLOWORA_SESSION_SECRET="$(openssl rand -hex 32)" \
  -e ALLOW_PASSWORD_RESET_PREVIEW=false \
  -v glowora_data:/app/data \
  -v glowora_uploads:/app/assets/uploads \
  glowora-platform
```

Check container health:
```bash
docker inspect --format='{{.State.Health.Status}}' glowora
```

---

## 6. Reverse Proxy & HTTPS Checklist
1. Terminate TLS at Nginx / Caddy / Cloud Load Balancer and forward `X-Forwarded-Proto: https` (so `Secure` session cookies operate behind reverse proxies if configured, or serve TLS directly).
2. Persist `/app/data` (SQLite file + `-wal` / `-shm`) and `/app/assets/uploads` on durable volume storage with scheduled snapshots/backups.
3. Configure an email provider for `/api/auth/forgot-password` and ensure `ALLOW_PASSWORD_RESET_PREVIEW=false` in production.
4. Rotate `SEED_ADMIN_PASSWORD` immediately upon first boot and manage admin accounts from the `/api/admin/users` console.
