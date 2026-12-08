import type { CSSProperties } from "react";
import {
  ACTIONS,
  ASSETS,
  CHIPS,
  CP_QUEUE,
  EASE,
  EXTRAS,
  FEATURES,
  MAIN_ACTION,
  OB_STEP,
  OUTFIT,
  PREVIEW_LABEL,
  symbol,
  type State,
} from "./model";

/**
 * The desktop frame of `Stride Prototype v2.dc.html` (1440 × 1024): the same
 * steps and state as the phone, laid out as a split screen, a photo panel on
 * the left and the form on the right, with a sign-up screen first. Like
 * `view()` for the phone, this turns the state into every style and string
 * the screen draws; `desktop.tsx` is the markup.
 */

/** The sign-up panel's rotating quotes, from the design file. */
export const QUOTES = [
  {
    text: "“I use Stride to kick start every project”",
    who: "Catilyn King\nLead Designer, CentralApp",
  },
  {
    text: "“We shipped our storefront in a weekend”",
    who: "Marco Ferreira\nFounder, Northbound Coffee",
  },
  {
    text: "“The setup asked three questions, then built it”",
    who: "Priya Raman\nOps Lead, Civic Studio",
  },
];
const deskCard = (on: boolean): CSSProperties => ({
  position: "relative",
  height: 108,
  borderRadius: 8,
  background: "#FFFFFF",
  display: "flex",
  flexDirection: "row",
  gap: 16,
  padding: "20px 10px 20px 16px",
  alignItems: "center",
  boxSizing: "border-box",
  boxShadow: on
    ? "inset 0 0 0 2px #000000, 0 8px 20px rgba(10,13,18,0.10)"
    : "inset 0 0 0 0px #000000, 0 1px 2px rgba(10,13,18,0.04)",
  transform: on ? "translateY(-1px)" : "none",
  transition: `box-shadow .3s ${EASE}, transform .3s ${EASE}`,
});
const deskPip = (on: boolean): CSSProperties => ({
  width: 34,
  height: 6,
  borderRadius: 3,
  background: on ? "#0A0A0C" : "#DEDEE2",
  transition: `background .4s ${EASE}`,
});
export function desktopView(st: State, quote: number) {
  const cur = st.screen;
  const tgt = st.target;
  const isOb = OB_STEP[tgt];
  const step = OB_STEP[tgt] ?? 0;
  const nextLocked = tgt === "ob2" && st.chip == null;
  const railOn = isOb || cur === "done";
  const stepBar = (i: number): CSSProperties => ({
    flexGrow: 1,
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
    background: "#E5E4E5",
    position: "relative",
    boxShadow: i <= step ? "inset 999px 0 0 #0A0A0C" : "inset 0 0 0 #0A0A0C",
    transition: `box-shadow .55s ${EASE}`,
    transitionDelay: `${0.07 * i}s`,
  });
  const quoteDot = (i: number): CSSProperties => ({
    width: 8,
    height: 8,
    borderRadius: 4,
    flexShrink: 0,
    background: quote === i ? "#FFFFFF" : "rgba(255,255,255,0.56)",
    transform: quote === i ? "scale(1.1)" : "none",
    transition: `background .35s ${EASE}, transform .35s ${EASE}`,
  });
  const chips = CHIPS.map((c, i) => {
    const on = st.chip === i;
    return {
      label: c.label,
      style: {
        height: 44,
        borderRadius: 70,
        display: "flex",
        flexDirection: "row",
        gap: 8,
        padding: "12px 24px",
        justifyContent: "center",
        alignItems: "center",
        boxSizing: "border-box",
        background: on ? "rgba(10,10,12,0.04)" : "transparent",
        boxShadow: on ? "inset 0 0 0 1.5px #0A0A0C" : "inset 0 0 0 0.5px #E5E4E5",
        transform: on ? "translateY(-1px)" : "none",
        transition: `box-shadow .25s ${EASE}, background .25s ${EASE}, transform .25s ${EASE}`,
      } satisfies CSSProperties,
      tick: {
        ...symbol(18, "#0A0A0C", 400),
        marginLeft: on ? 2 : -4,
        width: on ? 18 : 0,
        overflow: "hidden",
        flexShrink: 0,
        opacity: on ? 1 : 0,
        transition: `opacity .2s ${EASE}, width .25s ${EASE}, margin-left .25s ${EASE}`,
      } satisfies CSSProperties,
      iconStyle: {
        width: c.w,
        height: c.h,
        flexShrink: 0,
        display: "block",
        backgroundImage: `url(${ASSETS}${c.icon})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      } satisfies CSSProperties,
    };
  });
  const featureRows = FEATURES.map(([icon, name, sub], i) => ({
    icon: icon,
    name: name,
    sub: sub,
    row: {
      minHeight: 72,
      display: "flex",
      flexDirection: "row",
      gap: 16,
      alignItems: "center",
      borderTop: i === 0 ? "none" : "1px solid #F1F1F4",
      padding: "14px 0",
    } satisfies CSSProperties,
    tile: {
      width: 42,
      height: 42,
      borderRadius: 21,
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#F1F1F4",
      boxShadow: "inset 0 0 0 1px #E2E2E6",
    } satisfies CSSProperties,
    glyph: symbol(22, "#0A0A0C"),
    title: {
      fontFamily: OUTFIT,
      fontWeight: 500,
      fontSize: 16,
      lineHeight: "21px",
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
  const extraChips = EXTRAS.map(([label, icon]) => ({
    label: label,
    icon: icon,
    style: {
      height: 40,
      borderRadius: 70,
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "0 16px",
      alignItems: "center",
      background: "#FFFFFF",
      boxShadow: "inset 0 0 0 0.5px #E5E4E5",
    } satisfies CSSProperties,
    glyph: symbol(19, "#0A0A0C"),
    ink: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 15,
      color: "#0A0A0C",
    } satisfies CSSProperties,
  }));
  const actionChips = ACTIONS.map(([label, icon, disabled]) => {
    const on = label === MAIN_ACTION,
      ink = on ? "#FFFFFF" : disabled ? "#A8A8B0" : "#0A0A0C";
    return {
      label: label,
      icon: icon,
      style: {
        height: 44,
        borderRadius: 70,
        display: "flex",
        flexDirection: "row",
        gap: 8,
        padding: "0 18px",
        alignItems: "center",
        background: on ? "#0A0A0C" : disabled ? "#F1F1F3" : "#FFFFFF",
        boxShadow: on || disabled ? "none" : "inset 0 0 0 0.5px #E5E4E5",
        opacity: disabled ? 0.85 : 1,
        transition: `background .25s ${EASE}, box-shadow .25s ${EASE}`,
      } satisfies CSSProperties,
      glyph: symbol(19, ink),
      ink: {
        fontFamily: OUTFIT,
        fontWeight: 400,
        fontSize: 15,
        color: ink,
      } satisfies CSSProperties,
    };
  });
  const saved = Math.min(st.saved, CP_QUEUE.length);
  const cpTask = saved < CP_QUEUE.length ? CP_QUEUE[saved] : null;
  const cpDoneCount = 8 + saved;
  const cpRemaining = 12 - cpDoneCount;
  const cpQueueLeft = CP_QUEUE.length - saved;
  const cpValid = !!cpTask && st.draft.trim().length >= cpTask.min;
  const value = (key: (typeof CP_QUEUE)[number]["key"]) => {
    const i = CP_QUEUE.findIndex((t) => t.key === key);
    return i < saved ? CP_QUEUE[i].value : undefined;
  };
  const pct = Math.round((cpDoneCount / 12) * 100);
  const v = {
    isDesktop: cur !== "dash",
    isDashDesktop: cur === "dash",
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
    isDSignup: cur === "signup",
    isDType: cur === "type",
    isDOb1: cur === "ob1",
    isDOb2: cur === "ob2",
    isDOb3: cur === "ob3",
    isDFeat: cur === "feat",
    isDAction: cur === "action",
    isDCheck: cur === "check",
    isDDone: cur === "done",
    pwType: "password",
    pw: "",
    pwSlash: "M0 0",
    bars: [0, 1, 2, 3, 4].map((e) => ({
      style: {
        flexGrow: 1,
        height: 4,
        borderRadius: 2,
        background: "#E5E4E5",
        transitionDelay: `${0.05 * e}s`,
      } satisfies CSSProperties,
    })),
    quoteText: QUOTES[quote].text,
    quoteWho: QUOTES[quote].who,
    dot0: quoteDot(0),
    dot1: quoteDot(1),
    dot2: quoteDot(2),
    dPanel: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 720,
      height: 1024,
      overflow: "hidden",
      transform: railOn ? "translateX(-100%)" : "none",
      opacity: railOn ? 0 : 1,
      transition: `transform .75s ${EASE}, opacity .5s ${EASE}`,
    } satisfies CSSProperties,
    dPanelAlt: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 720,
      height: 1024,
      background: `url(${ASSETS}bg16.jpg) center / cover no-repeat`,
      opacity: +(tgt === "type"),
      transition: `opacity .7s ${EASE}`,
    } satisfies CSSProperties,
    dTiles: {
      position: "absolute",
      left: 64,
      top: 409,
      width: 592,
      height: 205,
      opacity: tgt === "type" ? 0.8 : 0,
      transform: tgt === "type" ? "none" : "translateY(28px) scale(.96)",
      transition: `opacity .6s ${EASE} .12s, transform .7s ${EASE} .12s`,
    } satisfies CSSProperties,
    dQuote: {
      position: "absolute",
      left: 64,
      top: 300,
      width: 592,
      opacity: +(tgt === "signup"),
      transform: tgt === "signup" ? "none" : "translateY(-24px)",
      transition: `opacity .5s ${EASE}, transform .6s ${EASE}`,
    } satisfies CSSProperties,
    dDots: {
      position: "absolute",
      left: 0,
      top: 944,
      width: 720,
      display: "flex",
      flexDirection: "row",
      gap: 10,
      alignItems: "center",
      justifyContent: "center",
      opacity: +(tgt === "signup"),
      transition: `opacity .5s ${EASE}`,
    } satisfies CSSProperties,
    dTopBar: {
      position: "absolute",
      left: 98,
      top: 72,
      width: 1244,
      height: 30,
      opacity: isOb ? 1 : 0,
      transform: isOb ? "none" : "translateY(-14px)",
      transition: `opacity .45s ${EASE} .2s, transform .55s ${EASE} .2s`,
    } satisfies CSSProperties,
    dCol: {
      position: "absolute",
      left: 828,
      top: 0,
      width: 520,
      height: 1024,
      transform: railOn ? "translateX(-368px)" : "none",
      transition: `transform .75s ${EASE}`,
    } satisfies CSSProperties,
    dObBar: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 1440,
      height: 1024,
      pointerEvents: "none",
      opacity: isOb ? 1 : 0,
      transition: `opacity .4s ${EASE}`,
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
    step1: stepBar(1),
    step2: stepBar(2),
    step3: stepBar(3),
    step4: stepBar(4),
    step5: stepBar(5),
    dNextBtn: {
      position: "absolute",
      left: 857,
      top: 936,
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
    dSkipStyle: {
      position: "absolute",
      left: 460,
      top: 950,
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 16,
      color: "#95979B",
      opacity: +(tgt === "feat" || tgt === "action"),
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
    dCardA: deskCard(true),
    dCardB: deskCard(false),
    dCard3A: deskCard(true),
    dCard3B: deskCard(false),
    lang: "English",
    chev: {
      width: 13.2,
      height: 5.9,
      flexShrink: 0,
    } satisfies CSSProperties,
    chipsD: chips,
    purposeHint: st.chip == null ? "Pick one to continue" : "Selected",
    purposeHint2: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 15,
      color: st.chip == null ? "#95979B" : "#17B26A",
      transition: `color .25s ${EASE}`,
    } satisfies CSSProperties,
    siteDesc: "",
    pickedChip: null != st.chip ? CHIPS[st.chip].label : "your business",
    pickedBuild: "Do it yourself",
    featureRows: featureRows,
    featureCount: `${FEATURES.length} of ${FEATURES.length} added`,
    featureAllLabel: "Clear all",
    extraChips: extraChips,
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
    actionChips: actionChips,
    previewLabel: PREVIEW_LABEL,
    previewBtn: {
      height: 44,
      padding: "0 22px",
      borderRadius: 22,
      background: "#0A0A0C",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      boxShadow: "0 6px 18px rgba(10,13,18,0.18)",
    } satisfies CSSProperties,
    previewGhost: {
      height: 44,
      padding: "0 22px",
      borderRadius: 22,
      alignSelf: "flex-start",
      marginTop: 8,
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
    actionNote: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 14,
      lineHeight: "20px",
      color: "#717680",
      opacity: 0,
    } satisfies CSSProperties,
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
    cpStep1: deskPip(saved >= 1),
    cpStep2: deskPip(saved >= 2),
    cpStep3: deskPip(saved >= 3),
    cpStep4: deskPip(saved >= 4),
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
    cpStage: {
      position: "relative",
      marginTop: 28,
      minHeight: cpTask ? 300 : 0,
      transition: `min-height .5s ${EASE}`,
    } satisfies CSSProperties,
    cpHasTask: !!cpTask,
    cpAllDone: !cpTask,
    cpPubDesc: value("desc") ?? "A short line about your business goes here.",
    cpPubHours: value("hours") ?? "Opening hours",
    cpPubEmail: value("email") ?? "hello@yourbusiness.com",
    cpPubSocial: value("social") ?? "Social link",
    cpPubMetaRow: {
      display: "flex",
      flexDirection: "row",
      gap: 5,
      alignItems: "center",
      background: "#FFFFFF",
      borderRadius: 99,
      padding: "6px 12px",
      boxShadow: "inset 0 0 0 1px #ECECEF",
      maxWidth: "100%",
      minWidth: 0,
    } satisfies CSSProperties,
    cpPubGlyph: {
      ...symbol(15, "#95979B"),
      flexShrink: 0,
    } satisfies CSSProperties,
    cpPubMetaInk: {
      fontFamily: OUTFIT,
      fontWeight: 400,
      fontSize: 12,
      color: "#414143",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    } satisfies CSSProperties,
    cpCard: {
      background: "#FFFFFF",
      borderRadius: 12,
      padding: 24,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      gap: 14,
      boxShadow:
        st.cpPhase === "idle"
          ? "inset 0 0 0 1.5px #0A0A0C, 0 14px 32px rgba(10,13,18,0.10)"
          : "inset 0 0 0 1.5px #E4E4E8, 0 0 0 rgba(10,13,18,0)",
      opacity: +(st.cpPhase === "idle"),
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
    cpChoices: (cpTask && "options" in cpTask ? cpTask.options : []).map((e) => ({
      label: e,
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
    cpCounterText: cpTask
      ? cpTask.kind === "choice"
        ? "Pick one to continue"
        : cpValid
          ? "Looks good"
          : cpTask.kind === "area"
            ? `${Math.max(0, cpTask.min - st.draft.trim().length)} more characters`
            : `Add your ${cpTask.short.toLowerCase()}`
      : "",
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
      opacity: +(cpQueueLeft > 1 && st.cpPhase === "idle"),
      transition: `opacity .3s ${EASE}`,
    } satisfies CSSProperties,
    cpSaved: CP_QUEUE.slice(0, saved).map((e) => ({
      label: e.short,
      row: {
        display: "flex",
        flexDirection: "row",
        gap: 8,
        alignItems: "center",
        padding: "9px 0",
        borderTop: "1px solid #F1F1F4",
      } satisfies CSSProperties,
      glyph: {
        ...symbol(16, "#17B26A"),
        flexShrink: 0,
      } satisfies CSSProperties,
      ink: {
        fontFamily: OUTFIT,
        fontWeight: 400,
        fontSize: 14,
        color: "#414143",
      } satisfies CSSProperties,
      editInk: {
        fontFamily: OUTFIT,
        fontWeight: 400,
        fontSize: 13,
        color: "#717680",
        flexShrink: 0,
      } satisfies CSSProperties,
    })),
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
  };
  return v;
}
export type DesktopView = ReturnType<typeof desktopView>;
