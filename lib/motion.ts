/**
 * Shared, mutable motion state.
 *
 * Written by the providers (reduced-motion, pointer type, intro, inspect) and
 * read by components at setup time. It is deliberately a plain object rather
 * than React state: most of it is read inside GSAP callbacks and nothing
 * should re-render because of it. Inspect mode is the exception — it has a
 * tiny external store so the header toggle and the overlay can subscribe.
 */
import { useSyncExternalStore } from "react";

export const motion = {
  /** prefers-reduced-motion */
  reduce: false,
  /** pointer: coarse (touch) */
  coarse: false,
  /** True while the hero owns the intro choreography. */
  introClaimed: false,
  /** Set once the hero intro has played in this session (client nav back home). */
  visited: false,
  /** Active frame index on the current page (0-based). */
  frame: 0,
  /** 0..1 progress within the active frame. */
  frameProgress: 0,
};

/** Read the media queries as soon as the client bundle loads, before any
 *  layout effect asks — reduced-motion must win from the very first frame. */
export function syncMotionFlags() {
  if (typeof window === "undefined") return;
  motion.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  motion.coarse = window.matchMedia("(pointer: coarse)").matches;
}
syncMotionFlags();

let inspect = false;
const listeners = new Set<() => void>();

export function getInspect() {
  return inspect;
}

export function setInspect(next: boolean) {
  if (next === inspect) return;
  inspect = next;
  document.documentElement.classList.toggle("inspect", next);
  listeners.forEach((l) => l());
}

export function toggleInspect() {
  setInspect(!inspect);
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** React view of inspect mode; always false during SSR. */
export function useInspect() {
  return useSyncExternalStore(
    subscribe,
    () => inspect,
    () => false,
  );
}

/** Exponential damping that is frame-rate independent. */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}
