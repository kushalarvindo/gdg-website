# Design Note — GDG on Campus · RV College of Engineering
**Interface Unlocked – UI Design Challenge**

## 1. Visual Direction: Pure Material You (Material 3 Expressive)
Instead of generic gradients or neon glow cards, this interface is built directly on **Google's Material 3 Expressive** system ([Material Design 3](https://m3.material.io/get-started)):
- **Live Material You Dynamic Color:** Visitors can switch the entire site's tonal palette live across **four authentic Google brand seeds** (Blue `#4285F4`, Green `#34A853`, Yellow `#FBBC04`, Red `#EA4335`) in both **Light** and **Dark** themes. Every surface container (`surface`, `surface-container-low` → `highest`, `primary-container`, `secondary-container`, `tertiary-container`) shifts harmoniously while preserving WCAG AA+ contrast ([Material 3 Color Roles](https://m3.material.io/styles/color/roles)).
- **Expressive Shape Tension & Morphing:** Following [Material 3 Shape Principles](https://m3.material.io/styles/shape/overview-principles) and [Shape Morph](https://m3.material.io/styles/shape/shape-morph), the layout pairs 12-lobe Scalloped Cookie badges, 4-Leaf Clover marks, Arch/Dome team portraits, and asymmetrical feature cards. Buttons, filter chips, and cards morph corner radii smoothly on hover and selection using spring physics ([Material 3 Motion Physics](https://m3.material.io/styles/motion/overview/how-it-works)).
- **Interactive Fractal Dot Grid Background:** Inspired by [21st.dev Animated Fractal Dot Grid](https://21st.dev/@cult-ui/components/bg-animated-fractal-dot-grid), a full-viewport canvas dot field ripples organically around the cursor and clicks, blooming subtly in the active Material You seed colour with zero blurry orbs.

## 2. Typography & Components
- **Typography:** **Plus Jakarta Sans** (tightly tracked geometric Display Large headlines, solid ink—zero gradient text) paired with **JetBrains Mono** for event codes, dates, and tabular countdown numerals.
- **Signature Touches:** Live Material You Dynamic Seed Switcher, client-side **Next Event Countdown** inside an animated `DynamicSquare` primary container, accessible **Recap Photo Lightbox**, one-click **`.ics` Calendar Export** on every Event Detail page, and an interactive 4-colour **Halftone Wordmark Footer** (`GDG RVCE`).

## 3. GDG Brand & Challenge Compliance
- Strictly scoped to **Home**, **Events** (+ Event Detail), and **Team**; zero analytics, RSVP, or attendee counters; 100% fictional sample content; a dedicated clear-space placeholder slot reserved for the official GDG on Campus logo asset kit; and a clear footer disclaimer stating that GDG RVCE is an independent student community, not an official Google product.
