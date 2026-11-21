# GDG on Campus · RV College of Engineering — Interface Unlocked

Working Next.js + Tailwind CSS frontend submission for the **Interface Unlocked – UI Design Challenge** by **GDG on Campus · RV College of Engineering (GDG RVCE)**.

> **Live Demo:** _[Add your deployed Vercel URL here after pushing to GitHub]_

## Overview
A pure **Material You (Material 3 Expressive)** web experience covering the three challenge pages—with **live 4-seed Material You Dynamic Color switching** (Google Blue, Green, Yellow, Red) across Light & Dark themes and an interactive **Fractal Dot Grid** canvas background:
1. **Home (`/`)** — Expressive Display Large hero with `TextRoll`, rotating M3 12-lobe Scalloped Cookie badge, live client-side next-event countdown inside a `DynamicSquare` primary container, asymmetrical M3 tonal featured events, shape-varied chapter recap gallery with accessible lightbox, and an M3 floating community dock.
2. **Events (`/events` & `/events/[slug]`)** — M3 filled search bar, connected segmented status buttons, shape-morphing track filter chips, zero-tracking event cards, and a full Event Detail page with agenda timeline, facilitator cards, venue/online access details, and one-click `.ics` calendar export.
3. **Team (`/team`)** — Filterable directory of fictional sample profiles across GDG verticals featuring expressive M3 portrait frames (Arch, Squircle, Asymmetric, Circle) that morph gently on hover.

## Tech Stack
- **Framework:** Next.js 15 (App Router, Static Params) + React 19 + TypeScript
- **Styling:** Tailwind CSS 3.4 + Pure Material 3 Dynamic Color Tokens (`next-themes` for Light/Dark)
- **Motion & Icons:** `motion` (`motion/react`) + `lucide-react`
- **Fonts:** `Plus Jakarta Sans` & `JetBrains Mono` (via `next/font/google`)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use the four Google colour dots in the top bar to test live Material You Dynamic Color switching in both Light and Dark themes.

## Screenshots
_Add desktop and mobile screenshots of Home, Events, Event Detail, and Team (in Light & Dark themes) before final submission:_
- `screenshots/home-light.png` / `screenshots/home-dark.png`
- `screenshots/events-desktop.png` / `screenshots/events-mobile.png`
- `screenshots/team.png`

## Open-Source & Design Credits
- Design System: [Material Design 3 Expressive](https://m3.material.io/get-started) ([Color Roles](https://m3.material.io/styles/color/roles), [Shape Principles](https://m3.material.io/styles/shape/overview-principles), [Motion Physics](https://m3.material.io/styles/motion/overview/how-it-works))
- Interactive Background Inspiration: [21st.dev Animated Fractal Dot Grid (Cult UI)](https://21st.dev/@cult-ui/components/bg-animated-fractal-dot-grid)
- Icons: [Lucide React](https://lucide.dev/)
- Fonts: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- Sample Photography: [Unsplash](https://unsplash.com/)
