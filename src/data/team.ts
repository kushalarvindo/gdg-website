import type { GdgAccent } from "@/lib/utils";

export type TeamVertical = "Core" | "Dev" | "Design" | "AI & ML" | "Cloud";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  vertical: TeamVertical;
  accent: GdgAccent;
  bio: string;
  focusTag: string;
  initials: string;
  avatar: string;
  links: {
    github?: string;
    linkedin?: string;
    website?: string;
  };
}

// 100% fictional sample profiles created strictly for the Interface Unlocked UI Challenge.
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "kabir-menon",
    name: "Kabir Menon",
    role: "GDG on Campus Organizer",
    vertical: "Core",
    accent: "blue",
    bio: "Coordinates chapter workshops, mentor partnerships, and open build nights across RVCE engineering branches.",
    focusTag: "Community & Systems",
    initials: "KM",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    links: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "ananya-rao",
    name: "Ananya Rao",
    role: "Development Vertical Lead",
    vertical: "Dev",
    accent: "green",
    bio: "Obsessed with clean TypeScript architecture, fast Next.js builds, and helping first-years ship their first PR.",
    focusTag: "Next.js · TypeScript",
    initials: "AR",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    links: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      website: "https://gdg.community.dev/",
    },
  },
  {
    id: "meera-nair",
    name: "Meera Nair",
    role: "UI/UX & Design Systems Lead",
    vertical: "Design",
    accent: "red",
    bio: "Shapes accessible typography, Material 3 Expressive motion patterns, and visual identity for campus events.",
    focusTag: "M3 · Motion · Figma",
    initials: "MN",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    links: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "aarav-kulkarni",
    name: "Aarav Kulkarni",
    role: "AI & ML Lead",
    vertical: "AI & ML",
    accent: "yellow",
    bio: "Runs Build with AI study jams, multimodal agent experiments, and practical applied-ML paper reading circles.",
    focusTag: "Gemini API · PyTorch",
    initials: "AK",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    links: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "rohan-deshmukh",
    name: "Rohan Deshmukh",
    role: "Cloud & DevOps Lead",
    vertical: "Cloud",
    accent: "blue",
    bio: "Guides students from localhost to resilient Cloud Run deployments, containers, and clean CI pipelines.",
    focusTag: "GCP · Kubernetes",
    initials: "RD",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    links: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "diya-venkatesh",
    name: "Diya Venkatesh",
    role: "Android & Flutter Lead",
    vertical: "Dev",
    accent: "green",
    bio: "Builds tactile Jetpack Compose interfaces and hosts Compose Camps for mobile developers on campus.",
    focusTag: "Kotlin · Compose",
    initials: "DV",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    links: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "siddharth-iyer",
    name: "Siddharth Iyer",
    role: "Frontend & Accessibility Core",
    vertical: "Dev",
    accent: "red",
    bio: "Focuses on semantic HTML, keyboard navigation, and zero-jank animations across mobile and desktop screens.",
    focusTag: "A11y · Web Perf",
    initials: "SI",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    links: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "tanya-sharma",
    name: "Tanya Sharma",
    role: "Creative & Community Lead",
    vertical: "Design",
    accent: "yellow",
    bio: "Curates event photography, post-event recaps, and welcoming onboarding sessions for new chapter members.",
    focusTag: "Visuals · Storytelling",
    initials: "TS",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    links: {
      linkedin: "https://linkedin.com",
      website: "https://gdg.community.dev/",
    },
  },
];

export const TEAM_VERTICALS: ("All" | TeamVertical)[] = [
  "All",
  "Core",
  "Dev",
  "Design",
  "AI & ML",
  "Cloud",
];
