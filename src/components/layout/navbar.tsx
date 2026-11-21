"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, useScroll, useSpring } from "motion/react";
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

type DocumentWithVT = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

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

  const transition = doc.startViewTransition(() => {
    applyChange();
  });

  transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 560,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  });
}

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { seed, setSeed, bgEffect, cycleBgEffect } = useMaterialSeed();
  const [mounted, setMounted] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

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

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-m3-primary"
      />

      <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-3">
          {/* Official GDG Logo Placeholder with brand clear-space */}
          <Link
            href="/"
            aria-label="GDG on Campus RV College of Engineering — Home"
            className="m3-floating-bar m3-state-layer inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 transition-transform duration-200 active:scale-[0.98] sm:gap-3 sm:px-4"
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

          {/* Desktop Material 3 Expressive Floating Navigation Bar */}
          <nav
            aria-label="Primary navigation"
            className="m3-floating-bar hidden items-center gap-1 rounded-full p-1.5 md:flex"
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
                    "relative inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors",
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

          {/* Right Controls: ⌘K + BG Cycler + Material You Seeds + Radial Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open quick command palette (Ctrl+K or Command+K)"
              title="Quick Jump (⌘K)"
              className="m3-floating-bar m3-state-layer hidden h-10 items-center gap-1.5 rounded-full px-3 font-mono text-[11px] font-bold text-m3-on-surface transition-transform active:scale-95 sm:inline-flex"
            >
              <Command className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={cycleBgEffect}
              aria-label={`Interactive background: ${BG_LABELS[bgEffect].label}. Click to switch.`}
              title={`Background: ${BG_LABELS[bgEffect].label} (click to switch)`}
              className="m3-floating-bar m3-state-layer inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-bold text-m3-on-surface transition-transform active:scale-95"
            >
              <BgIcon className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
              <span className="hidden lg:inline">{BG_LABELS[bgEffect].label}</span>
            </button>

            <div
              role="group"
              aria-label="Material You Dynamic Color Seed"
              className="m3-floating-bar flex items-center gap-1 rounded-full px-2 py-1.5 sm:gap-1.5 sm:px-2.5"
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
                      "flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95 sm:h-6 sm:w-6",
                      selected &&
                        "ring-2 ring-m3-on-surface ring-offset-2 ring-offset-m3-surface-high"
                    )}
                    style={{ backgroundColor: item.hex }}
                  >
                    {selected && (
                      <Check
                        className={cn(
                          "h-3 w-3 stroke-[3]",
                          item.id === "yellow" ? "text-[#1F1B13]" : "text-white"
                        )}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={
                mounted
                  ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`
                  : "Toggle colour theme"
              }
              className="m3-floating-bar m3-state-layer inline-flex h-10 w-10 items-center justify-center rounded-full text-m3-on-surface transition-transform active:scale-95"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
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
