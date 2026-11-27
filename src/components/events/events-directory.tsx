"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  Search,
  X,
  RotateCcw,
  Check,
  LayoutGrid,
  List,
  GitCommitHorizontal,
  ArrowUpRight,
  Eye,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Layers,
} from "lucide-react";
import {
  EVENTS,
  EVENT_SERIES,
  type EventStatus,
  type EventTrack,
  type GdgEvent,
} from "@/data/events";
import {
  EventCard,
  EventListRow,
  splitDateBadge,
} from "@/components/events/event-card";
import { EventQuickPeek } from "@/components/events/event-quick-peek";
import { SpotlightCard } from "@/components/ui/spotlight";
import { TextScramble } from "@/components/ui/text-scramble";
import { ResilientImage } from "@/components/ui/resilient-image";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

const STATUS_FILTERS: { id: "all" | EventStatus; label: string }[] = [
  { id: "all", label: "All" },
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Archive" },
];

const TRACK_FILTERS: ("All" | EventTrack)[] = [
  "All",
  "AI & ML",
  "Web & UI",
  "Cloud",
  "Android",
  "Community",
];

type ViewMode = "grid" | "timeline" | "list";

const GOOGLE_TRACK_COLOR: Record<EventTrack, string> = {
  "AI & ML": "#FBBC04",
  "Web & UI": "#EA4335",
  Cloud: "#4285F4",
  Android: "#34A853",
  Community: "#34A853",
};

export function EventsDirectory() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | EventStatus>("all");
  const [track, setTrack] = useState<"All" | EventTrack>("All");
  const [series, setSeries] = useState<string>("All Series");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [peekEvent, setPeekEvent] = useState<GdgEvent | null>(null);

  // Sync URL query params -> local state on initial load or link navigation
  useEffect(() => {
    const paramTrack = searchParams.get("track");
    if (
      paramTrack &&
      TRACK_FILTERS.includes(paramTrack as "All" | EventTrack)
    ) {
      setTrack(paramTrack as "All" | EventTrack);
    } else if (!paramTrack) {
      setTrack("All");
    }

    const paramStatus = searchParams.get("status");
    if (paramStatus === "upcoming" || paramStatus === "past") {
      setStatus(paramStatus);
    } else if (!paramStatus) {
      setStatus("all");
    }

    const paramSeries = searchParams.get("series");
    if (paramSeries && EVENT_SERIES.includes(paramSeries)) {
      setSeries(paramSeries);
    } else if (!paramSeries) {
      setSeries("All Series");
    }

    const paramView = searchParams.get("view");
    if (
      paramView === "grid" ||
      paramView === "timeline" ||
      paramView === "list"
    ) {
      setViewMode(paramView);
    } else if (!paramView) {
      setViewMode("grid");
    }
  }, [searchParams]);

  const updateUrlParams = useCallback(
    (overrides: {
      status?: "all" | EventStatus;
      track?: "All" | EventTrack;
      series?: string;
      view?: ViewMode;
    }) => {
      const nextStatus = overrides.status ?? status;
      const nextTrack = overrides.track ?? track;
      const nextSeries = overrides.series ?? series;
      const nextView = overrides.view ?? viewMode;

      const params = new URLSearchParams();
      if (nextStatus !== "all") params.set("status", nextStatus);
      if (nextTrack !== "All") params.set("track", nextTrack);
      if (nextSeries !== "All Series") params.set("series", nextSeries);
      if (nextView !== "grid") params.set("view", nextView);

      const qs = params.toString();
      const target = qs ? `${pathname}?${qs}` : pathname;
      router.replace(target, { scroll: false });
    },
    [pathname, router, series, status, track, viewMode]
  );

  const featuredNext = useMemo(
    () => EVENTS.find((e) => e.status === "upcoming" && e.featured) ?? EVENTS[0],
    []
  );

  const filteredEvents = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return EVENTS.filter((event) => {
      if (status !== "all" && event.status !== status) return false;
      if (track !== "All" && event.track !== track) return false;
      if (series !== "All Series" && event.series !== series) return false;
      if (!normalized) return true;
      return (
        event.title.toLowerCase().includes(normalized) ||
        event.tagline.toLowerCase().includes(normalized) ||
        event.track.toLowerCase().includes(normalized) ||
        event.series.toLowerCase().includes(normalized) ||
        event.venue.toLowerCase().includes(normalized) ||
        event.tags.some((t) => t.toLowerCase().includes(normalized))
      );
    });
  }, [query, status, track, series]);

  // Group filtered events by series for the Season Timeline view
  const groupedBySeries = useMemo(() => {
    const map = new Map<string, GdgEvent[]>();
    for (const ev of filteredEvents) {
      const existing = map.get(ev.series) ?? [];
      existing.push(ev);
      map.set(ev.series, existing);
    }
    return Array.from(map.entries());
  }, [filteredEvents]);

  // Proportional 4-color distribution bar for current filtered catalog
  const trackSegments = useMemo(() => {
    const counts: Record<string, { color: string; count: number; label: string }> = {
      blue: { color: "#4285F4", count: 0, label: "Cloud" },
      red: { color: "#EA4335", count: 0, label: "Web & UI" },
      yellow: { color: "#FBBC04", count: 0, label: "AI & ML" },
      green: { color: "#34A853", count: 0, label: "Android & Community" },
    };
    for (const ev of filteredEvents) {
      counts[ev.accent].count += 1;
    }
    return Object.values(counts).filter((c) => c.count > 0);
  }, [filteredEvents]);

  const hasActiveFilters =
    query.trim() !== "" ||
    status !== "all" ||
    track !== "All" ||
    series !== "All Series";

  const resetFilters = () => {
    setQuery("");
    setStatus("all");
    setTrack("All");
    setSeries("All Series");
    updateUrlParams({ status: "all", track: "All", series: "All Series" });
  };

  // Stable key for smooth, non-jumping crossfade when switching views/filters
  const viewKey = `${viewMode}-${status}-${track}-${series}`;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Always-Mounted Spotlight Banner (never unmounts on filter click, preventing page jump!) */}
      {featuredNext && (
        <SpotlightCard className="m3-glass-card-primary relative overflow-hidden rounded-[32px] border border-m3-outline-variant text-m3-on-primary-container">
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-m3-primary px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-m3-on-primary">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Next Flagship
                  </span>
                  <span className="rounded-full bg-m3-surface-lowest px-3 py-1 font-mono text-[11px] font-bold text-m3-on-surface">
                    {featuredNext.series}
                  </span>
                  <TextScramble trigger="view" className="font-mono text-xs font-semibold opacity-80">
                    {featuredNext.code}
                  </TextScramble>
                </div>

                <h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                  <TextScramble trigger="view" durationMs={520}>{featuredNext.title}</TextScramble>
                </h2>
                <p className="max-w-xl text-sm leading-relaxed opacity-90 sm:text-base">
                  {featuredNext.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 font-mono text-xs opacity-90">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {featuredNext.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {featuredNext.timeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {featuredNext.venue}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/events/${featuredNext.slug}`}
                  className="m3-state-layer inline-flex items-center gap-2 rounded-full bg-m3-primary px-5 py-2.5 text-xs font-bold text-m3-on-primary transition-[border-radius] duration-200 hover:rounded-[14px]"
                >
                  <span>Explore Full Session</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setPeekEvent(featuredNext)}
                  className="m3-state-layer inline-flex items-center gap-1.5 rounded-full border border-m3-outline-variant bg-m3-surface-lowest px-4 py-2.5 text-xs font-bold text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[14px]"
                >
                  <Eye className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
                  <span>Quick Peek Agenda</span>
                </button>
              </div>
            </div>

            {/* Perforated Visual Stub */}
            <div className="relative min-h-[200px] border-t border-dashed border-m3-outline-variant lg:col-span-5 lg:border-l lg:border-t-0">
              <ResilientImage
                decoding="async"
                src={featuredNext.image}
                alt={featuredNext.imageAlt}
                fallbackLabel={featuredNext.code}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                {featuredNext.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] font-bold text-white backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      )}

      {/* 2. M3 Filter & View Control Deck */}
      <div className="m3-glass-card rounded-[24px] border border-m3-outline-variant p-4 sm:rounded-[28px] sm:p-6">
        {/* Top Row: Search + Status Segmented + 3-Way View Switcher */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="event-search" className="sr-only">
              Search GDG RVCE events
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-m3-on-surface-variant"
              aria-hidden="true"
            />
            <input
              id="event-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, series, tag (e.g. Docker, Git, Gemini)..."
              className="h-12 w-full rounded-full bg-m3-surface-highest pl-11 pr-10 text-sm font-medium text-m3-on-surface placeholder:text-m3-on-surface-variant focus:outline-none focus:ring-2 focus:ring-m3-primary"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-m3-on-surface-variant hover:bg-m3-surface-container"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            {/* M3 Connected Segmented Status Control */}
            <div
              role="group"
              aria-label="Filter events by status"
              className="inline-flex flex-1 overflow-hidden rounded-full border border-m3-outline-variant bg-m3-surface-lowest sm:flex-initial"
            >
              {STATUS_FILTERS.map((item, idx) => {
                const active = status === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setStatus(item.id);
                      updateUrlParams({ status: item.id });
                    }}
                    aria-pressed={active}
                    className={cn(
                      "m3-state-layer inline-flex flex-1 items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold transition-colors sm:flex-initial sm:px-4",
                      idx > 0 && "border-l border-m3-outline-variant",
                      active
                        ? "bg-m3-secondary-container text-m3-on-secondary-container"
                        : "text-m3-on-surface"
                    )}
                  >
                    {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 3-Way Creative View Switcher: Grid · Season Timeline · Schedule List */}
            <div
              role="group"
              aria-label="Toggle layout view"
              className="inline-flex rounded-full border border-m3-outline-variant bg-m3-surface-lowest p-1"
            >
              {(
                [
                  { id: "grid", label: "Card Grid", icon: LayoutGrid },
                  { id: "timeline", label: "Season Timeline", icon: GitCommitHorizontal },
                  { id: "list", label: "Schedule List", icon: List },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setViewMode(id);
                      updateUrlParams({ view: id });
                    }}
                    aria-pressed={active}
                    aria-label={label}
                    title={label}
                    className={cn(
                      "inline-flex h-8 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-bold transition-colors",
                      active
                        ? "bg-m3-primary text-m3-on-primary"
                        : "text-m3-on-surface-variant hover:text-m3-on-surface"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden xl:inline">{label.split(" ")[1]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Middle Row: Track Chips */}
        <div className="mt-4 flex flex-col justify-between gap-3 border-t border-m3-outline-variant pt-4 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="Filter events by technology track"
            className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            <span className="mr-1 shrink-0 font-mono text-[11px] font-bold uppercase tracking-wider text-m3-on-surface-variant">
              Track:
            </span>
            {TRACK_FILTERS.map((item) => {
              const active = track === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setTrack(item);
                    updateUrlParams({ track: item });
                  }}
                  aria-pressed={active}
                  className={cn(
                    "m3-state-layer inline-flex shrink-0 items-center gap-1.5 border px-3.5 py-2 text-xs font-bold transition-[border-radius,background-color] duration-200 sm:py-1.5",
                    active
                      ? "rounded-xl border-transparent bg-m3-primary text-m3-on-primary"
                      : "rounded-full border-m3-outline-variant bg-m3-surface-lowest text-m3-on-surface"
                  )}
                >
                  {item !== "All" && !active && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: GOOGLE_TRACK_COLOR[item] }}
                      aria-hidden="true"
                    />
                  )}
                  {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  {item}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
            <span className="font-mono text-xs font-semibold text-m3-on-surface-variant">
              {filteredEvents.length}{" "}
              {filteredEvents.length === 1 ? "session" : "sessions"}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-mono text-xs font-bold text-m3-primary hover:underline"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Bottom Row: Campus Series Strip + 4-Color Spectrum Bar */}
        <div className="mt-3 flex flex-col gap-3 border-t border-m3-outline-variant pt-3">
          <div
            role="group"
            aria-label="Filter events by campus series"
            className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1"
          >
            <span className="mr-1 inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-m3-on-surface-variant">
              <Layers className="h-3 w-3" aria-hidden="true" />
              Series:
            </span>
            {EVENT_SERIES.map((item) => {
              const active = series === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setSeries(item);
                    updateUrlParams({ series: item });
                  }}
                  aria-pressed={active}
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1 font-mono text-[11px] font-bold transition-colors",
                    active
                      ? "bg-m3-secondary-container text-m3-on-secondary-container"
                      : "text-m3-on-surface-variant hover:bg-m3-surface-high hover:text-m3-on-surface"
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {/* 4-Color Google Proportional Track Spectrum */}
          {trackSegments.length > 0 && (
            <div
              aria-hidden="true"
              className="flex h-1.5 w-full overflow-hidden rounded-full bg-m3-surface-highest"
            >
              {trackSegments.map((seg) => (
                <div
                  key={seg.label}
                  style={{
                    width: `${(seg.count / filteredEvents.length) * 100}%`,
                    backgroundColor: seg.color,
                  }}
                  className="h-full transition-all duration-300"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 3. Main Catalog Views (Calm, anchored opacity transition — zero FLIP/popLayout page jumps!) */}
      <div className="min-h-[420px]">
        {filteredEvents.length > 0 ? (
          viewMode === "grid" ? (
            <motion.div
              key={viewKey}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="grid items-stretch gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3"
            >
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.slug}
                  event={event}
                  onQuickPeek={setPeekEvent}
                />
              ))}
            </motion.div>
          ) : viewMode === "timeline" ? (
            <motion.div
              key={viewKey}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="space-y-10"
            >
              {groupedBySeries.map(([seriesName, items], groupIdx) => (
                <section key={seriesName} className="relative">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-2xl bg-m3-primary-container font-mono text-xs font-extrabold text-m3-on-primary-container">
                        0{groupIdx + 1}
                      </span>
                      <div>
                        <h2 className="text-lg font-extrabold tracking-tight text-m3-on-surface sm:text-xl">
                          <TextScramble trigger="view" durationMs={400}>{seriesName}</TextScramble>
                        </h2>
                        <p className="font-mono text-[11px] text-m3-on-surface-variant">
                          {items.length}{" "}
                          {items.length === 1 ? "session" : "sessions"} ·{" "}
                          {items[0]?.status === "upcoming"
                            ? "Upcoming Season"
                            : "Chapter Archive"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Vertical 4-color Gradient Rail */}
                  <div className="relative space-y-4 pl-6 sm:pl-9">
                    <div
                      aria-hidden="true"
                      className="absolute bottom-2 left-2.5 top-2 w-0.5 rounded-full bg-gradient-to-b from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] opacity-70 sm:left-3.5"
                    />

                    {items.map((event) => {
                      const tone = M3_TRACK_TONES[event.accent];
                      const { day, month, year } = splitDateBadge(
                        event.dateLabel
                      );
                      return (
                        <div key={event.slug} className="relative">
                          {/* Rail Node Dot */}
                          <span
                            aria-hidden="true"
                            className={cn(
                              "absolute -left-[22px] top-7 h-3.5 w-3.5 rounded-full ring-4 ring-m3-surface sm:-left-[29px]",
                              tone.dot
                            )}
                          />

                          <SpotlightCard className="m3-glass-card rounded-[26px] border border-m3-outline-variant p-5 transition-[border-radius,border-color] duration-200 hover:rounded-[18px] hover:border-m3-primary sm:p-6">
                            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                              <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-xs font-extrabold text-m3-primary">
                                    {day} {month} {year}
                                  </span>
                                  <span
                                    className={cn(
                                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold",
                                      tone.chip
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        "h-1.5 w-1.5 rounded-full",
                                        tone.dot
                                      )}
                                    />
                                    {event.track}
                                  </span>
                                  <span className="rounded-full bg-m3-surface-lowest px-2.5 py-0.5 font-mono text-[10px] font-semibold text-m3-on-surface-variant">
                                    {event.duration} · {event.level}
                                  </span>
                                </div>

                                <Link
                                  href={`/events/${event.slug}`}
                                  className="block text-lg font-extrabold tracking-tight text-m3-on-surface hover:text-m3-primary sm:text-xl"
                                >
                                  <TextScramble trigger="view" durationMs={420}>{event.title}</TextScramble>
                                </Link>

                                <p className="max-w-2xl text-sm leading-relaxed text-m3-on-surface-variant">
                                  {event.tagline}
                                </p>

                                <div className="flex flex-wrap items-center gap-2 pt-1">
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

                              <div className="flex shrink-0 items-center gap-2 self-end md:self-center">
                                <button
                                  type="button"
                                  onClick={() => setPeekEvent(event)}
                                  className="m3-state-layer inline-flex items-center gap-1.5 rounded-full border border-m3-outline-variant bg-m3-surface-lowest px-3.5 py-2 font-mono text-xs font-bold text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[14px]"
                                >
                                  <Eye
                                    className="h-3.5 w-3.5 text-m3-primary"
                                    aria-hidden="true"
                                  />
                                  <span>Peek</span>
                                </button>
                                <Link
                                  href={`/events/${event.slug}`}
                                  className="m3-state-layer inline-flex items-center gap-1.5 rounded-full bg-m3-secondary-container px-4 py-2 text-xs font-bold text-m3-on-secondary-container transition-[border-radius] duration-200 hover:rounded-[14px]"
                                >
                                  <span>Open</span>
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </div>
                            </div>
                          </SpotlightCard>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={viewKey}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="space-y-4"
            >
              {filteredEvents.map((event) => (
                <EventListRow
                  key={event.slug}
                  event={event}
                  onQuickPeek={setPeekEvent}
                />
              ))}
            </motion.div>
          )
        ) : (
          <div className="m3-glass-card flex flex-col items-center justify-center rounded-[28px] border border-m3-outline-variant px-6 py-16 text-center">
            <p className="text-lg font-extrabold text-m3-on-surface">
              No matching sessions found
            </p>
            <p className="mt-1 max-w-md text-sm text-m3-on-surface-variant">
              Try clearing your search or switching tracks and series to browse
              all upcoming and archived GDG RVCE workshops.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="m3-state-layer mt-5 inline-flex items-center gap-2 rounded-full bg-m3-primary px-5 py-2.5 text-xs font-bold text-m3-on-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* 4. Interactive Quick Peek Sheet (Mobile Bottom Sheet / Desktop Right Drawer) */}
      <EventQuickPeek event={peekEvent} onClose={() => setPeekEvent(null)} />
    </div>
  );
}
