"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Inter, Outfit } from "next/font/google";
import { motion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Bar, Expandable, Pointer, nudge, useFit } from "../proto";
import {
  CP_QUEUE,
  RESTAURANTS,
  view,
  type Hot,
  type HotId,
  type Screen,
  type State,
} from "./model";
import { Phone } from "./phone";
import { Desktop } from "./desktop";

/** Stride's faces, as the design file sets them. Not preloaded: only this demo uses them. */
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  preload: false,
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", preload: false });

type Device = "phone" | "desktop";

/** The design file's two frames. */
const SIZE: Record<Device, { w: number; h: number }> = {
  phone: { w: 375, h: 812 },
  desktop: { w: 1440, h: 1024 },
};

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
const PHONE_STEPS: Step[] = [
  {
    screen: "welcome",
    title: "Welcome",
    hot: { id: "google", action: "Continue with Google" },
  },
  {
    screen: "type",
    title: "Account type",
    hot: { id: "create", action: "Create account" },
  },
  { screen: "ob1", title: "About the business", hot: { id: "next", action: "Next" } },
  {
    screen: "ob2",
    title: "Primary purpose",
    hot: { id: "chip", action: "Pick Restaurants" },
  },
  {
    screen: "ob2",
    title: "Primary purpose",
    chip: true,
    hot: { id: "next", action: "Next" },
  },
  {
    screen: "ob3",
    title: "How to build it",
    chip: true,
    hot: { id: "next", action: "Next" },
  },
  {
    screen: "feat",
    title: "Features",
    chip: true,
    hot: { id: "next", action: "Next" },
  },
  {
    screen: "action",
    title: "Visitor action",
    chip: true,
    hot: { id: "next", action: "Continue" },
  },
  {
    screen: "check",
    title: "A few details left",
    chip: true,
    saved: 0,
    hot: { id: "save", action: "Save" },
  },
  {
    screen: "check",
    title: "A few details left",
    chip: true,
    saved: 1,
    hot: { id: "save", action: "Save" },
  },
  {
    screen: "check",
    title: "A few details left",
    chip: true,
    saved: 2,
    hot: { id: "save", action: "Save" },
  },
  {
    screen: "check",
    title: "A few details left",
    chip: true,
    saved: 3,
    hot: { id: "hours", action: "Pick the hours" },
  },
  {
    screen: "check",
    title: "Everything is ready",
    chip: true,
    saved: 4,
    hot: { id: "publish", action: "Publish business page" },
  },
  {
    screen: "done",
    title: "Workspace ready",
    chip: true,
    saved: 4,
    hot: { id: "dash", action: "Go to dashboard" },
  },
  { screen: "dash", title: "Dashboard", chip: true, saved: 4 },
];

/** The desktop opens on the sign-up screen; from there the path is the same. */
const DESKTOP_STEPS: Step[] = [
  {
    screen: "signup",
    title: "Sign up",
    hot: { id: "google", action: "Create an account with Google" },
  },
  ...PHONE_STEPS.slice(1),
];

const STEPS: Record<Device, Step[]> = { phone: PHONE_STEPS, desktop: DESKTOP_STEPS };

/** A step at rest: its screen in place, its card typed in, nothing moving. */
function settled(steps: Step[], i: number): State {
  const s = steps[i];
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
  return <Studio device="phone" />;
}

/** The same path in the design file's desktop frame, from the sign-up screen. */
export function StrideDesktop() {
  return <Studio device="desktop" />;
}

function Studio({ device }: { device: Device }) {
  const steps = STEPS[device];
  const last = steps.length - 1;
  const [step, setStep] = useState(0);
  const [st, setSt] = useState<State>(() => settled(steps, 0));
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
      const i = Math.max(0, Math.min(last, next));
      setBusy(false);
      setStep(i);
      setSt(settled(steps, i));
    },
    [clear, last, steps],
  );

  /**
   * Forward one step. A new screen fades the old one out first while the
   * sheet and photos move to where the next one wants them; a saved detail
   * lifts its card out of the queue before the next card rises. The
   * dashboard loads behind its splash. Nothing is live while anything moves.
   */
  const advance = useCallback(() => {
    if (busy || step === last) return;
    const next = step + 1;
    const from = steps[step].screen;
    const to = settled(steps, next);
    const later = (ms: number, fn: () => void) =>
      timers.current.push(window.setTimeout(fn, ms));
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
  }, [busy, step, clear, last, steps]);

  const hot = useCallback<Hot>(
    (id) =>
      !busy && steps[step].hot?.id === id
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
    [busy, step, steps, advance],
  );

  const current = steps[step];
  return (
    <div ref={wrapRef} className="w-full">
      <p className="sr-only" aria-live="polite">
        {`Step ${step + 1} of ${steps.length}: ${current.title}.`}
        {current.hot ? ` Next: ${current.hot.action}.` : " End of the prototype."}
      </p>
      <Expandable
        expanded={expanded}
        onClose={close}
        label={
          device === "desktop"
            ? "Stride desktop prototype, full screen"
            : "Stride prototype, full screen"
        }
        held={held}
      >
        <Prototype
          device={device}
          steps={steps}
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
  device,
  steps,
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
  device: Device;
  steps: Step[];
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
  const desktop = device === "desktop";
  const { w: W, h: H } = SIZE[device];
  // The phone: never larger than itself inline, a little larger full screen.
  // The desktop: as wide as the column inline (the box keeps its
  // proportions), contained full screen.
  const fit = useFit(
    boxRef,
    !desktop || expanded,
    W,
    H,
    desktop ? Infinity : expanded ? 1.35 : 1,
  );
  const current = steps[step];
  const phase = busy ? "busy" : "";

  // Keyboard users land on the next live element; everyone else stays put.
  useEffect(() => {
    if (!keyboard.current) return;
    stageRef.current
      ?.querySelector<HTMLElement>("[data-hot]")
      ?.focus({ preventScroll: true });
  }, [step, phase, keyboard]);

  useEffect(() => {
    if (expanded) expandRef.current?.focus({ preventScroll: true });
  }, [expanded]);

  return (
    <>
      <Bar
        step={step}
        total={steps.length}
        title={current.title}
        status={
          current.hot ? (
            <>
              Next:{" "}
              <span className="text-accent font-medium">{current.hot.action}</span>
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
        className={cn(
          "proto-stage relative select-none",
          expanded ? "min-h-0 flex-1" : "mt-4 w-full",
        )}
        style={
          expanded
            ? undefined
            : desktop
              ? { aspectRatio: `${W} / ${H}` }
              : { height: "min(812px, max(34rem, 100svh - 12rem))" }
        }
      >
        {/* Until it is measured the app sits unscaled, cropped to the frame
            (the phone at the left): that is what a reader without JS sees. */}
        <div
          data-inspect-ignore
          data-unmeasured={fit.scale ? undefined : ""}
          className={cn(
            "ring-ink/10 absolute overflow-hidden ring-1",
            desktop
              ? "inset-0 rounded-2xl shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)]"
              : "inset-y-0 left-0 rounded-[1.75rem] shadow-[0_24px_60px_-30px_rgb(0_0_0/0.45)]",
          )}
          style={
            fit.scale
              ? { left: fit.x, top: fit.y, width: W * fit.scale, height: H * fit.scale }
              : desktop
                ? undefined
                : { width: W }
          }
        >
          <div
            ref={stageRef}
            className={cn(
              outfit.variable,
              inter.variable,
              "stride-app origin-top-left",
            )}
            style={{
              position: "relative",
              width: W,
              height: H,
              background: desktop ? "#F8F8F8" : "#0A0A0C",
              transform: fit.scale ? `scale(${fit.scale})` : undefined,
            }}
          >
            {desktop ? <Desktop st={st} hot={hot} /> : <Phone v={view(st)} hot={hot} />}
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
