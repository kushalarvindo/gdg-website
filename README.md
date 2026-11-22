# GDG on Campus · RVCE — Interface Unlocked

A responsive web application built for the **Interface Unlocked – UI Design Challenge** hosted by **GDG on Campus · RV College of Engineering**.

The project implements a tactile, accessible design system inspired by Google’s **Material 3 Expressive** and **Material You** guidelines, complete with live dynamic tonal color switching, spring physics, and an interactive canvas backdrop.

> **Live Demo:** [https://kushal-arvind-gdg.vercel.app/](https://kushal-arvind-gdg.vercel.app/)  
> **GitHub Pages:** [https://kushalarvindo.github.io/gdg-website/](https://kushalarvindo.github.io/gdg-website/)  
> **Walkthrough Video:** _[Drive link to be attached before final review]_

---

## Highlights

### 1. Dynamic Material You Tonal Palette
Visitors can toggle the entire interface between four authentic Google brand seeds: **Blue (`#4285F4`)**, **Red (`#EA4335`)**, **Yellow (`#FBBC04`)**, and **Green (`#34A853`)**, paired with seamless Dark and Light themes.
- Implemented through CSS custom property tokens mapped to M3 tonal roles (`surface`, `surface-container-low` through `highest`, `primary-container`, `secondary-container`, `tertiary-container`).
- Changing color seeds updates the color space instantly without React re-renders or layout reflows, maintaining WCAG AA+ contrast ratios across both dark and light modes.
- Theme transitions trigger smooth circular radial view transitions on supporting browsers.

### 2. Tactile Physics & Canvas Backdrop
- **Interactive Background (`FractalDotGrid`):** An animated particle field that responds organically to pointer movement, subtle click ripples, and active seed color blooms. It smoothly dims after 10 seconds of inactivity to save GPU cycles and battery.
- **Spring-Driven Team Lanyard Rail (`/team`):** Visitors can tug, flick, drag, and flip 3D conference badges to view member bios, skill chips, and GitHub/LinkedIn handles. On touch devices, it automatically collapses into a horizontal swipe carousel.
- **Custom Duotone Pointer:** On desktop viewports with a fine pointer, a hardware-accelerated duotone cursor tracks mouse movement with a soft trailing aura, adjusting rotation and scale dynamically on hoverable targets.

### 3. Events Experience & Offline Utility (`/events`)
- Multi-format view switcher: **Card Grid**, **Season Timeline**, and **Schedule List**.
- Quick Peek drawer for previewing agenda details without leaving the directory.
- Full event detail pages with agenda breakdown, speaker highlights, venue coordinates, and **client-side `.ics` calendar generation** so students can add sessions straight to their phone or Google Calendar without an account.

---

## Screen Walkthrough

### Home (`/`)
Features the hero section with animated typographic rolls, the live countdown timer inside an M3 container, recent workshop recap galleries, and a floating community navigation dock.

![GDG on Campus RVCE Home Page](screenshots/home-dark.jpg)

### Events Directory (`/events`)
Includes flagship spotlight banners, keyword and track filtering, view mode toggles, and instant status indicators.

![GDG on Campus RVCE Events Page](screenshots/events-desktop.jpg)

### Team & Lanyard Rail (`/team`)
Showcases core chapter members with physical 3D badge interactions, track affiliation tags, and contact links.

![GDG on Campus RVCE Team Lanyard Rail](screenshots/team-lanyards.jpg)

---

## Architecture & Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router, Static Export & SSR compatible) |
| **Language** | TypeScript 5 (Strict type checking) |
| **UI Library** | React 19 |
| **Styling** | Tailwind CSS 3.4 + Material 3 token variables |
| **Animations** | Motion (`motion/react`) + Canvas API spring physics |
| **Icons** | Lucide React |
| **Typography** | `Plus Jakarta Sans` (headlines & body) + `JetBrains Mono` (code & stats) |

---

## Getting Started

### Prerequisites
- Node.js 18.18+ or 20+
- npm 9+ (or pnpm / yarn)

### Installation

```bash
# Clone the repository
git clone https://github.com/kushalarvindo/gdg-website.git
cd gdg-website

# Install dependencies
npm install

# Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

- Use the four Google color dots in the top navigation bar to test live tonal switching.
- Press `⌘K` (macOS) or `Ctrl+K` (Windows/Linux) to open the Command Palette for quick keyboard navigation.

### Production Build

```bash
# Standard Next.js production build
npm run build
npm start

# Static HTML export (for GitHub Pages hosting)
GITHUB_PAGES=true npm run build
```

---

## Challenge & Brand Compliance

- **Scope:** Covers the core three challenge sections: **Home**, **Events** (including detail view), and **Team**.
- **Community Disclaimer:** GDG on Campus RVCE is an independent student organization. All product names, logos, and brands referenced are property of their respective owners. Content used in this demonstration is fictional sample data curated specifically for design evaluation.

---

## Credits

- **Design System:** [Google Material Design 3 Expressive](https://m3.material.io/)
- **Canvas Math & Motion:** Mathematical inspiration from [21st.dev](https://21st.dev/) and creative coding communities
- **Icons:** [Lucide Icons](https://lucide.dev/)
- **Stock Imagery:** Unsplash (student community & workshop photography)
