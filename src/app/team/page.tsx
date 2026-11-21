import React from "react";
import type { Metadata } from "next";
import { TextRoll } from "@/components/ui/text-roll";
import { TextScramble } from "@/components/ui/text-scramble";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { M3CloverMark } from "@/components/ui/m3-shapes";
import { TeamDirectory } from "@/components/team/team-directory";

export const metadata: Metadata = {
  title: "Team · GDG on Campus RVCE",
  description:
    "Meet the student organizers, developers, designers, and mentors behind GDG on Campus · RV College of Engineering.",
};

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      <header className="mb-10 max-w-3xl space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-m3-tertiary-container px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-m3-on-tertiary-container">
          <M3CloverMark className="h-3.5 w-3.5" />
          <TextScramble replayOnHover>Student Organizers · Sample Profiles</TextScramble>
        </span>
        <h1 className="text-4xl font-extrabold tracking-[-0.04em] text-m3-on-surface sm:text-5xl lg:text-6xl">
          <TextRoll>Meet the Builders</TextRoll>
        </h1>
        <BlurReveal
          as="p"
          trigger="mount"
          delay={0.14}
          stagger={0.018}
          className="text-base leading-relaxed text-m3-on-surface-variant sm:text-lg"
        >
          The folks who book the auditoriums, debug starter repos at midnight, and make sure anyone walking into their first workshop feels right at home.
        </BlurReveal>
      </header>

      <TeamDirectory />
    </div>
  );
}
