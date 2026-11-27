"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Home,
  CalendarDays,
  Users,
  Sun,
  Moon,
  Palette,
  Sparkles,
  ArrowRight,
  X,
} from "lucide-react";
import { EVENTS } from "@/data/events";
import {
  useMaterialSeed,
  type BgEffectMode,
} from "@/components/layout/theme-provider";
import { cn, type GdgAccent } from "@/lib/utils";

interface CommandItem {
  id: string;
  group: "Pages" | "Events" | "Theme & Canvas";
  label: string;
  hint?: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

const GROUPS: CommandItem["group"][] = ["Pages", "Events", "Theme & Canvas"];

/**
 * Material 3 Expressive Command Palette (⌘K / Ctrl+K) with full keyboard navigation
 * (ArrowUp / ArrowDown / Home / End / Enter / Escape) synced with hover selection.
 */
export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { setSeed, setBgEffect } = useMaterialSeed();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("gdg-open-command", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("gdg-open-command", onOpenEvent);
    };
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const go = (path: string) => {
      setOpen(false);
      setQuery("");
      router.push(path);
    };

    const pickSeed = (seed: GdgAccent) => {
      setSeed(seed);
      setOpen(false);
    };

    const pickBg = (mode: BgEffectMode) => {
      setBgEffect(mode);
      setOpen(false);
    };

    return [
      { id: "nav-home", group: "Pages", label: "Go to Home", hint: "/", icon: Home, action: () => go("/") },
      { id: "nav-events", group: "Pages", label: "Browse All Events", hint: "/events", icon: CalendarDays, action: () => go("/events") },
      { id: "nav-team", group: "Pages", label: "Meet the Team", hint: "/team", icon: Users, action: () => go("/team") },
      ...EVENTS.map((ev) => ({
        id: `ev-${ev.slug}`,
        group: "Events" as const,
        label: ev.title,
        hint: `${ev.dateLabel} · ${ev.track}`,
        icon: CalendarDays,
        action: () => go(`/events/${ev.slug}`),
      })),
      {
        id: "theme-toggle",
        group: "Theme & Canvas",
        label: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Mode`,
        icon: resolvedTheme === "dark" ? Sun : Moon,
        action: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          setOpen(false);
        },
      },
      { id: "seed-blue", group: "Theme & Canvas", label: "Material You Seed: Google Blue", icon: Palette, action: () => pickSeed("blue") },
      { id: "seed-green", group: "Theme & Canvas", label: "Material You Seed: Google Green", icon: Palette, action: () => pickSeed("green") },
      { id: "seed-yellow", group: "Theme & Canvas", label: "Material You Seed: Google Yellow", icon: Palette, action: () => pickSeed("yellow") },
      { id: "seed-red", group: "Theme & Canvas", label: "Material You Seed: Google Red", icon: Palette, action: () => pickSeed("red") },
      { id: "bg-dots", group: "Theme & Canvas", label: "Canvas Background: Fractal Dots", icon: Sparkles, action: () => pickBg("dots") },
      { id: "bg-topo", group: "Theme & Canvas", label: "Canvas Background: Topographic Contour", icon: Sparkles, action: () => pickBg("topo") },
      { id: "bg-field", group: "Theme & Canvas", label: "Canvas Background: Kinetic Vector Field", icon: Sparkles, action: () => pickBg("field") },
      { id: "bg-waves", group: "Theme & Canvas", label: "Canvas Background: Topographic Waves", icon: Sparkles, action: () => pickBg("waves") },
    ];
  }, [router, resolvedTheme, setTheme, setSeed, setBgEffect]);

  const orderedItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matching = !q
      ? items
      : items.filter(
          (i) =>
            i.label.toLowerCase().includes(q) ||
            (i.hint && i.hint.toLowerCase().includes(q)) ||
            i.group.toLowerCase().includes(q)
        );
    return GROUPS.flatMap((group) => matching.filter((i) => i.group === group));
  }, [items, query]);

  // Reset active highlight to top match whenever the dialog opens or query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [open, query]);

  // Keep active command item scrolled into view during arrow navigation
  useEffect(() => {
    if (!open || orderedItems.length === 0) return;
    itemRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex, orderedItems.length]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (orderedItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % orderedItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + orderedItems.length) % orderedItems.length
      );
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(orderedItems.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      orderedItems[activeIndex]?.action();
    }
  };

  const activeItem = orderedItems[activeIndex];
  const indexMap = new Map(orderedItems.map((item, idx) => [item.id, idx]));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          style={{ zIndex: 950 }}
          className="fixed inset-0 flex items-start justify-center bg-black/55 px-4 pt-[11vh] backdrop-blur-[4px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="m3-glass-modal w-full max-w-xl overflow-hidden rounded-[28px] border border-m3-outline-variant text-m3-on-surface shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-3 border-b border-m3-outline-variant px-5 py-4">
              <Search className="h-4 w-4 text-m3-primary" aria-hidden="true" />
              <input
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls="command-palette-list"
                aria-activedescendant={
                  activeItem ? `cmd-opt-${activeItem.id}` : undefined
                }
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to an event, page, colour seed, or background..."
                className="w-full bg-transparent text-sm font-medium text-m3-on-surface placeholder:text-m3-on-surface-variant focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-m3-surface-container text-m3-on-surface-variant hover:text-m3-on-surface"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              id="command-palette-list"
              role="listbox"
              aria-label="Available commands"
              className="m3-thin-scroll max-h-[52vh] overflow-y-auto p-3"
            >
              {orderedItems.length === 0 ? (
                <p className="py-10 text-center text-sm text-m3-on-surface-variant">
                  No matching commands or sessions.
                </p>
              ) : (
                GROUPS.map((group) => {
                  const groupItems = orderedItems.filter(
                    (i) => i.group === group
                  );
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-3 last:mb-0">
                      <p className="px-3 pb-1.5 pt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-m3-on-surface-variant">
                        {group}
                      </p>
                      <ul className="space-y-1">
                        {groupItems.map((item) => {
                          const Icon = item.icon;
                          const flatIdx = indexMap.get(item.id) ?? 0;
                          const isSelected = flatIdx === activeIndex;
                          return (
                            <li key={item.id}>
                              <button
                                ref={(el) => {
                                  itemRefs.current[flatIdx] = el;
                                }}
                                id={`cmd-opt-${item.id}`}
                                role="option"
                                aria-selected={isSelected}
                                type="button"
                                onMouseEnter={() => setActiveIndex(flatIdx)}
                                onClick={item.action}
                                className={cn(
                                  "m3-state-layer flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-semibold transition-colors",
                                  isSelected
                                    ? "bg-m3-secondary-container text-m3-on-secondary-container"
                                    : "text-m3-on-surface hover:bg-m3-secondary-container hover:text-m3-on-secondary-container"
                                )}
                              >
                                <span className="flex min-w-0 items-center gap-3">
                                  <Icon
                                    className="h-4 w-4 shrink-0 text-m3-primary"
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{item.label}</span>
                                </span>
                                {item.hint ? (
                                  <span className="shrink-0 font-mono text-[11px] opacity-70">
                                    {item.hint}
                                  </span>
                                ) : (
                                  <ArrowRight
                                    className="h-3.5 w-3.5 shrink-0 opacity-60"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>

            {/* Minimal Keyboard Hint Footer */}
            <div className="flex items-center justify-between border-t border-m3-outline-variant px-5 py-2.5 font-mono text-[10px] font-semibold text-m3-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4285F4]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#FBBC04]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#34A853]" />
                <span className="ml-1 uppercase tracking-wider">Quick Jump</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="hidden sm:inline">↑↓ navigate · ↵ open ·</span>
                <kbd className="rounded-md border border-m3-outline-variant bg-m3-surface-lowest px-1.5 py-0.5 text-[10px]">
                  ESC
                </kbd>
                <span>to close</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
