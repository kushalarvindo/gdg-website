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
import {
  HoverPreviewTrigger,
  type HoverPreviewMeta,
} from "@/components/ui/hover-preview";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "gdg-chapter": Globe,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  youtube: Youtube,
};

const DOCK_PREVIEWS: Record<string, HoverPreviewMeta> = {
  "gdg-chapter": {
    title: "GDG Chapter Portal",
    subtitle: "Open event listings, chapter updates, and announcements on gdg.community.dev.",
    badge: "Official Portal",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=840&q=75",
  },
  github: {
    title: "GDG RVCE GitHub",
    subtitle: "Fork workshop starter repos, Gemini templates, and student open-source builds.",
    badge: "@gdg-rvce",
    image:
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=840&q=75",
  },
  linkedin: {
    title: "GDG on Campus RVCE",
    subtitle: "Connect with chapter leads, speakers, and campus build showcases.",
    badge: "LinkedIn",
    image:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=840&q=75",
  },
  instagram: {
    title: "GDG RVCE Instagram",
    subtitle: "Behind-the-scenes reels, event recaps, and campus study jam moments.",
    badge: "@gdg.rvce",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=840&q=75",
  },
  youtube: {
    title: "Session Recordings",
    subtitle: "Rewatch technical walkthroughs, DevSprint clinics, and lightning demos.",
    badge: "YouTube",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=840&q=75",
  },
};

/**
 * Pure Material 3 Expressive Floating Dock for community links
 * with frosted-glass HoverPreviewTrigger cards on desktop hover.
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
        const preview = DOCK_PREVIEWS[item.id] ?? {
          title: item.label,
          subtitle: item.handle,
          image:
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=840&q=75",
        };

        return (
          <HoverPreviewTrigger key={item.id} preview={preview} underline={false}>
            <motion.a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              className="m3-state-layer group flex items-center gap-2.5 rounded-full bg-m3-surface-lowest px-4 py-2.5 text-sm font-medium text-m3-on-surface transition-[border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rounded-[18px]"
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
                className="h-3.5 w-3.5 text-m3-on-surface-variant transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-m3-on-surface"
                aria-hidden="true"
              />
            </motion.a>
          </HoverPreviewTrigger>
        );
      })}
    </div>
  );
}
