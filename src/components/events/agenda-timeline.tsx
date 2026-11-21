"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import type { EventAgendaItem } from "@/data/events";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

interface AgendaTimelineProps {
  items: EventAgendaItem[];
}

/**
 * Scroll-linked Material 3 Expressive Agenda Timeline.
 * The vertical spine fills smoothly in the active Material You seed colour as you scroll.
 */
export function AgendaTimeline({ items }: AgendaTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative mt-7 pl-7">
      {/* Static track spine */}
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-[6px] top-2 w-[2px] rounded-full bg-m3-outline-variant"
      />
      {/* Scroll-filled Material You primary spine */}
      <motion.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute bottom-3 left-[6px] top-2 w-[2px] origin-top rounded-full bg-m3-primary"
      />

      <ol className="space-y-6">
        {items.map((item, idx) => {
          const tone = M3_TRACK_TONES[item.accent];
          return (
            <motion.li
              key={`${item.time}-${idx}`}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                type: "spring",
                stiffness: 340,
                damping: 28,
                delay: idx * 0.05,
              }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[27px] top-1.5 h-3.5 w-3.5 rounded-full ring-4 ring-m3-surface-low",
                  tone.dot
                )}
              />
              <span className="font-mono text-xs font-bold text-m3-on-surface-variant">
                {item.time}
              </span>
              <h3 className="mt-0.5 text-base font-extrabold text-m3-on-surface">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-m3-on-surface-variant">
                {item.description}
              </p>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
