# Dear Skin — Milestone 4: Admin Portal, Testing & Deployment

## 1. Project Name
**Dear Skin** (Skincare & Beauty Multi-Brand E-Commerce Marketplace)

## 2. Milestone Number & Title
**Milestone 4: Admin Portal, Testing & Deployment**

## 3. Description
Complete production-ready Dear Skin platform adding the dedicated Role-Based Admin Portal, product & inventory management, order & payment tracking, customer & enquiry management, responsive verification, and Docker/deployment configuration. Note: Assembled from the existing Dear Skin codebase (no .git history available).

## 4. Implemented Features
- Everything from Milestones 1, 2 & 3
- Dedicated Admin Authentication (`/admin/login`, `backend/routes/adminAuth.js`) with isolated admin session cookie
- Admin Operations Dashboard (`/admin/dashboard`, `admin-dashboard.html`, `assets/js/admin-panel.js`, `backend/routes/admin.js`)
- Product, Category, Brand, and Inventory Log management
- Order management with Razorpay payment KPIs, transaction IDs, payment method/date, and payment status filtering
- Customer management & Customer Enquiries management (search, status filter, notes, reply, delete)
- Containerized deployment setup (`Dockerfile`, `docs/DEPLOYMENT.md`, `docs/API_DOCUMENTATION.md`) and health check (`GET /api/health`)

## 5. Technologies & Frameworks Used
Node.js (native `node:sqlite`), Vanilla JS SPA + Admin Console, `razorpay` SDK, Docker (`Dockerfile`)

## 6. Installation Instructions
1. Extract the ZIP archive.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and configure secrets (including `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, and Razorpay Test keys).

## 7. How to Run Frontend & Backend
1. Run `npm run migrate && npm run seed`.
2. Run `npm start`.
3. Storefront: `http://localhost:3000` | Admin Login: `http://localhost:3000/admin/login`.

## 8. Database Setup Instructions
SQLite (`node:sqlite`) at `./data/glowora.db`. Auto-migrates and seeds sanitized catalog & admin account on boot.

## 9. Environment Variables Required
See `.env.example`: `PORT`, `NODE_ENV`, `GLOWORA_DB_PATH`, `GLOWORA_SESSION_SECRET`, `GLOWORA_CORS_ORIGINS`, `GLOWORA_SEED_ON_BOOT`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`.

## 10. Known Incomplete Features or Limitations
No automated Jest/Playwright test folder is bundled in the repository; verification was performed via Node integration test scripts and live HTTP checks. `npm run build` (`tsc --noEmit`) checks the TypeScript files in `src/`.
