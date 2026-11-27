# GDG on Campus · RV College of Engineering — Interface Unlocked

Working Next.js + Tailwind CSS frontend submission for the **Interface Unlocked – UI Design Challenge** by **GDG on Campus · RV College of Engineering (GDG RVCE)**.

> **Live Demo:** [https://kushal-arvind-gdg.vercel.app/](https://kushal-arvind-gdg.vercel.app/)
> **Demo Video (Google Drive):** [Watch Walkthrough Video](https://drive.google.com/file/d/1PKGzooBa6XP198dS5HDm2TPi13173uu8/view?usp=drive_link)

## Overview
A pure **Material You (Material 3 Expressive)** web experience covering the three challenge pages—with **live 4-seed Material You Dynamic Color switching** (Google Blue, Green, Yellow, Red) across Dark & Light themes, a collapsible navbar appearance studio, radial circular View Transitions, a `⌘K` Command Palette, and an interactive **4-mode Canvas Background** (Dots, Topology, Field, Waves) with subtle multi-colour firework ripples and a 10-second idle dim:
1. **Home (`/`)** — Expressive Display Large hero with `TextRoll`, rotating M3 12-lobe Scalloped Cookie badge, live client-side next-event countdown inside a `DynamicSquare` primary container, asymmetrical M3 tonal featured events, shape-varied chapter recap gallery with accessible lightbox, frosted-glass link hover previews, and an M3 floating community dock.
2. **Events (`/events` & `/events/[slug]`)** — Spotlight flagship banner, M3 filled search bar, status/track/series filters, **Card Grid / Season Timeline / Schedule List** views, spring-animated **Quick Peek** drawer, and a full Event Detail page with agenda timeline, facilitator cards, campus pass stub, and one-click `.ics` calendar export.
3. **Team (`/team`)** — Interactive physics-driven **Lanyard Badge Rail** (tug, drag, and 3D flip with QR/barcode details and mobile swipe carousel) synced with vertical filter chips and a full M3 portrait cards grid below.

## Screenshots

### Home — Material 3 Expressive Hero, Next Event Countdown & Appearance Studio
![GDG on Campus RVCE Home Page](screenshots/home-dark.jpg)

### Home — Frosted-Glass Hover Previews, Community Dock & Halftone Footer
![GDG on Campus RVCE Hover Preview & Footer](screenshots/home-hover-preview.jpg)

### Events — Flagship Spotlight, Filters & 4-Track Spectrum
![GDG on Campus RVCE Events Page](screenshots/events-desktop.jpg)

### Team — Interactive Physics Lanyard Badge Rail
![GDG on Campus RVCE Team Lanyard Rail](screenshots/team-lanyards.jpg)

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

Open [http://localhost:3000](http://localhost:3000). Use the four Google colour dots in the top bar to test live Material You Dynamic Color switching in both Dark and Light themes, or press `⌘K` / `Ctrl+K` for Quick Jump.

## Open-Source & Design Credits
- Design System: [Material Design 3 Expressive](https://m3.material.io/get-started) ([Color Roles](https://m3.material.io/styles/color/roles), [Shape Principles](https://m3.material.io/styles/shape/overview-principles), [Motion Physics](https://m3.material.io/styles/motion/overview/how-it-works))
- Interactive Background & Component Inspiration: [21st.dev](https://21st.dev/)
- Icons: [Lucide React](https://lucide.dev/)
- Fonts: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- Sample Photography: [Unsplash](https://unsplash.com/)

---

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=kushalarvindo-gdg-website&label=Views&color=4285F4&style=flat" alt="Views Counter" />
</p>

