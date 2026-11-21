"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface EventCountdownProps {
  targetIso: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function EventCountdown({ targetIso }: EventCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetIso));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  const cells = [
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Hrs", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Min", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Sec", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div
      aria-label="Countdown to next event"
      className="grid grid-cols-4 gap-2 pt-1"
    >
      {cells.map((cell) => (
        <div
          key={cell.label}
          className="overflow-hidden rounded-2xl bg-m3-surface-lowest px-2.5 py-2.5 text-center text-m3-on-surface"
        >
          <div className="relative h-7 overflow-hidden font-mono text-lg font-extrabold tabular-nums sm:text-xl">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={cell.value}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ type: "spring", stiffness: 460, damping: 32 }}
                className="block leading-7"
              >
                {cell.value}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-m3-on-surface-variant">
            {cell.label}
          </div>
        </div>
      ))}
    </div>
  );
}
