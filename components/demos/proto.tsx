"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { motion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * The parts every guided prototype shares (creatr-studio, stride-studio):
 * the app scaled into its frame, the pointer that marks the one live element,
 * the step bar, and the full-screen mode. Each prototype keeps its own steps,
 * waits and screens.
 */

const noop = () => () => {};
export const two = (n: number) => String(n).padStart(2, "0");

/**
 * Scale that fits a `w`×`h` app to its box: by width inline, whole when
 * expanded. `max` caps it, for an app that should never grow past its size.
 */
export function useFit(
  ref: RefObject<HTMLDivElement | null>,
  contain: boolean,
  w: number,
  h: number,
  max = Infinity,
) {
  const [fit, setFit] = useState({ scale: 0, x: 0, y: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const bw = el.clientWidth;
      const bh = el.clientHeight;
      const scale = Math.min(max, contain ? Math.min(bw / w, bh / h) : bw / w);
      setFit({ scale, x: (bw - w * scale) / 2, y: contain ? (bh - h * scale) / 2 : 0 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, contain, w, h, max]);
  return fit;
}

/**
 * The pointer: a ring on the live element and a cursor resting on it, drawn
 * at page scale over the scaled app so it stays legible on a phone. It tracks
 * the element for a moment after each step, while the screen settles.
 */
export function Pointer({
  boxRef,
  ringRef,
  step,
  phase,
  fit,
  onPress,
}: {
  boxRef: RefObject<HTMLDivElement | null>;
  ringRef: RefObject<HTMLDivElement | null>;
  step: number;
  /** Changes when a wait starts or ends, so the pointer re-finds its target. */
  phase: string;
  fit: number;
  onPress: () => void;
}) {
  const pointerRef = useRef<HTMLDivElement>(null);
  // Pointer type is fixed for the session; the server renders the mouse wording.
  const touch = useSyncExternalStore(
    noop,
    () => motion.coarse,
    () => false,
  );

  useEffect(() => {
    const box = boxRef.current;
    const ring = ringRef.current;
    const pointer = pointerRef.current;
    if (!box || !ring || !pointer) return;
    const place = () => {
      const target = box.querySelector<HTMLElement>("[data-hot]");
      if (!target) {
        ring.style.opacity = "0";
        pointer.style.opacity = "0";
        return;
      }
      const b = box.getBoundingClientRect();
      const r = target.getBoundingClientRect();
      const radius = parseFloat(getComputedStyle(target).borderRadius) || 0;
      const x = r.left - b.left;
      const y = r.top - b.top;
      ring.style.opacity = "1";
      ring.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
      ring.style.width = `${r.width + 6}px`;
      ring.style.height = `${r.height + 6}px`;
      ring.style.borderRadius = `${Math.min(radius * fit + 3, (r.height + 6) / 2)}px`;
      // The cursor rests inside the element's lower half; its tag flips to
      // the left near the right edge so it never leaves the frame.
      const tipX = x + Math.min(r.width * 0.62, r.width - 10);
      const tipY = y + r.height * 0.62;
      pointer.style.opacity = "1";
      pointer.style.transform = `translate(${tipX}px, ${tipY}px)`;
      pointer.classList.toggle("is-flip", tipX > b.width - 96);
    };
    let raf = 0;
    const until = performance.now() + 1600;
    const tick = () => {
      place();
      if (performance.now() < until) raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [boxRef, ringRef, step, phase, fit]);

  return (
    <div className="proto-layer" aria-hidden="true">
      <div ref={ringRef} className="proto-ring" />
      <div ref={pointerRef} className="proto-pointer">
        <svg className="proto-pointer__arrow" viewBox="0 0 18 18" fill="none">
          <path
            d="M2.5 1.5v13.2l3.6-3.1 2.6 5.4 2.5-1.2-2.6-5.3h4.9z"
            fill="currentColor"
            stroke="#f4f1ea"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
        <button type="button" tabIndex={-1} className="proto-pointer__tag" onClick={onPress}>
          {touch ? "Tap" : "Click"}
        </button>
      </div>
    </div>
  );
}

/** A click that misses the live element pulses the pointer instead. */
export function nudge(e: React.PointerEvent, ring: HTMLDivElement | null) {
  if ((e.target as Element).closest("[data-hot], .proto-pointer__tag") || !ring) return;
  ring.classList.remove("is-nudge");
  void ring.offsetWidth;
  ring.classList.add("is-nudge");
}

function BarButton({
  children,
  onClick,
  disabled,
  strong,
  dark,
  label,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  strong?: boolean;
  dark?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "label inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[0.625rem] tracking-[0.12em] transition-colors disabled:opacity-35",
        strong
          ? "border-accent bg-accent text-accent-ink"
          : dark
            ? "border-paper/25 text-paper/80 hover:border-paper hover:text-paper"
            : "border-ink/20 text-ink/75 hover:border-ink hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

/**
 * The bar above the app: where you are, what is live next, the path as pips,
 * and Back / Restart / full screen.
 */
export function Bar({
  step,
  total,
  title,
  status,
  expanded,
  expandRef,
  onBack,
  onRestart,
  onExpand,
}: {
  step: number;
  total: number;
  title: string;
  /** What happens next, or that it is working, or that the path is done. */
  status: ReactNode;
  expanded: boolean;
  expandRef: RefObject<HTMLButtonElement | null>;
  onBack: () => void;
  onRestart: () => void;
  onExpand: () => void;
}) {
  const dark = expanded;
  const last = total - 1;
  return (
    <div
      className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", dark ? "text-paper" : "text-ink")}
      data-inspect-ignore
    >
      <div className="flex min-w-0 basis-full items-baseline gap-3 sm:basis-0 sm:flex-1">
        <span className={cn("label tnum whitespace-nowrap", dark ? "text-paper/60" : "text-ink/55")}>
          {two(step + 1)} / {two(total)}
        </span>
        <span className="display-tight truncate text-[1.05rem] leading-tight">{title}</span>
        <span className={cn("hidden min-w-0 flex-1 basis-0 truncate text-sm md:inline", dark ? "text-paper/60" : "text-ink/60")}>
          {status}
        </span>
      </div>
      <ol className="flex flex-1 gap-1 sm:w-40 sm:flex-none" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <li
            key={i}
            className={cn(
              "h-[3px] flex-1 rounded-full transition-colors duration-500",
              i <= step ? "bg-accent" : dark ? "bg-paper/20" : "bg-ink/15",
            )}
          />
        ))}
      </ol>
      <div className="flex items-center gap-2">
        <BarButton onClick={onBack} disabled={step === 0} dark={dark} label="Previous step">
          <span aria-hidden="true">←</span>
          <span className="hidden sm:inline">Back</span>
        </BarButton>
        <BarButton onClick={onRestart} disabled={step === 0} strong={step === last} dark={dark}>
          <span aria-hidden="true">↺</span> Restart
        </BarButton>
        <button
          ref={expandRef}
          type="button"
          onClick={onExpand}
          aria-label={expanded ? "Close full screen" : "Open full screen"}
          data-cursor={expanded ? "Close" : "Expand"}
          className={cn(
            "inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors",
            dark
              ? "border-paper/25 text-paper/80 hover:border-paper hover:text-paper"
              : "border-ink/20 text-ink/75 hover:border-ink hover:text-ink",
          )}
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {expanded ? (
              <path d="M3 3l10 10M13 3L3 13" />
            ) : (
              <path d="M9.5 2.5h4v4M13.5 2.5L9 7M6.5 13.5h-4v-4M2.5 13.5L7 9" />
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}

/**
 * Full screen: a portal over the page with Lenis and the page scroll held
 * still, Escape to leave. Its place in the page keeps its height meanwhile.
 */
export function Expandable({
  expanded,
  onClose,
  label,
  held,
  children,
}: {
  expanded: boolean;
  onClose: () => void;
  label: string;
  held: number;
  children: ReactNode;
}) {
  const lenis = useLenis();

  useEffect(() => {
    if (!expanded) return;
    lenis?.stop();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      root.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded, lenis, onClose]);

  if (!expanded) return <>{children}</>;
  return (
    <>
      <div
        className="border-ink/20 label text-ink/55 flex items-center justify-center rounded-2xl border border-dashed"
        style={{ height: held }}
      >
        Open in full screen
      </div>
      {createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          data-lenis-prevent
          data-inspect-ignore
          className="scheme-ink bg-ink/[0.97] fixed inset-0 z-[85] flex flex-col gap-3 p-3 backdrop-blur-sm sm:gap-4 sm:p-6"
        >
          {children}
        </div>,
        document.body,
      )}
    </>
  );
}
