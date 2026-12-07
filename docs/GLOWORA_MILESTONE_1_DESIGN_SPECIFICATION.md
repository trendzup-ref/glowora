# GLOWORA — Milestone 1: Complete UI/UX Design Specification
**Platform:** Personalized Skincare & Beauty E-Commerce Platform  
**Brand Tagline:** *"Your Skin, Your Story, Your Glow."*  
**Role:** Senior UI/UX Designer, Creative Director & Premium E-Commerce Product Designer  
**Milestone Focus:** Milestone 1 — Complete UI/UX Design (Exclusively)

---

## 1. Executive Creative Direction & Brand Identity

### 1.1 Brand Philosophy & Aesthetic Vision
Glowora is conceptualized as an **editorial luxury beauty house powered by clinical dermatological intelligence**. Rather than feeling like a sterile medical portal or a noisy transactional e-commerce store, Glowora unites:
1. **The Editorial Sensibility of a High-Fashion Beauty Magazine** (*Kinfolk*, *Vogue*, *Cereal*, *Byredo*): Asymmetrical layouts, generous whitespace, bespoke serif typography, poetic product narratives, and sensorial texture close-ups.
2. **Precision Dermatological Efficacy**: Clinically backed skin diagnostics, active ingredient interaction safety matrices, customized routine chronobiology (Morning vs. Evening), and verifiable progress logging.
3. **Warm Tactile Femininity**: A soothing, organic color palette dominated by warm creams, delicate blush roses, soft peaches, and grounding deep espresso browns that evoke natural skin undertones and botanical extracts.

### 1.2 Core Pillars of the Glowora Experience
* **Biometric Personalization**: Every user receives a unique *Skin Formulation Dossier* that dynamically tailors catalog sorting, ingredient warnings, and step-by-step rituals to their barrier state, environmental stressors, and skin goals.
* **Radical Ingredient Transparency**: An interactive Compatibility Engine prevents barrier sensitization by checking active collisions (e.g., Retinol + AHAs, Vitamin C + Copper Peptides) before checkout.
* **Chronobiological Rituals**: Skincare separated into Morning Shielding (antioxidants, moisture barrier reinforcement, photoprotection) and Evening Cellular Repair (retinoids, peptides, deep liposomal nourishment).
* **Quantifiable Progress Tracking**: A private *Glow Sanctuary* dashboard tracking adherence streaks, hydration scores, breakout timelines, and side-by-side skin journal photography.

---

## 2. Design System & Visual Token Architecture

### 2.1 Color Palette & Contrast Compliance (WCAG 2.1 AA/AAA)

| Token Name | Hex Code | Role & Strategic Application | Contrast Ratio on Cream (`#FFF6EC`) | Contrast Ratio on Deep Brown (`#49352F`) |
| :--- | :--- | :--- | :--- | :--- |
| **Deep Brown** (Primary Ink) | `#49352F` | Primary text, primary CTA buttons, high-emphasis icons, editorial titles | **9.1:1** (AAA Compliant) | N/A |
| **Muted Brown** (Secondary Ink) | `#806B61` | Body copy, secondary metadata, captions, clinical notes | **4.8:1** (AA Compliant) | 2.1:1 |
| **Cream** (Canvas Primary) | `#FFF6EC` | Primary background, clean spacious editorial backdrops | Base Canvas | **9.1:1** (AAA Compliant) |
| **Off White** (Canvas Secondary) | `#FFFCF8` | Elevated card backgrounds, modal sheets, product isolation | Canvas Variant | **10.2:1** (AAA Compliant) |
| **Blush Pink** (Brand Accent) | `#E9AEB4` | Hero accents, interactive tags, active step highlights, glow rings | 1.6:1 (Use with Deep Brown text) | 5.4:1 (AA Large) |
| **Soft Peach** (Warm Highlight) | `#F5C6AD` | Quiz progress bars, hover states, rating stars, gentle alerts | 1.4:1 (Use with Deep Brown text) | 6.2:1 (AA Compliant) |
| **Warm Beige** (Structural Divider) | `#DCC5AD` | Card borders, subtle rules, unselected radio pills, inactive steps | 1.8:1 (Structural borders) | 4.9:1 (AA Compliant) |
| **Soft Rose** (Surface Tint) | `#F7E3E2` | Morning routine cards, skin type tags, soft banner backgrounds | 1.2:1 (Surface layer) | 7.3:1 (AAA Compliant) |
| **Light Peach** (Surface Tint) | `#FCE9DE` | Evening routine cards, ingredient compatibility pills, badge fills | 1.1:1 (Surface layer) | 8.1:1 (AAA Compliant) |

#### Functional Status Colors (Harmonized with Warm Palette)
* **Compatibility Synergy / Safe Match**: `#5A7863` (Sage Forest Green) on `#EEF4F0`
* **Compatibility Caution / Stagger Timing**: `#B87B44` (Warm Amber Terracotta) on `#FAF2E9`
* **Compatibility Conflict / Do Not Combine**: `#A34C4C` (Muted Tuscan Crimson) on `#FBF0F0`

---

### 2.2 Typography Scale & Pairing Rules

The Glowora typographic hierarchy pairs the literary elegance of **Cormorant Garamond** (Display Serif) with the ultra-clean functional legibility of **Plus Jakarta Sans** (Humanist Sans-Serif).

#### Typographic Scale Table
| Role | Font Family | Size (Desktop / Mobile) | Weight | Line Height | Letter Spacing | CSS Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display H1** | Cormorant Garamond | 56px / 38px | 500 (Medium) | 1.15 | -0.02em | `font-display text-5xl md:text-6xl tracking-tight` |
| **Editorial H2** | Cormorant Garamond | 40px / 30px | 400 (Regular) | 1.25 | -0.01em | `font-display text-3xl md:text-4xl` |
| **Section H3** | Cormorant Garamond | 28px / 22px | 600 (SemiBold) | 1.3 | 0 | `font-display text-2xl md:text-3xl` |
| **Card Title H4** | Plus Jakarta Sans | 18px / 16px | 600 (SemiBold) | 1.4 | -0.01em | `font-sans text-lg font-semibold` |
| **Subtitle / Eyebrow** | Plus Jakarta Sans | 12px / 11px | 700 (Bold) | 1.5 | +0.15em (Uppercase) | `font-sans text-xs uppercase tracking-widest text-[#806B61]` |
| **Body Large** | Plus Jakarta Sans | 16px / 15px | 400 (Regular) | 1.7 | 0 | `font-sans text-base leading-relaxed text-[#49352F]` |
| **Body Regular** | Plus Jakarta Sans | 14px / 13px | 400 (Regular) | 1.6 | 0 | `font-sans text-sm leading-relaxed text-[#806B61]` |
| **Scientific Data / Captions** | Plus Jakarta Sans | 12px / 11px | 500 (Medium) | 1.4 | +0.02em | `font-sans text-xs text-[#806B61]` |
| **Button / CTA** | Plus Jakarta Sans | 13px / 12px | 600 (SemiBold) | 1.0 | +0.12em (Uppercase) | `font-sans text-xs uppercase tracking-widest font-semibold` |

---

### 2.3 Grid Architecture, Elevation & Spacing

* **8-Point Spatial Grid**: Spacing variables (`$space-1: 4px`, `$space-2: 8px`, `$space-3: 12px`, `$space-4: 16px`, `$space-6: 24px`, `$space-8: 32px`, `$space-12: 48px`, `$space-16: 64px`, `$space-24: 96px`, `$space-32: 128px`).
* **Container Max Widths**:
  * Standard Container: `1280px` centered with `24px` gutter on mobile and `48px` gutter on desktop.
  * Editorial Wide / Lookbook: `1440px`.
  * Reader / Quiz Focused Column: `760px` or `840px`.
* **Asymmetrical Compositions**: Alternating 5-column editorial text block alongside 7-column staggered imagery to break standard modular e-commerce repetition.
* **Elevation & Shadow System (Warm Ambient Glow)**:
  * `elevation-subtle`: `0 2px 8px -2px rgba(73, 53, 47, 0.05)`
  * `elevation-card`: `0 8px 24px -4px rgba(73, 53, 47, 0.06), 0 2px 6px -1px rgba(73, 53, 47, 0.02)`
  * `elevation-hover`: `0 16px 36px -6px rgba(73, 53, 47, 0.10), 0 4px 12px -2px rgba(73, 53, 47, 0.04)`
  * `elevation-drawer`: `-12px 0 40px rgba(73, 53, 47, 0.12)`
* **Corner Radius Radii**:
  * Micro components (Pills, badges, buttons): `9999px` (Full organic pill radius)
  * Cards, containers, modals: `16px` or `20px` (Soft organic curvature)
  * Interactive image frames: `12px`

---

## 3. Screen-by-Screen Layout Specifications & Wireframe Blueprints

### Screen 01: Editorial Flagship Homepage
* **Header / Navigation Bar**:
  * Top Ambient Ticker: *"Complimentary bespoke luxury samples with every order • Free carbon-neutral shipping on orders over $65"* in Deep Brown on Soft Peach.
  * Main Header: Sticky translucent glassmorphic bar (`backdrop-filter: blur(16px)` on `#FFF6EC/90`).
  * Left: Nav links (`The Rituals`, `Skin Diagnostic`, `Ingredient Lab`, `Routine Builder`, `The Journal`).
  * Center: Elegant wordmark logo **GLOWORA** in Cormorant Garamond with delicate letter-spacing.
  * Right: Currency selector (`USD $`), Live Skin Score indicator (`My Glow: 88`), Search icon, Wishlist with counter, Interactive Cart Bag button with count badge.
* **Hero Section (Editorial Asymmetric Split)**:
  * Left Column (55% width):
    * Eyebrow: `CLINICALLY PROVEN • BIOMETRICALLY CUSTOMIZED`
    * Headline H1: *"Your Skin Has a Language. We Translate It Into Pure Radiance."*
    * Subtitle: *"Discover precision skincare formulated for your distinct dermal barrier, climate, and circadian rhythm. No generic regimens. Only bespoke glow."*
    * Dual Action CTA: Primary Button `[ Begin Skin Diagnostic ]` (Deep Brown with Warm Beige hover) + Secondary Text Link `[ Explore The Collection → ]`.
    * Trust Proof: `4.9/5 from 42,000+ custom skin profiles` + circular avatar cluster with glowing skin tones.
  * Right Column (45% width):
    * Layered editorial collage: High-resolution bottle shot of *Luminous Dew Barrier Serum* with pipette droplet caught mid-fall over raw botanical ingredients (Camellia petals, Centella leaves, Sea Buckthorn berries).
    * Floating Glassmorphic Badge: *"99.4% Reported Barrier Repair in 14 Days"*.
    * Floating Pill: *"Active: 10% Liposomal Niacinamide"*.

### Screen 02: Skin Type Finder & Diagnostic Quiz
* **Quiz Container**:
  * Clean, distraction-free modal/page centered on a tranquil `#FFF6EC` background.
  * Top Bar: Step Indicator (`Step 03 of 05`), Animated Soft Peach Progress Bar (`60% Complete`), and `"Save & Exit"` option.
* **Step 1: Dermal Baseline (Skin Type Identification)**:
  * Headline: *"How does your skin feel mid-afternoon without moisturizer?"*
  * Interactive Cards: Dry, Combination, Oily, Balanced, Reactive.
* **Step 2: Primary Skin Aspirations & Concerns**:
  * Multi-select chip matrix: Dehydration, Dullness, Hormonal Blemishes, Fine Lines, Hyperpigmentation, Texture Irregularity.
* **Step 3: Sensitivities & Barrier Vigilance**:
  * Toggle pill selection: Fragrance-Free, Essential Oil-Free, Alcohol-Free, Silicone-Free, Cruelty-Free & 100% Vegan.
* **Step 4: Environment & Lifestyle Chronobiology**:
  * City climate input, average daily sun exposure, screen time, sleep duration.
* **Step 5: Desired Sensory Experience**:
  * Visual texture selector: Weightless Water-Gel, Silken Milky Serum, Cashmere Whipped Cream, Nutritive Golden Oil.

### Screen 03: Personalized Recommendations Hub & Formulation Dossier
* **Header**:
  * Editorial Dossier Title: *"Dossier No. 4829-G: Tailored for Elena Vance"*
  * Skin Profile Badge: `Combination Dehydrated • Barrier Resilience: Moderate (72/100)`
* **Dossier Metrics Panel**:
  * Primary Dermal Need, Target Actives, Actives to Avoid.
* **The Tailored AM/PM Regimen (Interactive Tabs)**:
  * Morning Protocol: Protect & Illuminate (Cleanse -> Hydrate -> Cream -> SPF 50+).
  * Evening Protocol: Cellular Repair & Renovation (Balm -> Actives -> Restorative Crème).
* **Regimen Actions Bar**:
  * Bundle Discount Callout: *"Save 15% when ordering your complete Custom Regimen ($148 instead of $174)"*.

### Screen 04: Ingredient Compatibility Checker
* **Layout Structure**:
  * Two comparison docks: Active A and Active B.
  * Quick-select actives: Retinol, Glycolic Acid, Salicylic Acid, Vitamin C, Niacinamide, Peptides, Hyaluronic Acid, Ceramides.
* **Real-Time Analysis Engine Card**:
  * Status Ribbon: Synergy (Green), Caution/Stagger (Amber), Conflict (Crimson).
  * Scientific Mechanism Explanation & Step-by-Step Chronobiological Layering Rules.

### Screen 05: Skincare Routine Builder (Morning & Evening)
* **Interactive Canvas**:
  * Morning vs Evening toggle.
  * Step sequencer: Cleanse -> Tone -> Treat -> Eye Care -> Moisturize -> Photoprotect.
  * Real-time collision watcher & routine time calculation.

### Screen 06: Curated E-Commerce Catalog & Faceted Filters
* **Lookbook Grid Layout**:
  * High-fashion product cards with generous whitespace.
  * Faceted filters: Skin Concern, Skin Type, Active Ingredient, Product Category, Formulation Values.

### Screen 07: Product Detail Page (PDP) Experience
* **Sensorial Swatch Viewer & Clinical Trials Data**:
  * Macro texture zoom of cream/serum.
  * Clinical percentage rings (98% Hydration, 94% Luminosity, 91% Texture Smoothing).
  * INCI ingredient breakdown with plain-English benefits.

### Screen 08: The Glow Sanctuary — My Skincare Dashboard & Daily Tracker
* **Dashboard Features**:
  * Daily ritual progress ring (AM/PM checkoff).
  * Local UV Index & Humidity dynamic advice.
  * Interactive side-by-side Before/After comparison slider.
  * Skin metrics log (Hydration, Comfort, Texture, Radiance).

### Screen 09: Slide-Over Cart Drawer & Luxury Sample Selector
* **Slide-over Drawer**:
  * Complimentary sample picker (select 2 free deluxe minis).
  * Threshold reward meter ($12 away from free Silk Sleep Mask).
  * One-click checkout & Klarna installment breakdown.
