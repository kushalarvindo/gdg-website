"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useMaterialSeed } from "@/components/layout/theme-provider";

const PETALS = [
  { color: "#4285F4", x: -16, y: -16, delay: 0 },
  { color: "#EA4335", x: 16, y: -16, delay: 0.06 },
  { color: "#FBBC04", x: 16, y: 16, delay: 0.12 },
  { color: "#34A853", x: -16, y: 16, delay: 0.18 },
];

/**
 * Zero-lag, immediate-paint Material 3 Expressive loader.
 * - Starts visible on first paint so content never flashes underneath.
 * - Uses pure GPU-composited transform/opacity keyframes (zero React re-renders).
 * - Signals markLoaderDone() as it lifts so the background canvas boots smoothly after.
 */
export function MaterialLoader() {
  const prefersReducedMotion = useReducedMotion();
  const { markLoaderDone } = useMaterialSeed();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const alreadyPlayed = window.sessionStorage.getItem("gdg-m3-loaded") === "1";
    if (prefersReducedMotion || alreadyPlayed) {
      setVisible(false);
      markLoaderDone();
      return;
    }

    window.sessionStorage.setItem("gdg-m3-loaded", "1");

    const exitTimer = window.setTimeout(() => {
      setVisible(false);
    }, 820);

    const releaseCanvasTimer = window.setTimeout(() => {
      markLoaderDone();
    }, 960);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(releaseCanvasTimer);
    };
  }, [prefersReducedMotion, markLoaderDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading GDG on Campus RVCE"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 bg-m3-surface will-change-transform"
        >
          {/* GPU-only 4-petal Material You Expressive kinetic emblem */}
          <motion.div
            animate={{ rotate: 180 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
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
                  duration: 0.75,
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
            transition={{ duration: 0.35, delay: 0.1 }}
            className="flex flex-col items-center gap-1 text-center"
          >
            <span className="text-sm font-extrabold tracking-tight text-m3-on-surface">
              GDG on Campus
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wider text-m3-on-surface-variant">
              RV College of Engineering
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
