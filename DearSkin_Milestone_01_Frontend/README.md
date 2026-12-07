# Dear Skin — Milestone 1: Frontend & Responsive UI/UX Design

## 1. Project Name
**Dear Skin** (Skincare & Beauty Multi-Brand E-Commerce Marketplace)

## 2. Milestone Number & Title
**Milestone 1: Frontend & Responsive UI/UX Design**

## 3. Description
Responsive editorial storefront for Dear Skin, featuring curated skincare collections, brand showcases, product listing & detail views, search/filter/sorting, wishlist and shopping bag drawers, personalized recommendation UI, and desktop/tablet/mobile optimization. Note: This repository had no .git history, so this package is assembled from the existing Milestone 1 UI/UX artifacts and current Dear Skin frontend codebase.

## 4. Implemented Features
- Responsive editorial homepage with hero carousel, curated rituals, and brand spotlight
- Skincare product listing (/shop) and Product Detail Pages (PDP) with size/variant selection
- Skincare categories (Face Cleansers, Serums & Essences, Barrier Moisturizers, Sunscreens SPF 50+, Lip & Eye Treatments) and Brand Collection pages (COSRX, Beauty of Joseon, Laneige, The Ordinary, CeraVe)
- Live search drawer, category/brand/skin-type filters, and price/rating sorting
- Wishlist and Shopping Bag drawer + Checkout UI
- Personalized product recommendation interface & Skin Type Finder entry points
- Reusable navigation, mega-menus, mobile drawer, and dark-brown footer
- Desktop, tablet, and mobile responsive breakpoints + React/TypeScript reference components in src/ and design specs in Milestone-1-UI-UX-Design/

## 5. Technologies & Frameworks Used
HTML5, CSS3 (design-system.css, editorial.css), Vanilla JavaScript (prototype.js, data.js), React 18 / TypeScript reference components (src/), Node.js static dev server

## 6. Installation Instructions
1. Extract the ZIP archive.
2. Ensure Node.js (v18+) is installed.
3. (Optional for TypeScript check) Run `npm install`.

## 7. How to Run Frontend & Backend
Run `node server.js` (or `npm start`) and open `http://localhost:3000` in your browser.

## 8. Database Setup Instructions
Not applicable in Milestone 1 (uses in-memory / local catalog data in `assets/js/data.js`).

## 9. Environment Variables Required
No required environment variables for static frontend mode. See `.env.example` for optional `PORT=3000`.

## 10. Known Incomplete Features or Limitations
Static frontend mode only: user authentication, persistent cart/wishlist/orders, enquiries, and admin operations require the Milestone 3/4 backend.
