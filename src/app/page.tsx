import React from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EVENTS } from "@/data/events";
import { TextRoll } from "@/components/ui/text-roll";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { TextScramble } from "@/components/ui/text-scramble";
import { SpotlightCard } from "@/components/ui/spotlight";
import { CommunityMarquee } from "@/components/ui/marquee";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { DynamicSquare } from "@/components/ui/dynamic-square";
import { FrostedGlassDock } from "@/components/ui/frosted-glass-dock";
import { HoverPreviewTrigger } from "@/components/ui/hover-preview";
import { M3CookieBadge, M3CloverMark } from "@/components/ui/m3-shapes";
import { M3Reveal } from "@/components/ui/m3-reveal";
import { EventCountdown } from "@/components/home/event-countdown";
import { RecapShowcase } from "@/components/home/recap-showcase";
import { ResilientImage } from "@/components/ui/resilient-image";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

export default function HomePage() {
  const upcomingEvents = EVENTS.filter((e) => e.status === "upcoming");
  const nextFlagship = upcomingEvents[0];
  const secondaryUpcoming = upcomingEvents.slice(1, 3);

  return (
    <div className="pb-10">
      {/* Pure Material 3 Expressive Hero — Every text block animates crisply on load */}
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-5 sm:px-6 sm:pt-12 lg:pt-16">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <M3Reveal className="lg:col-span-7">
            <SpotlightCard className="m3-glass-card h-full rounded-[32px] border border-m3-outline-variant">
              <div className="relative flex h-full flex-col justify-between p-5 sm:p-9 lg:p-10">
                <div className="mb-4 flex items-center justify-between gap-4 sm:mb-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-m3-surface-high px-4 py-1.5 font-mono text-xs font-semibold text-m3-on-surface">
                    <M3CloverMark className="h-3.5 w-3.5 text-m3-primary" />
                    <TextScramble replayOnHover>GDG on Campus · RVCE</TextScramble>
                  </span>

                  <M3CookieBadge
                    spinSlow
                    className="hidden h-20 w-20 shrink-0 text-m3-tertiary-container sm:inline-flex"
                  >
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-m3-on-tertiary-container">
                      RVCE
                    </span>
                    <span className="text-xs font-extrabold leading-none text-m3-on-tertiary-container">
                      2026
                    </span>
                  </M3CookieBadge>
                </div>

                <div className="space-y-5">
                  <h1 className="text-[1.92rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-m3-on-surface min-[400px]:text-[2.38rem] sm:text-6xl lg:text-[4rem]">
                    <TextRoll className="block">Build Together.</TextRoll>
                    <span className="mt-2 inline-block rounded-[16px] bg-m3-primary-container px-3.5 py-1 text-m3-on-primary-container sm:rounded-[20px] sm:px-4">
                      <BlurReveal as="span" trigger="mount" delay={0.18} stagger={0.06}>
                        Ship on Campus.
                      </BlurReveal>
                    </span>
                  </h1>

                  <BlurReveal
                    as="p"
                    trigger="mount"
                    delay={0.22}
                    stagger={0.018}
                    className="max-w-xl text-base leading-relaxed text-m3-on-surface-variant sm:text-lg"
                  >
                    We&apos;re a student-run developer community at RV College of Engineering. Come hang out at weekend study jams, break things in AI and Cloud labs, and ship real projects with folks from across branches.
                  </BlurReveal>
                </div>

                <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <InteractiveHoverButton
                      text="Explore Events"
                      href="/events"
                      variant="filled"
                    />
                    <InteractiveHoverButton
                      text="Meet the Team"
                      href="/team"
                      variant="tonal"
                    />
                  </div>

                  {/* Interactive Track Chips linking directly to filtered Events */}
                  <div className="flex flex-wrap gap-1.5 border-t border-m3-outline-variant pt-4 sm:gap-2 sm:pt-5">
                    {[
                      { label: "Cloud", track: "Cloud", accent: "blue" as const },
                      { label: "Web & UI", track: "Web & UI", accent: "red" as const },
                      { label: "AI & ML", track: "AI & ML", accent: "yellow" as const },
                      { label: "Android", track: "Android", accent: "green" as const },
                    ].map((pillar) => (
                      <Link
                        key={pillar.label}
                        href={`/events?track=${encodeURIComponent(pillar.track)}`}
                        className={cn(
                          "m3-state-layer inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-[border-radius,transform] duration-200 hover:-translate-y-0.5 hover:rounded-[12px] sm:px-3.5 sm:py-1.5 sm:text-[11px]",
                          M3_TRACK_TONES[pillar.accent].chip
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            M3_TRACK_TONES[pillar.accent].dot
                          )}
                        />
                        {pillar.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </M3Reveal>

          <M3Reveal delay={0.08} className="flex flex-col lg:col-span-5">
            {nextFlagship && (
              <DynamicSquare
                title={nextFlagship.title}
                tag={`Next Up · ${nextFlagship.dateLabel}`}
                description={nextFlagship.tagline}
                buttonText="View Event & Agenda"
                buttonHref={`/events/${nextFlagship.slug}`}
                className="flex-1"
              >
                <div className="space-y-4 pt-1">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs font-semibold opacity-90">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {nextFlagship.timeLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {nextFlagship.format}
                    </span>
                  </div>

                  <EventCountdown targetIso={nextFlagship.isoStart} />

                  <div className="space-y-2.5 rounded-2xl bg-m3-surface-lowest p-4 text-m3-on-surface">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-m3-primary">
                      {nextFlagship.venue}
                    </p>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-m3-on-surface-variant">
                      {nextFlagship.highlights.slice(0, 2).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-m3-primary"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </DynamicSquare>
            )}
          </M3Reveal>
        </div>
      </section>

      {/* 21st.dev-inspired Pause-on-Hover Community Marquee Ribbon */}
      <CommunityMarquee />

      {/* Featured & Upcoming Events — Symmetrical 6/6 Spotlight + 6/6 Equal Cards */}
      <M3Reveal>
        <section
          aria-labelledby="upcoming-heading"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-m3-primary">
                <M3CloverMark className="h-3.5 w-3.5" />
                <TextScramble>What&apos;s coming up</TextScramble>
              </span>
              <h2
                id="upcoming-heading"
                className="text-3xl font-extrabold tracking-[-0.03em] text-m3-on-surface sm:text-4xl"
              >
                <BlurReveal as="span" stagger={0.04}>
                  Featured & Upcoming Events
                </BlurReveal>
              </h2>
            </div>

            <Link
              href="/events"
              className="m3-state-layer inline-flex items-center gap-2 self-start rounded-full border border-m3-outline-variant bg-m3-surface-high px-5 py-2.5 text-sm font-semibold text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[16px] sm:self-auto"
            >
              <span>See all events</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-6">
            {nextFlagship && (
              <SpotlightCard className="m3-glass-card rounded-[32px] border border-m3-outline-variant transition-[border-radius,transform] duration-300 hover:-translate-y-1 hover:rounded-[22px]">
                <Link
                  href={`/events/${nextFlagship.slug}`}
                  className="group grid md:grid-cols-12"
                >
                  <div className="relative min-h-[240px] overflow-hidden bg-m3-surface-highest md:col-span-6">
                    <ResilientImage
                      src={nextFlagship.image}
                      alt={nextFlagship.imageAlt}
                      loading="lazy"
                      fallbackLabel={nextFlagship.track}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-7 sm:p-8 md:col-span-6">
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold",
                            M3_TRACK_TONES[nextFlagship.accent].chip
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              M3_TRACK_TONES[nextFlagship.accent].dot
                            )}
                          />
                          {nextFlagship.track}
                        </span>
                        <span className="rounded-full bg-m3-surface-lowest px-3 py-1 font-mono text-[11px] font-semibold text-m3-on-surface">
                          Featured · {nextFlagship.format}
                        </span>
                      </div>

                      <h3 className="text-2xl font-extrabold tracking-tight text-m3-on-surface transition-colors group-hover:text-m3-primary sm:text-3xl">
                        {nextFlagship.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-m3-on-surface-variant sm:text-base">
                        {nextFlagship.tagline}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-m3-outline-variant pt-4">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-m3-on-surface-variant">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {nextFlagship.dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {nextFlagship.venue}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-m3-primary">
                        Event details
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            )}

            <div className="grid gap-6 md:grid-cols-2">
              {secondaryUpcoming.map((event, idx) => {
                const tone = M3_TRACK_TONES[event.accent];
                const isTinted = idx === 0;
                return (
                  <SpotlightCard
                    key={event.slug}
                    className={cn(
                      "rounded-[32px] border transition-[border-radius,transform] duration-300 hover:-translate-y-1 hover:rounded-[22px]",
                      isTinted
                        ? "border-m3-outline-variant m3-glass-card-tertiary text-m3-on-tertiary-container"
                        : "border-m3-outline-variant m3-glass-card text-m3-on-surface"
                    )}
                  >
                    <Link
                      href={`/events/${event.slug}`}
                      className="group flex h-full flex-col justify-between p-7 sm:p-8"
                    >
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold",
                              tone.chip
                            )}
                          >
                            <span
                              className={cn("h-1.5 w-1.5 rounded-full", tone.dot)}
                            />
                            {event.track}
                          </span>
                          <span className="rounded-full bg-m3-surface-lowest px-3 py-1 font-mono text-[11px] font-semibold text-m3-on-surface">
                            {event.format}
                          </span>
                        </div>

                        <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                          {event.title}
                        </h3>

                        <p
                          className={cn(
                            "text-sm leading-relaxed",
                            isTinted
                              ? "text-m3-on-tertiary-container"
                              : "text-m3-on-surface-variant"
                          )}
                        >
                          {event.tagline}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-current/15 pt-4">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs opacity-85">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            {event.dateLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            {event.venue}
                          </span>
                        </div>
                        <HoverPreviewTrigger
                          preview={{
                            title: event.title,
                            subtitle: event.tagline,
                            badge: `${event.dateLabel} · ${event.track}`,
                            image: event.image,
                          }}
                        >
                          <span className="inline-flex items-center gap-1 text-xs font-bold">
                            Event details
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </HoverPreviewTrigger>
                      </div>
                    </Link>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </section>
      </M3Reveal>

      <M3Reveal>
        <RecapShowcase />
      </M3Reveal>

      <M3Reveal>
        <section
          aria-labelledby="community-heading"
          className="mx-auto max-w-6xl px-4 pt-12 sm:px-6"
        >
          <div className="flex flex-col items-center space-y-6 text-center">
            <div className="space-y-2">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-m3-primary">
                <TextScramble>Find us around campus & online</TextScramble>
              </p>
              <h2
                id="community-heading"
                className="text-3xl font-extrabold tracking-[-0.03em] text-m3-on-surface sm:text-4xl"
              >
                <BlurReveal as="span" stagger={0.04}>
                  Connect with GDG RVCE
                </BlurReveal>
              </h2>
              <BlurReveal
                as="p"
                stagger={0.02}
                className="mx-auto max-w-lg text-sm text-m3-on-surface-variant"
              >
                Catch session announcements, fork our workshop starter repos, and drop in whenever you want to build something fun.
              </BlurReveal>
            </div>
            <FrostedGlassDock />
          </div>
        </section>
      </M3Reveal>
    </div>
  );
}
