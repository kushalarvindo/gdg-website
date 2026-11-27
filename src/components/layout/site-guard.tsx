"use client";

import { useEffect } from "react";

/**
 * Prevents accidental image drag-saving while leaving standard browser context
 * menus, inspection DevTools, and keyboard shortcuts untouched for accessibility.
 */
export function SiteGuard() {
  useEffect(() => {
    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.tagName === "IMG") {
        e.preventDefault();
      }
    };

    document.addEventListener("dragstart", onDragStart);
    return () => {
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return null;
}
