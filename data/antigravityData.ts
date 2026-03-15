export interface PhaseSpec {
  label: string;
  value: string;
}

export interface Phase {
  id: string;
  scrollStart: number;
  scrollEnd: number;
  title: string;
  subtitle?: string;
  description: string;
  poweredBy?: string;
  cta?: { label: string; href: string };
  tag?: string;
  specs?: PhaseSpec[];
}

export const PHASES: Phase[] = [
  {
    id: "hero",
    scrollStart: 0,
    scrollEnd: 0.33,
    title: "Google Antigravity",
    subtitle: "Experience Liftoff with the Next-Generation Agent-First IDE",
    description:
      "The most advanced AI-powered development platform ever built. Designed from the ground up around autonomous agents that plan, execute, and verify your entire workflow — end to end.",
    poweredBy: "Gemini 3 Pro + Multi-Agent Orchestration",
    cta: {
      label: "Download Now — Free Public Preview",
      href: "https://antigravity.google/download",
    },
    tag: "antigravity.google/download",
  },
  {
    id: "editor",
    scrollStart: 0.33,
    scrollEnd: 0.66,
    title: "Editor View",
    subtitle: "The Familiar Powerhouse",
    description:
      "State-of-the-art AI-powered IDE with tab autocompletions, natural language inline commands, context-aware side-panel agent, and seamless integration across editor, terminal, and browser surfaces.",
    specs: [
      { label: "Completions", value: "AI Tab Autocomplete" },
      { label: "Commands", value: "Natural Language Inline" },
      { label: "Side Panel", value: "Context-Aware Agent" },
      { label: "Surfaces", value: "Editor • Terminal • Browser" },
    ],
  },
  {
    id: "mission-control",
    scrollStart: 0.66,
    scrollEnd: 1.0,
    title: "Mission Control",
    subtitle: "Agent-First Orchestration",
    description:
      "Central dashboard to spawn, monitor, and manage multiple autonomous agents in parallel. Watch agents plan, execute, verify tasks end-to-end — producing verifiable Artifacts like task lists, implementation plans, code diffs, UI screenshots, and browser recordings.",
    specs: [
      { label: "Agents", value: "Multi-Agent Parallel Workflows" },
      { label: "Artifacts", value: "Plans • Screenshots • Diffs • Recordings" },
      { label: "Control", value: "Browser-in-the-Loop • Terminal • Feedback" },
      { label: "Models", value: "Gemini 3 Pro / Flash + Claude" },
    ],
  },
];

export const COLORS = {
  cyan: "#00ffff",
  blue: "#00d4ff",
  black: "#0a0a0a",
  carbonGray: "#111111",
  gold: "#ffd700",
} as const;

export const NAV_LINKS = [
  { label: "Use Cases", href: "#use-cases" },
  { label: "Docs", href: "https://antigravity.google/docs" },
] as const;

export const TOTAL_FRAMES = 31;
export const IMAGE_FOLDER_PATH = "/images/antigravity-sequence";
