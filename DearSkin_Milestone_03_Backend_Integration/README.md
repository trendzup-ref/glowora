# Dear Skin — Milestone 3: Full-Stack Backend, Database & Payment Integration

## 1. Project Name
**Dear Skin** (Skincare & Beauty Multi-Brand E-Commerce Marketplace)

## 2. Milestone Number & Title
**Milestone 3: Full-Stack Backend, Database & Payment Integration**

## 3. Description
Full Node.js + SQLite backend integration powering authentication, user profiles, catalog & skin-concern APIs, personalized recommendations, ingredient compatibility data, persistent cart/wishlist/orders, reviews & ratings, customer enquiries, and Razorpay Test Mode payment verification. Note: Assembled from the existing Dear Skin codebase (no .git history available).

## 4. Implemented Features
- Everything from Milestones 1 & 2
- User registration, login, scrypt password hashing, signed HttpOnly cookie sessions, and security-question password recovery (`backend/routes/auth.js`)
- User profile, skin preferences, and AM/PM routine persistence (`backend/routes/profile.js`, `backend/routes/routine.js`)
- Product, category, brand, skin type, concern, and ingredient compatibility SQLite management (`backend/routes/catalog.js`, `backend/services/catalogService.js`)
- Persistent Cart, Wishlist, Promo Codes, Spin & Win Rewards, Customer Enquiries, Reviews & Ratings, and Orders (`backend/routes/commerce.js`)
- Razorpay Standard Checkout & Orders API + HMAC SHA256 verification + raw-body Webhook endpoint (`backend/routes/payments.js`)
- Frontend API client integration (`assets/js/api.js` + `assets/js/prototype.js`)

## 5. Technologies & Frameworks Used
Node.js (v22+/v24 native `node:sqlite`), pure Node HTTP router, `razorpay` official SDK, Vanilla JS API client

## 6. Installation Instructions
1. Extract the ZIP archive.
2. Run `npm install` to install `razorpay` and dev dependencies.
3. Copy `.env.example` to `.env` and fill in your local secrets.

## 7. How to Run Frontend & Backend
1. Run `npm run migrate` and `npm run seed` (auto-runs on boot if `GLOWORA_SEED_ON_BOOT=true`).
2. Run `npm start` and open `http://localhost:3000`.

## 8. Database Setup Instructions
SQLite (`node:sqlite`, stored at `GLOWORA_DB_PATH=./data/glowora.db`). Migrations 001–008 in `backend/db/schema.js` and sanitized sample catalog/data in `backend/db/seed.js`.

## 9. Environment Variables Required
Required/optional in `.env` (see `.env.example`): `PORT`, `NODE_ENV`, `GLOWORA_DB_PATH`, `GLOWORA_SESSION_SECRET`, `GLOWORA_CORS_ORIGINS`, `GLOWORA_SEED_ON_BOOT`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `RAZORPAY_USD_TO_INR_RATE`.

## 10. Known Incomplete Features or Limitations
Razorpay online payments require your own Test Mode keys in `.env` (COD works without keys). Admin Portal UI (`admin-dashboard.html`) is packaged in Milestone 4.
