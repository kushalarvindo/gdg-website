"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ResilientImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

/**
 * Image wrapper that renders a crisp Material 3 tonal geometric placeholder
 * instead of a broken-image icon if an external asset fails to load offline.
 */
export function ResilientImage({
  src,
  alt = "",
  className,
  fallbackLabel,
  onError,
  ...props
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn(
          "flex flex-col items-center justify-center gap-2 bg-m3-surface-highest text-m3-on-surface-variant",
          className
        )}
      >
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
          <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
          <span className="h-2 w-2 rounded-full bg-[#FBBC04]" />
          <span className="h-2 w-2 rounded-full bg-[#34A853]" />
        </span>
        {fallbackLabel && (
          <span className="px-3 text-center font-mono text-[10px] font-semibold uppercase tracking-wider opacity-80">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
      {...props}
    />
  );
}
