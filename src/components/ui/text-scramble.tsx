"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const UPPER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const LOWER_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789";
const KEEP_REGEX = /[\s·/#:&'’—–\-.,!?()]/;

interface TextScrambleProps {
  children: string;
  className?: string;
  durationMs?: number;
  replayOnHover?: boolean;
  /**
   * "mount" — plays once on mount
   * "view"  — plays on first visibility (and re-entry on desktop; once on mobile for 60fps)
   * "hover" — plays only on hover/replayKey
   */
  trigger?: "mount" | "view" | "hover";
  replayKey?: number;
}

/**
 * Zero-Reflow Case-Aware TextScramble:
 * Uses an invisible layout-locking clone of the final text so proportional fonts
 * NEVER change line count or height mid-scramble (eliminates all mobile UI shudder!).
 */
export function TextScramble({
  children,
  className,
  durationMs = 440,
  replayOnHover = false,
  trigger = "mount",
  replayKey = 0,
}: TextScrambleProps) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(children);
  const rafRef = useRef(0);
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const wasVisibleRef = useRef(false);
  const lastReplayKeyRef = useRef(replayKey);

  const runScramble = useCallback(() => {
    if (prefersReducedMotion) {
      setDisplay(children);
      return;
    }

    window.cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const target = children;
    const len = target.length;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    const frameInterval = isMobile ? 42 : 28;
    let lastDraw = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      if (progress < 1 && now - lastDraw < frameInterval) {
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;

      const locked = Math.floor(progress * len);
      let next = "";
      for (let i = 0; i < len; i++) {
        const ch = target[i];
        if (i < locked || KEEP_REGEX.test(ch)) {
          next += ch;
        } else {
          const isLower = ch >= "a" && ch <= "z";
          const pool = isLower ? LOWER_CHARS : UPPER_CHARS;
          next += pool[(i * 7 + Math.floor(now / 36)) % pool.length];
        }
      }
      setDisplay(next);
      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [children, durationMs, prefersReducedMotion]);

  useEffect(() => {
    setDisplay(children);
    wasVisibleRef.current = false;

    if (trigger === "mount") {
      runScramble();
      return () => window.cancelAnimationFrame(rafRef.current);
    }

    if (trigger === "view" && rootRef.current) {
      const el = rootRef.current;
      const isMobile = window.innerWidth < 640;

      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) {
            if (!wasVisibleRef.current) {
              wasVisibleRef.current = true;
              runScramble();
              if (isMobile) {
                io.disconnect();
              }
            }
          } else if (!isMobile) {
            wasVisibleRef.current = false;
          }
        },
        { threshold: 0.15 }
      );
      io.observe(el);
      return () => {
        io.disconnect();
        window.cancelAnimationFrame(rafRef.current);
      };
    }

    return () => window.cancelAnimationFrame(rafRef.current);
  }, [children, trigger, runScramble]);

  useEffect(() => {
    if (replayKey !== lastReplayKeyRef.current) {
      lastReplayKeyRef.current = replayKey;
      if (replayKey > 0) {
        runScramble();
      }
    }
  }, [replayKey, runScramble]);

  return (
    <span
      ref={rootRef}
      className={`relative inline-block ${className ?? ""}`}
      onMouseEnter={replayOnHover ? runScramble : undefined}
    >
      {/* Invisible layout anchor locks exact final height & width — zero reflow shudder */}
      <span aria-hidden="true" className="invisible select-none">
        {children}
      </span>
      {/* Visible animated text clipped strictly to the locked box */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {display}
      </span>
      <span className="sr-only">{children}</span>
    </span>
  );
}
