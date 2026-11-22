"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useMaterialSeed } from "@/components/layout/theme-provider";

const FIREWORK_COLORS = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

interface Ripple {
  x: number;
  y: number;
  born: number;
  maxRadius: number;
  duration: number;
  color: string;
  soft: boolean;
}

/**
 * High-FPS Multi-Mode Interactive Canvas Background:
 * - Batched path drawing (~5 fill calls/frame instead of 2,000+) for buttery 60–120 FPS.
 * - Subtle, natural autonomous firework ripples blooming randomly across the dot field
 *   in Google's 4 colours, plus interactive cursor waves & click bursts.
 */
export function FractalDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const { seed, bgEffect, pulseNonce, loaderDone } = useMaterialSeed();
  const seismicRef = useRef(0);

  useEffect(() => {
    if (pulseNonce > 0) {
      seismicRef.current = 1.0;
    }
  }, [pulseNonce]);

  useEffect(() => {
    if (!loaderDone) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let simTime = 0;
    let lastTs = 0;
    let isTabVisible = document.visibilityState === "visible";
    let nextAutoBurstAt = performance.now() + 900;

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
      lastMoveAt: 0,
      energy: 0,
    };
    let ripples: Ripple[] = [];

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.classList.contains("dark");
      const baseColor =
        styles.getPropertyValue("--md-sys-color-outline-variant").trim() ||
        (isDark ? "#313b4e" : "#c4cbda");
      const accentColor =
        styles.getPropertyValue("--md-sys-seed-hex").trim() || "#4285f4";
      return { baseColor, accentColor, isDark };
    };

    let colors = readColors();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.25 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      colors = readColors();
    };

    let lastColorIdx = -1;
    const spawnAutoFirework = (now: number) => {
      const maxRipples = width < 640 ? 5 : 9;
      if (ripples.length >= maxRipples || width < 100 || height < 100) return;
      const marginY = height * 0.08;
      // Strongly bias (~84%) toward the open left & right blank side gutters
      let x: number;
      if (width < 640) {
        x = width * (0.08 + Math.random() * 0.84);
      } else {
        const roll = Math.random();
        if (roll < 0.42) {
          x = width * (0.02 + Math.random() * 0.16);
        } else if (roll < 0.84) {
          x = width * (0.82 + Math.random() * 0.16);
        } else {
          x = width * (0.22 + Math.random() * 0.56);
        }
      }
      // Guarantee consecutive ripples always alternate across all 4 Google colours
      let colorIdx = Math.floor(Math.random() * FIREWORK_COLORS.length);
      if (colorIdx === lastColorIdx) {
        colorIdx = (colorIdx + 1 + Math.floor(Math.random() * 3)) % FIREWORK_COLORS.length;
      }
      lastColorIdx = colorIdx;

      ripples.push({
        x,
        y: marginY + Math.random() * (height - marginY * 2),
        born: now,
        maxRadius: 115 + Math.random() * 90,
        duration: 1450 + Math.random() * 650,
        color: FIREWORK_COLORS[colorIdx],
        soft: true,
      });
    };

    // --- 1. BATCHED FRACTAL DOTS + SUBTLE AUTONOMOUS FIREWORKS (DEFAULT) ---
    const renderDots = (now: number) => {
      const idleMs = now - pointer.lastMoveAt;
      const targetEnergy = pointer.active && idleMs < 10000 ? 1 : 0;
      pointer.energy +=
        (targetEnergy - pointer.energy) * (targetEnergy > pointer.energy ? 0.14 : 0.025);
      if (pointer.energy < 0.004 && targetEnergy === 0) pointer.energy = 0;

      const spacing = width < 640 ? 34 : 30;
      const time = now * 0.0011;
      const influenceRadius = 165;
      const influenceSq = influenceRadius * influenceRadius;

      // Batch dots into 1 base path + up to 5 accent colour buckets for ultra-smooth FPS
      const accentBuckets: Record<string, { x: number; y: number; r: number }[]> =
        {};

      ctx.fillStyle = colors.baseColor;
      ctx.globalAlpha = colors.isDark ? 0.36 : 0.32;
      ctx.beginPath();

      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const wave =
            Math.sin(x * 0.013 + time) * Math.cos(y * 0.013 - time * 0.75);
          let radius = 1.15 + wave * 0.25;
          let offsetX = 0;
          let offsetY = 0;
          let accentColor: string | null = null;
          let accentStrength = 0;

          // Pointer proximity wave (smoothly dims back into resting dots after 10s idle)
          if (pointer.energy > 0.01) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < influenceSq) {
              const dist = Math.sqrt(distSq);
              const t = 1 - dist / influenceRadius;
              const eased = t * t * (3 - 2 * t) * pointer.energy;
              radius += eased * 2.1;
              if (dist > 1) {
                offsetX += (dx / dist) * eased * 5;
                offsetY += (dy / dist) * eased * 5;
              }
              if (eased > 0.2) {
                accentColor = colors.accentColor;
                accentStrength = eased;
              }
            }
          }

          // Autonomous subtle firework ripples & click bursts
          for (let i = 0; i < ripples.length; i++) {
            const rp = ripples[i];
            const progress = (now - rp.born) / rp.duration;
            if (progress < 0 || progress >= 1) continue;

            // Ease-out radial expansion so ripples decelerate naturally like fireworks
            const easedProg = 1 - Math.pow(1 - progress, 2.4);
            const ringRadius = easedProg * rp.maxRadius;
            const dx = x - rp.x;
            const dy = y - rp.y;
            const dist = Math.hypot(dx, dy);
            const bandWidth = rp.soft ? 28 : 42;
            const band = Math.abs(dist - ringRadius);

            if (band < bandWidth) {
              const ringProfile = 1 - band / bandWidth;
              // Fade in quickly, fade out smoothly
              const env =
                Math.sin(Math.min(1, progress * 3) * (Math.PI * 0.5)) *
                Math.pow(1 - progress, 1.35);
              const strength = ringProfile * env * (rp.soft ? 0.85 : 1.15);
              if (strength > 0.08) {
                radius += strength * (rp.soft ? 1.85 : 2.5);
                if (dist > 1) {
                  offsetX += (dx / dist) * strength * (rp.soft ? 2.8 : 4.5);
                  offsetY += (dy / dist) * strength * (rp.soft ? 2.8 : 4.5);
                }
                if (strength > accentStrength) {
                  accentStrength = strength;
                  accentColor = rp.color;
                }
              }
            }
          }

          const drawX = x + offsetX;
          const drawY = y + offsetY;
          const clampedR = Math.max(0.75, radius);

          if (accentColor) {
            if (!accentBuckets[accentColor]) accentBuckets[accentColor] = [];
            accentBuckets[accentColor].push({ x: drawX, y: drawY, r: clampedR });
          } else {
            ctx.moveTo(drawX + clampedR, drawY);
            ctx.arc(drawX, drawY, clampedR, 0, 6.2832);
          }
        }
      }
      ctx.fill();

      // Draw each colour bucket in a single batched path call
      const bucketKeys = Object.keys(accentBuckets);
      for (let b = 0; b < bucketKeys.length; b++) {
        const col = bucketKeys[b];
        const pts = accentBuckets[col];
        ctx.fillStyle = col;
        ctx.globalAlpha = colors.isDark ? 0.86 : 0.74;
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    // --- 2. TOPOGRAPHIC CONTOUR SURFACE ---
    const getContourLayout = (w: number, h: number) => {
      if (w >= 1024) {
        return { cx: w * 0.66, cy: h * 0.5, scale: Math.min(w * 0.36, h * 0.46) };
      }
      return { cx: w * 0.5, cy: h * 0.38, scale: Math.min(w * 0.44, h * 0.32) };
    };

    const renderTopo = (t: number) => {
      const { cx, cy, scale } = getContourLayout(width, height);
      const spacing = Math.max(10.5, scale / 21);
      const minRadius = Math.max(0.6, spacing * 0.075);
      const maxRadius = spacing * 0.5;
      const topFadeEnd = height * 0.18;
      const bottomFadeStart = height * 0.82;
      const boost = seismicRef.current;

      ctx.fillStyle = colors.accentColor;
      ctx.globalAlpha = colors.isDark ? 0.28 : 0.22;
      ctx.beginPath();

      const startCol = Math.floor(-cx / spacing) - 1;
      const endCol = Math.ceil((width - cx) / spacing) + 1;
      const startRow = Math.floor(-cy / spacing) - 1;
      const endRow = Math.ceil((height - cy) / spacing) + 1;

      for (let r = startRow; r <= endRow; r++) {
        const py = cy + r * spacing;
        let vFade = 1.0;
        if (py < topFadeEnd) {
          const ny = Math.max(0, Math.min(1, py / topFadeEnd));
          vFade = ny * ny * (3 - 2 * ny);
        } else if (py > bottomFadeStart) {
          const ny = Math.max(0, Math.min(1, (height - py) / (height - bottomFadeStart)));
          vFade = ny * ny * (3 - 2 * ny);
        }
        if (vFade <= 0.01) continue;

        for (let c = startCol; c <= endCol; c++) {
          const px = cx + c * spacing;
          let nx = (px - cx) / scale;
          let ny = (py - cy) / scale;

          if (pointer.active) {
            const dxp = px - pointer.x;
            const dyp = py - pointer.y;
            const distP = Math.hypot(dxp, dyp);
            const inf = scale * 0.7;
            if (distP < inf) {
              const f = Math.pow(1 - distP / inf, 2);
              nx -= (dxp / (distP + 1)) * f * 0.05;
              ny -= (dyp / (distP + 1)) * f * 0.05;
            }
          }

          const rad = Math.hypot(nx * 1.04, ny * 0.96);
          const theta = Math.atan2(ny * 0.96, nx * 1.04);
          let dTheta = theta - 2.31;
          while (dTheta > Math.PI) dTheta -= Math.PI * 2;
          while (dTheta < -Math.PI) dTheta += Math.PI * 2;
          const indent = 0.165 * Math.exp(-Math.pow(dTheta / 0.44, 2));
          const d =
            rad +
            indent -
            0.045 * Math.cos(theta * 2 + 0.55) -
            (0.022 + boost * 0.03) * Math.sin(rad * 14 - t * 2.8) * Math.min(1, rad * 2.5);

          if (d < 0.255) continue;

          let val = 0;
          const centers = [0.345, 0.515, 0.68, 0.845];
          const widths = [0.068, 0.062, 0.056, 0.052];
          const peaks = [1.0, 0.84, 0.66, 0.48];
          for (let i = 0; i < 4; i++) {
            const distR = Math.abs(d - (centers[i] + 0.016 * Math.sin(t * 2.8 - i * 1.15)));
            if (distR < widths[i]) {
              val = Math.max(val, peaks[i] * Math.pow(Math.cos((distR / widths[i]) * Math.PI * 0.5), 1.35));
            }
          }
          const radius = (minRadius + val * (maxRadius - minRadius)) * vFade;
          if (radius > 0.25) {
            ctx.moveTo(px + radius, py);
            ctx.arc(px, py, radius, 0, 6.2832);
          }
        }
      }
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    // --- 3. BATCHED KINETIC VECTOR FIELD (Desktop + Mobile Autonomous Flow) ---
    const renderVectorField = (now: number) => {
      const isMobile = width < 640;
      const spacing = isMobile ? 32 : 36;
      const time = now * 0.001;
      const influenceRadius = isMobile ? 165 : 210;
      ctx.lineCap = "round";

      // Autonomous gently drifting magnetic focal point so mobile (no hover) stays alive
      const autoX = width * (0.5 + 0.34 * Math.sin(time * 0.55));
      const autoY = height * (0.5 + 0.32 * Math.cos(time * 0.42));
      const pointerFresh = pointer.active && now - pointer.lastMoveAt < 10000;
      const focalX = pointerFresh ? pointer.x : autoX;
      const focalY = pointerFresh ? pointer.y : autoY;

      ctx.strokeStyle = colors.baseColor;
      ctx.globalAlpha = colors.isDark ? 0.56 : 0.44;
      ctx.lineWidth = isMobile ? 1.45 : 1.35;
      ctx.beginPath();

      const accentSegs: number[] = [];

      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          let angle =
            Math.sin(x * 0.008 + time) * Math.cos(y * 0.008 - time) * 1.15;
          let length = isMobile ? 10 : 9;
          let useAccent = false;

          const dx = focalX - x;
          const dy = focalY - y;
          const dist = Math.hypot(dx, dy);
          if (dist < influenceRadius) {
            const t = 1 - dist / influenceRadius;
            const eased = t * t * (3 - 2 * t);
            angle = Math.atan2(dy, dx);
            length = (isMobile ? 10 : 9) + eased * 10;
            if (eased > 0.2) useAccent = true;
          }

          const half = length / 2;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          if (useAccent) {
            accentSegs.push(x - cos * half, y - sin * half, x + cos * half, y + sin * half);
          } else {
            ctx.moveTo(x - cos * half, y - sin * half);
            ctx.lineTo(x + cos * half, y + sin * half);
          }
        }
      }
      ctx.stroke();

      if (accentSegs.length > 0) {
        ctx.strokeStyle = colors.accentColor;
        ctx.globalAlpha = pointer.active ? 0.82 : 0.68;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let i = 0; i < accentSegs.length; i += 4) {
          ctx.moveTo(accentSegs[i], accentSegs[i + 1]);
          ctx.lineTo(accentSegs[i + 2], accentSegs[i + 3]);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    // --- 4. INTERACTIVE TOPOGRAPHIC WAVES ---
    const renderWaves = (now: number) => {
      const time = now * 0.0011;
      const rows = Math.max(9, Math.floor(height / 76));
      const stepX = 20;

      for (let row = 0; row <= rows; row++) {
        const baseY = (row / rows) * height;
        const isAccentRow = row % 3 === 1;
        ctx.beginPath();
        ctx.strokeStyle = isAccentRow ? colors.accentColor : colors.baseColor;
        ctx.globalAlpha = isAccentRow
          ? colors.isDark
            ? 0.34
            : 0.26
          : colors.isDark
          ? 0.4
          : 0.34;
        ctx.lineWidth = isAccentRow ? 1.7 : 1.15;

        for (let x = 0; x <= width + stepX; x += stepX) {
          let y =
            baseY +
            Math.sin(x * 0.007 + time + row * 0.7) * 14 +
            Math.cos(x * 0.004 - time * 0.7 + row) * 8;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 185) {
              const t = 1 - dist / 185;
              y += (dy >= 0 ? 1 : -1) * t * t * 30;
            }
          }

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const render = (now: number) => {
      if (!isTabVisible) return;

      if (!lastTs) lastTs = now;
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      simTime += dt;

      if (seismicRef.current > 0.001) {
        seismicRef.current *= Math.pow(0.25, dt);
      } else {
        seismicRef.current = 0;
      }

      // Trigger subtle autonomous firework ripples at natural random intervals
      if (bgEffect === "dots" && now >= nextAutoBurstAt) {
        spawnAutoFirework(now);
        nextAutoBurstAt = now + 580 + Math.random() * 620;
      }

      ripples = ripples.filter((r) => now - r.born < r.duration);

      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        const lerp = Math.min(1, dt * 11);
        pointer.x += (pointer.targetX - pointer.x) * lerp;
        pointer.y += (pointer.targetY - pointer.y) * lerp;
      }

      if (bgEffect === "topo") {
        renderTopo(simTime);
      } else if (bgEffect === "field") {
        renderVectorField(now);
      } else if (bgEffect === "waves") {
        renderWaves(now);
      } else {
        renderDots(now);
      }

      rafId = window.requestAnimationFrame(render);
    };

    resize();
    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, width, height);
      renderDots(0);
    } else {
      rafId = window.requestAnimationFrame(render);
    }

    const observer = new MutationObserver(() => {
      colors = readColors();
      if (prefersReducedMotion) {
        ctx.clearRect(0, 0, width, height);
        renderDots(0);
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-seed"],
    });

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      if (isTabVisible && !prefersReducedMotion) {
        lastTs = 0;
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      pointer.active = true;
      pointer.lastMoveAt = performance.now();
    };

    const onPointerDown = (e: PointerEvent) => {
      pointer.lastMoveAt = performance.now();
      if (!prefersReducedMotion) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          born: performance.now(),
          maxRadius: 240,
          duration: 1400,
          color: colors.accentColor,
          soft: false,
        });
        seismicRef.current = Math.max(seismicRef.current, 0.75);
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [resolvedTheme, seed, bgEffect, loaderDone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block h-full w-full"
    />
  );
}
