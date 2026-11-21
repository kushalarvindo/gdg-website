"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { GdgAccent } from "@/lib/utils";

export type BgEffectMode = "dots" | "topo" | "field" | "waves";

interface MaterialSeedContextValue {
  seed: GdgAccent;
  setSeed: (seed: GdgAccent) => void;
  bgEffect: BgEffectMode;
  setBgEffect: (mode: BgEffectMode) => void;
  cycleBgEffect: () => void;
  pulseNonce: number;
  triggerPulse: () => void;
  loaderDone: boolean;
  markLoaderDone: () => void;
}

const BG_ORDER: BgEffectMode[] = ["dots", "topo", "field", "waves"];

const MaterialSeedContext = createContext<MaterialSeedContextValue>({
  seed: "blue",
  setSeed: () => {},
  bgEffect: "dots",
  setBgEffect: () => {},
  cycleBgEffect: () => {},
  pulseNonce: 0,
  triggerPulse: () => {},
  loaderDone: false,
  markLoaderDone: () => {},
});

export function useMaterialSeed() {
  return useContext(MaterialSeedContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [seed, setSeedState] = useState<GdgAccent>("blue");
  const [bgEffect, setBgEffectState] = useState<BgEffectMode>("dots");
  const [pulseNonce, setPulseNonce] = useState(0);
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    const savedSeed = window.localStorage.getItem(
      "gdg-m3-seed"
    ) as GdgAccent | null;
    if (savedSeed && ["blue", "green", "red", "yellow"].includes(savedSeed)) {
      setSeedState(savedSeed);
      document.documentElement.setAttribute("data-seed", savedSeed);
    } else {
      document.documentElement.setAttribute("data-seed", "blue");
    }

    const savedBg = window.localStorage.getItem(
      "gdg-m3-bg"
    ) as BgEffectMode | null;
    if (savedBg && BG_ORDER.includes(savedBg)) {
      setBgEffectState(savedBg);
    }
  }, []);

  const setSeed = useCallback((next: GdgAccent) => {
    setSeedState(next);
    document.documentElement.setAttribute("data-seed", next);
    window.localStorage.setItem("gdg-m3-seed", next);
  }, []);

  const setBgEffect = useCallback((mode: BgEffectMode) => {
    setBgEffectState(mode);
    window.localStorage.setItem("gdg-m3-bg", mode);
  }, []);

  const cycleBgEffect = useCallback(() => {
    setBgEffectState((prev) => {
      const next = BG_ORDER[(BG_ORDER.indexOf(prev) + 1) % BG_ORDER.length];
      window.localStorage.setItem("gdg-m3-bg", next);
      return next;
    });
  }, []);

  const triggerPulse = useCallback(() => {
    setPulseNonce((n) => n + 1);
  }, []);

  const markLoaderDone = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <MaterialSeedContext.Provider
        value={{
          seed,
          setSeed,
          bgEffect,
          setBgEffect,
          cycleBgEffect,
          pulseNonce,
          triggerPulse,
          loaderDone,
          markLoaderDone,
        }}
      >
        {children}
      </MaterialSeedContext.Provider>
    </NextThemesProvider>
  );
}
