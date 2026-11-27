"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import {
  Home,
  CalendarDays,
  Users,
  Sun,
  Moon,
  Check,
  Sparkles,
  Waves,
  Grid2x2,
  Compass,
  Command,
  X,
} from "lucide-react";
import {
  useMaterialSeed,
  type BgEffectMode,
} from "@/components/layout/theme-provider";
import { cn, type GdgAccent } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/team", label: "Team", icon: Users },
] as const;

const SEEDS: { id: GdgAccent; label: string; hex: string }[] = [
  { id: "blue", label: "Google Blue", hex: "#4285F4" },
  { id: "green", label: "Google Green", hex: "#34A853" },
  { id: "yellow", label: "Google Yellow", hex: "#FBBC04" },
  { id: "red", label: "Google Red", hex: "#EA4335" },
];

const BG_LABELS: Record<
  BgEffectMode,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  dots: { label: "Dots", icon: Grid2x2 },
  topo: { label: "Topo", icon: Compass },
  field: { label: "Field", icon: Sparkles },
  waves: { label: "Waves", icon: Waves },
};

type ViewTransitionHandle = {
  ready: Promise<void>;
  finished?: Promise<void>;
  skipTransition?: () => void;
};

type DocumentWithVT = Document & {
  startViewTransition?: (cb: () => void) => ViewTransitionHandle;
};

let activeViewTransition: ViewTransitionHandle | null = null;

/**
 * Custom Duotone Material 3 Paintbrush Icon:
 * Uses explicit CSS custom properties + fillOpacity so it renders crisply in every theme.
 */
function DuotoneBrushIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12"
    >
      <path
        d="M18.37 2.63a2.12 2.12 0 0 1 3 3L13.5 13.5l-3-3 7.87-7.87Z"
        fill="var(--md-sys-color-on-surface)"
        fillOpacity="0.18"
        stroke="var(--md-sys-color-on-surface)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 10.5 13.5 13.5"
        stroke="var(--md-sys-color-on-surface-variant)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M9.06 11.9a4 4 0 0 0-5.06 5.06c.42 1.25-.25 2.54-1.5 3.04 1.8.8 4.4.8 6.4-.8 1.54-1.23 2.02-3.44.94-5.12l-.78-2.18Z"
        fill="var(--md-sys-color-primary)"
        fillOpacity="0.48"
        stroke="var(--md-sys-color-primary)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Triggers a silky radial circular reveal starting from the clicked button's
 * exact (x, y) coordinates using the View Transitions API (with graceful fallback).
 */
function runRadialThemeTransition(
  e: React.MouseEvent<HTMLButtonElement>,
  applyChange: () => void
) {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const doc = document as DocumentWithVT;

  if (prefersReduced || !doc.startViewTransition) {
    applyChange();
    return;
  }

  const rect = e.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  // Cancel any in-flight transition so rapid spam-clicking never stalls or locks
  try {
    activeViewTransition?.skipTransition?.();
  } catch {
    // Ignore if already finished
  }

  const transition = doc.startViewTransition(() => {
    applyChange();
  });
  activeViewTransition = transition;

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 520,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(() => {});

  transition.finished?.finally(() => {
    if (activeViewTransition === transition) {
      activeViewTransition = null;
    }
  });
}

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { seed, setSeed, bgEffect, cycleBgEffect } = useMaterialSeed();
  const [mounted, setMounted] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const controlsRef = useRef<HTMLDivElement | null>(null);
  const brushBtnRef = useRef<HTMLButtonElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close the studio tray when clicking outside, pressing Escape, or opening ⌘K
  useEffect(() => {
    if (!studioOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (controlsRef.current && !controlsRef.current.contains(e.target as Node)) {
        setStudioOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setStudioOpen(false);
        brushBtnRef.current?.focus();
      }
    };
    const onOpenCommand = () => setStudioOpen(false);

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("gdg-open-command", onOpenCommand);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("gdg-open-command", onOpenCommand);
    };
  }, [studioOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new Event("gdg-open-command"));
  };

  const handleToggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    runRadialThemeTransition(e, () => setTheme(next));
  };

  const handleSelectSeed = (
    e: React.MouseEvent<HTMLButtonElement>,
    nextSeed: GdgAccent
  ) => {
    if (nextSeed === seed) return;
    runRadialThemeTransition(e, () => setSeed(nextSeed));
  };

  const BgIcon = BG_LABELS[bgEffect].icon;
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-m3-primary"
      />

      <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-3">
          {/* Official GDG Logo Placeholder with brand clear-space */}
          <Link
            href="/"
            aria-label="GDG on Campus RV College of Engineering — Home"
            className="m3-floating-bar m3-state-layer inline-flex shrink-0 items-center gap-2.5 rounded-full px-3.5 py-2 transition-[transform,border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.97] sm:gap-3 sm:px-4"
          >
            {/*
              BRAND ASSET SLOT: Replace this neutral placeholder with the
              official GDG on Campus SVG lockup provided by organizers.
              Keep generous clear space; never redraw, stretch, or recolour it.
            */}
            <span
              aria-hidden="true"
              className="flex items-center gap-1 rounded-full bg-m3-surface-lowest px-2 py-1"
              title="Official GDG logo placeholder"
            >
              <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
              <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBC04]" />
              <span className="h-2 w-2 rounded-full bg-[#34A853]" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-xs font-bold tracking-tight text-m3-on-surface sm:text-sm">
                GDG on Campus
              </span>
              <span className="mt-0.5 hidden font-mono text-[10px] font-medium text-m3-on-surface-variant sm:block">
                RVCE · Bengaluru
              </span>
            </span>
          </Link>

          {/* Desktop Nav — anchored at exact viewport center so it NEVER shifts or jitters */}
          <nav
            aria-label="Primary navigation"
            className="m3-floating-bar hidden items-center gap-1 rounded-full p-1.5 md:absolute md:left-1/2 md:flex md:-translate-x-1/2"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200",
                    active
                      ? "text-m3-on-secondary-container"
                      : "text-m3-on-surface-variant hover:text-m3-on-surface"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="m3-nav-indicator"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-m3-secondary-container"
                    />
                  )}
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Anchored container — zero layout shift, inline on desktop, clean drop-tray on mobile */}
          <div
            ref={controlsRef}
            className="relative flex shrink-0 items-center gap-1.5 sm:gap-2"
          >
            {/* ⌘K Quick Jump (always anchored cleanly next to Paintbrush on desktop) */}
            <button
              type="button"
              onClick={openCommandPalette}
              aria-hidden={studioOpen || undefined}
              tabIndex={studioOpen ? -1 : undefined}
              aria-label="Open quick command palette (Ctrl+K or Command+K)"
              title="Quick Jump (⌘K)"
              className={cn(
                "m3-floating-bar m3-state-layer hidden h-10 shrink-0 items-center gap-1.5 rounded-full px-3 font-mono text-[11px] font-bold text-m3-on-surface transition-[opacity,transform,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-m3-primary active:scale-95 sm:inline-flex",
                studioOpen && "md:pointer-events-none md:opacity-0"
              )}
            >
              <Command className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
              <span>K</span>
            </button>

            {/* Single Duotone Paintbrush Trigger — stays open until re-clicked or tap outside */}
            <button
              ref={brushBtnRef}
              type="button"
              onClick={() => setStudioOpen((v) => !v)}
              aria-expanded={studioOpen}
              aria-label={
                studioOpen
                  ? "Close appearance controls"
                  : "Open appearance controls (background, colour seed, theme)"
              }
              title={studioOpen ? "Close appearance controls" : "Customize theme & canvas"}
              className={cn(
                "group m3-floating-bar m3-state-layer relative z-10 inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-bold text-m3-on-surface transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-m3-primary active:scale-95",
                studioOpen && "w-10 px-0 border-m3-primary"
              )}
            >
              {studioOpen ? (
                <X
                  className="h-4 w-4 text-m3-primary transition-transform duration-200 group-hover:rotate-90"
                  aria-hidden="true"
                />
              ) : (
                <>
                  <DuotoneBrushIcon />
                  <span className="h-2 w-2 rounded-full bg-m3-primary" />
                </>
              )}
            </button>

            {/*
              Revealed 3 Separate Floating Pills:
              - Desktop (md+): inline on the exact same row (right-to-left beside the close button, zero nav shift!)
              - Mobile (< md): clean drop-tray right below the button so it never clips off-screen!
            */}
            <AnimatePresence>
              {studioOpen && (
                <motion.div
                  key="studio-pills-tray"
                  role="region"
                  aria-label="Theme and background controls"
                  initial={{ opacity: 0, x: 14, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 14, scale: 0.96, pointerEvents: "none" }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 top-[calc(100%+10px)] z-50 flex items-center gap-1.5 md:right-12 md:top-0 md:gap-2"
                >
                  {/* 1. Separate Background Mode Pill */}
                  <button
                    type="button"
                    onClick={cycleBgEffect}
                    aria-label={`Interactive background: ${BG_LABELS[bgEffect].label}. Click to switch.`}
                    title={`Background: ${BG_LABELS[bgEffect].label} (click to switch)`}
                    className="m3-floating-bar m3-state-layer inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-bold text-m3-on-surface shadow-lg transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-m3-primary active:scale-95"
                  >
                    <BgIcon className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
                    <span>{BG_LABELS[bgEffect].label}</span>
                  </button>

                  {/* 2. Separate 4-Seed Google Dynamic Color Pill (no layoutId inside exiting tree) */}
                  <div
                    role="group"
                    aria-label="Material You Dynamic Color Seed"
                    className="m3-floating-bar flex h-10 shrink-0 items-center gap-1.5 rounded-full px-2.5 shadow-lg"
                  >
                    {SEEDS.map((item) => {
                      const selected = seed === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={(e) => handleSelectSeed(e, item.id)}
                          aria-label={`Switch to ${item.label} palette`}
                          aria-pressed={selected}
                          title={item.label}
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 active:scale-90 sm:h-[22px] sm:w-[22px]",
                            selected &&
                              "ring-2 ring-m3-on-surface ring-offset-2 ring-offset-m3-surface-high"
                          )}
                          style={{ backgroundColor: item.hex }}
                        >
                          {selected && (
                            <Check
                              className={cn(
                                "h-2.5 w-2.5 stroke-[3.2]",
                                item.id === "yellow" ? "text-[#1F1B13]" : "text-white"
                              )}
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* 3. Separate Light / Dark Theme Pill */}
                  <button
                    type="button"
                    onClick={handleToggleTheme}
                    aria-label={
                      mounted
                        ? `Switch to ${isDark ? "light" : "dark"} theme`
                        : "Toggle colour theme"
                    }
                    title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    className="m3-floating-bar m3-state-layer inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-m3-on-surface shadow-lg transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-m3-primary active:scale-95"
                  >
                    {isDark ? (
                      <Sun className="h-4 w-4 text-m3-primary" aria-hidden="true" />
                    ) : (
                      <Moon className="h-4 w-4 text-m3-primary" aria-hidden="true" />
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Mobile Material 3 Expressive Floating Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 -translate-x-1/2 md:hidden"
      >
        <div className="m3-floating-bar flex items-center gap-1 rounded-full p-1.5 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={`mobile-${item.href}`}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors",
                  active
                    ? "text-m3-on-secondary-container"
                    : "text-m3-on-surface-variant"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="m3-mobile-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-m3-secondary-container"
                  />
                )}
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
