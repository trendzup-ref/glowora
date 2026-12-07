# GLOWORA — Pastel Design System Specification
**Milestone:** Milestone 1 – Complete UI/UX Design  
**Brand:** GLOWORA ("A Softer Way to Glow.")  

---

## 1. Updated Pastel Color Palette & Token Definitions

```css
:root {
  /* Primary Pastel Palette */
  --color-warm-ivory: #FAF8F4;      /* Primary Canvas Background */
  --color-powder-blush: #F4DDE4;    /* Selected Promotional Sections & Badges */
  --color-peach-cream: #F7E5D5;     /* Skincare Campaign & Radiance Highlights */
  --color-soft-lavender: #E9E2F3;   /* Personalized Skincare & Quiz Elements */
  --color-powder-blue: #E2EAF3;     /* Hydration & Clinical Proof Points */
  --color-butter-yellow: #F3EDCE;   /* Subtle Accents, Stars & Highlights */
  --color-pastel-sage: #E2EBDD;     /* Natural Skincare & Ingredient Spotlights */
  --color-deep-plum-brown: #463A43; /* Headings, Body Copy, Borders & CTAs */

  /* Functional Status Tokens */
  --status-synergy: #32583F;        /* Safe Harmony Match */
  --status-caution: #8C531E;        /* Chronobiological Separation */
  --status-conflict: #8C2B32;       /* Layering Collision */

  /* Typography Families */
  --font-primary-heading: 'Cormorant Garamond', serif;
  --font-secondary-heading: 'Playfair Display', serif;
  --font-body: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

---

## 2. Typography Hierarchy Table

| Role | Family | Size Desktop | Size Tablet | Size Mobile | Weight | Line-Height |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | Cormorant Garamond | 88px (76–96px) | 56px | 42px | 500 | 1.1 |
| **Section H2** | Cormorant Garamond | 56px (48–64px) | 40px | 32px | 400 | 1.2 |
| **Subhead H3** | Playfair Display | 32px (28–36px) | 26px | 22px | 600 | 1.3 |
| **Card Title H4** | Manrope | 20px | 18px | 17px | 600 | 1.4 |
| **Body Large** | Manrope | 18px | 17px | 16px | 400 | 1.7 |
| **Body Regular** | Manrope | 16px | 15px | 15px | 400 | 1.6 |
| **Button Text** | Manrope | 16px (15–17px) | 15px | 15px | 600 | 1.0 (Uppercase +0.1em) |
| **Eyebrow / Badge** | Manrope | 12px | 11px | 11px | 700 | 1.4 (Uppercase +0.15em) |

---

## 3. UI Component Library Specifications

### Buttons
* **Primary Button**: Deep Plum Brown (`#463A43`) background, Warm Ivory (`#FAF8F4`) text, 16px Manrope, rounded pill radius (`9999px`), 16px padding horizontal, subtle hover elevation.
* **Secondary Button**: Transparent background, 1.5px Deep Plum Brown border, Deep Plum Brown text, hover fills with Soft Lavender (`#E9E2F3`) or Peach Cream (`#F7E5D5`).
* **Accent Button**: Powder Blush (`#F4DDE4`) or Butter Yellow (`#F3EDCE`) with Deep Plum Brown text.

### Cards & Surfaces
* **Elevated Cards**: Warm Ivory (`#FAF8F4`) or pure white, subtle 1px border in tinted pastel, soft ambient shadow (`0 10px 25px -4px rgba(70, 58, 67, 0.05)`).
* **Section Transitions**: Smooth curved wave dividers and subtle contrasting pastel backgrounds (Warm Ivory → Peach Cream → Soft Lavender → Pastel Sage).
