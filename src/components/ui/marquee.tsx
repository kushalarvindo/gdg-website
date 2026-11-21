"use client";

import React from "react";
import { M3CloverMark } from "@/components/ui/m3-shapes";

const ITEMS = [
  { label: "Gemini API & Agents", color: "#FBBC04" },
  { label: "Next.js & TypeScript", color: "#4285F4" },
  { label: "Jetpack Compose", color: "#34A853" },
  { label: "Cloud Run & GKE", color: "#4285F4" },
  { label: "Material 3 Expressive", color: "#EA4335" },
  { label: "Open Source Nights", color: "#34A853" },
  { label: "Weekend Study Jams", color: "#FBBC04" },
  { label: "RVCE Campus Builders", color: "#EA4335" },
];

/**
 * Inspired by 21st.dev Marquee (designali-in):
 * Sleek, pause-on-hover Material 3 tonal ticker ribbon separating hero and content.
 */
export function CommunityMarquee() {
  return (
    <section
      aria-label="GDG RVCE focus areas"
      className="mx-auto max-w-6xl px-4 py-4 sm:px-6"
    >
      <style>{`
        @keyframes gdgMarqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .gdg-marquee-track {
          display: flex;
          width: max-content;
          animation: gdgMarqueeScroll 32s linear infinite;
        }
        .gdg-marquee-wrap:hover .gdg-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .gdg-marquee-track {
            animation: none;
          }
        }
      `}</style>

      <div
        className="gdg-marquee-wrap m3-glass-card relative overflow-hidden rounded-full border border-m3-outline-variant py-3"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="gdg-marquee-track items-center gap-8">
          {[...ITEMS, ...ITEMS].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex shrink-0 items-center gap-3 font-mono text-xs font-bold uppercase tracking-wider text-m3-on-surface-variant"
            >
              <M3CloverMark
                className="h-3.5 w-3.5 shrink-0"
                // inline style for exact Google brand accent dot
              />
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="text-m3-on-surface">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
