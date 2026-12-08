import type { CSSProperties } from "react";

/**
 * The view model for the Stride prototype, ported from the design file
 * (`Stride Prototype v2.dc.html`, mobile). The file let every control drive
 * state; the prototype walks one path through onboarding, so the choices
 * along it (build from scratch, Restaurants, do it yourself, all four
 * recommended features, table booking) are fixed. Only the screen, the
 * purpose chip and the finish-setup queue vary. The desktop frame
 * (`desktop-model.ts`) shares this state and these constants.
 */

export type Screen =
  | "signup"
  | "welcome"
  | "type"
  | "ob1"
  | "ob2"
  | "ob3"
  | "feat"
  | "action"
  | "check"
  | "done"
  | "dash";

/** The one element on each step that advances the prototype. */
export type HotId =
  "google" | "create" | "chip" | "next" | "save" | "hours" | "publish" | "dash";

export type HotProps = {
  "data-hot"?: string;
  "data-cursor"?: string;
  role?: "button";
  tabIndex?: number;
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent) => void;
};

export type Hot = (id: HotId) => HotProps;

/** Where the prototype is. `target` arrives while `screen` fades out. */
export type State = {
  screen: Screen;
  target: Screen;
  leaving: boolean;
  /** The purpose chip, by index in CHIPS; null until picked. */
  chip: number | null;
  /** How many finish-setup details are saved, in queue order. */
  saved: number;
  /** What is typed in the current finish-setup card. */
  draft: string;
  /** The card leaving the queue ("out") and the next one arriving ("in"). */
  cpPhase: "idle" | "out" | "in";
  /** The dashboard has loaded behind its splash. */
  dashIn: boolean;
};

export const OUTFIT = "var(--font-outfit), sans-serif";
export const INTER = "var(--font-inter), sans-serif";
/** A subset of Material Symbols Rounded, self-hosted (globals.css). */
export const SYMBOLS = "'Stride Symbols'";

export const EASE = "cubic-bezier(.65,0,.15,1)";
export const ASSETS = "/work/stride/proto/";

export const CHIPS = [
  { label: "Travel", icon: "ic-plane.svg", w: 16.2, h: 16.2 },
  { label: "Education", icon: "ic-education.svg", w: 20, h: 16.2 },
  { label: "Music", icon: "ic-music-stroke.svg", w: 13.7, h: 12.9 },
  { label: "Hospital", icon: "ic-hospital.svg", w: 17.9, h: 17.9 },
  { label: "Real Estate", icon: "ic-realestate.svg", w: 16, h: 16 },
  { label: "Health & Beauty", icon: "ic-lipstick.svg", w: 17.4, h: 18.9 },
  { label: "Restaurants", icon: "ic-food.svg", w: 17.2, h: 16.3 },
  { label: "Consulting", icon: "ic-teacher.svg", w: 16.3, h: 17.9 },
  { label: "Fitness", icon: "ic-biceps.svg", w: 17.5, h: 17.5 },
  { label: "Art", icon: "ic-ai.svg", w: 16.5, h: 16.5 },
];
/** The chip the path picks. */
export const RESTAURANTS = 6;

const M_GEO: Partial<Record<Screen, { top: number; r: number }>> = {
  welcome: { top: 480, r: 30 },
  type: { top: 348, r: 30 },
};
export const OB_STEP: Partial<Record<Screen, number>> = {
  ob1: 1,
  ob2: 2,
  ob3: 3,
  feat: 4,
  action: 5,
};

export const FEATURES = [
  ["event_available", "Table booking", "Integrate table booking solutions"],
  ["restaurant", "Food order", "Integrate food ordering solutions to website"],
  ["receipt_long", "Menu", "Upload and manage your menu"],
  ["chat_bubble", "Messenger & Chat", "Add a chat widget to your website"],
] as const;
export const EXTRAS = [
  ["Newsletter", "mail"],
  ["Reviews", "star_rate"],
  ["Gallery", "photo_library"],
  ["Gift cards", "card_giftcard"],
  ["Loyalty", "loyalty"],
  ["Analytics", "insights"],
] as const;
/** Label, glyph, and whether it is unavailable on the plan. */
export const ACTIONS = [
  ["Table booking", "event_available", false],
  ["Contact", "call", false],
  ["Feature products & services", "shopping_bag", false],
  ["Feature price lists", "sell", false],
  ["Walk-in", "storefront", true],
  ["Showcase locations", "location_on", false],
  ["Event", "campaign", true],
  ["Room booking", "meeting_room", false],
  ["Blog", "article", false],
] as const;
export const MAIN_ACTION = "Table booking";
export const PREVIEW_LABEL = "Book a table";

/** The finish-setup queue: the details a site cannot go live without. */
export const CP_QUEUE = [
  {
    key: "desc",
    title: "Describe your business",
    short: "Description",
    time: "2 min",
    kind: "area",
    min: 25,
    hint: "One or two sentences customers read first.",
    ph: "We’re a neighbourhood spot for…",
    value: "We are a neighbourhood bistro in Brussels serving fresh pasta.",
  },
  {
    key: "social",
    title: "Add your main social link",
    short: "Social link",
    time: "1 min",
    kind: "text",
    min: 8,
    hint: "Visitors check you out here before they visit.",
    ph: "instagram.com/yourbusiness",
    value: "instagram.com/alexbistro",
  },
  {
    key: "email",
    title: "Contact email",
    short: "Email",
    time: "1 min",
    kind: "text",
    min: 6,
    hint: "Where customer enquiries land.",
    ph: "hello@yourbusiness.com",
    value: "hello@alexbistro.be",
  },
  {
    key: "hours",
    title: "Opening hours",
    short: "Hours",
    time: "1 min",
    kind: "choice",
    min: 1,
    hint: "Pick the closest pattern; fine-tune single days later.",
    ph: "",
    value: "Mon–Sat, 8–8",
    options: ["Mon–Fri, 9–6", "Mon–Sat, 8–8", "Every day, 7–11", "By appointment"],
  },
] as const;
export const HOURS = CP_QUEUE[3].value;

export const symbol = (
  fontSize: number,
  color: string,
  weight = 300,
): CSSProperties => ({
  fontFamily: SYMBOLS,
  fontVariationSettings: `'wght' ${weight}`,
  fontSize,
  color,
});

const card = (on: boolean): CSSProperties => ({
  position: "relative",
  height: 80,
  borderRadius: 8,
  background: "#FFFFFF",
  display: "flex",
  flexDirection: "row",
  gap: 16,
  padding: "20px 10px 20px 14px",
  alignItems: "center",
  boxSizing: "border-box",
  boxShadow: on
    ? "inset 0 0 0 2px #000000, 0 8px 20px rgba(10,13,18,0.10)"
    : "inset 0 0 0 0px #000000, 0 1px 2px rgba(10,13,18,0.04)",
  transform: on ? "translateY(-1px)" : "none",
  transition: `box-shadow .3s ${EASE}, transform .3s ${EASE}`,
});

const pip = (on: boolean): CSSProperties => ({
  width: 28,
  height: 6,
  borderRadius: 3,
  background: on ? "#0A0A0C" : "#DEDEE2",
  transition: `background .4s ${EASE}`,
});

export function view(st: State) {
  const cur = st.screen;
  const tgt = st.target;
  const geo = M_GEO[tgt] ?? { top: 0, r: 0 };
  const isOb = OB_STEP[tgt] !== undefined;
  const canSkip = tgt === "feat" || tgt === "action";
  const step = OB_STEP[tgt] ?? 0;
  const nextLocked = tgt === "ob2" && st.chip == null;

  const stepBar = (i: number): CSSProperties => ({
    flexGrow: 1,
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
    background: "#E5E4E5",
    position: "relative",
    boxShadow: i <= step ? "inset 999px 0 0 #0A0A0C" : "inset 0 0 0 #0A0A0C",
    transition: `box-shadow .55s ${EASE}`,
    transitionDelay: `${i * 0.07}s`,
  });

  const chipsM = CHIPS.map((c, i) => {
    const on = st.chip === i;
    return {
      label: c.label,
      style: {
        height: 34,
        borderRadius: 70,
        display: "flex",
        flexDirection: "row",
        gap: 5,
        padding: "8px 16px 8px 12px",
        justifyContent: "center",
        alignItems: "center",
        boxSizing: "border-box",
        background: on ? "rgba(10,10,12,0.04)" : "transparent",
        boxShadow: on ? "inset 0 0 0 1.5px #0A0A0C" : "inset 0 0 0 0.5px #E5E4E5",
        transform: on ? "translateY(-1px)" : "none",
        transition: `box-shadow .25s ${EASE}, background .25s ${EASE}, transform .25s ${EASE}`,
      } satisfies CSSProperties,
      tick: {
        ...symbol(15, "#0A0A0C", 400),
        marginLeft: on ? 2 : -4,
        width: on ? 15 : 0,
        overflow: "hidden",
        flexShrink: 0,
        opacity: on ? 1 : 0,
        transition: `opacity .2s ${EASE}, width .25s ${EASE}, margin-left .25s ${EASE}`,
      } satisfies CSSProperties,
      iconStyle: {
        width: c.w * 0.9,
        height: c.h * 0.9,
        flexShrink: 0,
        display: "block",
        backgroundImage: `url(${ASSETS}${c.icon})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      } satisfies CSSProperties,
    };
  });

  const featureRowsM = FEATURES.map(([icon, name, sub], i) => ({
    icon,
    name,
    sub,
    row: {
      minHeight: 64,
      display: "flex",
      flexDirection: "row",
      gap: 12,
      alignItems: "center",
      borderTop: i === 0 ? "none" : "1px solid #F1F1F4",
      padding: "12px 0",
    } satisfies CSSProperties,
    tile: {
      width: 36,
      height: 36,
      borderRadius: 21,
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#F1F1F4",
      boxShadow: "inset 0 0 0 1px #E2E2E6",
    } satisfies CSSProperties,
    glyph: symbol(19, "#0A0A0C"),
    title: {
      fontFamily: OUTFIT,
      fontWeight: 500,
      fontSize: 15,
      lineHeight: "19px",
      color: "#0A0A0C",
    } satisfies CSSProperties,
    check: {
      width: 22,
      height: 22,
      borderRadius: 11,
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "inset 0 0 0 1.5px #0A0A0C",
    } satisfies CSSProperties,
    checkInk: symbol(15, "#0A0A0C"),
  }));

  const extraChipsM = EXTRAS.map(([label, icon]) => ({
    label,
    icon,
    style: {
      height: 34,
      borderRadius: 70,
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "0 14px",
      alignItems: "center",
      background: "#FFFFFF",
      boxShadow: "inset 0 0 0 0.5px #E5E4E5",
    } satisfies CSSProperties,
    glyph: symbol(17, "#0A0A0C"),
    ink: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 13,
      color: "#0A0A0C",
    } satisfies CSSProperties,
  }));

  const actionChipsM = ACTIONS.map(([label, icon, disabled]) => {
    const on = label === MAIN_ACTION;
    const ink = on ? "#FFFFFF" : disabled ? "#A8A8B0" : "#0A0A0C";
    return {
      label,
      icon,
      style: {
        height: 36,
        borderRadius: 70,
        display: "flex",
        flexDirection: "row",
        gap: 8,
        padding: "0 14px",
        alignItems: "center",
        background: on ? "#0A0A0C" : disabled ? "#F1F1F3" : "#FFFFFF",
        boxShadow: on || disabled ? "none" : "inset 0 0 0 0.5px #E5E4E5",
        opacity: disabled ? 0.85 : 1,
        transition: `background .25s ${EASE}, box-shadow .25s ${EASE}`,
      } satisfies CSSProperties,
      glyph: symbol(17, ink),
      ink: {
        fontFamily: OUTFIT,
        fontWeight: 400,
        fontSize: 13,
        color: ink,
      } satisfies CSSProperties,
    };
  });

  // Eight details come from onboarding itself; the queue holds the other four.
  const saved = Math.min(st.saved, CP_QUEUE.length);
  const cpTask = saved < CP_QUEUE.length ? CP_QUEUE[saved] : null;
  const cpSavedList = CP_QUEUE.slice(0, saved);
  const cpDoneCount = 8 + saved;
  const cpRemaining = 12 - cpDoneCount;
  const cpQueueLeft = CP_QUEUE.length - saved;
  const cpValid = !!cpTask && st.draft.trim().length >= cpTask.min;
  const value = (key: (typeof CP_QUEUE)[number]["key"]) => {
    const i = CP_QUEUE.findIndex((t) => t.key === key);
    return i < saved ? CP_QUEUE[i].value : undefined;
  };
  const pct = Math.round((cpDoneCount / 12) * 100);
  const metaRow: CSSProperties = {
    display: "flex",
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    background: "#FFFFFF",
    borderRadius: 99,
    padding: "5px 10px",
    boxShadow: "inset 0 0 0 1px #ECECEF",
    alignSelf: "flex-start",
    maxWidth: "100%",
  };

  return {
    isMobile: cur !== "dash",
    isDashMobile: cur === "dash",
    dashStage: {
      position: "absolute",
      left: 0,
      top: 0,
      width: "100%",
      height: "100%",
      opacity: st.dashIn ? 1 : 0,
      transform: st.dashIn ? "none" : "translateY(10px) scale(.992)",
      transition: `opacity .55s ${EASE}, transform .7s ${EASE}`,
      transitionDelay: st.dashIn ? ".12s" : "0s",
    } satisfies CSSProperties,
    dashLoader: {
      position: "absolute",
      left: 0,
      top: 0,
      width: "100%",
      height: "100%",
      background: "#0A0A0C",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 40,
      opacity: st.dashIn ? 0 : 1,
      pointerEvents: st.dashIn ? "none" : "auto",
      transform: st.dashIn ? "scale(1.02)" : "none",
      transition: `opacity .5s ${EASE}, transform .7s ${EASE}`,
    } satisfies CSSProperties,

    isWelcome: cur === "welcome",
    isType: cur === "type",
    isOb1: cur === "ob1",
    isOb2: cur === "ob2",
    isOb3: cur === "ob3",
    isFeat: cur === "feat",
    isAction: cur === "action",
    isCheck: cur === "check",
    isDone: cur === "done",

    mNextBtn: {
      position: "absolute",
      left: 228,
      top: 724,
      width: 123,
      height: 48,
      borderRadius: 24,
      background: nextLocked ? "#D8D8DE" : "#0A0A0C",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      pointerEvents: isOb ? "auto" : "none",
      transition: `background .3s ${EASE}, transform .18s, box-shadow .18s`,
    } satisfies CSSProperties,
    skipStyle: {
      position: "absolute",
      left: 24,
      top: 738,
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 15,
      color: "#95979B",
      opacity: canSkip ? 1 : 0,
      pointerEvents: "none",
      transition: `opacity .3s ${EASE}`,
    } satisfies CSSProperties,
    nextInk: {
      fontFamily: OUTFIT,
      fontWeight: 500,
      fontSize: 16,
      lineHeight: "16px",
      letterSpacing: "0.01em",
      color: nextLocked ? "#8E8E96" : "#FFFFFF",
      transition: `color .3s ${EASE}`,
    } satisfies CSSProperties,
    nextLabel: tgt === "action" ? "Continue" : "Next",

    fullLayer: {
      position: "absolute",
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
      background: "#F8F8F8",
      overflow: "hidden",
      zIndex: 8,
      opacity: st.leaving ? 0 : 1,
      transform: st.leaving ? "translateY(-10px)" : "none",
      transition: st.leaving
        ? "opacity .15s ease-in, transform .15s ease-in"
        : `opacity .3s ${EASE}, transform .3s ${EASE}`,
    } satisfies CSSProperties,

    featureRowsM,
    featureCount: `${FEATURES.length} of ${FEATURES.length} added`,
    featureAllLabel: "Clear all",
    extraChipsM,
    exploreChev: symbol(22, "#0A0A0C", 400),
    exploreWrap: {
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10,
      maxHeight: 0,
      opacity: 0,
      overflow: "hidden",
    } satisfies CSSProperties,

    actionChipsM,
    previewLabel: PREVIEW_LABEL,
    previewBtnM: {
      height: 30,
      padding: "0 14px",
      borderRadius: 16,
      background: "#0A0A0C",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    } satisfies CSSProperties,
    previewGhostM: {
      height: 40,
      padding: "0 18px",
      borderRadius: 20,
      alignSelf: "flex-start",
      marginTop: 6,
      display: "flex",
      alignItems: "center",
      boxShadow: "inset 0 0 0 1px #D8D8DE",
    } satisfies CSSProperties,
    previewGhostInk: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 14,
      color: "#414143",
      whiteSpace: "nowrap",
    } satisfies CSSProperties,
    actionNoteText: "",
    actionNoteM: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 13,
      lineHeight: "18px",
      color: "#717680",
      opacity: 0,
    } satisfies CSSProperties,

    mCpStep1: pip(saved >= 1),
    mCpStep2: pip(saved >= 2),
    mCpStep3: pip(saved >= 3),
    mCpStep4: pip(saved >= 4),
    cpTitle: cpRemaining === 0 ? "Everything is ready." : "A few details left.",
    cpSub:
      cpRemaining === 0
        ? "Publish whenever you like; you can keep editing after."
        : "One at a time. Each one leaves the queue as you save it.",
    cpProgressLabel: `${cpDoneCount} of 12 details complete`,
    cpPct: `${pct}%`,
    cpBar: {
      height: 6,
      borderRadius: 3,
      background: "#0A0A0C",
      width: `${pct}%`,
      transition: `width .7s ${EASE}`,
    } satisfies CSSProperties,
    cpStageM: {
      position: "relative",
      marginTop: 22,
      minHeight: cpTask ? 262 : 0,
      transition: `min-height .5s ${EASE}`,
    } satisfies CSSProperties,
    cpHasTask: !!cpTask,
    cpAllDone: !cpTask,
    cpPubDesc: value("desc") ?? "A short line about your business goes here.",
    cpPubHours: value("hours") ?? "Opening hours",
    cpPubEmail: value("email") ?? "hello@yourbusiness.com",
    cpPubSocial: value("social") ?? "Social link",
    cpPubMetaRowM: metaRow,
    cpPubGlyphM: { ...symbol(13, "#95979B"), flexShrink: 0 } satisfies CSSProperties,
    cpPubMetaInkM: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 12,
      color: "#414143",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    } satisfies CSSProperties,
    cpCardM: {
      background: "#FFFFFF",
      borderRadius: 12,
      padding: 18,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      boxShadow:
        st.cpPhase === "idle"
          ? "inset 0 0 0 1.5px #0A0A0C, 0 14px 32px rgba(10,13,18,0.10)"
          : "inset 0 0 0 1.5px #E4E4E8, 0 0 0 rgba(10,13,18,0)",
      opacity: st.cpPhase === "idle" ? 1 : 0,
      transform:
        st.cpPhase === "out"
          ? "translateY(-20px) scale(.965)"
          : st.cpPhase === "in"
            ? "translateY(24px) scale(.975)"
            : "none",
      transition:
        st.cpPhase === "in"
          ? "none"
          : `opacity .34s ${EASE}, transform .48s ${EASE}, box-shadow .45s ${EASE}`,
    } satisfies CSSProperties,
    cpStepLabel: cpTask ? `STEP ${saved + 1} OF 4` : "",
    cpTaskTitle: cpTask?.title ?? "",
    cpTaskHint: cpTask?.hint ?? "",
    cpTaskTime: cpTask?.time ?? "",
    cpTaskPh: cpTask?.ph ?? "",
    cpIsArea: cpTask?.kind === "area",
    cpIsText: cpTask?.kind === "text",
    cpIsChoice: cpTask?.kind === "choice",
    cpDraft: st.draft,
    cpChoices: (cpTask && "options" in cpTask ? cpTask.options : []).map((label) => ({
      label,
      style: {
        height: 38,
        borderRadius: 70,
        display: "flex",
        alignItems: "center",
        padding: "0 16px",
        background: "#FFFFFF",
        boxShadow: "inset 0 0 0 1px #E4E4E8",
      } satisfies CSSProperties,
      ink: {
        fontFamily: OUTFIT,
        fontWeight: 400,
        fontSize: 14,
        color: "#0A0A0C",
      } satisfies CSSProperties,
    })),
    cpCounterText: !cpTask
      ? ""
      : cpTask.kind === "choice"
        ? "Pick one to continue"
        : cpValid
          ? "Looks good"
          : cpTask.kind === "area"
            ? `${Math.max(0, cpTask.min - st.draft.trim().length)} more characters`
            : `Add your ${cpTask.short.toLowerCase()}`,
    cpCounter: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 13,
      color: cpValid ? "#17B26A" : "#95979B",
      transition: `color .25s ${EASE}`,
    } satisfies CSSProperties,
    cpSaveBtn: {
      height: 40,
      padding: "0 18px",
      borderRadius: 20,
      display: cpTask?.kind === "choice" ? "none" : "flex",
      flexDirection: "row",
      gap: 6,
      alignItems: "center",
      justifyContent: "center",
      background: cpValid ? "#0A0A0C" : "#E6E6EA",
      transition: `background .3s ${EASE}`,
    } satisfies CSSProperties,
    cpSaveInk: {
      fontFamily: OUTFIT,
      fontWeight: 500,
      fontSize: 14,
      color: cpValid ? "#FFFFFF" : "#A9A9AF",
      transition: `color .3s ${EASE}`,
    } satisfies CSSProperties,
    cpSaveGlyph: {
      ...symbol(17, cpValid ? "#FFFFFF" : "#A9A9AF"),
      transform: cpValid ? "none" : "translateX(-3px)",
      transition: `color .3s ${EASE}, transform .3s ${EASE}`,
    } satisfies CSSProperties,
    cpSkipWrap: {
      display: "flex",
      justifyContent: "center",
      marginTop: 14,
      opacity: cpQueueLeft > 1 && st.cpPhase === "idle" ? 1 : 0,
      transition: `opacity .3s ${EASE}`,
    } satisfies CSSProperties,
    cpSaved: cpSavedList.map((t) => ({ label: t.short })),
    cpSavedRow: {
      display: "flex",
      flexDirection: "row",
      gap: 8,
      alignItems: "center",
      padding: "9px 0",
      borderTop: "1px solid #F1F1F4",
    } satisfies CSSProperties,
    cpSavedGlyph: { ...symbol(16, "#17B26A"), flexShrink: 0 } satisfies CSSProperties,
    cpSavedInk: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 14,
      color: "#414143",
    } satisfies CSSProperties,
    cpSavedEditInk: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 13,
      color: "#717680",
      flexShrink: 0,
    } satisfies CSSProperties,
    cpSavedLabel: `View completed (${saved})`,
    cpSavedChev: symbol(18, "#717680", 400),
    cpSavedToggleWrap: {
      display: "flex",
      flexDirection: "column",
      marginTop: saved ? 14 : 0,
      maxHeight: saved ? 400 : 0,
      opacity: saved ? 1 : 0,
      overflow: "hidden",
      transition: `max-height .45s ${EASE}, opacity .3s ${EASE}, margin-top .3s ${EASE}`,
    } satisfies CSSProperties,
    cpSavedList: {
      display: "flex",
      flexDirection: "column",
      maxHeight: 0,
      opacity: 0,
      overflow: "hidden",
    } satisfies CSSProperties,
    publishBtn: {
      marginTop: 32,
      height: 48,
      borderRadius: 24,
      display: "flex",
      flexDirection: "row",
      gap: 10,
      alignItems: "center",
      justifyContent: "center",
      background: cpRemaining === 0 ? "#0A0A0C" : "#EDEDEF",
      boxShadow: cpRemaining === 0 ? "0 10px 24px rgba(10,13,18,0.20)" : "none",
      transition: `background .4s ${EASE}, box-shadow .4s ${EASE}`,
    } satisfies CSSProperties,
    publishGlyph: {
      ...symbol(19, "#A9A9AF"),
      display: cpRemaining === 0 ? "none" : "inline",
    } satisfies CSSProperties,
    publishInk: {
      fontFamily: OUTFIT,
      fontWeight: 500,
      fontSize: 16,
      color: cpRemaining === 0 ? "#FFFFFF" : "#A9A9AF",
    } satisfies CSSProperties,
    publishLabel: "Publish business page",
    cpFooter:
      cpRemaining === 0
        ? "All details complete"
        : `${cpQueueLeft} ${cpQueueLeft === 1 ? "task" : "tasks"} left in the queue`,

    photoA: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 375,
      height: 812,
      background: `url(${ASSETS}cafe-photo.png) 49.902% -59.163% / 126.026% 87.302% no-repeat, url(${ASSETS}cafe-base.png) center / cover no-repeat`,
      opacity: tgt === "welcome" ? 1 : 0,
      transform: tgt === "welcome" ? "scale(1)" : "scale(1.04)",
      transition: `opacity .6s ${EASE}, transform .9s ${EASE}`,
    } satisfies CSSProperties,
    photoB: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 375,
      height: 812,
      background:
        (tgt === "type"
          ? `url(${ASSETS}bg16.jpg) 56.161% -17.846% / 202.082% 61.350% no-repeat, `
          : "") +
        `url(${ASSETS}cafe-photo.png) 50.022% 50% / 144.356% 100% no-repeat, url(${ASSETS}cafe-base.png) center / cover no-repeat`,
      opacity: tgt === "type" ? 1 : 0,
      transform: tgt === "type" ? "scale(1)" : "scale(1.05)",
      transition: `opacity .6s ${EASE}, transform .9s ${EASE}`,
    } satisfies CSSProperties,
    mLogo: {
      position: "absolute",
      left: 24,
      top: 32,
      display: "flex",
      flexDirection: "row",
      gap: 10,
      alignItems: "center",
      opacity: tgt === "welcome" ? 1 : 0,
      transform: tgt === "welcome" ? "none" : "translateY(-12px)",
      transition: `opacity .4s ${EASE}, transform .5s ${EASE}`,
    } satisfies CSSProperties,
    mHero: {
      position: "absolute",
      left: 24,
      top: 192,
      width: 327,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      opacity: tgt === "welcome" ? 1 : 0,
      transform: tgt === "welcome" ? "none" : "translateY(-28px) scale(.97)",
      transition: `opacity .45s ${EASE}, transform .6s ${EASE}`,
    } satisfies CSSProperties,
    dot0: dot(true),
    dot1: dot(false),
    dot2: dot(false),
    showTiles: tgt === "type",
    sheet: {
      position: "absolute",
      left: 0,
      top: geo.top,
      width: 375,
      bottom: 0,
      background: "#F8F8F9",
      borderRadius: `${geo.r}px ${geo.r}px 0 0`,
      boxShadow: "0 -8px 30px rgba(10,13,18,0.12)",
      overflow: "hidden",
      transition: `top .62s ${EASE}, border-radius .5s ${EASE}`,
    } satisfies CSSProperties,
    leave: {
      position: "absolute",
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
      opacity: st.leaving ? 0 : 1,
      transform: st.leaving ? "translateY(-10px)" : "none",
      transition: st.leaving
        ? "opacity .15s ease-in, transform .15s ease-in"
        : `opacity .26s ${EASE}, transform .26s ${EASE}`,
    } satisfies CSSProperties,
    mObBar: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 375,
      height: 812,
      zIndex: 2,
      pointerEvents: "none",
      opacity: isOb ? 1 : 0,
      transition: `opacity .35s ${EASE}`,
    } satisfies CSSProperties,
    step1: stepBar(1),
    step2: stepBar(2),
    step3: stepBar(3),
    step4: stepBar(4),
    step5: stepBar(5),

    cardA: card(true),
    cardB: card(false),
    card3A: card(true),
    card3B: card(false),
    chipsM,
    purposeHint: st.chip == null ? "Pick one to continue" : "Selected",
    purposeHintM: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 13,
      color: st.chip == null ? "#95979B" : "#17B26A",
      transition: `color .25s ${EASE}`,
    } satisfies CSSProperties,
    pickedChip: st.chip != null ? CHIPS[st.chip].label : "your business",
    pickedBuild: "Do it yourself",
    lang: "English",
    chev: { width: 13.2, height: 5.9, flexShrink: 0 } satisfies CSSProperties,
  };
}

function dot(on: boolean): CSSProperties {
  return {
    width: 8,
    height: 8,
    borderRadius: 4,
    flexShrink: 0,
    background: on ? "#FFFFFF" : "rgba(255,255,255,0.56)",
    transform: on ? "scale(1.1)" : "none",
  };
}

export type View = ReturnType<typeof view>;
