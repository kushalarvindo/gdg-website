"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface M3RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Satisfying Material 3 Expressive spatial spring entrance on scroll.
 */
export function M3Reveal({ children, delay = 0, className }: M3RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 26,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
