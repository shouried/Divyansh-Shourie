import type { CSSProperties } from "react";

/**
 * The view model for the Creatr prototype, ported from the design
 * file. The file let every control drive state; the prototype walks one path,
 * so the choices along it (audience, depth, the two features) are fixed and
 * only the screen and the editor's side panel vary.
 */

export type Screen =
  | "home"
  | "brief"
  | "prd"
  | "doc"
  | "features"
  | "flow"
  | "screens"
  | "editor";

export type Panel = "ask" | "iterations";

/** The one element on each step that advances the prototype. */
export type HotId =
  | "start"
  | "draft"
  | "open-doc"
  | "approve"
  | "wireframe"
  | "screen-ia"
  | "designs"
  | "iterations";

export type HotProps = {
  "data-hot"?: string;
  "data-cursor"?: string;
  role?: "button";
  tabIndex?: number;
  "aria-label"?: string;
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent) => void;
};

export type Hot = (id: HotId) => HotProps;

export const INK = "rgb(14,18,27)";
export const MUT = "rgb(82,88,102)";
export const FAINT = "rgb(153,160,174)";
export const BLUE = "rgb(51,92,255)";
export const JAKARTA = "var(--font-jakarta), var(--font-sans-stack), sans-serif";

const G1 = "rgb(203,208,219)";
const G2 = "rgb(225,228,234)";
const G3 = "rgb(237,239,243)";

const bar = (width: string, height: number, background: string): CSSProperties => ({
  height,
  width,
  borderRadius: height > 5 ? 3 : 2,
  background,
  flexShrink: 0,
});

const navRow = (on: boolean): CSSProperties => ({
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "9px 10px",
  borderRadius: 12,
  background: on ? "rgb(249,250,252)" : undefined,
});

const seg = (on: boolean): CSSProperties => ({
  padding: "8px 14px",
  borderRadius: 9,
  fontSize: 13,
  fontWeight: 500,
  whiteSpace: "nowrap",
  ...(on
    ? { background: "#fff", color: INK, boxShadow: "0 1px 3px rgba(16,24,40,0.12)" }
    : { color: MUT }),
});

const segDark = (on: boolean): CSSProperties => ({
  padding: "8px 14px",
  borderRadius: 9,
  fontSize: 13,
  fontWeight: 500,
  whiteSpace: "nowrap",
  ...(on ? { background: INK, color: "#fff" } : { color: MUT }),
});

const railBox = (on: boolean): CSSProperties => ({
  width: 36,
  height: 36,
  borderRadius: 11,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: on ? "rgb(249,250,252)" : undefined,
});

const selected = (on: boolean, width = 1.5): CSSProperties =>
  on
    ? { boxShadow: `inset 0 0 0 ${width}px ${BLUE}`, background: "rgb(250,251,255)" }
    : { boxShadow: `inset 0 0 0 1px ${G2}`, background: "#fff" };

const HEADS: Record<Screen, [string, string]> = {
  home: ["New build", "One thread from idea to designs."],
  brief: ["Fitness tracking app", "Creatr is collecting the brief."],
  prd: ["Fitness tracking app", "PRD v0.3 drafted · 8 sections."],
  features: ["Fitness tracking app", "Pick the features to wireframe."],
  doc: ["Product requirement document", "v0.3 · autosaved 2 minutes ago"],
  flow: ["Wireframes", "Flows generated from 2 selected features."],
  screens: ["Wireframes", "Screen-by-screen information architecture."],
  editor: ["Design editor", "Fitness tracker · 18 screens generated"],
};

const STAGE_INDEX: Record<Screen, number> = {
  home: 0,
  brief: 0,
  prd: 1,
  features: 1,
  doc: 1,
  flow: 2,
  screens: 2,
  editor: 3,
};

const STARTERS = [
  {
    title: "A new idea",
    sub: "PRD, flows and designs from one prompt.",
    icon: "spark",
    bg: "rgb(232,237,255)",
    fg: BLUE,
  },
  {
    title: "An existing product",
    sub: "Add features to something already live.",
    icon: "plus",
    bg: "rgb(230,246,240)",
    fg: "rgb(14,132,96)",
  },
  {
    title: "A written brief",
    sub: "Upload a doc and let Creatr structure it.",
    icon: "doc",
    bg: "rgb(255,238,230)",
    fg: "rgb(197,84,23)",
  },
] as const;

const SEGMENT = "Beginners returning to fitness";
const DEPTH = "Balanced";

const FEATURES = [
  {
    title: "Activity tracking",
    effort: "Core",
    flows: 4,
    screens: 18,
    bullets: [
      "Start, pause and finish a GPS-tracked activity.",
      "Log activities manually with duration and intensity.",
      "Sync automatically from wearables.",
    ],
  },
  {
    title: "Workout planning",
    effort: "Core",
    flows: 3,
    screens: 14,
    bullets: [
      "AI-generated weekly plans from goals and history.",
      "Swap or reschedule a session in two taps.",
      "Reminders that adapt to missed sessions.",
    ],
  },
  {
    title: "Nutrition monitoring",
    effort: "Medium",
    flows: 3,
    screens: 12,
    bullets: [
      "Log meals by search, barcode or photo.",
      "Daily macro targets tied to the active plan.",
      "Hydration and supplement tracking.",
    ],
  },
  {
    title: "Progress tracking",
    effort: "Light",
    flows: 2,
    screens: 9,
    bullets: [
      "Weekly streaks, personal bests and trends.",
      "Body measurement and photo timeline.",
      "Shareable milestone cards.",
    ],
  },
];
/** The two features the trial covers, picked on the way through. */
const CHECKED = new Set([0, 2]);

const SECTIONS = [
  "Objective",
  "Problem statement & justification",
  "Market & user research",
  "User demographics & personas",
  "User flows, site maps & mind maps",
  "Building the solution",
  "Launch & go-to-market strategy",
  "Success metrics",
];
const SECTION = 6;

const FLOWS = [
  "Starting a GPS-tracked activity",
  "Tracking indoors with device sensors",
  "Logging an activity manually",
  "Syncing with a wearable",
];
const FLOW_COUNTS = [5, 5, 4, 4];

/** Wireframe thumbnails: list, hero + cta, form, map, stats, confirmation. */
const WF_KINDS: CSSProperties[][] = [
  [bar("54%", 7, G1), bar("100%", 26, G3), bar("100%", 20, G3), bar("100%", 20, G3), bar("70%", 5, G2)],
  [bar("48%", 7, G1), bar("100%", 40, G3), bar("86%", 4, G2), bar("64%", 4, G2), bar("100%", 12, INK)],
  [bar("62%", 7, G1), bar("100%", 13, G3), bar("100%", 13, G3), bar("100%", 13, G3), bar("52%", 11, G2)],
  [bar("40%", 7, G1), bar("100%", 52, G3), bar("100%", 10, G2), bar("74%", 4, G3)],
  [bar("58%", 7, G1), bar("100%", 22, G3), bar("100%", 8, G2), bar("100%", 8, G2), bar("46%", 8, G2)],
  [bar("70%", 7, G1), bar("34%", 34, G3), bar("90%", 4, G2), bar("60%", 4, G2), bar("100%", 12, BLUE)],
];

const BOARD_SCREENS = [
  {
    title: "Screen 01",
    meta: "3 sections",
    heading: "Activity",
    marginTop: 0,
    blocks: [
      {
        name: "Start activity",
        open: true,
        purpose: "Give users a prominent way to begin tracking a new activity.",
        ia: 'Primary button "Start new activity" with icon; opens the activity-type picker.',
      },
      { name: "Recent activity", open: false },
    ],
  },
  {
    title: "Screen 02",
    meta: "4 sections",
    heading: "Select activity",
    marginTop: 96,
    blocks: [
      { name: "Header", open: false },
      {
        name: "Activity types",
        open: true,
        purpose: "Present outdoor and indoor activities to choose from.",
        ia: "Scrollable list of activity cards with icon, label and last-used time.",
      },
    ],
  },
];

const LAYERS = [
  { label: "Today", depth: 0 },
  { label: "Daily ring", depth: 1 },
  { label: "Today's plan", depth: 2 },
  { label: "Activity row", depth: 2 },
  { label: "Workout detail", depth: 0 },
  { label: "Weekly summary", depth: 0 },
  { label: "Profile", depth: 0 },
];
const LAYER = "Today's plan";

const ITERATION_LAYOUTS: CSSProperties[][] = [
  [bar("100%", 40, G3), bar("70%", 5, G2), bar("46%", 5, G3)],
  [bar("100%", 12, G3), bar("100%", 12, G3), bar("100%", 12, G3), bar("40%", 5, G2)],
  [bar("100%", 26, G3), bar("100%", 10, G2), bar("64%", 10, G3)],
];
const ITERATION_SUBS = [
  "Cover art leads, metadata below",
  "Compact rows with inline play",
  "Split hero with carousel",
];

const METRICS = [
  { label: "30-day retention", value: "60%", note: "from 38% today", blue: false },
  { label: "App store rating", value: "4.5", note: "at 1,000 reviews", blue: false },
  { label: "Free → paid", value: "5%", note: "trial conversion", blue: true },
];

const PHASES = [
  { label: "Pre-launch", left: 2, width: 34, color: G1, owner: "Growth" },
  { label: "Launch", left: 32, width: 38, color: BLUE, owner: "Product" },
  { label: "Post-launch", left: 64, width: 34, color: INK, owner: "Lifecycle" },
];

export function view(screen: Screen, panel: Panel) {
  const isThread = screen === "brief" || screen === "prd" || screen === "features";
  const isBoard = screen === "flow" || screen === "screens";
  const isDoc = screen === "doc";
  const isEditor = screen === "editor";
  const stage = STAGE_INDEX[screen];
  const [headTitle, headSub] = HEADS[screen];

  const picked = FEATURES.filter((_, i) => CHECKED.has(i)).map((f) => f.title);

  return {
    navOpen: !isEditor,
    headTitle,
    headSub,
    isHome: screen === "home",
    isThread,
    isPrdReady: screen === "prd" || screen === "features",
    isFeatures: screen === "features",
    isDoc,
    isBoard,
    isFlow: screen === "flow",
    isScreens: screen === "screens",
    isEditor,
    showStages: isThread || isBoard || isDoc,
    stageTab: { prd: seg(isDoc), wire: seg(isBoard), design: seg(isEditor) },
    navStyle: {
      builds: navRow(isThread),
      docs: navRow(isDoc),
      wire: navRow(isBoard),
      design: navRow(isEditor),
    },
    navColor: {
      builds: isThread ? INK : MUT,
      docs: isDoc ? INK : MUT,
      wire: isBoard ? INK : MUT,
      design: isEditor ? INK : MUT,
    },
    railStyle: {
      builds: railBox(isThread),
      docs: railBox(isDoc),
      wire: railBox(isBoard),
      design: railBox(isEditor),
    },
    threadActive: navRow(screen !== "home"),
    stageLabel: `${["Brief", "PRD v0.3", "Wireframes", "Designs"][stage]} · just now`,
    stageBadge: ["Brief", "PRD", "Wireframes", "Designs"][stage],
    pipeline: ["Brief", "PRD", "Wireframes", "Designs"].map((label, i) => {
      const state = i < stage ? "done" : i === stage ? "now" : "next";
      return {
        label,
        style: {
          fontSize: 12,
          fontWeight: state === "next" ? 500 : 600,
          color: state === "now" ? BLUE : state === "done" ? INK : G1,
        } satisfies CSSProperties,
      };
    }),

    starters: STARTERS.map((c) => ({
      title: c.title,
      sub: c.sub,
      icon: c.icon,
      iconFg: c.fg,
      iconBox: {
        width: 34,
        height: 34,
        borderRadius: 11,
        background: c.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      } satisfies CSSProperties,
    })),
    pipeStyle: {
      full: {
        padding: "6px 13px",
        borderRadius: 100,
        fontSize: 12,
        fontWeight: 500,
        background: "#fff",
        color: INK,
        boxShadow: "0 1px 3px rgba(16,24,40,0.12)",
      } satisfies CSSProperties,
      prd: {
        padding: "6px 13px",
        borderRadius: 100,
        fontSize: 12,
        fontWeight: 500,
        color: MUT,
      } satisfies CSSProperties,
    },
    hintLine: "Creatr will ask 2–3 questions before drafting anything.",

    segments: [SEGMENT, "Committed gym-goers", "Endurance athletes"].map((label) => {
      const on = label === SEGMENT;
      return {
        label,
        style: {
          padding: "9px 14px",
          borderRadius: 100,
          fontSize: 13,
          fontWeight: 500,
          ...(on
            ? { background: INK, color: "#fff" }
            : { boxShadow: `inset 0 0 0 1px ${G2}`, color: MUT, background: "#fff" }),
        } satisfies CSSProperties,
      };
    }),
    depths: [
      ["Concise", "~4 pages"],
      ["Balanced", "~8 pages"],
      ["Verbose", "~16 pages"],
    ].map(([label, sub]) => {
      const on = label === DEPTH;
      return {
        label,
        sub,
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 3,
          padding: "12px 14px",
          borderRadius: 12,
          boxShadow: on ? `inset 0 0 0 1.5px ${BLUE}` : `inset 0 0 0 1px ${G2}`,
          color: on ? BLUE : INK,
        } satisfies CSSProperties,
      };
    }),
    briefProgress: "3 of 3 answered",

    feats: FEATURES.map((f, i) => {
      const on = CHECKED.has(i);
      return {
        title: f.title,
        effort: f.effort,
        meta: `${f.flows} flows · ${f.screens} screens · 1 credit`,
        bullets: f.bullets,
        checked: on,
        card: {
          display: "flex",
          alignItems: "flex-start",
          gap: 14,
          borderRadius: 16,
          padding: 16,
          boxSizing: "border-box",
          ...selected(on),
        } satisfies CSSProperties,
        box: {
          width: 20,
          height: 20,
          flexShrink: 0,
          borderRadius: 6,
          marginTop: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...(on
            ? { background: BLUE }
            : { background: "#fff", boxShadow: `inset 0 0 0 1.5px ${G1}` }),
        } satisfies CSSProperties,
      };
    }),
    countLabel: `${CHECKED.size} of 2 features selected`,
    composerHint:
      screen === "features"
        ? "Ask Creatr to merge, split or rename a feature …"
        : screen === "prd"
          ? 'Ask for a change, like "make section 3 shorter" …'
          : "Answer in your own words instead …",

    sections: SECTIONS.map((label, i) => ({
      label,
      i: String(i + 1).padStart(2, "0"),
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 8,
        padding: "8px 10px",
        borderRadius: 11,
        background: i === SECTION ? "rgb(249,250,252)" : undefined,
      } satisfies CSSProperties,
      color: i === SECTION ? INK : MUT,
      num: i === SECTION ? BLUE : G1,
    })),
    metrics: METRICS.map((m) => ({
      ...m,
      valueStyle: {
        fontFamily: JAKARTA,
        fontSize: 26,
        fontWeight: 600,
        letterSpacing: "-0.02em",
        fontVariantNumeric: "tabular-nums",
        color: m.blue ? BLUE : INK,
      } satisfies CSSProperties,
    })),
    phases: PHASES.map((p) => ({
      label: p.label,
      owner: p.owner,
      bar: {
        position: "absolute",
        left: `${p.left}%`,
        width: `${p.width}%`,
        top: 0,
        height: 10,
        borderRadius: 5,
        background: p.color,
      } satisfies CSSProperties,
    })),

    featureTabs: picked.map((label, i) => ({ label, style: segDark(i === 0) })),
    flows: FLOWS.map((label, i) => ({
      label,
      count: FLOW_COUNTS[i],
      screens: Array.from({ length: FLOW_COUNTS[i] }, (_, n) => ({
        center: n === 3 || n === 5,
        blocks: WF_KINDS[(i * 2 + n) % WF_KINDS.length],
      })),
    })),
    boardScreens: BOARD_SCREENS.map((sc) => ({
      ...sc,
      blocks: sc.blocks.map((b) => ({
        ...b,
        style: {
          borderRadius: 14,
          padding: 13,
          ...(b.open
            ? { boxShadow: `inset 0 0 0 1.5px ${BLUE}`, background: "rgb(250,251,255)" }
            : { boxShadow: "inset 0 0 0 1px rgb(240,241,244)" }),
        } satisfies CSSProperties,
      })),
    })),
    viewTab: { map: seg(screen === "flow"), screens: seg(screen === "screens") },
    boardMeta:
      screen === "flow"
        ? `${FLOWS.length} flows · ${FLOW_COUNTS.reduce((a, n) => a + n, 0)} screens`
        : "2 of 18 screens",
    boardPrompt:
      screen === "flow"
        ? "Add a flow, or ask Creatr to re-order these …"
        : "Ask Creatr to rewrite a section of this screen …",

    toolStyle: {
      cursor: {
        width: 32,
        height: 32,
        borderRadius: 9,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
        boxShadow: "0 1px 3px rgba(16,24,40,0.12)",
      } satisfies CSSProperties,
      idle: {
        width: 32,
        height: 32,
        borderRadius: 9,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      } satisfies CSSProperties,
    },
    leftTabStyle: { layers: seg(true), assets: seg(false) },
    rightTabStyle: {
      edit: seg(panel === "ask"),
      iterations: seg(panel === "iterations"),
      code: seg(false),
    },
    showEdit: panel === "ask",
    showIterations: panel === "iterations",
    layers: LAYERS.map((l) => ({
      label: l.label,
      color: l.label === LAYER ? INK : MUT,
      indent: { width: l.depth * 14, flexShrink: 0 } satisfies CSSProperties,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 9,
        padding: "9px 10px",
        borderRadius: 11,
        background: l.label === LAYER ? "rgb(249,250,252)" : undefined,
      } satisfies CSSProperties,
    })),
    iterations: ITERATION_LAYOUTS.map((parts, i) => ({
      label: `Layout ${i + 1}`,
      sub: ITERATION_SUBS[i],
      active: i === 0,
      parts,
      card: {
        borderRadius: 16,
        padding: 13,
        boxSizing: "border-box",
        ...selected(i === 0),
      } satisfies CSSProperties,
      preview: {
        height: 104,
        borderRadius: 12,
        background: i === 0 ? "#fff" : "rgb(249,250,252)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      } satisfies CSSProperties,
    })),
    askPrompts: [
      "Make this card denser and move the metadata under the title",
      "Give me three layout options for this section",
      "Match the type scale to the rest of the screen",
      "Add an empty state for when no workouts are logged",
    ],
  };
}

export type View = ReturnType<typeof view>;
