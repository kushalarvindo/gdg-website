"use client";

import * as React from "react";
import Link from "next/link";
import { HoverPreviewTrigger, type HoverPreviewMeta } from "@/components/ui/hover-preview";
import { useTheme } from "next-themes";
import { useMaterialSeed } from "@/components/layout/theme-provider";

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const FOOTER_PREVIEWS: Record<string, HoverPreviewMeta> = {
  Home: {
    title: "GDG on Campus · Home",
    subtitle: "Hero showcase, live next-event countdown, and chapter recaps.",
    badge: "Page",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=840&q=75",
  },
  Events: {
    title: "Community Events",
    subtitle: "12 workshops, study jams, and hackathons with Quick Peek & Season Timeline.",
    badge: "Page",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=840&q=75",
  },
  Team: {
    title: "Meet the Builders",
    subtitle: "Interactive 3D lanyard badge rail and vertical leads directory.",
    badge: "Page",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=840&q=75",
  },
  "AI & ML": {
    title: "AI & ML Track",
    subtitle: "Gemini API agent labs, RAG pipelines, and applied ML study jams.",
    badge: "Track",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=840&q=75",
  },
  Cloud: {
    title: "Cloud & DevSecOps",
    subtitle: "Containers, Cloud Run deploys, and shipping secure student apps.",
    badge: "Track",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=840&q=75",
  },
  "Web & UI": {
    title: "Web & UI Track",
    subtitle: "Material 3 Expressive interfaces, Next.js, and design systems.",
    badge: "Track",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=840&q=75",
  },
  Android: {
    title: "Android & Compose",
    subtitle: "Jetpack Compose spring motion, Kotlin, and adaptive mobile UI.",
    badge: "Track",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=840&q=75",
  },
  "GDG Chapter Portal": {
    title: "Official GDG Chapter Portal",
    subtitle: "Browse chapter announcements and upcoming RVCE sessions on gdg.community.dev.",
    badge: "External",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=840&q=75",
  },
  GitHub: {
    title: "GDG RVCE GitHub",
    subtitle: "Starter repos, workshop templates, and open-source student builds.",
    badge: "External",
    image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=840&q=75",
  },
  LinkedIn: {
    title: "GDG RVCE LinkedIn",
    subtitle: "Event highlights, speaker spotlights, and campus community updates.",
    badge: "External",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=840&q=75",
  },
};

const COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Events", href: "/events" },
      { label: "Team", href: "/team" },
    ],
  },
  {
    title: "Tracks",
    links: [
      { label: "AI & ML", href: "/events?track=AI%20%26%20ML" },
      { label: "Cloud", href: "/events?track=Cloud" },
      { label: "Web & UI", href: "/events?track=Web%20%26%20UI" },
      { label: "Android", href: "/events?track=Android" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "GDG Chapter Portal", href: "https://gdg.community.dev/", external: true },
      { label: "GitHub", href: "https://github.com/", external: true },
      { label: "LinkedIn", href: "https://linkedin.com/", external: true },
    ],
  },
];

// Calibrated Google 4-colour palettes for crisp Light & Dark mode clarity
const GDG_RGB_DARK: [number, number, number][] = [
  [102, 157, 246], // Luminous Blue
  [242, 139, 130], // Luminous Red
  [253, 214, 99],  // Luminous Yellow
  [129, 201, 149], // Luminous Green
];

const GDG_RGB_LIGHT: [number, number, number][] = [
  [26, 115, 232],  // Crisp Google Blue  #1A73E8
  [217, 48, 37],   // Crisp Google Red   #D93025
  [232, 148, 0],   // Rich Amber-Gold    #E89400 (never muddy on white)
  [30, 142, 62],   // Crisp Google Green #1E8E3E
];

const SANS_STACK = '"Plus Jakarta Sans", "Inter", system-ui, sans-serif';

function hwfStep(
  x: number,
  y: number,
  vx: number,
  vy: number,
  hx: number,
  hy: number,
  px: number,
  py: number,
  r: number
) {
  const dx = x - px;
  const dy = y - py;
  const d2 = dx * dx + dy * dy;
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001;
    const f = (1 - d / r) * 2.6;
    vx += (dx / d) * f;
    vy += (dy / d) * f;
  }
  vx = (vx + (hx - x) * 0.065) * 0.82;
  vy = (vy + (hy - y) * 0.065) * 0.82;
  return [x + vx, y + vy, vx, vy];
}

function hwfFitSize(measured: number, width: number) {
  return measured > 0 ? (width / measured) * 100 : 0;
}

/**
 * Refined Swiss-Editorial Halftone Wordmark Footer:
 * - Precision non-overlapping micro-dots (strict radius cap = gap * 0.35) so
 *   "GDG RVCE" stays razor-sharp, never blobby.
 * - Tasteful ink-toned base at rest with a silky 4-colour Google prismatic
 *   light wave sweeping across the letters + vivid 4-colour bloom on cursor
 *   displacement, scroll-in assembly, and click shockwaves.
 */
export function HalftoneWordmarkFooter() {
  const { resolvedTheme } = useTheme();
  const { seed } = useMaterialSeed();

  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = -1e5;
    let py = -1e5;
    let raf = 0;
    let visible = true;
    let hasScatteredOnce = false;
    let ring = { x: 0, y: 0, t: -1 };

    // [x, y, vx, vy, hx, hy, radius, colorIndex] stride 8
    let dots = new Float32Array(0);
    let count = 0;

    const scatterDots = () => {
      if (reduced || count === 0) return;
      for (let i = 0; i < count; i++) {
        const j = i * 8;
        const hx = dots[j + 4];
        const hy = dots[j + 5];
        const angle = (i * 2.39996) % (Math.PI * 2);
        const spread = 24 + ((i * 23) % 72);
        dots[j] = hx + Math.cos(angle) * spread;
        dots[j + 1] = hy + Math.sin(angle) * spread + 22;
        dots[j + 2] = Math.cos(angle + 1.4) * 1.4;
        dots[j + 3] = Math.sin(angle + 1.4) * 1.4;
      }
    };

    const layout = () => {
      const rect = stage.getBoundingClientRect();
      w = Math.max(300, Math.round(rect.width));
      h = Math.max(130, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const mask = document.createElement("canvas");
      mask.width = w;
      mask.height = h;
      const m = mask.getContext("2d", { willReadFrequently: true });
      if (!m) return;

      const word = "GDG RVCE";
      m.font = `800 100px ${SANS_STACK}`;
      const fit = Math.min(
        hwfFitSize(m.measureText(word).width, w * 0.86),
        h * 0.82
      );
      m.font = `800 ${fit}px ${SANS_STACK}`;
      const box = m.measureText(word);
      const ascent = box.actualBoundingBoxAscent || fit * 0.72;
      const startX = (w - box.width) / 2;
      // Centered cleanly with generous breathing room — never awkwardly clipped
      const baselineY = (h + ascent) / 2;

      // Track per-character x boundaries so Google colours never chop mid-letter
      const charBounds: { endX: number; colorIdx: number }[] = [];
      let cursorX = startX;
      let letterIdx = 0;
      for (const ch of word) {
        const cw = m.measureText(ch).width;
        cursorX += cw;
        charBounds.push({
          endX: cursorX,
          colorIdx: ch === " " ? 0 : letterIdx++ % 4,
        });
      }

      m.fillStyle = "#000000";
      m.textBaseline = "alphabetic";
      m.fillText(word, startX, baselineY);
      const img = m.getImageData(0, 0, w, h).data;

      const gap = w < 640 ? 4.3 : 7;
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      const tmp: number[] = [];

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0;
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const sxPos = Math.min(
                w - 1,
                Math.floor(gx * gap + ((sx + 0.5) * gap) / 3)
              );
              const syPos = Math.min(
                h - 1,
                Math.floor(gy * gap + ((sy + 0.5) * gap) / 3)
              );
              sum += img[(syPos * w + sxPos) * 4 + 3];
            }
          }
          const cov = sum / (9 * 255);
          if (cov < 0.18) continue;

          const hx = gx * gap + gap / 2;
          const hy = gy * gap + gap / 2;

          // Strictly cap radius at gap * 0.35 so every dot stays crisply separated
          const rad = Math.sqrt(cov) * gap * 0.35;

          let colorIdx = 0;
          for (let cb = 0; cb < charBounds.length; cb++) {
            if (hx <= charBounds[cb].endX) {
              colorIdx = charBounds[cb].colorIdx;
              break;
            }
          }

          tmp.push(hx, hy, 0, 0, hx, hy, rad, colorIdx);
        }
      }

      dots = new Float32Array(tmp);
      count = tmp.length / 8;
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains("dark");
      const baseInk: [number, number, number] = isDark
        ? [214, 224, 242]
        : [26, 33, 48];

      const r = !reduced ? 90 : 0;
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.85;

      // Silky diagonal prismatic wave gliding every 5.2s
      const waveCycle = (now % 5200) / 5200;
      const waveX = waveCycle * (w + 360) - 180;

      for (let i = 0; i < count; i++) {
        const j = i * 8;
        let x = dots[j];
        let y = dots[j + 1];
        let vx = dots[j + 2];
        let vy = dots[j + 3];
        const hx = dots[j + 4];
        const hy = dots[j + 5];
        const baseR = dots[j + 6];
        const colorIdx = dots[j + 7] | 0;

        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x;
            const dy = hy - ring.y;
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
            const b = 1 - Math.min(1, Math.abs(d - ringR) / 28);
            if (b > 0) {
              const f = b * 3.2 * (1 - ringAge / 900);
              vx += (dx / d) * f;
              vy += (dy / d) * f;
            }
          }

          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r);
          x = s[0];
          y = s[1];
          vx = s[2];
          vy = s[3];

          if (
            Math.abs(vx) + Math.abs(vy) <= 0.02 &&
            Math.abs(x - hx) + Math.abs(y - hy) <= 0.05
          ) {
            x = hx;
            y = hy;
            vx = 0;
            vy = 0;
          }

          dots[j] = x;
          dots[j + 1] = y;
          dots[j + 2] = vx;
          dots[j + 3] = vy;
        }

        // Refined colour blend: tasteful subtle Google tint at rest, igniting
        // vividly into per-letter Google colour on wave sweep & pointer motion
        const disp = Math.min(1, Math.hypot(x - hx, y - hy) / 26);
        const waveDist = Math.abs(x + y * 0.35 - waveX);
        const wave =
          !reduced && waveDist < 110
            ? Math.pow(1 - waveDist / 110, 2)
            : 0;

        const paletteSet = isDark ? GDG_RGB_DARK : GDG_RGB_LIGHT;
        const brand = paletteSet[colorIdx] ?? paletteSet[0];
        const baseMix = isDark ? 0.36 : 0.84;
        const colorMix = Math.min(1, baseMix + wave * 0.64 + disp * 0.9);

        const rr = Math.round(baseInk[0] + (brand[0] - baseInk[0]) * colorMix);
        const gg = Math.round(baseInk[1] + (brand[1] - baseInk[1]) * colorMix);
        const bb = Math.round(baseInk[2] + (brand[2] - baseInk[2]) * colorMix);

        const drawR = baseR * (1 + wave * 0.16 + disp * 0.18);

        ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
        ctx.beginPath();
        ctx.arc(x, y, drawR, 0, 6.2832);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      draw(now);
      if (!reduced) {
        raf = window.requestAnimationFrame(loop);
      }
    };

    const wake = () => {
      if (!raf && visible) raf = window.requestAnimationFrame(loop);
    };

    const toLocal = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };

    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      px = p[0];
      py = p[1];
      wake();
    };

    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (reduced) return;
      const p = toLocal(e);
      ring = { x: p[0], y: p[1], t: performance.now() };
      wake();
    };

    layout();
    draw(performance.now());
    wake();

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointerdown", onDown);

    const ro = new ResizeObserver(() => {
      layout();
      draw(performance.now());
      wake();
    });
    ro.observe(stage);

    const io = new IntersectionObserver(
      (entries) => {
        const inView = entries[0] ? entries[0].isIntersecting : false;
        if (inView && (!visible || !hasScatteredOnce)) {
          visible = true;
          hasScatteredOnce = true;
          scatterDots();
          wake();
        } else if (!inView) {
          visible = false;
        }
      },
      { threshold: 0.12 }
    );
    io.observe(stage);

    let alive = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return;
        layout();
        draw(performance.now());
        wake();
      });
    }

    return () => {
      alive = false;
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointerdown", onDown);
    };
  }, [resolvedTheme, seed]);

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-20 overflow-hidden rounded-t-[32px] border-t border-m3-outline-variant bg-m3-surface-low pb-28 text-m3-on-surface sm:mt-24 sm:rounded-t-[36px] md:pb-0">
      {/* Subtle 4-colour Google hairline */}
      <div
        className="mx-auto grid h-1 max-w-4xl grid-cols-4 overflow-hidden rounded-b-full"
        aria-hidden="true"
      >
        <span className="bg-[#4285F4]" />
        <span className="bg-[#EA4335]" />
        <span className="bg-[#FBBC04]" />
        <span className="bg-[#34A853]" />
      </div>

      {/* Top Editorial Columns */}
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-5">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
              <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBC04]" />
              <span className="h-2 w-2 rounded-full bg-[#34A853]" />
              <strong className="ml-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-m3-on-surface">
                GDG on Campus · RVCE
              </strong>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-m3-on-surface-variant">
              Bengaluru · Independent student developer community at RV College
              of Engineering.
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-m3-on-surface-variant">
              Not an official Google product · Sample community content
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
            {COLUMNS.map((col) => (
              <nav
                key={col.title}
                aria-label={col.title}
                className="font-mono text-[11px] uppercase tracking-[0.16em]"
              >
                <h3 className="mb-3 font-bold text-m3-on-surface-variant">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <HoverPreviewTrigger
                        preview={
                          FOOTER_PREVIEWS[l.label] ?? {
                            title: l.label,
                            subtitle: "Explore GDG on Campus RVCE.",
                            image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=840&q=75",
                          }
                        }
                      >
                        {l.external ? (
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-m3-on-surface transition-colors hover:text-m3-primary"
                          >
                            {l.label}
                          </a>
                        ) : (
                          <Link
                            href={l.href}
                            className="text-m3-on-surface transition-colors hover:text-m3-primary"
                          >
                            {l.label}
                          </Link>
                        )}
                      </HoverPreviewTrigger>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Hairline Rule with Credit & Back to Top */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-m3-outline-variant pt-4 font-mono text-[11px] uppercase tracking-[0.14em] sm:flex-row sm:items-center sm:gap-4 sm:tracking-[0.16em]">
          <span className="font-bold text-m3-on-surface-variant">
            Designed &amp; built by Kushal Arvind O :)
          </span>
          <button
            type="button"
            onClick={toTop}
            className="inline-flex cursor-pointer items-center rounded-full border border-m3-outline-variant bg-m3-surface-lowest px-3.5 py-1.5 font-bold text-m3-on-surface transition-colors hover:border-m3-primary hover:text-m3-primary sm:border-transparent sm:bg-transparent sm:p-0"
          >
            Back to top ↑
          </button>
        </div>
      </div>

      {/* Crisp Non-Overlapping Precision Micro-Dot Wordmark Stage */}
      <div
        ref={stageRef}
        className="relative mx-auto mt-4 h-[108px] w-full max-w-6xl cursor-pointer px-3 sm:mt-2 sm:h-[190px] sm:px-4 lg:h-[235px]"
        aria-label="GDG RVCE interactive halftone wordmark"
      >
        <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
        <span className="sr-only">GDG RVCE</span>
      </div>
    </footer>
  );
}

export default HalftoneWordmarkFooter;
