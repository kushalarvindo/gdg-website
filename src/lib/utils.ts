import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type GdgAccent = "blue" | "red" | "yellow" | "green";

/**
 * Pure Material 3 tonal container pairings for Google's four brand colours.
 * Every foreground/background pair meets WCAG AA+ contrast in Light and Dark themes.
 */
export const M3_TRACK_TONES: Record<
  GdgAccent,
  {
    hex: string;
    dot: string;
    container: string;
    chip: string;
    solid: string;
  }
> = {
  blue: {
    hex: "#4285F4",
    dot: "bg-[#4285F4]",
    container:
      "bg-[#D6E3FF] text-[#001B3F] dark:bg-[#004691] dark:text-[#D6E3FF]",
    chip: "bg-[#D6E3FF] text-[#001B3F] dark:bg-[#193B6B] dark:text-[#D6E3FF]",
    solid: "bg-[#1B6EF3] text-white dark:bg-[#A9C7FF] dark:text-[#003067]",
  },
  red: {
    hex: "#EA4335",
    dot: "bg-[#EA4335]",
    container:
      "bg-[#FFDAD6] text-[#410002] dark:bg-[#7A1C19] dark:text-[#FFDAD6]",
    chip: "bg-[#FFDAD6] text-[#410002] dark:bg-[#5E1D1B] dark:text-[#FFDAD6]",
    solid: "bg-[#C5221F] text-white dark:bg-[#FFB4AB] dark:text-[#690005]",
  },
  yellow: {
    hex: "#FBBC04",
    dot: "bg-[#FBBC04]",
    container:
      "bg-[#FFDFA0] text-[#271900] dark:bg-[#5E4200] dark:text-[#FFDFA0]",
    chip: "bg-[#FFDFA0] text-[#271900] dark:bg-[#4F3800] dark:text-[#FFDFA0]",
    solid: "bg-[#7C5800] text-white dark:bg-[#F7BD48] dark:text-[#412D00]",
  },
  green: {
    hex: "#34A853",
    dot: "bg-[#34A853]",
    container:
      "bg-[#C4EED0] text-[#00210A] dark:bg-[#0E5225] dark:text-[#C4EED0]",
    chip: "bg-[#C4EED0] text-[#00210A] dark:bg-[#164225] dark:text-[#C4EED0]",
    solid: "bg-[#146C2E] text-white dark:bg-[#82DB9A] dark:text-[#003915]",
  },
};
