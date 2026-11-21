"use client";

import React, { useState } from "react";
import { Copy, Check, Ticket } from "lucide-react";
import type { GdgEvent } from "@/data/events";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

interface EventPassCardProps {
  event: GdgEvent;
}

/**
 * Bespoke Material 3 Expressive Campus Event Pass Stub — pure static UI craft
 * with scalloped ticket notches, geometric barcode, and one-click link copy.
 */
export function EventPassCard({ event }: EventPassCardProps) {
  const [copied, setCopied] = useState(false);
  const tone = M3_TRACK_TONES[event.accent];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="m3-glass-card relative overflow-hidden rounded-[28px] border border-m3-outline-variant p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-m3-primary">
          <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
          Campus Pass
        </span>
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold",
            tone.chip
          )}
        >
          {event.code}
        </span>
      </div>

      <p className="mt-3 text-base font-extrabold leading-snug text-m3-on-surface">
        {event.title}
      </p>
      <p className="mt-1 font-mono text-xs text-m3-on-surface-variant">
        {event.dateLabel} · {event.venue}
      </p>

      {/* Perforated ticket divider with side cutouts */}
      <div className="relative my-5 flex items-center" aria-hidden="true">
        <span className="absolute -left-9 h-6 w-6 rounded-full border border-m3-outline-variant bg-m3-surface" />
        <div className="w-full border-t border-dashed border-m3-outline-variant" />
        <span className="absolute -right-9 h-6 w-6 rounded-full border border-m3-outline-variant bg-m3-surface" />
      </div>

      <div className="flex items-center justify-between gap-4">
        {/* Clean decorative SVG barcode */}
        <svg
          viewBox="0 0 120 28"
          aria-hidden="true"
          className="h-7 w-28 fill-m3-on-surface opacity-70"
        >
          {[0, 5, 8, 14, 18, 25, 29, 34, 41, 45, 52, 57, 62, 70, 74, 80, 87, 92, 98, 106, 112].map(
            (x, i) => (
              <rect
                key={x}
                x={x}
                y="0"
                width={i % 3 === 0 ? 3.5 : 1.8}
                height="28"
                rx="0.8"
              />
            )
          )}
        </svg>

        <button
          type="button"
          onClick={copyLink}
          className="m3-state-layer inline-flex items-center gap-1.5 rounded-full bg-m3-secondary-container px-4 py-2 font-mono text-[11px] font-bold text-m3-on-secondary-container transition-[border-radius] duration-200 hover:rounded-[14px]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#34A853]" aria-hidden="true" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
