"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { cn } from "@/lib/utils";

interface InteractiveHoverButtonProps {
  text: string;
  href?: string;
  external?: boolean;
  variant?: "filled" | "tonal" | "outlined";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

export function InteractiveHoverButton({
  text,
  href,
  external = false,
  variant = "filled",
  onClick,
  className,
  type = "button",
  ariaLabel,
}: InteractiveHoverButtonProps) {
  const variantClasses = {
    filled:
      "bg-m3-primary text-m3-on-primary border border-transparent hover:rounded-[18px]",
    tonal:
      "bg-m3-secondary-container text-m3-on-secondary-container border border-transparent hover:rounded-[18px]",
    outlined:
      "bg-m3-surface-lowest text-m3-on-surface border border-m3-outline hover:border-m3-primary hover:rounded-[18px]",
  }[variant];

  const innerContent = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2 transition-all duration-300 ease-out group-hover:translate-x-8 group-hover:opacity-0">
        <span>{text}</span>
      </span>

      <span
        aria-hidden="true"
        className="absolute inset-0 z-10 flex -translate-x-8 items-center justify-center gap-2 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
      >
        <span>{text}</span>
        <ArrowRight className="h-4 w-4" />
      </span>
    </>
  );

  const sharedClasses = cn(
    "group m3-state-layer relative inline-flex min-h-[48px] cursor-pointer items-center justify-center overflow-hidden rounded-full px-7 py-3 text-sm font-semibold tracking-tight transition-[border-radius,transform] duration-300 active:scale-[0.97]",
    variantClasses,
    className
  );

  const buttonEl =
    href && external ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel ?? text}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    ) : href ? (
      <Link href={href} aria-label={ariaLabel ?? text} className={sharedClasses}>
        {innerContent}
      </Link>
    ) : (
      <button
        type={type}
        onClick={onClick}
        aria-label={ariaLabel ?? text}
        className={sharedClasses}
      >
        {innerContent}
      </button>
    );

  return <Magnetic className="inline-block">{buttonEl}</Magnetic>;
}
