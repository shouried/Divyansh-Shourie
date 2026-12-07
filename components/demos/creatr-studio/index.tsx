"use client";

import { memo, useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { motion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Bar, Expandable, Pointer, nudge, useFit } from "../proto";
import { INK, view, type Hot, type HotId, type Panel, type Screen } from "./model";
import { Header, Rail, Sidebar } from "./shell";
import { Home } from "./home";
import { Thread } from "./thread";
import { Doc } from "./doc";
import { Board } from "./board";
import { Editor } from "./editor";
import { Overlay, PRD_BEATS, WAIT, isOverlay, type Load } from "./loading";

/** Creatr's own display face, as the design file sets it. */
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

/** The design file's frame: a 1440-wide app, 20px inside a 992-tall window. */
const W = 1440;
const H = 992;

type Step = {
  screen: Screen;
  panel?: Panel;
  /** What the step is called in the bar. */
  title: string;
  /** The live element, and the words for it in the bar. */
  hot?: { id: HotId; action: string };
  /** The wait before this step is ready: thinking in the thread, or an overlay. */
  load?: Load;
};

/** A wait in progress; `beat` walks the PRD's progress lines. */
type Busy = { load: Load; beat: number } | null;

/**
 * One path through the file. Each step leaves exactly one element live; the
 * rest of the interface is a picture of itself.
 */
const STEPS: Step[] = [
  { screen: "home", title: "New build", hot: { id: "start", action: "Start build" } },
  { screen: "brief", title: "Brief", hot: { id: "draft", action: "Draft the PRD" }, load: "brief" },
  { screen: "prd", title: "PRD drafted", hot: { id: "open-doc", action: "Open document" }, load: "prd" },
  { screen: "doc", title: "Document", hot: { id: "approve", action: "Approve & continue" } },
  { screen: "features", title: "Features", hot: { id: "wireframe", action: "Create wireframes" }, load: "feats" },
  { screen: "flow", title: "Flow map", hot: { id: "screen-ia", action: "Screen IA" }, load: "wire" },
  { screen: "screens", title: "Screen IA", hot: { id: "designs", action: "Generate designs" } },
  { screen: "editor", title: "Design editor", hot: { id: "iterations", action: "Iterations" }, load: "design" },
  { screen: "editor", panel: "iterations", title: "Iterations" },
];

const LAST = STEPS.length - 1;

/** The app at its authored size. Re-renders only when the step or a wait changes. */
const App = memo(function App({ step, hot, busy }: { step: number; hot: Hot; busy: Busy }) {
  const { screen, panel = "ask" } = STEPS[step];
  const think = busy && !isOverlay(busy.load) ? busy.load : undefined;
  const v = view(screen, panel);
  // Screens that share a surface stay mounted, so the thread keeps its scroll.
  const surface = v.isThread ? "thread" : v.isBoard ? "board" : screen;

  return (
    <div
      className={jakarta.variable}
      style={{
        position: "relative",
        width: W,
        height: H,
        boxSizing: "border-box",
        display: "flex",
        gap: 20,
        padding: 20,
        background: "rgb(249,250,252)",
        color: INK,
        fontFamily: "var(--font-sans-stack), sans-serif",
        letterSpacing: "-0.003em",
      }}
    >
      {v.navOpen ? <Sidebar v={v} /> : <Rail v={v} />}
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
        <Header v={v} />
        <div key={surface} className="proto-enter">
          {v.isHome && <Home v={v} hot={hot} />}
          {v.isThread && <Thread v={v} hot={hot} think={think} beat={busy?.beat} />}
          {v.isDoc && <Doc v={v} hot={hot} />}
          {v.isBoard && <Board v={v} hot={hot} />}
          {v.isEditor && <Editor v={v} hot={hot} />}
        </div>
      </div>
      {busy && isOverlay(busy.load) && <Overlay kind={busy.load} />}
    </div>
  );
});

/**
 * Creatr, as a guided prototype. The design file's eight screens
 * are ported whole; only the next step's control is live, and a pointer marks
 * it. Clicking anywhere else pulses the pointer, the way a Figma prototype
 * flashes its hotspots.
 */
export function CreatrStudio() {
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState<Busy>(null);
  const [expanded, setExpanded] = useState(false);
  // While the prototype is up full screen, its place in the page keeps its height.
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
      setBusy(null);
      setStep(Math.max(0, Math.min(LAST, next)));
    },
    [clear],
  );

  /**
   * Forward one step. A thread step shows at once with Creatr thinking in
   * it; wireframes and designs are generated under an overlay on the step
   * before, which then gives way to them. Nothing is live while it waits.
   */
  const advance = useCallback(() => {
    if (busy || step === LAST) return;
    const next = step + 1;
    const load = STEPS[next].load;
    clear();
    if (!load) {
      setStep(next);
      return;
    }
    const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    const overlay = isOverlay(load);
    if (!overlay) setStep(next);
    setBusy({ load, beat: 0 });
    if (load === "prd") PRD_BEATS.forEach((ms, i) => later(ms, () => setBusy({ load, beat: i + 1 })));
    later(WAIT[load], () => {
      setBusy(null);
      if (overlay) setStep(next);
    });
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
  const body = (
    <Prototype
      step={step}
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
  );

  return (
    <div ref={wrapRef} className="w-full">
      <p className="sr-only" aria-live="polite">
        {`Step ${step + 1} of ${STEPS.length}: ${current.title}.`}
        {busy
          ? " Creatr is working."
          : current.hot
            ? ` Next: ${current.hot.action}.`
            : " End of the prototype."}
      </p>
      <Expandable
        expanded={expanded}
        onClose={close}
        label="Creatr prototype, full screen"
        held={held}
      >
        {body}
      </Expandable>
    </div>
  );
}

function Prototype({
  step,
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
  busy: Busy;
  hot: Hot;
  keyboard: RefObject<boolean>;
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
  const fit = useFit(boxRef, expanded, W, H);
  const current = STEPS[step];
  const screen = current.screen;
  const phase = busy?.load ?? "";

  // A new thread message glides into view, as it does in the file.
  useEffect(() => {
    const el = stageRef.current?.querySelector<HTMLElement>("[data-thread-scroll]");
    if (!el) return;
    const target = el.scrollHeight - el.clientHeight;
    if (motion.reduce) {
      el.scrollTop = target;
      return;
    }
    const from = el.scrollTop;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 620);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      el.scrollTop = from + (target - from) * e;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [screen, phase]);

  // Keyboard users land on the next live element; everyone else stays put.
  useEffect(() => {
    if (!keyboard.current) return;
    stageRef.current?.querySelector<HTMLElement>("[data-hot]")?.focus({ preventScroll: true });
  }, [step, phase, keyboard]);

  // Entering or leaving full screen keeps focus on the toggle.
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
          busy ? (
            <span className="inline-flex items-center gap-2">
              <span className="bg-accent proto-glow inline-block h-1.5 w-1.5 rounded-full" />
              Creatr is working …
            </span>
          ) : current.hot ? (
            <>
              Next: <span className="text-accent font-medium">{current.hot.action}</span>
            </>
          ) : (
            "End of the thread"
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
        className={cn("proto-stage relative select-none", expanded ? "min-h-0 flex-1" : "w-full")}
        style={expanded ? undefined : { aspectRatio: `${W} / ${H}` }}
      >
        {/* Until it is measured the app sits unscaled, cropped to the frame:
            that is what a reader without JS sees. */}
        <div
          data-inspect-ignore
          data-unmeasured={fit.scale ? undefined : ""}
          className="ring-ink/10 absolute inset-0 overflow-hidden rounded-2xl shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)] ring-1"
          style={
            fit.scale
              ? { left: fit.x, top: fit.y, width: W * fit.scale, height: H * fit.scale }
              : undefined
          }
        >
          <div
            ref={stageRef}
            className="origin-top-left"
            style={{
              width: W,
              height: H,
              transform: fit.scale ? `scale(${fit.scale})` : undefined,
            }}
          >
            <App step={step} hot={hot} busy={busy} />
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
