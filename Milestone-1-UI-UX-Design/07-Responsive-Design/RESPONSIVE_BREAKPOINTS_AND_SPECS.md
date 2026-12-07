# GLOWORA — Responsive Breakpoints & Ergonomic Mobile Specifications
**Milestone:** Milestone 1 – Complete UI/UX Design  
**Brand:** GLOWORA ("A Softer Way to Glow.")  

---

## 1. Breakpoint Architecture

```css
/* Mobile First Responsive Token System */
--breakpoint-mobile-sm: 360px;
--breakpoint-mobile:    390px;  /* Primary iOS / Android Benchmark */
--breakpoint-tablet:    834px;  /* iPad Portrait Benchmark */
--breakpoint-desktop:   1440px; /* Primary Editorial Desktop */
--breakpoint-wide:      1920px; /* Ultra-Wide Lookbook */
```

---

## 2. Mobile Ergonomics & Thumb Zone Mapping

* **Thumb Zone Anchoring**: Primary CTAs (`[Discover Your Skin]`, `[Continue Step]`, `[Add to Formulation Bag]`) are placed in the bottom 40% of the viewport on mobile devices.
* **Minimum Touch Targets**: All interactive elements (badges, buttons, quiz cards, routine step removal handles) maintain a minimum hit area of `48px x 48px`.
* **Sticky Ambient Meta**: The mobile header stays fixed at 60px height with translucent blur, ensuring instant access to the Shopping Bag and Sanctuary Score.
* **No Desktop Shrinking**: Mobile layouts do not merely scale down desktop elements; multi-column grids convert into elegant swipeable horizontal rails or single-column stacked cards with generous vertical spacing.
