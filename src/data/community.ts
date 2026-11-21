import type { GdgAccent } from "@/lib/utils";

export interface RecapPhoto {
  id: string;
  title: string;
  event: string;
  date: string;
  caption: string;
  accent: GdgAccent;
  image: string;
  alt: string;
}

export const LATEST_RECAP = {
  eyebrow: "Latest Chapter Recap",
  title: "Club Showcase '26 & Open-Source Odyssey",
  date: "28 August 2026 · RVCE Main Auditorium",
  summary:
    "Four back-to-back 45-minute interactive arenas—from Reverse Turing challenges and DevCoin stack drafting to a 3-player Git PWA puzzle where student squads solved branching quests live.",
  eventSlug: "open-source-odyssey-git-quest",
  photos: [
    {
      id: "recap-1",
      title: "Beat the Model: Reverse Turing Arena",
      event: "Club Showcase '26",
      date: "28 Aug 2026",
      caption: "Three rapid-fire rounds testing hallucination spotting and human vs. AI writing.",
      accent: "yellow",
      image:
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80",
      alt: "Students listening to an interactive AI arena session in a campus auditorium",
    },
    {
      id: "recap-2",
      title: "3-Player Git Odyssey Puzzle",
      event: "Open-Source Odyssey",
      date: "28 Aug 2026",
      caption: "Squads paired up around laptops to clear branching and rebase levels together.",
      accent: "green",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      alt: "Small group of student developers collaborating over laptops",
    },
    {
      id: "recap-3",
      title: "DevCoin Stack Marketplace",
      event: "Club Showcase '26",
      date: "28 Aug 2026",
      caption: "Teams budgeted 120 virtual DevCoins across AI and web tools before pitching live.",
      accent: "blue",
      image:
        "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
      alt: "Designers and engineers sketching architecture plans on a desk",
    },
    {
      id: "recap-4",
      title: "DevSprint '26 Rapid Pitches",
      event: "Hackathon Playbook",
      date: "29 Apr 2026",
      caption: "Three-minute live ideathon showcases with instant mentor feedback.",
      accent: "red",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
      alt: "Developer presenting a live project demo to peers",
    },
  ] satisfies RecapPhoto[],
};

export const COMMUNITY_LINKS = [
  {
    id: "gdg-chapter",
    label: "GDG Chapter",
    handle: "gdg.community.dev",
    href: "https://gdg.community.dev/",
    accent: "blue" as GdgAccent,
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@gdg-rvce",
    href: "https://github.com/",
    accent: "green" as GdgAccent,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "GDG on Campus RVCE",
    href: "https://linkedin.com/",
    accent: "blue" as GdgAccent,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@gdg.rvce",
    href: "https://instagram.com/",
    accent: "red" as GdgAccent,
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "Session Recordings",
    href: "https://youtube.com/",
    accent: "yellow" as GdgAccent,
  },
];
