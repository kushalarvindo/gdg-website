"use client";

import React, { useState } from "react";
import { CalendarPlus, Check } from "lucide-react";
import type { GdgEvent } from "@/data/events";
import { downloadEventIcs } from "@/lib/ics";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

interface EventDetailActionsProps {
  event: GdgEvent;
}

export function EventDetailActions({ event }: EventDetailActionsProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadIcs = () => {
    downloadEventIcs(event);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <InteractiveHoverButton
        text={
          event.status === "upcoming"
            ? "Register on GDG Portal"
            : "View Chapter Archive"
        }
        href={event.registrationUrl}
        external
        variant="filled"
      />

      {event.status === "upcoming" && (
        <button
          type="button"
          onClick={handleDownloadIcs}
          className="m3-state-layer inline-flex min-h-[48px] items-center gap-2 rounded-full bg-m3-surface-lowest px-5 py-3 text-sm font-semibold text-m3-on-surface transition-[border-radius,transform] duration-200 hover:rounded-[18px] active:scale-[0.97]"
        >
          {downloaded ? (
            <>
              <Check className="h-4 w-4 text-[#34A853]" aria-hidden="true" />
              <span>Calendar File Saved</span>
            </>
          ) : (
            <>
              <CalendarPlus className="h-4 w-4 text-m3-primary" aria-hidden="true" />
              <span>Add to Calendar (.ics)</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
