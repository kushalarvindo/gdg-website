import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Terminal,
  Mic2,
} from "lucide-react";
import { EVENTS, getEventBySlug } from "@/data/events";
import { EventDetailActions } from "@/components/events/event-detail-actions";
import { AgendaTimeline } from "@/components/events/agenda-timeline";
import { EventPassCard } from "@/components/events/event-pass-card";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { TextScramble } from "@/components/ui/text-scramble";
import { M3Reveal } from "@/components/ui/m3-reveal";
import { ResilientImage } from "@/components/ui/resilient-image";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

export function generateStaticParams() {
  return EVENTS.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) {
    return { title: "Event Not Found · GDG RVCE" };
  }
  return {
    title: `${event.title} · GDG on Campus RVCE`,
    description: event.tagline,
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const tone = M3_TRACK_TONES[event.accent];

  return (
    <article className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <Link
        href="/events"
        className="m3-state-layer mb-6 inline-flex items-center gap-2 rounded-full border border-m3-outline-variant bg-m3-surface-low px-4 py-2 text-xs font-bold text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[14px]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to all events
      </Link>

      {/* Symmetrical M3 Expressive Split Hero */}
      <M3Reveal>
        <div className="m3-glass-card-primary mb-8 grid overflow-hidden rounded-[32px] border border-m3-outline-variant text-m3-on-primary-container lg:grid-cols-12">
          <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7 lg:p-10">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-bold",
                    tone.chip
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
                  {event.track}
                </span>
                <span className="rounded-full bg-m3-surface-lowest px-3 py-1 font-mono text-xs font-semibold text-m3-on-surface">
                  {event.status === "upcoming" ? "Upcoming" : "Past Session"} ·{" "}
                  {event.format}
                </span>
                <TextScramble className="font-mono text-xs opacity-75">
                  {event.code}
                </TextScramble>
              </div>

              <h1 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                <TextScramble trigger="view" durationMs={560}>
                  {event.title}
                </TextScramble>
              </h1>

              <BlurReveal
                as="p"
                trigger="mount"
                delay={0.14}
                stagger={0.014}
                className="text-base leading-relaxed opacity-90"
              >
                {event.description}
              </BlurReveal>
            </div>

            <div className="mt-8">
              <EventDetailActions event={event} />
            </div>
          </div>

          <div className="relative min-h-[260px] bg-m3-surface-highest lg:col-span-5">
            <ResilientImage
              decoding="async"
              src={event.image}
              alt={event.imageAlt}
              fallbackLabel={event.code}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </M3Reveal>

      {/* Equal-Height 3-Column Logistics Strip */}
      <M3Reveal delay={0.05}>
        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          <div className="m3-glass-card flex flex-col justify-between rounded-[28px] border border-m3-outline-variant p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-m3-primary">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Date
            </div>
            <div className="mt-3">
              <p className="text-lg font-extrabold text-m3-on-surface">
                {event.dateLabel}
              </p>
              <p className="mt-0.5 text-xs text-m3-on-surface-variant">
                {event.format} session
              </p>
            </div>
          </div>

          <div className="m3-glass-card flex flex-col justify-between rounded-[28px] border border-m3-outline-variant p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-m3-primary">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Time
            </div>
            <div className="mt-3">
              <p className="text-lg font-extrabold text-m3-on-surface">
                {event.timeLabel}
              </p>
              <p className="mt-0.5 text-xs text-m3-on-surface-variant">
                Indian Standard Time
              </p>
            </div>
          </div>

          <div className="m3-glass-card flex flex-col justify-between rounded-[28px] border border-m3-outline-variant p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-m3-primary">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Venue / Access
            </div>
            <div className="mt-3">
              <p className="text-base font-extrabold text-m3-on-surface">
                {event.venue}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-m3-on-surface-variant">
                {event.venueDetail}
              </p>
            </div>
          </div>
        </div>
      </M3Reveal>

      {/* Main Content Split: Scroll-Linked Agenda + Campus Pass, Speakers & Prerequisites */}
      <div className="grid gap-6 lg:grid-cols-12">
        <M3Reveal className="lg:col-span-7">
          <section
            aria-labelledby="agenda-heading"
            className="m3-glass-card h-full rounded-[32px] border border-m3-outline-variant p-6 sm:p-8"
          >
            <h2
              id="agenda-heading"
              className="text-xl font-extrabold tracking-tight text-m3-on-surface sm:text-2xl"
            >
              Session Agenda
            </h2>
            <AgendaTimeline items={event.agenda} />
          </section>
        </M3Reveal>

        <M3Reveal delay={0.08} className="space-y-6 lg:col-span-5">
          <EventPassCard event={event} />

          <section
            aria-labelledby="speakers-heading"
            className="m3-glass-card rounded-[28px] border border-m3-outline-variant p-6"
          >
            <h2
              id="speakers-heading"
              className="flex items-center gap-2 text-lg font-extrabold text-m3-on-surface"
            >
              <Mic2 className="h-4 w-4 text-m3-primary" aria-hidden="true" />
              Session Facilitators
            </h2>
            <ul className="mt-4 space-y-3">
              {event.speakers.map((speaker) => {
                const spTone = M3_TRACK_TONES[speaker.accent];
                return (
                  <li
                    key={speaker.name}
                    className="flex items-start gap-3 rounded-2xl bg-m3-surface-lowest p-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-mono text-xs font-extrabold",
                        spTone.chip
                      )}
                    >
                      {speaker.initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-m3-on-surface">
                        {speaker.name}
                      </p>
                      <p className="text-xs text-m3-on-surface-variant">
                        {speaker.role}
                      </p>
                      <p className="mt-1 text-xs text-m3-on-surface">
                        {speaker.topic}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section
            aria-labelledby="highlights-heading"
            className="m3-glass-card-tertiary rounded-[28px] border border-m3-outline-variant p-6 text-m3-on-tertiary-container"
          >
            <h2
              id="highlights-heading"
              className="flex items-center gap-2 text-lg font-extrabold"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              What You&apos;ll Take Away
            </h2>
            <ul className="mt-3 space-y-2 text-sm opacity-90">
              {event.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="prereq-heading"
            className="m3-glass-card rounded-[28px] border border-m3-outline-variant p-6"
          >
            <h2
              id="prereq-heading"
              className="flex items-center gap-2 text-lg font-extrabold text-m3-on-surface"
            >
              <Terminal className="h-4 w-4 text-m3-primary" aria-hidden="true" />
              Before You Arrive
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-m3-on-surface-variant">
              {event.prerequisites.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-m3-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </M3Reveal>
      </div>
    </article>
  );
}
