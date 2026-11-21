"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";
import {
  TEAM_MEMBERS,
  TEAM_VERTICALS,
  type TeamVertical,
} from "@/data/team";
import { GlassmorphismProfileCard } from "@/components/team/glassmorphism-profile-card";
import { cn } from "@/lib/utils";

export function TeamDirectory() {
  const [selectedVertical, setSelectedVertical] = useState<
    "All" | TeamVertical
  >("All");

  const visibleMembers = useMemo(() => {
    if (selectedVertical === "All") return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.vertical === selectedVertical);
  }, [selectedVertical]);

  return (
    <div className="space-y-8">
      {/* M3 Shape-Morphing Vertical Filter Chips */}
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

      <motion.div
        layout
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {visibleMembers.map((member, index) => (
            <motion.div
              key={member.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              <GlassmorphismProfileCard member={member} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
