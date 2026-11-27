"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import { ResilientImage } from "@/components/ui/resilient-image";

export interface HoverPreviewMeta {
  title: string;
  subtitle: string;
  image: string;
  badge?: string;
}

interface HoverPreviewTriggerProps {
  preview: HoverPreviewMeta;
  children: React.ReactNode;
  className?: string;
  /** Shows an animated M3 underline on text links (disable for pill/dock buttons). */
  underline?: boolean;
}

/**
 * Bulletproof Material 3 Frosted-Glass Link Hover Preview:
 * - Portals into document.body at zIndex 960 so it floats above all cards & navbars.
 * - Triggers reliably on mouse hover on any desktop/laptop (no brittle matchMedia blocking),
 *   while suppressing on real touch taps (< 768px or recent touchstart).
 */
export function HoverPreviewTrigger({
  preview,
  children,
  className,
  underline = true,
}: HoverPreviewTriggerProps) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const lastTouchRef = useRef(0);

  useEffect(() => {
    setMounted(true);
    const img = new Image();
    img.decoding = "async";
    img.src = preview.image;
  }, [preview.image]);

  const updatePos = useCallback((clientX: number, clientY: number) => {
    const cardW = 264;
    const cardH = 224;
    const gap = 18;
    const topClearance = 76; // Clears sticky floating navbar

    let x = clientX - cardW / 2;
    let y = clientY - cardH - gap;

    if (x + cardW > window.innerWidth - 16) {
      x = window.innerWidth - cardW - 16;
    }
    if (x < 16) x = 16;
    if (y < topClearance) {
      y = Math.min(window.innerHeight - cardH - 16, clientY + gap);
    }

    setPos({ x, y });
  }, []);

  const onEnter = (e: React.MouseEvent) => {
    if (window.innerWidth < 768) return;
    if (Date.now() - lastTouchRef.current < 700) return;
    updatePos(e.clientX, e.clientY);
    setVisible(true);
  };

  const onMove = (e: React.MouseEvent) => {
    if (!visible) return;
    updatePos(e.clientX, e.clientY);
  };

  const onLeave = () => {
    setVisible(false);
  };

  const onTouchStart = () => {
    lastTouchRef.current = Date.now();
    setVisible(false);
  };

  return (
    <>
      <span
        onMouseEnter={onEnter}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onTouchStart={onTouchStart}
        className={`relative inline-flex items-center ${
          underline
            ? "after:absolute after:-bottom-0.5 after:left-0 after:h-[1.5px] after:w-0 after:bg-m3-primary after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:w-full"
            : ""
        } ${className ?? ""}`}
      >
        {children}
      </span>

      {mounted &&
        createPortal(
          <div
            aria-hidden="true"
            style={{
              position: "fixed",
              left: `${pos.x}px`,
              top: `${pos.y}px`,
              zIndex: 960,
              pointerEvents: "none",
            }}
            className={`w-[264px] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              visible
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-2 scale-95 opacity-0"
            }`}
          >
            <div className="m3-glass-drawer overflow-hidden rounded-[22px] border border-m3-outline-variant p-2 text-m3-on-surface shadow-[0_20px_48px_rgba(0,0,0,0.42)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-m3-surface-highest">
                <ResilientImage
                  src={preview.image}
                  alt=""
                  decoding="async"
                  fallbackLabel={preview.badge || preview.title}
                  className="h-full w-full object-cover"
                />
                {preview.badge && (
                  <span className="absolute left-2 top-2 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {preview.badge}
                  </span>
                )}
              </div>
              <div className="px-2 pb-1.5 pt-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-xs font-extrabold tracking-tight text-m3-on-surface">
                    {preview.title}
                  </p>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-m3-primary" />
                </div>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-m3-on-surface-variant">
                  {preview.subtitle}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
