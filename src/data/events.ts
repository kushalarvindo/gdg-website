import type { GdgAccent } from "@/lib/utils";

export type EventStatus = "upcoming" | "past";
export type EventFormat = "In-Person" | "Online" | "Hybrid";
export type EventTrack = "AI & ML" | "Web & UI" | "Cloud" | "Android" | "Community";
export type EventLevel = "Beginner" | "Intermediate" | "All Levels";

export interface EventSpeaker {
  name: string;
  role: string;
  topic: string;
  initials: string;
  accent: GdgAccent;
}

export interface EventAgendaItem {
  time: string;
  title: string;
  description: string;
  accent: GdgAccent;
}

export interface GdgEvent {
  slug: string;
  code: string;
  series: string;
  title: string;
  tagline: string;
  description: string;
  status: EventStatus;
  featured?: boolean;
  track: EventTrack;
  accent: GdgAccent;
  level: EventLevel;
  duration: string;
  tags: string[];
  dateLabel: string;
  isoStart: string;
  isoEnd: string;
  timeLabel: string;
  format: EventFormat;
  venue: string;
  venueDetail: string;
  registrationUrl: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  prerequisites: string[];
  speakers: EventSpeaker[];
  agenda: EventAgendaItem[];
}

export const EVENTS: GdgEvent[] = [
  // ───────────────────────────── UPCOMING (4) ─────────────────────────────
  {
    slug: "build-with-ai-agentic-web-lab",
    code: "GDG-26-12",
    series: "Build with AI '26",
    title: "Build with AI: Agentic Web Lab",
    tagline:
      "Hands-on studio on multimodal Gemini apps, tool calling, and M3 Expressive interfaces.",
    description:
      "Spend a Saturday building a real multimodal web app from scratch. We'll wire up structured tool calling with the Gemini API, craft an expressive Material 3 interface in Next.js, and deploy live by evening. Bring your laptop—no prior AI SDK experience required.",
    status: "upcoming",
    featured: true,
    track: "AI & ML",
    accent: "yellow",
    level: "All Levels",
    duration: "6 hrs",
    tags: ["Gemini API", "Next.js", "Tool Calling"],
    dateLabel: "12 Dec 2026",
    isoStart: "2026-12-12T09:30:00+05:30",
    isoEnd: "2026-12-12T15:30:00+05:30",
    timeLabel: "9:30 AM – 3:30 PM IST",
    format: "In-Person",
    venue: "IEM Auditorium, RVCE Campus",
    venueDetail:
      "Mysore Road, Bengaluru · Ground Floor Main Hall (Power strips & campus Wi-Fi provided)",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80",
    imageAlt:
      "Developers gathered in a brightly lit auditorium for a technical workshop",
    highlights: [
      "Live walkthrough of multimodal prompting & structured JSON outputs",
      "Starter Next.js + Tailwind template with M3 Expressive tokens",
      "Guided debugging sprint with Dev & AI/ML mentors",
      "Open showcase of student builds at the end of the day",
    ],
    prerequisites: [
      "Laptop with Node.js 20+ and Git installed",
      "Basic familiarity with HTML/CSS and TypeScript or JavaScript",
      "A free Google AI Studio API key (setup guide shared on-site)",
    ],
    speakers: [
      {
        name: "Aarav Kulkarni",
        role: "AI/ML Lead · Sample Profile",
        topic: "Designing reliable tool-calling loops",
        initials: "AK",
        accent: "yellow",
      },
      {
        name: "Meera Nair",
        role: "Design Lead · Sample Profile",
        topic: "Expressive motion & readable glass UI",
        initials: "MN",
        accent: "blue",
      },
    ],
    agenda: [
      {
        time: "09:30 AM",
        title: "Check-in & Local Setup",
        description:
          "Grab your badge, clone the starter repo, and verify your environment.",
        accent: "blue",
      },
      {
        time: "10:15 AM",
        title: "Keynote: From Prompts to Agents",
        description:
          "Architecture patterns for structured outputs, streaming UI, and safe fallbacks.",
        accent: "yellow",
      },
      {
        time: "11:30 AM",
        title: "Guided Lab: Shipping the Core App",
        description:
          "Build a live campus assistant with clean API routes and responsive M3 cards.",
        accent: "green",
      },
      {
        time: "01:00 PM",
        title: "Break & Corridor Demos",
        description:
          "Refuel, swap ideas with other verticals, and test prototypes on mobile.",
        accent: "red",
      },
      {
        time: "02:00 PM",
        title: "Open Sprint & Lightning Showcases",
        description:
          "Polish your UI, deploy live, and present 3-minute demos to the room.",
        accent: "blue",
      },
    ],
  },
  {
    slug: "interface-unlocked-design-sprint",
    code: "GDG-26-11",
    series: "Design & Web '26",
    title: "Interface Unlocked: Web UI Showcase",
    tagline:
      "Open community critique and live frontend walkthroughs for the new GDG RVCE website.",
    description:
      "Shortlisted student builders present their working Next.js prototypes, walk through accessibility and brand choices, and gather open feedback from the RVCE developer community.",
    status: "upcoming",
    track: "Web & UI",
    accent: "red",
    level: "All Levels",
    duration: "2 hrs",
    tags: ["Material 3", "UI Critique", "Frontend"],
    dateLabel: "02 Dec 2026",
    isoStart: "2026-12-02T17:00:00+05:30",
    isoEnd: "2026-12-02T19:00:00+05:30",
    timeLabel: "5:00 PM – 7:00 PM IST",
    format: "Online",
    venue: "Online · Google Meet",
    venueDetail: "Open session for all GDG RVCE chapter members",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Laptop displaying a modern web interface design workspace",
    highlights: [
      "Live demos of shortlisted Home, Events, and Team builds",
      "Open group discussion on usability, brand fit, and feasibility",
      "Q&A on joining the GDG RVCE website build team",
    ],
    prerequisites: ["Open to all RVCE students and GDG members"],
    speakers: [
      {
        name: "Kabir Menon",
        role: "GDG Organizer · Sample Profile",
        topic: "Moderating the community design critique",
        initials: "KM",
        accent: "red",
      },
    ],
    agenda: [
      {
        time: "05:00 PM",
        title: "Welcome & Evaluation Lens",
        description:
          "Quick overview of concept originality, brand fit, and accessibility.",
        accent: "red",
      },
      {
        time: "05:15 PM",
        title: "Shortlisted Builder Demos",
        description: "Live walkthroughs on desktop and mobile viewports.",
        accent: "blue",
      },
      {
        time: "06:30 PM",
        title: "Open Community Discussion",
        description:
          "Constructive peer feedback before final Core Team selection.",
        accent: "green",
      },
    ],
  },
  {
    slug: "cloud-study-jam-kubernetes-zero-to-deploy",
    code: "GDG-26-13",
    series: "Cloud Study Jam '26",
    title: "Cloud Study Jam: Containers to Cloud Run",
    tagline:
      "Package, observe, and autoscale real microservices on Google Cloud without config fatigue.",
    description:
      "A practical evening lab covering containerizing a full-stack service, writing clean multi-stage Dockerfiles, setting up Cloud Run revisions, and inspecting structured logs in real time.",
    status: "upcoming",
    featured: true,
    track: "Cloud",
    accent: "blue",
    level: "Intermediate",
    duration: "3 hrs",
    tags: ["Cloud Run", "Docker", "CI/CD"],
    dateLabel: "19 Dec 2026",
    isoStart: "2026-12-19T16:00:00+05:30",
    isoEnd: "2026-12-19T19:00:00+05:30",
    timeLabel: "4:00 PM – 7:00 PM IST",
    format: "Hybrid",
    venue: "CS Seminar Hall 2 & Google Meet",
    venueDetail:
      "CSE Block, 2nd Floor · Live stream link sent via chapter announcement",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Abstract glowing global network representing cloud infrastructure",
    highlights: [
      "Zero-downtime traffic splitting on Cloud Run",
      "Hands-on Artifact Registry & CI pipeline walkthrough",
      "Cost-safe sandbox architecture for student projects",
    ],
    prerequisites: [
      "Basic command-line familiarity",
      "Docker Desktop or Cloud Shell access",
    ],
    speakers: [
      {
        name: "Rohan Deshmukh",
        role: "Cloud Lead · Sample Profile",
        topic: "Serverless containers & observability",
        initials: "RD",
        accent: "blue",
      },
    ],
    agenda: [
      {
        time: "04:00 PM",
        title: "Why Containers & Cloud Run?",
        description:
          "Mental model for stateless services, cold starts, and scaling to zero.",
        accent: "blue",
      },
      {
        time: "04:45 PM",
        title: "Live Build: Multi-Stage Dockerfile",
        description:
          "Shrink a Node image from 1GB to under 120MB and push to Artifact Registry.",
        accent: "green",
      },
      {
        time: "06:00 PM",
        title: "Blue-Green Deploys & Q&A",
        description: "Roll out a canary revision and inspect live traces together.",
        accent: "yellow",
      },
    ],
  },
  {
    slug: "compose-camp-expressive-android-ui",
    code: "GDG-27-01",
    series: "Compose Camp '27",
    title: "Compose Camp: Expressive Android UI",
    tagline:
      "Motion physics, shape morphing, and adaptive layouts in Jetpack Compose.",
    description:
      "Explore Material 3 Expressive in Kotlin and Jetpack Compose. We'll build spring-driven navigation rails, shared-element transitions, and adaptive phone-to-tablet screens.",
    status: "upcoming",
    track: "Android",
    accent: "green",
    level: "Intermediate",
    duration: "3.5 hrs",
    tags: ["Jetpack Compose", "Kotlin", "M3 Motion"],
    dateLabel: "09 Jan 2027",
    isoStart: "2027-01-09T10:00:00+05:30",
    isoEnd: "2027-01-09T13:30:00+05:30",
    timeLabel: "10:00 AM – 1:30 PM IST",
    format: "In-Person",
    venue: "ISE Innovation Lab, RVCE",
    venueDetail:
      "ISE Block, 3rd Floor · Android Studio pre-installed on lab workstations",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Mobile app interface design prototype on a smartphone screen",
    highlights: [
      "Material 3 Expressive spring tokens in Compose",
      "Dynamic Color theming with Light & Dark parity",
      "Hands-on UI polish clinic",
    ],
    prerequisites: ["Android Studio Ladybug or newer", "Basic Kotlin syntax"],
    speakers: [
      {
        name: "Diya Venkatesh",
        role: "Android Lead · Sample Profile",
        topic: "Spring motion & adaptive Compose grids",
        initials: "DV",
        accent: "green",
      },
    ],
    agenda: [
      {
        time: "10:00 AM",
        title: "M3 Expressive Foundations",
        description:
          "Color roles, shape tension, and spatial vs. effect springs.",
        accent: "green",
      },
      {
        time: "11:15 AM",
        title: "Workshop: Morphing Action Bars",
        description:
          "Build an expressive floating toolbar with smooth state transitions.",
        accent: "blue",
      },
      {
        time: "12:30 PM",
        title: "Accessibility & Contrast Audit",
        description:
          "Verify talkback labels, touch targets, and dark-mode contrast.",
        accent: "red",
      },
    ],
  },

  // ───────────────────────────── PAST: CLUB SHOWCASE '26 (3) ─────────────────────────────
  {
    slug: "reverse-turing-arena",
    code: "GDG-26-08",
    series: "Club Showcase '26",
    title: "Beat the Model: Reverse Turing Arena",
    tagline:
      "Three fast-paced rounds pitting student observation and creative writing against Gemini.",
    description:
      "An interactive, team-based campus arena exploring how well builders can tell human writing from AI output—spanning rapid-fire hallucination spotting, hidden-profile deduction polls, and a live Reverse Turing Test where teams tried to fool the room.",
    status: "past",
    track: "AI & ML",
    accent: "yellow",
    level: "All Levels",
    duration: "45 min",
    tags: ["Turing Test", "Prompting", "Live Arena"],
    dateLabel: "28 Aug 2026",
    isoStart: "2026-08-28T09:00:00+05:30",
    isoEnd: "2026-08-28T09:45:00+05:30",
    timeLabel: "9:00 AM – 9:45 AM IST",
    format: "In-Person",
    venue: "RVCE Main Auditorium",
    venueDetail: "Completed session · Club Showcase Day 2026 Opening Slot",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Abstract neural network lights symbolizing AI and human reasoning",
    highlights: [
      "Round 1: Human vs. AI text, synthetic image defect spotting, and hallucination checks",
      "Round 2: 5-poll context deduction to uncover a hidden AI persona",
      "Round 3: Reverse Turing Test where human replies impersonated the model",
    ],
    prerequisites: ["None — open to all branches and first-year students"],
    speakers: [
      {
        name: "Aarav Kulkarni",
        role: "AI/ML Lead · Sample Profile",
        topic: "Spotting subtle hallucinations & model signatures",
        initials: "AK",
        accent: "yellow",
      },
    ],
    agenda: [
      {
        time: "09:00 AM",
        title: "Round 1 — Spot the Model",
        description:
          "Six rapid-fire prompts testing text authenticity, visual artifacts, and factual accuracy.",
        accent: "yellow",
      },
      {
        time: "09:15 AM",
        title: "Round 2 — Decode the Context",
        description:
          "Five strategic polls to deduce age, profession, and hobby from conversational clues.",
        accent: "blue",
      },
      {
        time: "09:30 AM",
        title: "Round 3 — Reverse Turing Test",
        description:
          "Teams craft AI-styled responses to a creative prompt while the crowd votes on the real model.",
        accent: "red",
      },
    ],
  },
  {
    slug: "devcoin-marketplace-challenge",
    code: "GDG-26-09",
    series: "Club Showcase '26",
    title: "The DevCoin Stack Marketplace",
    tagline:
      "Draft an 8-tool developer stack with 120 virtual DevCoins and pitch a working product concept.",
    description:
      "Built around the theme 'Pick Smart. Build Better.', teams received 120 virtual DevCoins on a custom campus marketplace app to balance premium AI platforms against rapid prototyping tools, then pitched an integrated campus product.",
    status: "past",
    track: "Web & UI",
    accent: "blue",
    level: "All Levels",
    duration: "45 min",
    tags: ["Stack Strategy", "Firebase", "Product Pitch"],
    dateLabel: "28 Aug 2026",
    isoStart: "2026-08-28T10:50:00+05:30",
    isoEnd: "2026-08-28T11:35:00+05:30",
    timeLabel: "10:50 AM – 11:35 AM IST",
    format: "In-Person",
    venue: "RVCE Main Auditorium",
    venueDetail: "Completed session · Club Showcase Day 2026 Slot 3",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Students sketching system architecture diagrams during a team challenge",
    highlights: [
      "120 virtual DevCoin economy across 4 premium and 4 standard developer tools",
      "Hands-on architecture trade-offs between Gemini API, AI Studio, Firebase, and NotebookLM",
      "40-point rubric: Innovation, Tool Utilization, Integration, and Pitch Feasibility",
    ],
    prerequisites: ["None — team ideation & architecture challenge"],
    speakers: [
      {
        name: "Meera Nair",
        role: "Design Lead · Sample Profile",
        topic: "Picking the smallest stack that actually ships",
        initials: "MN",
        accent: "blue",
      },
    ],
    agenda: [
      {
        time: "10:50 AM",
        title: "Marketplace Briefing",
        description:
          "Rules of the 120-DevCoin budget and tool catalogue walkthrough.",
        accent: "blue",
      },
      {
        time: "11:05 AM",
        title: "Stack Drafting & Ideation",
        description:
          "Teams lock in their tool bundle and map out a real campus workflow.",
        accent: "green",
      },
      {
        time: "11:20 AM",
        title: "Lightning Pitches & Scoring",
        description:
          "90-second pitches scored on integration clarity and feasibility.",
        accent: "yellow",
      },
    ],
  },
  {
    slug: "open-source-odyssey-git-quest",
    code: "GDG-26-07",
    series: "Club Showcase '26",
    title: "The Open-Source Odyssey: Git Quest",
    tagline:
      "A 3-player collaborative PWA adventure where teams unlock levels with real Git commands.",
    description:
      "An interactive introduction to open-source fundamentals, Git workflows, and pull-request etiquette—anchored by a custom Progressive Web App puzzle game where three-person squads navigated branches and merge conflicts together.",
    status: "past",
    track: "Community",
    accent: "green",
    level: "Beginner",
    duration: "45 min",
    tags: ["Git & GitHub", "PWA Game", "Open Source"],
    dateLabel: "28 Aug 2026",
    isoStart: "2026-08-28T09:55:00+05:30",
    isoEnd: "2026-08-28T10:40:00+05:30",
    timeLabel: "9:55 AM – 10:40 AM IST",
    format: "In-Person",
    venue: "RVCE Main Auditorium",
    venueDetail: "Completed session · Club Showcase Day 2026 Slot 2",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Terminal screen with clean Git branching graph and code editor",
    highlights: [
      "Beginner-friendly tour of repositories, issues, forks, and pull requests",
      "Three-player collaborative PWA puzzle with live Git command validation",
      "Starter guide to RVCE campus open-source repositories",
    ],
    prerequisites: ["No prior Git experience needed"],
    speakers: [
      {
        name: "Ananya Rao",
        role: "Open Source Lead · Sample Profile",
        topic: "Turning intimidating Git graphs into muscle memory",
        initials: "AR",
        accent: "green",
      },
    ],
    agenda: [
      {
        time: "09:55 AM",
        title: "Open Source in 10 Minutes",
        description:
          "Why public commits, clean issues, and code reviews accelerate learning.",
        accent: "green",
      },
      {
        time: "10:10 AM",
        title: "Live Squad Puzzle: Odyssey PWA",
        description:
          "Three-player teams solve staged branching and rebase challenges.",
        accent: "blue",
      },
    ],
  },

  // ───────────────────────────── PAST: DEVSPRINT '26 (3) ─────────────────────────────
  {
    slug: "build-fast-ship-secure-clinic",
    code: "GDG-26-06",
    series: "DevSprint '26",
    title: "Build Fast, Ship Secure",
    tagline:
      "Fixing the 5 most common developer security mistakes—from leaked API keys to LLM prompt injection.",
    description:
      "Opened with a live demo exposing an API key from a real commit history, then walked through practical fixes for environment hygiene, dependency audits, Dockerfiles, and OWASP LLM Top 10 defenses.",
    status: "past",
    track: "Cloud",
    accent: "red",
    level: "Intermediate",
    duration: "2 hrs",
    tags: ["AppSec", "Docker", "OWASP LLM"],
    dateLabel: "06 May 2026",
    isoStart: "2026-05-06T16:30:00+05:30",
    isoEnd: "2026-05-06T18:30:00+05:30",
    timeLabel: "4:30 PM – 6:30 PM IST",
    format: "In-Person",
    venue: "CS Seminar Hall 1, RVCE",
    venueDetail: "Completed session · DevSprint '26 Finale",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Security audit code inspection on a dark developer workstation",
    highlights: [
      "Live teardown of leaked secrets in Git history & clean remediation with git rm --cached",
      "Dependency hardening with npm audit and containerized deploys from scratch",
      "Practical OWASP LLM Top 10 checklist for student AI apps",
    ],
    prerequisites: ["Basic Git and web backend familiarity"],
    speakers: [
      {
        name: "Vikram Hegde",
        role: "Security Lead · Sample Profile",
        topic: "Hardening hackathon repos before demo day",
        initials: "VH",
        accent: "red",
      },
    ],
    agenda: [
      {
        time: "04:30 PM",
        title: "Live Demo: Anatomy of a Key Leak",
        description:
          "How bots scrape public commits in seconds and how .env hygiene stops them.",
        accent: "red",
      },
      {
        time: "05:10 PM",
        title: "Containerization & Dependency Audits",
        description:
          "Writing a minimal Dockerfile and automating vulnerability checks.",
        accent: "blue",
      },
      {
        time: "05:55 PM",
        title: "AI & LLM Security Essentials",
        description:
          "Prompt injection guardrails, output sanitization, and quiz wrap-up.",
        accent: "yellow",
      },
    ],
  },
  {
    slug: "hackathon-playbook-pitch-night",
    code: "GDG-26-05",
    series: "DevSprint '26",
    title: "How to Win a Hackathon",
    tagline:
      "Problem framing, team roles, demo choreography, and judge psychology in one evening.",
    description:
      "A candid playbook for national-level hackathons and Solutions Challenge builds—covering how to pick high-signal problem statements, cut scope ruthlessly, and deliver a demo that lands in under three minutes.",
    status: "past",
    track: "Community",
    accent: "yellow",
    level: "All Levels",
    duration: "2 hrs",
    tags: ["Hackathons", "Ideathon", "Demo Craft"],
    dateLabel: "29 Apr 2026",
    isoStart: "2026-04-29T16:30:00+05:30",
    isoEnd: "2026-04-29T18:30:00+05:30",
    timeLabel: "4:30 PM – 6:30 PM IST",
    format: "In-Person",
    venue: "IEM Seminar Hall, RVCE",
    venueDetail: "Completed session · DevSprint '26 Session 3",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Student team pitching a live prototype to peers and mentors",
    highlights: [
      "Research framework for scoping high-impact problem statements",
      "Demo structure & fallback checklists when campus Wi-Fi drops",
      "Live ideathon rapid-pitch round with direct mentor feedback",
    ],
    prerequisites: ["Open to all students planning to enter hackathons"],
    speakers: [
      {
        name: "Kabir Menon",
        role: "GDG Organizer · Sample Profile",
        topic: "What judges actually notice in a 3-minute demo",
        initials: "KM",
        accent: "yellow",
      },
    ],
    agenda: [
      {
        time: "04:30 PM",
        title: "The Winning Scope Matrix",
        description:
          "Separating core user value from features that burn overnight hours.",
        accent: "yellow",
      },
      {
        time: "05:20 PM",
        title: "Ideathon Live Pitch Round",
        description:
          "Teams frame a problem statement and pitch live for instant critique.",
        accent: "green",
      },
    ],
  },
  {
    slug: "prompt-to-prod-agentic-workflow",
    code: "GDG-26-04",
    series: "DevSprint '26",
    title: "Agentic Coding Done Right",
    tagline:
      "Design-first agent workflows: PRDs, UI prototyping, project rules, and live browser verification.",
    description:
      "A four-phase hands-on lab showing how to direct coding agents with clear context, security allowlists, scoped parallel tasks, and visual browser checks rather than blind prompt-and-pray.",
    status: "past",
    track: "AI & ML",
    accent: "blue",
    level: "Beginner",
    duration: "2.5 hrs",
    tags: ["Agentic UI", "PRD Craft", "Verification"],
    dateLabel: "06 Apr 2026",
    isoStart: "2026-04-06T16:30:00+05:30",
    isoEnd: "2026-04-06T19:00:00+05:30",
    timeLabel: "4:30 PM – 7:00 PM IST",
    format: "In-Person",
    venue: "RVCE Main Auditorium",
    venueDetail: "Completed session · DevSprint '26 Session 2",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "UI wireframes and design system sketches on a collaborative desk",
    highlights: [
      "Phase 1: Configuring safe Allow/Deny execution baselines",
      "Phase 2: Crowd-voted product PRD & visual layout exploration",
      "Phase 3–4: Project rule files, parallel build tasks, and screenshot verification",
    ],
    prerequisites: ["Laptop with any modern code editor"],
    speakers: [
      {
        name: "Siddharth Iyer",
        role: "Dev Vertical Lead · Sample Profile",
        topic: "Keeping human judgment at the center of agent workflows",
        initials: "SI",
        accent: "blue",
      },
    ],
    agenda: [
      {
        time: "04:30 PM",
        title: "Security Baselines & PRD Sprint",
        description:
          "Vote on a live campus app idea and write a tight one-page spec.",
        accent: "blue",
      },
      {
        time: "05:30 PM",
        title: "Parallel Build & Browser Check",
        description:
          "Split markup, logic, and manual verification cleanly across scoped tasks.",
        accent: "green",
      },
    ],
  },

  // ───────────────────────────── PAST: FLAGSHIPS & ARCHIVE (2) ─────────────────────────────
  {
    slug: "campus-tank-12hr-hackathon",
    code: "GDG-25-04",
    series: "Flagship Hackathons",
    title: "Campus Tank: 12-Hour Builder Sprint",
    tagline:
      "An overnight build-and-pitch hackathon blending product engineering with founder storytelling.",
    description:
      "Inspired by live investor pitch arenas, teams spent 12 hours taking an idea from blank repo to working mobile or web prototype, then pitched business viability and technical depth to a panel of industry mentors.",
    status: "past",
    track: "Android",
    accent: "green",
    level: "All Levels",
    duration: "12 hrs",
    tags: ["12-Hr Sprint", "Prototyping", "Pitch Arena"],
    dateLabel: "11 Apr 2025",
    isoStart: "2025-04-11T20:00:00+05:30",
    isoEnd: "2025-04-12T08:00:00+05:30",
    timeLabel: "8:00 PM – 8:00 AM IST",
    format: "In-Person",
    venue: "RVCE Innovation & Auditorium Block",
    venueDetail: "Completed overnight flagship · Preceded by a B2B/B2C product workshop",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Developers collaborating overnight at glowing hackathon tables",
    highlights: [
      "12-hour continuous build sprint with midnight architecture check-ins",
      "Dedicated mentor office hours across Android, Web, and AI/ML",
      "Live panel pitches scored on working prototype and market clarity",
    ],
    prerequisites: ["Teams of 2–4 students with laptops"],
    speakers: [
      {
        name: "Diya Venkatesh",
        role: "Android Lead · Sample Profile",
        topic: "Shipping a resilient mobile demo under a 12-hour clock",
        initials: "DV",
        accent: "green",
      },
      {
        name: "Tanvi Kulkarni",
        role: "Events Lead · Sample Profile",
        topic: "Structuring the 4-minute investor pitch",
        initials: "TK",
        accent: "yellow",
      },
    ],
    agenda: [
      {
        time: "08:00 PM",
        title: "Kickoff & Problem Lock-In",
        description:
          "Team check-in, mentor matching, and architecture sketch review.",
        accent: "green",
      },
      {
        time: "01:00 AM",
        title: "Midnight Checkpoint",
        description:
          "Core flow verification and ruthless scope cuts for stability.",
        accent: "blue",
      },
      {
        time: "06:30 AM",
        title: "Final Pitch Arena",
        description:
          "Live product demos and Q&A with guest founders and engineers.",
        accent: "red",
      },
    ],
  },
  {
    slug: "gateway-to-open-source-gsoc-clinic",
    code: "GDG-24-12",
    series: "Open Source Nights",
    title: "Gateway to Open Source & GSoC",
    tagline:
      "Live open-source PRs, picking the right org, and writing proposals that actually get read.",
    description:
      "An interactive deep dive into Google Summer of Code and year-round open-source engineering—featuring live codebase navigation, real-time pull request demos, and annotated proposal breakdowns.",
    status: "past",
    track: "Community",
    accent: "blue",
    level: "Beginner",
    duration: "2 hrs",
    tags: ["GSoC", "Live PRs", "Proposals"],
    dateLabel: "26 Dec 2024",
    isoStart: "2024-12-26T14:30:00+05:30",
    isoEnd: "2024-12-26T16:30:00+05:30",
    timeLabel: "2:30 PM – 4:30 PM IST",
    format: "In-Person",
    venue: "RVCE Main Auditorium",
    venueDetail: "Completed session · Proposal templates archived in chapter docs",
    registrationUrl: "https://gdg.community.dev/",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Students collaborating around laptops during an open source clinic",
    highlights: [
      "Real-time walkthrough of finding good-first-issues in active repositories",
      "How to read maintainer guidelines and communicate clearly in threads",
      "Annotated timeline and milestone structure for GSoC proposals",
    ],
    prerequisites: ["GitHub account and curiosity for open-source codebases"],
    speakers: [
      {
        name: "Ananya Rao",
        role: "Open Source Lead · Sample Profile",
        topic: "From first documentation fix to accepted summer proposal",
        initials: "AR",
        accent: "blue",
      },
    ],
    agenda: [
      {
        time: "02:30 PM",
        title: "Finding Your Org Fit",
        description:
          "Filtering repositories by tech stack, commit velocity, and mentor activity.",
        accent: "blue",
      },
      {
        time: "03:15 PM",
        title: "Live PR & Proposal Teardown",
        description:
          "Walking through a clean pull request and a winning milestone schedule.",
        accent: "green",
      },
    ],
  },
];

export const EVENT_SERIES: string[] = [
  "All Series",
  "Build with AI '26",
  "Design & Web '26",
  "Cloud Study Jam '26",
  "Compose Camp '27",
  "Club Showcase '26",
  "DevSprint '26",
  "Flagship Hackathons",
  "Open Source Nights",
];

export function getEventBySlug(slug: string): GdgEvent | undefined {
  return EVENTS.find((event) => event.slug === slug);
}
