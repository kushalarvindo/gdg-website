"use client";

import React, { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], label, summary, [data-cursor="pointer"]';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

/**
 * Refined Frosted-Glass Duotone Mac-Style Cursor:
 * - Zero stray background aura bubble; just the sculpted frosted-glass pointer,
 *   crisp inner specular ridge, white Google rim, and subtle 4-color Google micro-dots on hover.
 * - Softly scales + tilts on interactive elements and emits a crisp tip pulse on click.
 * - Auto-disables on viewports < 768px, reduced motion, or real touch input.
 */
export function CustomCursor() {
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const pulseRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const anyFine = window.matchMedia("(any-pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      const ok =
        anyFine.matches && !reducedMotion.matches && window.innerWidth >= 768;
      setEnabled(ok);
      if (!ok) {
        document.documentElement.classList.remove("has-custom-cursor");
      }
    };

    evaluate();
    anyFine.addEventListener("change", evaluate);
    reducedMotion.addEventListener("change", evaluate);
    window.addEventListener("resize", evaluate, { passive: true });

    return () => {
      anyFine.removeEventListener("change", evaluate);
      reducedMotion.removeEventListener("change", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    let visible = false;
    let interactive = false;
    let pressed = false;
    let overInput = false;

    let mouseX = -100;
    let mouseY = -100;
    let rafId = 0;

    const sync = () => {
      const pointer = pointerRef.current;
      if (!pointer) return;

      const show = visible && !overInput;
      pointer.style.opacity = show ? "1" : "0";

      const scale = pressed ? 0.88 : interactive ? 1.08 : 1;
      const rotate = pressed ? -9 : interactive ? -5 : 0;

      pointer.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-3.5px, -3px) rotate(${rotate}deg) scale(${scale})`;
      pointer.dataset.interactive = interactive ? "true" : "false";
    };

    const tick = () => {
      sync();
      rafId = window.requestAnimationFrame(tick);
    };

    const triggerClickPulse = (x: number, y: number) => {
      const pulse = pulseRef.current;
      if (!pulse) return;
      pulse.style.left = `${x}px`;
      pulse.style.top = `${y}px`;
      pulse.classList.remove("m3-cursor-pulse-active");
      void pulse.offsetWidth;
      pulse.classList.add("m3-cursor-pulse-active");
    };

    const onMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) {
        visible = false;
        document.documentElement.classList.remove("has-custom-cursor");
        return;
      }
      if (!visible) {
        visible = true;
        document.documentElement.classList.add("has-custom-cursor");
      }
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as Element | null;
      overInput = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
      interactive = !overInput && Boolean(target?.closest(INTERACTIVE_SELECTOR));
    };

    const onMouseDown = (e: MouseEvent) => {
      pressed = true;
      if (!overInput && visible) {
        triggerClickPulse(e.clientX, e.clientY);
      }
    };

    const onMouseUp = () => {
      pressed = false;
    };

    const onMouseLeave = () => {
      visible = false;
    };

    const onTouchStart = () => {
      visible = false;
      document.documentElement.classList.remove("has-custom-cursor");
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden overflow-hidden md:block"
    >
      {/* Crisp click ripple ring at exact pointer tip */}
      <div
        ref={pulseRef}
        className="m3-cursor-pulse fixed left-0 top-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
      />

      {/* Cute Soft-Rounded Frosted-Glass Duotone Mac Pointer */}
      <div
        ref={pointerRef}
        style={{ opacity: 0, transformOrigin: "3.5px 3px" }}
        className="m3-duotone-pointer fixed left-0 top-0 h-[28px] w-[28px] transition-[opacity,filter] duration-150 will-change-transform"
      >
        <div className="m3-pointer-glass-body absolute inset-0" />
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative block overflow-visible"
        >
          <path
            d="M4.2 3.1 C3.4 2.7, 2.7 3.4, 3.1 4.2 L8.3 21.4 C8.8 23.1, 11.0 23.4, 11.9 21.8 L14.5 16.4 C14.8 15.8, 14.9 15.6, 14.5 15.1 L4.2 3.1 Z"
            className="m3-pointer-facet-primary"
          />
          <path
            d="M4.2 3.1 L21.4 11.6 C23.1 12.4, 22.8 14.8, 21.0 15.2 L15.4 16.2 C14.9 16.3, 14.7 16.0, 14.5 15.1 L4.2 3.1 Z"
            className="m3-pointer-facet-secondary"
          />
          <path
            d="M4.3 3.4 L14.6 15.5"
            className="m3-pointer-crease"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <path
            d="M4.4 3.2 L21.4 11.6 C23.1 12.4, 22.8 14.8, 21.0 15.2 L15.6 16.2 C15.0 16.3, 14.6 16.7, 14.3 17.2 L11.9 21.8 C11.0 23.4, 8.8 23.1, 8.3 21.4 L3.1 4.5 C2.7 3.3, 3.4 2.7, 4.4 3.2 Z"
            className="m3-pointer-rim"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <g className="m3-pointer-google-dots">
            <circle cx="17.8" cy="20.6" r="1.4" fill="#4285F4" />
            <circle cx="21.0" cy="19.6" r="1.4" fill="#EA4335" />
            <circle cx="23.1" cy="17.1" r="1.4" fill="#FBBC04" />
            <circle cx="19.7" cy="23.1" r="1.4" fill="#34A853" />
          </g>
        </svg>
      </div>
    </div>
  );
}
