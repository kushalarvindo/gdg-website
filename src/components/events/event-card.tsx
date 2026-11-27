"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowUpRight, Eye } from "lucide-react";
import type { GdgEvent } from "@/data/events";
import { SpotlightCard } from "@/components/ui/spotlight";
import { TextScramble } from "@/components/ui/text-scramble";
import { ResilientImage } from "@/components/ui/resilient-image";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

interface EventCardProps {
  event: GdgEvent;
  onQuickPeek?: (event: GdgEvent) => void;
}

export function splitDateBadge(dateLabel: string): {
  day: string;
  month: string;
  year: string;
} {
  const parts = dateLabel.split(" ");
  return {
    day: parts[0] ?? dateLabel,
    month: (parts[1] ?? "").toUpperCase(),
    year: parts[2] ?? "",
  };
}

export function EventCard({ event, onQuickPeek }: EventCardProps) {
  const tone = M3_TRACK_TONES[event.accent];
  const { day, month } = splitDateBadge(event.dateLabel);

  return (
    <SpotlightCard className="m3-glass-card group flex h-full flex-col justify-between rounded-[28px] border border-m3-outline-variant transition-[border-radius,border-color,transform] duration-300 hover:-translate-y-1 hover:rounded-[20px] hover:border-m3-primary">
      {/* Main clickable card body */}
      <Link href={`/events/${event.slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-m3-surface-highest">
          <ResilientImage
            decoding="async"
            src={event.image}
            alt={event.imageAlt}
            loading="lazy"
            fallbackLabel={event.track}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-1.5">
            <span
              className={cn(
                "rounded-full px-3 py-1 font-mono text-[11px] font-bold shadow-sm",
                event.status === "upcoming"
                  ? "bg-m3-primary text-m3-on-primary"
                  : "border border-white/15 bg-black/65 text-white backdrop-blur-md"
              )}
            >
              {event.status === "upcoming" ? "Upcoming" : "Past"}
            </span>
            <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[11px] font-semibold text-white shadow-sm backdrop-blur-md">
              {event.format}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="absolute right-3.5 top-3.5 flex h-12 w-12 flex-col items-center justify-center rounded-2xl border border-white/15 bg-black/65 text-white shadow-sm backdrop-blur-md"
          >
            <span className="font-mono text-sm font-extrabold leading-none">
              {day}
            </span>
            <span className="mt-0.5 font-mono text-[9px] font-bold tracking-wider text-[#8AB4F8]">
              {month}
            </span>
          </div>

          {/* Series Ribbon Pill on Image Bottom-Left */}
          <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5">
            <span className="rounded-full bg-black/60 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wide text-white backdrop-blur-sm">
              {event.series}
            </span>
            <span className="rounded-full bg-black/45 px-2 py-0.5 font-mono text-[10px] font-medium text-white/90 backdrop-blur-sm">
              {event.duration}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col space-y-2.5 p-4 sm:space-y-3 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold",
                tone.chip
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
              {event.track}
            </span>
            <span className="font-mono text-[11px] font-medium text-m3-on-surface-variant">
              {event.level}
            </span>
          </div>

          <h3 className="line-clamp-2 text-lg font-extrabold leading-snug tracking-tight text-m3-on-surface transition-colors group-hover:text-m3-primary sm:text-xl">
            <TextScramble trigger="view" durationMs={440}>{event.title}</TextScramble>
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-m3-on-surface-variant">
            {event.tagline}
          </p>

          {/* Micro Tech Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-m3-outline-variant bg-m3-surface-lowest px-2 py-0.5 font-mono text-[10px] font-semibold text-m3-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* Clean In-Flow Footer: Logistics + Action Row (Zero overlap ever) */}
      <div className="mt-auto space-y-3 border-t border-m3-outline-variant px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="space-y-1.5 font-mono text-xs text-m3-on-surface-variant">
          <div className="flex items-center gap-2">
            <Calendar
              className="h-3.5 w-3.5 shrink-0 text-m3-primary"
              aria-hidden="true"
            />
            <span className="shrink-0">{event.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{event.timeLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          {onQuickPeek ? (
            <button
              type="button"
              onClick={() => onQuickPeek(event)}
              aria-label={`Quick peek agenda for ${event.title}`}
              className="m3-state-layer inline-flex items-center gap-1.5 rounded-full border border-m3-outline-variant bg-m3-surface-lowest px-3 py-1.5 font-mono text-[11px] font-bold text-m3-on-surface transition-[border-radius,border-color] duration-200 hover:rounded-[12px] hover:border-m3-primary"
            >
              <Eye className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
              <span>Quick Peek</span>
            </button>
          ) : (
            <span className="font-mono text-[11px] text-m3-on-surface-variant">
              {event.code}
            </span>
          )}

          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1 rounded-full bg-m3-secondary-container px-3.5 py-1.5 text-xs font-bold text-m3-on-secondary-container transition-[border-radius] duration-200 hover:rounded-[12px]"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </SpotlightCard>
  );
}

export function EventListRow({ event, onQuickPeek }: EventCardProps) {
  const tone = M3_TRACK_TONES[event.accent];
  const { day, month } = splitDateBadge(event.dateLabel);

  return (
    <SpotlightCard className="m3-glass-card rounded-[26px] border border-m3-outline-variant transition-[border-radius,border-color,transform] duration-200 hover:-translate-y-0.5 hover:rounded-[18px] hover:border-m3-primary">
      <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <Link
          href={`/events/${event.slug}`}
          className="group flex flex-1 items-start gap-4 sm:items-center"
        >
          <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-m3-surface-lowest text-m3-on-surface">
            <span className="font-mono text-base font-extrabold leading-none">
              {day}
            </span>
            <span className="mt-1 font-mono text-[10px] font-bold tracking-wider text-m3-primary">
              {month}
            </span>
          </div>

          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold",
                  tone.chip
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
                {event.track}
              </span>
              <span className="rounded-full bg-m3-surface-lowest px-2.5 py-0.5 font-mono text-[10px] font-bold text-m3-on-surface">
                {event.series}
              </span>
              <span className="rounded-full bg-m3-surface-lowest px-2.5 py-0.5 font-mono text-[10px] font-semibold text-m3-on-surface-variant">
                {event.format} · {event.duration}
              </span>
              <span className="font-mono text-[10px] text-m3-on-surface-variant">
                {event.status === "upcoming" ? "Upcoming" : "Past Session"}
              </span>
            </div>

            <h3 className="text-base font-extrabold tracking-tight text-m3-on-surface transition-colors group-hover:text-m3-primary sm:text-lg">
              <TextScramble trigger="view" durationMs={420}>{event.title}</TextScramble>
            </h3>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-m3-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {event.timeLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {event.venue}
              </span>
            </div>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
          {onQuickPeek && (
            <button
              type="button"
              onClick={() => onQuickPeek(event)}
              className="m3-state-layer inline-flex items-center gap-1.5 rounded-full border border-m3-outline-variant bg-m3-surface-lowest px-3.5 py-2 font-mono text-xs font-bold text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[14px]"
            >
              <Eye className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
              <span>Peek</span>
            </button>
          )}
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-m3-secondary-container px-4 py-2 text-xs font-bold text-m3-on-secondary-container transition-[border-radius] duration-200 hover:rounded-[14px]"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </SpotlightCard>
  );
}
