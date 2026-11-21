"use client";

import React from "react";
import { Radio } from "lucide-react";
import { useMaterialSeed } from "@/components/layout/theme-provider";

export function PulseTerrainButton() {
  const { triggerPulse } = useMaterialSeed();

  const handleClick = () => {
    // Dispatch a centered ripple click & seismic boost across whichever canvas mode is active
    window.dispatchEvent(
      new PointerEvent("pointerdown", {
        clientX: window.innerWidth * 0.5,
        clientY: window.innerHeight * 0.45,
        bubbles: true,
      })
    );
    triggerPulse();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="m3-state-layer inline-flex min-h-[48px] items-center gap-2 rounded-full border border-m3-outline-variant bg-m3-surface-lowest px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-m3-on-surface transition-[border-radius,transform] duration-200 hover:rounded-[16px] active:scale-[0.97]"
    >
      <Radio className="h-3.5 w-3.5 text-m3-primary" aria-hidden="true" />
      <span>Ripple Wave</span>
    </button>
  );
}
