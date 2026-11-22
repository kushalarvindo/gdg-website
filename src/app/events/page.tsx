import React, { Suspense } from "react";
import type { Metadata } from "next";
import { TextRoll } from "@/components/ui/text-roll";
import { TextScramble } from "@/components/ui/text-scramble";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { M3CloverMark } from "@/components/ui/m3-shapes";
import { EventsDirectory } from "@/components/events/events-directory";

export const metadata: Metadata = {
  title: "Events · GDG on Campus RVCE",
  description:
    "Explore upcoming workshops, study jams, design sprints, and past chapter archives from GDG on Campus · RV College of Engineering.",
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 sm:pb-16 sm:pt-14">
      <header className="mb-7 max-w-3xl space-y-3 sm:mb-10 sm:space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-m3-secondary-container px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-m3-on-secondary-container">
          <M3CloverMark className="h-3.5 w-3.5" />
          <TextScramble replayOnHover>
            Study Jams · Hackathons · Chapter Archive
          </TextScramble>
        </span>
        <h1 className="text-4xl font-extrabold tracking-[-0.04em] text-m3-on-surface sm:text-5xl lg:text-6xl">
          <TextRoll>Community Events</TextRoll>
        </h1>
        <BlurReveal
          as="p"
          trigger="mount"
          delay={0.14}
          stagger={0.018}
          className="text-base leading-relaxed text-m3-on-surface-variant sm:text-lg"
        >
          No boring slide decks—just hands-on build labs, overnight sprints, and
          campus arenas. Switch between Card Grid, Season Timeline, or Schedule
          List, or tap Peek on any session to preview the agenda instantly.
        </BlurReveal>
      </header>

      <Suspense
        fallback={
          <div className="h-64 rounded-[28px] border border-m3-outline-variant bg-m3-surface-low" />
        }
      >
        <EventsDirectory />
      </Suspense>
    </div>
  );
}
