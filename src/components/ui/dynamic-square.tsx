"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextScramble } from "@/components/ui/text-scramble";
import { cn } from "@/lib/utils";

interface DynamicSquareProps {
  title: string;
  tag: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  className?: string;
  children?: React.ReactNode;
}

function seededDelay(index: number, duration: number): number {
  const hash = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  const frac = hash - Math.floor(hash);
  return Number((frac * duration).toFixed(2));
}

/**
 * Refined Material 3 Primary Container adaptation of DynamicSquare.
 * Includes case-aware TextScramble on the tag and event title plus a kinetic hover CTA.
 */
export function DynamicSquare({
  title,
  tag,
  description,
  buttonText,
  buttonHref,
  className,
  children,
}: DynamicSquareProps) {
  return (
    <div
      className={cn(
        "m3-glass-card-primary relative flex flex-col justify-between gap-6 overflow-hidden rounded-[32px] border border-m3-outline-variant p-7 text-m3-on-primary-container sm:p-8",
        className
      )}
    >
      <style>{`
        @keyframes m3SoftTilePulse {
          0%, 45%, 85%, 100% { opacity: 0; }
          22%, 65% { opacity: 1; }
        }
      `}</style>
      <DecorativeTilesBackground />

      <div className="relative z-20 space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-m3-surface-lowest px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-m3-on-surface">
          <span className="h-1.5 w-1.5 rounded-full bg-m3-primary" />
          <TextScramble trigger="view" durationMs={420}>
            {tag}
          </TextScramble>
        </span>

        <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          <TextScramble trigger="view" durationMs={520}>
            {title}
          </TextScramble>
        </h2>

        <p className="text-sm leading-relaxed opacity-90">{description}</p>
        {children}
      </div>

      <Link
        href={buttonHref}
        className="group relative z-20 inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-m3-primary px-5 text-sm font-bold text-m3-on-primary transition-[border-radius,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:rounded-[18px] hover:shadow-[0_10px_28px_rgba(0,0,0,0.28)] active:scale-[0.98]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
        />
        <span className="relative transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5">
          {buttonText}
        </span>
        <ArrowUpRight
          className="relative h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}

function DecorativeTilesBackground() {
  const totalTiles = 35; // 5 cols × 7 rows for low paint cost & clean rhythm
  const animationDuration = 10;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 grid select-none grid-cols-5 grid-rows-7"
      style={{
        maskImage:
          "radial-gradient(ellipse 85% 75% at 85% 18%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.22) 58%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 75% at 85% 18%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.22) 58%, transparent 100%)",
      }}
    >
      {Array.from({ length: totalTiles }).map((_, idx) => {
        const delay = seededDelay(idx, animationDuration);
        return (
          <div
            key={`m3-tile-${idx}`}
            className="border-b border-r border-current opacity-[0.09]"
          >
            <div
              className="h-full w-full bg-current"
              style={{
                opacity: 0,
                animationName: "m3SoftTilePulse",
                animationIterationCount: "infinite",
                animationTimingFunction: "ease-in-out",
                animationDelay: `${delay}s`,
                animationDuration: `${animationDuration}s`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
