"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Generates a mathematically exact, symmetrical polar scalloped cookie SVG path
 * inside a 0..200 viewBox with safe margin so edges never clip.
 */
function buildScallopedPath(lobes: number, baseR: number, amp: number): string {
  const steps = lobes * 16;
  const cx = 100;
  const cy = 100;
  const points: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const r = baseR + amp * Math.cos(lobes * theta);
    const x = (cx + r * Math.cos(theta)).toFixed(2);
    const y = (cy + r * Math.sin(theta)).toFixed(2);
    points.push(`${i === 0 ? "M" : "L"}${x} ${y}`);
  }
  return `${points.join(" ")} Z`;
}

const COOKIE_12_PATH = buildScallopedPath(12, 84, 7.5);
const BURST_8_PATH = buildScallopedPath(8, 82, 10);

/**
 * Symmetrical Material 3 Expressive 12-lobe Scalloped Cookie badge.
 */
export function M3CookieBadge({
  children,
  className,
  spinSlow = false,
}: {
  children: React.ReactNode;
  className?: string;
  spinSlow?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative inline-flex select-none items-center justify-center",
        className
      )}
    >
      <motion.svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        animate={spinSlow ? { rotate: 360 } : undefined}
        transition={
          spinSlow
            ? { duration: 42, ease: "linear", repeat: Infinity }
            : undefined
        }
        className="h-full w-full fill-current"
      >
        <path d={COOKIE_12_PATH} />
      </motion.svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}

/**
 * Symmetrical Material 3 Expressive 8-lobe Soft Burst shape.
 */
export function M3SoftBurst({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={cn("fill-current", className)}
    >
      <path d={BURST_8_PATH} />
    </svg>
  );
}

/**
 * Symmetrical Material 3 Expressive 4-Leaf Clover mark.
 */
export function M3CloverMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={cn("fill-current", className)}
    >
      <path d="M50 8 C64 8 72 18 72 28 C82 28 92 36 92 50 C92 64 82 72 72 72 C72 82 64 92 50 92 C36 92 28 82 28 72 C18 72 8 64 8 50 C8 36 18 28 28 28 C28 18 36 8 50 8 Z" />
    </svg>
  );
}
