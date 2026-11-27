"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Calendar,
  Clock,
  MapPin,
  ArrowUpRight,
  Download,
  CheckCircle2,
  Mic2,
  Sparkles,
} from "lucide-react";
import type { GdgEvent } from "@/data/events";
import { downloadEventIcs } from "@/lib/ics";
import { ResilientImage } from "@/components/ui/resilient-image";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

interface EventQuickPeekProps {
  event: GdgEvent | null;
  onClose: () => void;
}

/**
 * Spring-animated Quick Peek Sheet rendered via React Portal into document.body:
 * - Escapes <main>'s stacking context so it always floats cleanly above Navbar & Footer.
 * - Bottom sheet on mobile (< sm) and full-height right drawer on desktop (sm+).
 */
export function EventQuickPeek({ event, onClose }: EventQuickPeekProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [event, onClose]);

  if (!mounted) return null;

  const tone = event ? M3_TRACK_TONES[event.accent] : null;

  return createPortal(
    <AnimatePresence>
      {event && tone && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 950 }}
          className="flex items-end justify-end sm:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-peek-title"
        >
          {/* Full-viewport dimmed backdrop above Navbar & Footer */}
          <motion.button
            type="button"
            aria-label="Close session preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-[3px]"
          />

          {/* Drawer / Bottom Sheet */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="relative z-10 flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[32px] border-t border-m3-outline-variant m3-glass-drawer text-m3-on-surface shadow-2xl sm:h-dvh sm:max-h-dvh sm:max-w-lg sm:rounded-l-[32px] sm:rounded-tr-none sm:border-l sm:border-t-0"
          >
            {/* Mobile Drag Handle */}
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-m3-outline-variant sm:hidden"
            />

            {/* Header Image + Close */}
            <div className="relative h-44 shrink-0 overflow-hidden bg-m3-surface-highest sm:h-48">
              <ResilientImage
                decoding="async"
                src={event.image}
                alt={event.imageAlt}
                fallbackLabel={event.code}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold",
                    tone.chip
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
                  {event.track}
                </span>
                <span className="rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-bold text-[#111827]">
                  {event.series}
                </span>
                <span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
                  {event.level} · {event.duration}
                </span>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="m3-thin-scroll flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-m3-primary">
                  {event.code} ·{" "}
                  {event.status === "upcoming"
                    ? "Upcoming Session"
                    : "Past Archive"}
                </p>
                <h2
                  id="quick-peek-title"
                  className="mt-1 text-2xl font-extrabold tracking-tight text-m3-on-surface"
                >
                  {event.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-m3-on-surface-variant">
                  {event.description}
                </p>
              </div>

              {/* Compact Logistics Grid */}
              <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-m3-outline-variant bg-m3-surface-low p-4 font-mono text-xs text-m3-on-surface-variant sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Calendar
                    className="h-3.5 w-3.5 shrink-0 text-m3-primary"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-m3-on-surface">
                    {event.dateLabel}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock
                    className="h-3.5 w-3.5 shrink-0 text-m3-primary"
                    aria-hidden="true"
                  />
                  <span>{event.timeLabel}</span>
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-m3-primary"
                    aria-hidden="true"
                  />
                  <span className="truncate">{event.venue}</span>
                </div>
              </div>

              {/* Agenda Preview */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-m3-on-surface-variant">
                  <Sparkles
                    className="h-3.5 w-3.5 text-m3-primary"
                    aria-hidden="true"
                  />
                  Agenda Snapshot
                </h3>
                <ol className="mt-3 space-y-2.5">
                  {event.agenda.map((slot) => {
                    const slotTone = M3_TRACK_TONES[slot.accent];
                    return (
                      <li
                        key={`${slot.time}-${slot.title}`}
                        className="flex items-start gap-3 rounded-2xl border border-m3-outline-variant bg-m3-surface-low p-3.5"
                      >
                        <span
                          className={cn(
                            "mt-1 h-2 w-2 shrink-0 rounded-full",
                            slotTone.dot
                          )}
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-m3-primary">
                              {slot.time}
                            </span>
                            <span className="text-sm font-bold text-m3-on-surface">
                              {slot.title}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-m3-on-surface-variant">
                            {slot.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Facilitators */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-m3-on-surface-variant">
                  <Mic2
                    className="h-3.5 w-3.5 text-m3-primary"
                    aria-hidden="true"
                  />
                  Session Facilitators
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {event.speakers.map((sp) => {
                    const spTone = M3_TRACK_TONES[sp.accent];
                    return (
                      <div
                        key={sp.name}
                        className="inline-flex items-center gap-2.5 rounded-2xl border border-m3-outline-variant bg-m3-surface-low px-3 py-2"
                      >
                        <span
                          className={cn(
                            "flex h-7 w-7 items-center justify-center rounded-xl font-mono text-[11px] font-extrabold",
                            spTone.chip
                          )}
                        >
                          {sp.initials}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-m3-on-surface">
                            {sp.name}
                          </p>
                          <p className="text-[11px] text-m3-on-surface-variant">
                            {sp.role}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Key Takeaways */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-m3-on-surface-variant">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-m3-primary"
                    aria-hidden="true"
                  />
                  Highlights
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-m3-on-surface-variant">
                  {event.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-m3-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Footer Actions */}
            <div className="flex shrink-0 flex-wrap items-center gap-2.5 border-t border-m3-outline-variant bg-m3-surface-low px-5 py-4 sm:px-7">
              <Link
                href={`/events/${event.slug}`}
                onClick={onClose}
                className="m3-state-layer inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-m3-primary px-5 py-3 text-xs font-bold text-m3-on-primary transition-[border-radius] duration-200 hover:rounded-[14px]"
              >
                <span>Open Full Session Page</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {event.status === "upcoming" && (
                <button
                  type="button"
                  onClick={() => downloadEventIcs(event)}
                  className="m3-state-layer inline-flex items-center justify-center gap-1.5 rounded-full border border-m3-outline-variant bg-m3-surface-lowest px-4 py-3 text-xs font-bold text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[14px]"
                >
                  <Download
                    className="h-3.5 w-3.5 text-m3-primary"
                    aria-hidden="true"
                  />
                  <span>.ics</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
