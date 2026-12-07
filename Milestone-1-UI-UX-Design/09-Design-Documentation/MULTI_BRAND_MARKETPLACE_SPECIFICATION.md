# GLOWORA — Premium Multi-Brand Skincare & Beauty Marketplace
## Milestone 1: Complete UI/UX Design & Architecture Specification

**Brand Tagline:** *"Your Skin Deserves a Little More Love"* / *"A Softer Way to Glow"*  
**Platform Type:** Multi-Brand Beauty & Skincare Marketplace  
**Localhost Server:** `http://localhost:3000`  
**Design Inspirations:** Tira Beauty, Vilvah Store, Sugar Cosmetics, Beauty Barn  

---

### 1. Architectural Model: Authorized Multi-Brand Marketplace
Unlike a single-brand D2C site, **Glowora** functions as an authorized digital beauty destination curating world-renowned skincare and dermatological brands (COSRX, Beauty of Joseon, Laneige, Paula’s Choice, Vilvah Store, Klairs, Dr. Jart+, The Ordinary).

Key Marketplace Pillars:
1. **Brand Attribution:** Every product card and listing highlights brand provenance, origin (e.g. Seoul, Seattle), and manufacturing authenticity certificates.
2. **Cross-Brand Regimen Sequencing:** Customers can mix and match products from different brands (e.g., COSRX cleanser + Paula's Choice BHA + Dr. Jart+ Ceramides) with automated molecular conflict warnings.
3. **Faceted Multi-Brand Discovery:** Dynamic filtering by authorized brand, clinical active, category, skin concern, and price.
4. **Brand Storefronts:** Dedicated brand landing pages with origin stories, founder philosophies, clinical certifications, and full catalog browsing.

---

### 2. Design System Tokens & Editorial Palette

| Token | Hex Value | Semantic Role |
| :--- | :--- | :--- |
| **Cream** | `#FFF9F2` | Primary page backgrounds & soothing surfaces |
| **Warm Ivory** | `#FAF8F4` | Elevated cards, secondary backgrounds |
| **Blush Pink** | `#F3DDE0` | Promotional campaign highlights, hero banners |
| **Soft Peach** | `#F6D8C8` | Free gift threshold meter, seasonal edits |
| **Warm Beige** | `#EDE2D6` | Subtle dividers, card borders, input borders |
| **Muted Rose** | `#C98F91` | Primary brand accent, brand tags, active badges |
| **Deep Espresso** | `#382824` | Primary high-contrast typography, primary CTAs |
| **White** | `#FFFFFF` | Product pedestals, modals, slide-over bag surfaces |

#### Typography Hierarchy
- **Primary Serif Heading:** *Cormorant Garamond* (Hero titles: 76–96px, Section titles: 48–64px)
- **Secondary Display:** *Playfair Display* (Editorial quotes, badge labels)
- **Primary Sans Body:** *Manrope* / *DM Sans* (Body 16–18px, UI buttons 14–16px, Nav 14px)

---

### 3. Multi-Level Navigation Architecture
1. **Top Announcement Bar:** Slim banner highlighting promotional offers, 100% brand authenticity guarantees, free carbon-neutral shipping over \$65, and direct "Sign In / Join" access.
2. **Main 3-Zone Sticky Header:**
   - **Left:** Glowora wordmark with signature terracotta rose period.
   - **Center:** Live search input with instant dropdown suggestions, brand filter tags, and active searches.
   - **Right:** Curated Wishlist trigger, Account cluster with subtle **My Glow Score** pill (78/100), and slide-over Shopping Bag with live item count badge.
3. **Category Navigation Strip:** Full-width bar with multi-column mega menus:
   - *Skincare Shop:* Cleansers, Serums, Moisturizers, Sunscreens, Toners, Eye Care, Lip Care, Masks.
   - *Brands:* Direct links to COSRX, Beauty of Joseon, Laneige, Paula’s Choice, Vilvah, Klairs, Dr. Jart+, The Ordinary.
   - *Personalized Tools:* Skin Type Finder, Ingredient Lab, Routine Builder, Beauty Journal.

---

### 4. Complete 12-Section Marketplace Homepage
1. **Hero Campaign Banner:** Asymmetric split layout featuring high-fashion skincare editorial photography, headline *"Your Skin Deserves a Little More Love"*, and dual CTAs.
2. **Shop by Category:** 8 high-resolution image tiles with product counts and one-click filtering.
3. **Discover Your Skin:** Interactive 3-question diagnostic teaser with clinical validation metrics.
4. **Trending Brands Showcase:** Visual brand cards featuring country of origin, brand philosophy, and storefront links.
5. **Bestsellers Across Brands:** Multi-brand catalog grid with discount tags, star ratings, review counts, and instant Add to Bag.
6. **Shop by Skin Concern:** 4 curated concern cards (Acne, Dehydration, Pigmentation, Redness).
7. **Skincare Routine Builder:** Interactive teaser explaining molecular absorption sequencing.
8. **Featured Beauty Edits:** Editorial articles (*The 7-Skin Hydration Method*, *Barrier Reset Protocol*).
9. **Personalized Recommendations:** Algorithmic curation based on user skin diagnostic.
10. **Customer Reviews & Community Love:** Verified marketplace buyer testimonials with skin type attribution.
11. **The Beauty Journal:** Science-backed articles on layering order, double cleansing, and photostability.
12. **Detailed Marketplace Footer:** Brand directory, authenticity guarantee, newsletter subscription, and concierge support.

---

### 5. 15 Inner Pages & Modal Views

1. **Shop All Products (`data-view="shop"`):** Faceted filtering sidebar (brand, category, concern, price, sorting).
2. **Product Category Listing:** Direct category filtering view (e.g. Serums, Toners, Sunscreens).
3. **Brand Storefronts (`data-view="brands"`):** Brand hero banner, founder's mission, certifications, and brand-specific catalog.
4. **Product Detail Page (PDP Modal):** High-res gallery, brand link, full INCI ingredients, clinical active breakdown, and batch authenticity certificate.
5. **Skin Type Finder (`data-view="quiz"`):** 3-step interactive clinical diagnostic determining sebum output, barrier health, and concern targets.
6. **Personalized Recommendations Dossier (`data-view="dossier"`):** Custom tailored regimen with compatibility notes.
7. **Ingredient Compatibility Checker (`data-view="checker"`):** Real-time conflict analysis (e.g. Retinol + BHA clashes, Vitamin C + Ceramides synergy).
8. **Routine Builder (`data-view="routine"`):** AM and PM step-by-step sequencer arranged by molecular weight.
9. **My Skincare Dashboard (`data-view="dashboard"`):** Glow Score progress (78/100), daily streak counter (18 days), and interactive AM/PM routine checklist.
10. **Curated Wishlist (`data-view="wishlist"`):** Persistent saved formulations with quick-add functionality.
11. **Cart & Checkout View (`data-view="cart-view"`):** Multi-brand order breakdown, coupon entry, and carbon-neutral shipping dispatch.
12. **User Login & Registration Sanctuary (`data-view="auth"` & Modal):** Tabbed authentication (Sign In / Register), social login (Google & Apple), and loyalty point incentives.
13. **Beauty Journal / Editorial (`data-view="journal"`):** In-depth skincare education and dermatologist interviews.
14. **About Us (`data-view="about"`):** Sourcing ethics, certified laboratory partnerships, and clean beauty standards.
15. **Contact Us / Beauty Concierge (`data-view="contact"`):** Live chat concierge, routine consulting, and order assistance.

---

### 6. React + TypeScript Engineering Blueprint (`src/`)

```
src/
├── types/
│   └── index.ts                 # Product, Brand, Category, UserProfile, RoutineStep
├── context/
│   └── MarketplaceContext.tsx   # Global cart, wishlist, auth modal, and active filters
├── components/
│   ├── Navbar.tsx               # 3-zone header, search, subtle My Glow pill, mega menus
│   ├── ProductCard.tsx          # Multi-brand card with brand tag, badge, rating, quick-add
│   ├── CartDrawer.tsx           # Slide-over bag with $65 free gift threshold meter
│   ├── SkinQuiz.tsx             # Interactive 3-step skin diagnostic
│   ├── IngredientChecker.tsx    # Active ingredient clash evaluator
│   ├── RoutineBuilder.tsx       # AM/PM regimen sequencer
│   └── BrandShowcase.tsx        # Trending authorized brands grid
├── pages/
│   ├── HomePage.tsx             # 12-section marketplace homepage
│   ├── ShopPage.tsx             # Faceted catalog with reactive filter dropdowns
│   ├── ProductDetailPage.tsx    # Full PDP with molecular pairing and brand guarantee
│   └── DashboardPage.tsx        # My Glow dashboard with streak & checklist
├── App.tsx                      # Top-level view router & state integration
└── index.tsx                    # React DOM entrypoint
```

---

### 7. Local Server Execution
The interactive web application is running and accessible at:
```
http://localhost:3000
```
Backed by `server.js` with live static routing, zero external build dependencies required for preview, and complete React/TypeScript architecture ready for production bundling.
