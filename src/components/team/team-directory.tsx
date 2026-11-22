"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Check, LayoutGrid, Ticket } from "lucide-react";
import {
  TEAM_MEMBERS,
  TEAM_VERTICALS,
  type TeamVertical,
} from "@/data/team";
import { GlassmorphismProfileCard } from "@/components/team/glassmorphism-profile-card";
import {
  TeamLanyardRail,
  type LanyardMember,
} from "@/components/team/team-lanyard-rail";
import { cn, type GdgAccent } from "@/lib/utils";

const ACCENT_TO_TONE: Record<GdgAccent, 1 | 2 | 3 | 4> = {
  blue: 1,
  red: 2,
  yellow: 3,
  green: 4,
};

export function TeamDirectory() {
  const [selectedVertical, setSelectedVertical] = useState<
    "All" | TeamVertical
  >("All");
  const [showCardsGrid, setShowCardsGrid] = useState(true);

  const visibleMembers = useMemo(() => {
    if (selectedVertical === "All") return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.vertical === selectedVertical);
  }, [selectedVertical]);

  const lanyardItems: LanyardMember[] = useMemo(
    () =>
      visibleMembers.map((m, idx) => ({
        id: m.id,
        name: m.name,
        role: m.role,
        team: `GDG RVCE · ${m.vertical}`,
        image: m.avatar,
        bio: m.bio,
        tags: [
          ...m.focusTag.split("·").map((t) => t.trim()),
          m.vertical,
        ].slice(0, 3),
        links: [
          ...(m.links.github ? [{ label: "GitHub", href: m.links.github }] : []),
          ...(m.links.linkedin
            ? [{ label: "LinkedIn", href: m.links.linkedin }]
            : []),
          ...(m.links.website
            ? [{ label: "Portal", href: m.links.website }]
            : []),
        ],
        tone: ACCENT_TO_TONE[m.accent] ?? (((idx % 4) + 1) as 1 | 2 | 3 | 4),
      })),
    [visibleMembers]
  );

  return (
    <div className="space-y-10">
      {/* Top Filter + View Bar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Filter team members by GDG vertical"
          className="m3-glass-card inline-flex flex-wrap items-center gap-2 rounded-[28px] border border-m3-outline-variant p-2.5 sm:rounded-full"
        >
          {TEAM_VERTICALS.map((vertical) => {
            const active = selectedVertical === vertical;
            return (
              <button
                key={vertical}
                type="button"
                onClick={() => setSelectedVertical(vertical)}
                aria-pressed={active}
                className={cn(
                  "m3-state-layer inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold transition-[border-radius,background-color] duration-200",
                  active
                    ? "rounded-xl bg-m3-primary text-m3-on-primary"
                    : "rounded-full text-m3-on-surface-variant hover:text-m3-on-surface"
                )}
              >
                {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                {vertical}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowCardsGrid((v) => !v)}
          className="m3-glass-card m3-state-layer inline-flex items-center gap-2 self-start rounded-full border border-m3-outline-variant px-4 py-2.5 font-mono text-xs font-bold text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[14px] sm:self-center"
        >
          {showCardsGrid ? (
            <>
              <Ticket className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
              <span>Lanyards Only</span>
            </>
          ) : (
            <>
              <LayoutGrid className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
              <span>Show Profile Cards</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive Physics Lanyard Rail (single persistent instance — never duplicates) */}
      <TeamLanyardRail
        items={lanyardItems}
        eyebrow="Chapter Leads · Sample Roster"
        heading="The Crew Behind GDG RVCE"
        caption="Give a badge a tug, slide it around, or tap to flip it over."
        autoplay
      />

      {/* Full M3 Portrait Cards Directory Below */}
      {showCardsGrid && (
        <motion.div
          key={`grid-${selectedVertical}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleMembers.map((member, index) => (
            <GlassmorphismProfileCard
              key={member.id}
              member={member}
              index={index}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}
