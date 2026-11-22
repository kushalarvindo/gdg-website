"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useMaterialSeed } from "@/components/layout/theme-provider";

const GOOGLE_COLORS = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

const PETALS = [
  { color: "#4285F4", x: -16, y: -16, delay: 0 },
  { color: "#EA4335", x: 16, y: -16, delay: 0.05 },
  { color: "#FBBC04", x: 16, y: 16, delay: 0.1 },
  { color: "#34A853", x: -16, y: 16, delay: 0.15 },
];

/**
 * Refined Kinetic 4-Petal Bloom + Silky Halftone Dot-Matrix Dissolve Loader:
 * - Works reliably on both desktop and mobile (uses dvh/client dimensions, dpr=1 on mobile,
 *   and plays on explicit page reloads instead of silently skipping via stale sessionStorage).
 * - Zero AnimatePresence exit deadlock + 2.2s fail-safe so it can never hang.
 */
export function MaterialLoader() {
  const { markLoaderDone } = useMaterialSeed();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<"solid" | "morphing" | "done">("solid");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const navEntry = performance.getEntriesByType?.(
      "navigation"
    )?.[0] as PerformanceNavigationTiming | undefined;
    const isReload = navEntry?.type === "reload";
    const alreadyPlayed =
      !isReload && window.sessionStorage.getItem("gdg-m3-loaded") === "1";

    if (prefersReducedMotion || alreadyPlayed) {
      setPhase("done");
      markLoaderDone();
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      window.sessionStorage.setItem("gdg-m3-loaded", "1");
      setPhase("done");
      markLoaderDone();
      return;
    }

    let rafId = 0;
    let finished = false;
    let morphStarted = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.cancelAnimationFrame(rafId);
      window.sessionStorage.setItem("gdg-m3-loaded", "1");
      markLoaderDone();
      setPhase("done");
    };

    const failSafe = window.setTimeout(finish, 1500);

    let width = Math.max(window.innerWidth, document.documentElement.clientWidth);
    let height = Math.max(window.innerHeight, document.documentElement.clientHeight);

    const sizeCanvas = () => {
      width = Math.max(window.innerWidth, document.documentElement.clientWidth);
      height = Math.max(window.innerHeight, document.documentElement.clientHeight);
      // Cap DPR to 1 on mobile viewports for silky 60fps mobile GPU performance
      const dpr = width < 640 ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    sizeCanvas();
    window.addEventListener("resize", sizeCanvas, { passive: true });

    const HOLD_MS = 380;
    const MORPH_MS = 540;
    const TOTAL_MS = HOLD_MS + MORPH_MS;
    const startTime = performance.now();

    const draw = (now: number) => {
      if (finished) return;
      const elapsed = now - startTime;

      const isDark = document.documentElement.classList.contains("dark");
      const bgFill =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--md-sys-color-surface")
          .trim() || (isDark ? "#0d111a" : "#f6f8fc");

      ctx.clearRect(0, 0, width, height);

      if (elapsed < HOLD_MS) {
        ctx.fillStyle = bgFill;
        ctx.fillRect(0, 0, width, height);
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      if (!morphStarted) {
        morphStarted = true;
        markLoaderDone();
        setPhase("morphing");
      }

      const morphT = Math.min(1, (elapsed - HOLD_MS) / MORPH_MS);
      const easedWave =
        morphT < 0.5
          ? 4 * morphT * morphT * morphT
          : 1 - Math.pow(-2 * morphT + 2, 3) / 2;

      const spacing = width < 640 ? 34 : 30;
      const maxCellRadius = spacing * 0.76;
      const finalDotRadius = 1.45;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const bandWidth = width < 640 ? 240 : 320;
      const maxDist = Math.hypot(cx, cy) + spacing * 2;
      const waveRadius = easedWave * (maxDist + bandWidth);

      const endFade =
        morphT > 0.74 ? Math.max(0, 1 - (morphT - 0.74) / 0.26) : 1;

      ctx.beginPath();
      const prismBuckets: { x: number; y: number; r: number }[][] = [
        [],
        [],
        [],
        [],
      ];

      let rowIdx = 0;
      for (let y = spacing / 2; y < height + spacing; y += spacing) {
        let colIdx = 0;
        for (let x = spacing / 2; x < width + spacing; x += spacing) {
          const dist = Math.hypot(x - cx, y - cy);
          const raw = (waveRadius - dist) / bandWidth;
          const local = Math.max(0, Math.min(1, raw));

          if (local <= 0) {
            ctx.moveTo(x + maxCellRadius, y);
            ctx.arc(x, y, maxCellRadius, 0, Math.PI * 2);
          } else {
            const shrink = 1 - Math.pow(1 - local, 3.2);
            const r = maxCellRadius * (1 - shrink) + finalDotRadius * shrink;

            if (r > 0.35 && endFade > 0.02) {
              ctx.moveTo(x + r, y);
              ctx.arc(x, y, r, 0, Math.PI * 2);
            }

            if (local > 0.35 && local < 0.82 && endFade > 0.05) {
              const colorIdx = (rowIdx + colIdx) % 4;
              const glintR = Math.max(1.3, Math.min(3.2, r * 0.32));
              prismBuckets[colorIdx].push({ x, y, r: glintR });
            }
          }
          colIdx++;
        }
        rowIdx++;
      }

      ctx.save();
      ctx.globalAlpha = endFade;
      ctx.fillStyle = bgFill;
      ctx.fill();
      ctx.restore();

      for (let c = 0; c < 4; c++) {
        const bucket = prismBuckets[c];
        if (bucket.length === 0) continue;
        ctx.save();
        ctx.globalAlpha = 0.42 * endFade;
        ctx.fillStyle = GOOGLE_COLORS[c];
        ctx.beginPath();
        for (let i = 0; i < bucket.length; i++) {
          const d = bucket[i];
          ctx.moveTo(d.x + d.r, d.y);
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }

      if (elapsed < TOTAL_MS) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        finish();
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.clearTimeout(failSafe);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", sizeCanvas);
    };
  }, [markLoaderDone]);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading GDG on Campus RVCE"
      style={{ zIndex: 980 }}
      className={`fixed inset-0 flex h-dvh w-screen flex-col items-center justify-center ${
        phase === "morphing" ? "pointer-events-none bg-transparent" : "bg-m3-surface"
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-dvh w-screen"
      />

      <div
        className={`relative z-10 flex flex-col items-center gap-6 transition-all duration-300 ease-out ${
          phase === "morphing"
            ? "scale-105 opacity-0 blur-[3px]"
            : "scale-100 opacity-100"
        }`}
      >
        <motion.div
          animate={{ rotate: 180 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-16 w-16 items-center justify-center will-change-transform"
        >
          {PETALS.map((petal) => (
            <motion.span
              key={petal.color}
              initial={{ x: 0, y: 0, scale: 0.4, borderRadius: "50%" }}
              animate={{
                x: [0, petal.x, petal.x * 0.72],
                y: [0, petal.y, petal.y * 0.72],
                scale: [0.4, 1.05, 0.92],
                borderRadius: ["50%", "36%", "50%"],
              }}
              transition={{
                duration: 0.38,
                delay: petal.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ backgroundColor: petal.color }}
              className="absolute h-6 w-6 will-change-transform"
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.08 }}
          className="flex flex-col items-center gap-1 text-center"
        >
          <span className="text-sm font-extrabold tracking-tight text-m3-on-surface">
            GDG on Campus
          </span>
          <span className="font-mono text-[11px] font-medium tracking-wider text-m3-on-surface-variant">
            RV College of Engineering
          </span>
        </motion.div>
      </div>
    </div>
  );
}
