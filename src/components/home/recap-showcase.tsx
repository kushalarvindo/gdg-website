"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Maximize2, X, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { LATEST_RECAP, type RecapPhoto } from "@/data/community";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { TextScramble } from "@/components/ui/text-scramble";
import { ResilientImage } from "@/components/ui/resilient-image";
import { cn, M3_TRACK_TONES } from "@/lib/utils";

/**
 * Unfair-Advantage Interactive Stacked Photo Deck (inspired by 21st.dev Photo Deck):
 * Click or use prev/next to cycle the physical fanned photo stack with spring physics,
 * or click Expand for the full-screen M3 Dialog Lightbox.
 */
export function RecapShowcase() {
  const photos = LATEST_RECAP.photos;
  const [deckIndex, setDeckIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentPhoto = photos[deckIndex];
  const activeLightbox: RecapPhoto | null =
    lightboxIndex !== null ? photos[lightboxIndex] : null;

  const nextCard = () => setDeckIndex((prev) => (prev + 1) % photos.length);
  const prevCard = () =>
    setDeckIndex((prev) => (prev - 1 + photos.length) % photos.length);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % photos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, photos.length]);

  return (
    <section
      aria-labelledby="recap-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
    >
      <div className="m3-glass-card rounded-[32px] border border-m3-outline-variant p-7 sm:p-9 lg:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Editorial Recap Story + Controls */}
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-m3-secondary-container px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-m3-on-secondary-container">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <TextScramble>{LATEST_RECAP.eyebrow}</TextScramble>
            </span>

            <h2
              id="recap-heading"
              className="text-3xl font-extrabold tracking-[-0.03em] text-m3-on-surface sm:text-4xl"
            >
              <BlurReveal as="span" stagger={0.04}>
                {LATEST_RECAP.title}
              </BlurReveal>
            </h2>

            <p className="font-mono text-xs font-semibold text-m3-primary">
              {LATEST_RECAP.date}
            </p>

            <p className="text-sm leading-relaxed text-m3-on-surface-variant sm:text-base">
              {LATEST_RECAP.summary}
            </p>

            {/* Active Photo Caption Card */}
            <div className="rounded-2xl border border-m3-outline-variant bg-m3-surface-container p-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold",
                    M3_TRACK_TONES[currentPhoto.accent].chip
                  )}
                >
                  {String(deckIndex + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")} · {currentPhoto.date}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(deckIndex)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-m3-primary hover:underline"
                >
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  Expand
                </button>
              </div>
              <h3 className="mt-2 text-base font-extrabold text-m3-on-surface">
                {currentPhoto.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-m3-on-surface-variant">
                {currentPhoto.caption}
              </p>
            </div>

            {/* Deck Controls + Recap Link */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevCard}
                  aria-label="Previous recap photo"
                  className="m3-state-layer flex h-11 w-11 items-center justify-center rounded-full border border-m3-outline-variant bg-m3-surface-container text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[14px]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextCard}
                  aria-label="Next recap photo"
                  className="m3-state-layer flex h-11 w-11 items-center justify-center rounded-full border border-m3-outline-variant bg-m3-surface-container text-m3-on-surface transition-[border-radius] duration-200 hover:rounded-[14px]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <Link
                href={`/events/${LATEST_RECAP.eventSlug}`}
                className="m3-state-layer inline-flex items-center gap-2 rounded-full bg-m3-primary px-5 py-2.5 text-sm font-bold text-m3-on-primary transition-[border-radius] duration-200 hover:rounded-[16px]"
              >
                <span>Read full recap</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Fanned Stacked Photo Deck */}
          <div className="relative mx-auto flex h-[240px] w-[88%] max-w-[330px] items-center justify-center sm:h-[340px] sm:w-full sm:max-w-[440px] lg:col-span-6">
            {photos.map((photo, idx) => {
              const offset = (idx - deckIndex + photos.length) % photos.length;
              const isFront = offset === 0;
              const rotate =
                offset === 0 ? 0 : offset === 1 ? 4.5 : offset === 2 ? -4.5 : 8;
              const translateY = offset * 10;
              const scale = 1 - offset * 0.055;
              const zIndex = photos.length - offset;

              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={isFront ? nextCard : () => setDeckIndex(idx)}
                  aria-label={
                    isFront
                      ? `Cycle to next photo (showing ${photo.title})`
                      : `Bring ${photo.title} to front`
                  }
                  animate={{
                    scale,
                    y: translateY,
                    rotate,
                    opacity: offset > 2 ? 0.45 : 1,
                    zIndex,
                  }}
                  whileHover={isFront ? { y: -6, scale: 1.015 } : undefined}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  style={{ zIndex }}
                  className="absolute inset-0 overflow-hidden rounded-[28px] border-2 border-m3-outline-variant bg-m3-surface-container shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-m3-primary"
                >
                  <ResilientImage
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    fallbackLabel={photo.title}
                    className="h-full w-full object-cover"
                  />
                  {isFront && (
                    <span className="absolute bottom-3.5 right-3.5 rounded-full bg-m3-surface-lowest px-3 py-1 font-mono text-[10px] font-bold text-m3-on-surface shadow-sm">
                      Click card for next →
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* M3 Full-Screen Dialog Photo Lightbox */}
      <AnimatePresence>
        {activeLightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightbox.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[32px] border border-m3-outline-variant bg-m3-surface-high text-m3-on-surface shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-black">
                <ResilientImage
                  src={activeLightbox.image}
                  alt={activeLightbox.alt}
                  fallbackLabel={activeLightbox.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo lightbox"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-m3-surface-lowest text-m3-on-surface shadow-md"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <p className="font-mono text-xs text-m3-on-surface-variant">
                    {activeLightbox.event} · {activeLightbox.date}
                  </p>
                  <h3 className="text-lg font-bold">{activeLightbox.title}</h3>
                  <p className="text-sm text-m3-on-surface-variant">
                    {activeLightbox.caption}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + photos.length) % photos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="m3-state-layer flex h-11 w-11 items-center justify-center rounded-full bg-m3-secondary-container text-m3-on-secondary-container"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % photos.length
                      )
                    }
                    aria-label="Next photo"
                    className="m3-state-layer flex h-11 w-11 items-center justify-center rounded-full bg-m3-secondary-container text-m3-on-secondary-container"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
