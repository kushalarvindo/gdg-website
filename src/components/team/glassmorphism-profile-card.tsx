"use client";

import React from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Globe } from "lucide-react";
import type { TeamMember } from "@/data/team";
import { SpotlightCard } from "@/components/ui/spotlight";
import { ResilientImage } from "@/components/ui/resilient-image";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

interface GlassmorphismProfileCardProps {
  member: TeamMember;
  index?: number;
}

export function GlassmorphismProfileCard({
  member,
}: GlassmorphismProfileCardProps) {
  const tone = M3_TRACK_TONES[member.accent];

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      className="h-full"
    >
      <SpotlightCard className="m3-glass-card h-full rounded-[28px] border border-m3-outline-variant transition-[border-radius,border-color] duration-300 hover:rounded-[20px] hover:border-m3-primary">
        <article className="group flex h-full flex-col justify-between p-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="h-[72px] w-[72px] overflow-hidden rounded-[22px] border-2 border-m3-surface-lowest bg-m3-surface-highest transition-[border-radius,transform] duration-300 group-hover:scale-105 group-hover:rounded-full">
                <ResilientImage
                  src={member.avatar}
                  alt={`${member.name} — ${member.role}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold",
                  tone.chip
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
                {member.vertical}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-extrabold tracking-tight text-m3-on-surface">
                {member.name}
              </h3>
              <p className="text-sm font-semibold text-m3-primary">{member.role}</p>
            </div>

            <div className="inline-flex rounded-xl bg-m3-surface-lowest px-3 py-1 font-mono text-[11px] font-medium text-m3-on-surface-variant">
              {member.focusTag}
            </div>

            <p className="line-clamp-3 text-sm leading-relaxed text-m3-on-surface-variant">
              {member.bio}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-m3-outline-variant pt-4">
            {member.links.github && (
              <a
                href={member.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on GitHub`}
                className="m3-state-layer flex h-10 w-10 items-center justify-center rounded-full bg-m3-surface-lowest text-m3-on-surface transition-[border-radius,transform] duration-200 hover:-translate-y-0.5 hover:rounded-[14px]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {member.links.linkedin && (
              <a
                href={member.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="m3-state-layer flex h-10 w-10 items-center justify-center rounded-full bg-m3-surface-lowest text-m3-on-surface transition-[border-radius,transform] duration-200 hover:-translate-y-0.5 hover:rounded-[14px]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {member.links.website && (
              <a
                href={member.links.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name}'s portfolio`}
                className="m3-state-layer flex h-10 w-10 items-center justify-center rounded-full bg-m3-surface-lowest text-m3-on-surface transition-[border-radius,transform] duration-200 hover:-translate-y-0.5 hover:rounded-[14px]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      </SpotlightCard>
    </motion.div>
  );
}
