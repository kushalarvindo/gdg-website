"use client";

import React, { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], label, summary, [data-cursor="pointer"]';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

/**
 * Cute, Rounded Frosted-Glass Duotone Mac-Style Cursor:
 * - Soft Bézier-rounded Material 3 Expressive silhouette with crisp Google white rim.
 * - Real live backdrop-filter frosted glass body + translucent two-plane duotone facets.
 * - Compact 20px frosted trailing halo + 4-color Google micro-dots on interactive hover.
 * - Exact click tip anchored at (0, 0); auto-disables on touch devices, reduced motion, and text inputs.
 */
export function CustomCursor() {
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const pulseRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const checkDesktopFine = () =>
      finePointer.matches && !reducedMotion.matches && window.innerWidth >= 768;

    const disableNow = () => {
      document.documentElement.classList.remove("has-custom-cursor");
      setEnabled(false);
    };

    if (!checkDesktopFine()) {
      disableNow();
    } else {
      setEnabled(true);
    }

    const onEnvChange = () => {
      if (!checkDesktopFine()) {
        disableNow();
      } else {
        setEnabled(true);
      }
    };

    finePointer.addEventListener("change", onEnvChange);
    window.addEventListener("resize", onEnvChange, { passive: true });

    if (!checkDesktopFine()) {
      return () => {
        finePointer.removeEventListener("change", onEnvChange);
        window.removeEventListener("resize", onEnvChange);
      };
    }

    let visible = false;
    let interactive = false;
    let pressed = false;
    let overInput = false;

    let mouseX = -100;
    let mouseY = -100;
    let auraX = -100;
    let auraY = -100;
    let rafId = 0;

    const sync = () => {
      const pointer = pointerRef.current;
      const aura = auraRef.current;
      if (!pointer || !aura) return;

      const show = visible && !overInput;
      pointer.style.opacity = show ? "1" : "0";
      aura.style.opacity = show && interactive ? "1" : "0";

      const scale = pressed ? 0.88 : interactive ? 1.08 : 1;
      const rotate = pressed ? -9 : interactive ? -5 : 0;

      // Tip is anchored at SVG (3.6, 3.0) so hotspot aligns dead-on with (mouseX, mouseY)
      pointer.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-3.5px, -3px) rotate(${rotate}deg) scale(${scale})`;
      pointer.dataset.interactive = interactive ? "true" : "false";

      const auraScale = pressed ? 0.78 : interactive ? 1 : 0.65;
      aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%) scale(${auraScale})`;
    };

    const tick = () => {
      auraX += (mouseX - auraX) * 0.18;
      auraY += (mouseY - auraY) * 0.18;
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
      if (!visible) {
        visible = true;
        auraX = e.clientX;
        auraY = e.clientY;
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
      if (!overInput) {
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
      disableNow();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      finePointer.removeEventListener("change", onEnvChange);
      window.removeEventListener("resize", onEnvChange);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden overflow-hidden md:block"
    >
      {/* Compact 20px frosted trailing halo that blooms gently over links & buttons */}
      <div
        ref={auraRef}
        style={{ opacity: 0 }}
        className="m3-cursor-aura fixed left-0 top-0 h-5 w-5 rounded-full transition-opacity duration-200 will-change-transform"
      />

      {/* Crisp click ripple ring at exact pointer tip */}
      <div
        ref={pulseRef}
        className="m3-cursor-pulse fixed left-0 top-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
      />

      {/* Cute Soft-Rounded Frosted-Glass Duotone Mac Pointer */}
      <div
        ref={pointerRef}
        style={{ opacity: 0, transformOrigin: "3.5px 3px" }}
        className="m3-duotone-pointer fixed left-0 top-0 h-[28px] w-[28px] transition-[opacity,filter] duration-150 will-change-transform"
      >
        {/* Layer 1: Real optical backdrop-filter blur clipped softly inside rounded arrow */}
        <div className="m3-pointer-glass-body absolute inset-0" />

        {/* Layer 2: Soft Bézier-rounded duotone facets, white Google rim, and 4-color micro-dots */}
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative block overflow-visible"
        >
          {/* Left facet: translucent Material 3 Primary Seed tint with rounded corners */}
          <path
            d="M4.2 3.1 C3.4 2.7, 2.7 3.4, 3.1 4.2 L8.3 21.4 C8.8 23.1, 11.0 23.4, 11.9 21.8 L14.5 16.4 C14.8 15.8, 14.9 15.6, 14.5 15.1 L4.2 3.1 Z"
            className="m3-pointer-facet-primary"
          />
          {/* Right facet: contrasting translucent duotone plane with rounded wing */}
          <path
            d="M4.2 3.1 L21.4 11.6 C23.1 12.4, 22.8 14.8, 21.0 15.2 L15.4 16.2 C14.9 16.3, 14.7 16.0, 14.5 15.1 L4.2 3.1 Z"
            className="m3-pointer-facet-secondary"
          />
          {/* Soft inner crease */}
          <path
            d="M4.3 3.4 L14.6 15.5"
            className="m3-pointer-crease"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          {/* Smooth rounded Google-style white outline */}
          <path
            d="M4.4 3.2 L21.4 11.6 C23.1 12.4, 22.8 14.8, 21.0 15.2 L15.6 16.2 C15.0 16.3, 14.6 16.7, 14.3 17.2 L11.9 21.8 C11.0 23.4, 8.8 23.1, 8.3 21.4 L3.1 4.5 C2.7 3.3, 3.4 2.7, 4.4 3.2 Z"
            className="m3-pointer-rim"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* Cute 4-color Google micro-constellation nestled near tail on interactive hover */}
          <g className="m3-pointer-google-dots">
            <circle cx="17.8" cy="20.6" r="1.45" fill="#4285F4" />
            <circle cx="21.2" cy="19.6" r="1.45" fill="#EA4335" />
            <circle cx="23.4" cy="17.0" r="1.45" fill="#FBBC04" />
            <circle cx="19.8" cy="23.2" r="1.45" fill="#34A853" />
          </g>
        </svg>
      </div>
    </div>
  );
}
