"use client";

import { useEffect } from "react";

/**
 * Lightweight client-side protection layer:
 * - Disables right-click context menu across the site
 * - Blocks common DevTools / view-source / save-page keyboard shortcuts
 * - Prevents image drag-saving while keeping normal keyboard navigation & search intact
 */
export function SiteGuard() {
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      // Block F12
      if (e.key === "F12") {
        e.preventDefault();
        return;
      }

      // Block DevTools (Ctrl/Cmd + Shift + I / J / C)
      if (mod && e.shiftKey && (key === "i" || key === "j" || key === "c")) {
        e.preventDefault();
        return;
      }

      // Block View Source (Ctrl/Cmd + U) & Save Page (Ctrl/Cmd + S)
      if (mod && (key === "u" || key === "s")) {
        e.preventDefault();
      }
    };

    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.tagName === "IMG") {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("dragstart", onDragStart);

    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return null;
}
