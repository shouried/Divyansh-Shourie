"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Inter, Outfit } from "next/font/google";
import { motion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Bar, Expandable, Pointer, nudge, useFit } from "../proto";
import { CP_QUEUE, RESTAURANTS, view, type Hot, type HotId, type Screen, type State } from "./model";
import { Phone } from "./phone";

/** Stride's faces, as the design file sets them. Not preloaded: only this demo uses them. */
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", preload: false });

/** The design file's phone. */
const W = 375;
const H = 812;

/** How long a screen takes to leave, and a finish-setup card to shuffle (the file's own timings). */
const LEAVE = 170;
const SHUFFLE = 300;
const DASH = 1250;

type Step = {
  screen: Screen;
  /** What the step is called in the bar. */
  title: string;
  /** The live element, and the words for it in the bar. */
  hot?: { id: HotId; action: string };
  /** The purpose chip is picked from this step on. */
  chip?: boolean;
  /** Finish-setup details saved so far. */
  saved?: number;
};

/**
 * One path through onboarding, as a restaurant owner walks it: one decision
 * per screen, then the four details a page cannot go live without, each
 * leaving the queue as it is saved, and the publish button locked until the
 * last one is in.
 */
const STEPS: Step[] = [
  { screen: "welcome", title: "Welcome", hot: { id: "google", action: "Continue with Google" } },
  { screen: "type", title: "Account type", hot: { id: "create", action: "Create account" } },
  { screen: "ob1", title: "About the business", hot: { id: "next", action: "Next" } },
  { screen: "ob2", title: "Primary purpose", hot: { id: "chip", action: "Pick Restaurants" } },
  { screen: "ob2", title: "Primary purpose", chip: true, hot: { id: "next", action: "Next" } },
  { screen: "ob3", title: "How to build it", chip: true, hot: { id: "next", action: "Next" } },
  { screen: "feat", title: "Features", chip: true, hot: { id: "next", action: "Next" } },
  { screen: "action", title: "Visitor action", chip: true, hot: { id: "next", action: "Continue" } },
  { screen: "check", title: "A few details left", chip: true, saved: 0, hot: { id: "save", action: "Save" } },
  { screen: "check", title: "A few details left", chip: true, saved: 1, hot: { id: "save", action: "Save" } },
  { screen: "check", title: "A few details left", chip: true, saved: 2, hot: { id: "save", action: "Save" } },
  { screen: "check", title: "A few details left", chip: true, saved: 3, hot: { id: "hours", action: "Pick the hours" } },
  { screen: "check", title: "Everything is ready", chip: true, saved: 4, hot: { id: "publish", action: "Publish business page" } },
  { screen: "done", title: "Workspace ready", chip: true, saved: 4, hot: { id: "dash", action: "Go to dashboard" } },
  { screen: "dash", title: "Dashboard", chip: true, saved: 4 },
];

const LAST = STEPS.length - 1;

/** A step at rest: its screen in place, its card typed in, nothing moving. */
function settled(i: number): State {
  const s = STEPS[i];
  const saved = s.saved ?? 0;
  const task = CP_QUEUE[saved];
  return {
    screen: s.screen,
    target: s.screen,
    leaving: false,
    chip: s.chip ? RESTAURANTS : null,
    saved,
    draft: task && task.kind !== "choice" ? task.value : "",
    cpPhase: "idle",
    dashIn: true,
  };
}

/**
 * Stride's onboarding, as a guided prototype: the design file's phone,
 * walked along one path. Only the next step's control is live; a pointer
 * marks it, and a click anywhere else pulses the pointer.
 */
export function StrideStudio() {
  const [step, setStep] = useState(0);
  const [st, setSt] = useState<State>(() => settled(0));
  const [busy, setBusy] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [held, setHeld] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const keyboard = useRef(false);
  const timers = useRef<number[]>([]);
  const close = useCallback(() => setExpanded(false), []);

  const clear = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);
  useEffect(() => clear, [clear]);

  const go = useCallback(
    (next: number) => {
      clear();
      const i = Math.max(0, Math.min(LAST, next));
      setBusy(false);
      setStep(i);
      setSt(settled(i));
    },
    [clear],
  );

  /**
   * Forward one step. A new screen fades the old one out first while the
   * sheet and photos move to where the next one wants them; a saved detail
   * lifts its card out of the queue before the next card rises. The
   * dashboard loads behind its splash. Nothing is live while anything moves.
   */
  const advance = useCallback(() => {
    if (busy || step === LAST) return;
    const next = step + 1;
    const from = STEPS[step].screen;
    const to = settled(next);
    const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    clear();
    setStep(next);
    if (motion.reduce) {
      setSt(to);
      return;
    }
    const dash = to.screen === "dash";
    if (to.screen !== from) {
      setBusy(true);
      setSt((s) => ({ ...s, target: to.screen, leaving: true }));
      later(LEAVE, () => {
        setSt({ ...to, dashIn: !dash });
        setBusy(false);
        if (dash) later(DASH, () => setSt((s) => ({ ...s, dashIn: true })));
      });
    } else if (to.screen === "check") {
      setBusy(true);
      setSt((s) => ({ ...s, cpPhase: "out" }));
      later(SHUFFLE, () => {
        setSt({ ...to, cpPhase: "in" });
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            setSt((s) => ({ ...s, cpPhase: "idle" }));
            setBusy(false);
          }),
        );
      });
    } else {
      setSt(to);
    }
  }, [busy, step, clear]);

  const hot = useCallback<Hot>(
    (id) =>
      !busy && STEPS[step].hot?.id === id
        ? {
            "data-hot": id,
            "data-cursor": "Click",
            role: "button",
            tabIndex: 0,
            onClick: () => {
              keyboard.current = false;
              advance();
            },
            onKeyDown: (e) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.preventDefault();
              keyboard.current = true;
              advance();
            },
          }
        : {},
    [busy, step, advance],
  );

  const current = STEPS[step];
  return (
    <div ref={wrapRef} className="w-full">
      <p className="sr-only" aria-live="polite">
        {`Step ${step + 1} of ${STEPS.length}: ${current.title}.`}
        {current.hot ? ` Next: ${current.hot.action}.` : " End of the prototype."}
      </p>
      <Expandable expanded={expanded} onClose={close} label="Stride prototype, full screen" held={held}>
        <Prototype
          step={step}
          st={st}
          busy={busy}
          hot={hot}
          keyboard={keyboard}
          expanded={expanded}
          onBack={() => go(step - 1)}
          onRestart={() => go(0)}
          onExpand={() => {
            setHeld(wrapRef.current?.offsetHeight ?? 0);
            setExpanded((e) => !e);
          }}
          onPress={advance}
        />
      </Expandable>
    </div>
  );
}

function Prototype({
  step,
  st,
  busy,
  hot,
  keyboard,
  expanded,
  onBack,
  onRestart,
  onExpand,
  onPress,
}: {
  step: number;
  st: State;
  busy: boolean;
  hot: Hot;
  keyboard: React.RefObject<boolean>;
  expanded: boolean;
  onBack: () => void;
  onRestart: () => void;
  onExpand: () => void;
  onPress: () => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);
  // Never larger than the phone inline; a little larger full screen.
  const fit = useFit(boxRef, true, W, H, expanded ? 1.35 : 1);
  const current = STEPS[step];
  const phase = busy ? "busy" : "";

  // Keyboard users land on the next live element; everyone else stays put.
  useEffect(() => {
    if (!keyboard.current) return;
    stageRef.current?.querySelector<HTMLElement>("[data-hot]")?.focus({ preventScroll: true });
  }, [step, phase, keyboard]);

  useEffect(() => {
    if (expanded) expandRef.current?.focus({ preventScroll: true });
  }, [expanded]);

  return (
    <>
      <Bar
        step={step}
        total={STEPS.length}
        title={current.title}
        status={
          current.hot ? (
            <>
              Next: <span className="text-accent font-medium">{current.hot.action}</span>
            </>
          ) : (
            "End of onboarding"
          )
        }
        expanded={expanded}
        expandRef={expandRef}
        onBack={onBack}
        onRestart={onRestart}
        onExpand={onExpand}
      />

      <div
        ref={boxRef}
        onPointerDown={(e) => nudge(e, ringRef.current)}
        className={cn("proto-stage relative select-none", expanded ? "min-h-0 flex-1" : "mt-4 w-full")}
        style={expanded ? undefined : { height: "min(812px, max(34rem, 100svh - 12rem))" }}
      >
        {/* Until it is measured the phone sits unscaled at the left, cropped
            to the frame: that is what a reader without JS sees. */}
        <div
          data-inspect-ignore
          data-unmeasured={fit.scale ? undefined : ""}
          className="ring-ink/10 absolute inset-y-0 left-0 overflow-hidden rounded-[1.75rem] shadow-[0_24px_60px_-30px_rgb(0_0_0/0.45)] ring-1"
          style={
            fit.scale
              ? { left: fit.x, top: fit.y, width: W * fit.scale, height: H * fit.scale }
              : { width: W }
          }
        >
          <div
            ref={stageRef}
            className={cn(outfit.variable, inter.variable, "stride-app origin-top-left")}
            style={{
              position: "relative",
              width: W,
              height: H,
              background: "#0A0A0C",
              transform: fit.scale ? `scale(${fit.scale})` : undefined,
            }}
          >
            <Phone v={view(st)} hot={hot} />
          </div>
        </div>
        <Pointer
          boxRef={boxRef}
          ringRef={ringRef}
          step={step}
          phase={phase}
          fit={fit.scale}
          onPress={onPress}
        />
      </div>
    </>
  );
}
