"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface BlurRevealProps {
  children: string;
  as?: "p" | "h1" | "h2" | "h3" | "span" | "div";
  delay?: number;
  stagger?: number;
  className?: string;
  trigger?: "mount" | "view";
}

/**
 * Performance-tuned 21st.dev Blur Reveal:
 * Uses soft blur + upward spring on short display headlines (<= 8 words) and
 * ultra-fast GPU transform+opacity stagger on longer paragraphs so scroll stays 60–120 FPS.
 */
export function BlurReveal({
  children,
  as = "p",
  delay = 0,
  stagger = 0.024,
  className,
  trigger = "view",
}: BlurRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  if (prefersReducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const words = children.split(" ");
  const useBlur = words.length <= 8;

  return (
    <Tag className={cn("inline-block", className)}>
      {words.map((word, idx) => {
        const initial = useBlur
          ? { opacity: 0, y: 10, filter: "blur(4px)" }
          : { opacity: 0, y: 8 };
        const target = useBlur
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 1, y: 0 };

        const animProps =
          trigger === "mount"
            ? { initial, animate: target }
            : {
                initial,
                whileInView: target,
                viewport: { once: true, amount: 0.2 },
              };

        return (
          <motion.span
            key={`${word}-${idx}`}
            {...animProps}
            transition={{
              duration: 0.34,
              delay: delay + Math.min(idx * stagger, 0.42),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block will-change-transform"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        );
      })}
    </Tag>
  );
}
