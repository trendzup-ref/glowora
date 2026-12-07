# Dear Skin — Milestone 2: Interactive Skincare Tools & Personalization

## 1. Project Name
**Dear Skin** (Skincare & Beauty Multi-Brand E-Commerce Marketplace)

## 2. Milestone Number & Title
**Milestone 2: Interactive Skincare Tools & Personalization**

## 3. Description
Interactive skincare experience layered atop Milestone 1, including the Skin Type Finder quiz, personalized routine & product recommendations, skin-concern filtering, Ingredient Compatibility Checker, AM/PM product layering guidance, UI transitions, and Spin & Win coupon wheel. Note: Assembled from the existing Dear Skin codebase (no .git history available).

## 4. Implemented Features
- Everything from Milestone 1 (storefront, catalog, collections, search, cart/wishlist UI)
- Interactive Skin Type Finder quiz with skin-type & concern profiling
- Personalized skincare product recommendations & skin-concern suggestions
- Ingredient Compatibility Checker (synergy vs. conflict detection across actives)
- AM/PM Routine Builder with step-by-step product layering & usage duration guidance
- Interactive UI animations, carousel transitions, and toast notifications
- Spin & Win promotional wheel with coupon reward codes (e.g., GLOW15, FREESHIP)

## 5. Technologies & Frameworks Used
HTML5, CSS3 (editorial.css, spin-win.css), Vanilla JavaScript (prototype.js, spin-win.js, data.js), Node.js static server

## 6. Installation Instructions
1. Extract the ZIP archive.
2. Ensure Node.js (v18+) is installed.
3. (Optional) Run `npm install`.

## 7. How to Run Frontend & Backend
Run `node server.js` (or `npm start`) and open `http://localhost:3000`.

## 8. Database Setup Instructions
Not applicable in Milestone 2 standalone frontend mode (interactive tools run client-side using `assets/js/data.js`).

## 9. Environment Variables Required
No required environment variables for standalone mode. See `.env.example` for optional `PORT=3000`.

## 10. Known Incomplete Features or Limitations
Server-side persistence for quiz results, routines, Spin & Win claims, and orders requires the Milestone 3 backend.
