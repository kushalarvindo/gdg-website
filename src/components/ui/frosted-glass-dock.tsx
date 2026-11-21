"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Globe,
  Github,
  Linkedin,
  Instagram,
  Youtube,
  ArrowUpRight,
} from "lucide-react";
import { COMMUNITY_LINKS } from "@/data/community";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "gdg-chapter": Globe,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  youtube: Youtube,
};

/**
 * Pure Material 3 Expressive Floating Dock for community links.
 * Solid surface-container-high bar with tactile M3 tonal chips and spring lift.
 */
export function FrostedGlassDock() {
  return (
    <div
      aria-label="GDG RVCE community links"
      className="m3-glass-card inline-flex flex-wrap items-center justify-center gap-2 rounded-[32px] border border-m3-outline-variant p-2.5 sm:rounded-full"
    >
      {COMMUNITY_LINKS.map((item) => {
        const Icon = ICON_MAP[item.id] ?? Globe;
        const tone = M3_TRACK_TONES[item.accent];

        return (
          <motion.a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="m3-state-layer group flex items-center gap-2.5 rounded-full bg-m3-surface-lowest px-4 py-2.5 text-sm font-medium text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[18px]"
          >
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full",
                tone.chip
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col text-left leading-tight">
              <span className="text-xs font-bold text-m3-on-surface">
                {item.label}
              </span>
              <span className="hidden font-mono text-[10px] text-m3-on-surface-variant sm:inline">
                {item.handle}
              </span>
            </span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-m3-on-surface-variant transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-m3-on-surface"
              aria-hidden="true"
            />
          </motion.a>
        );
      })}
    </div>
  );
}
