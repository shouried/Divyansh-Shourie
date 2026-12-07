"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { motion } from "@/lib/motion";

/**
 * The second cursor in the file. A small arrow with a name tag that sections
 * can script: it drags out the hero frame, points at a result, leaves a
 * comment. It is a module-level instrument rather than React state so that
 * GSAP timelines can drive it directly. Absent on touch and reduced motion.
 */
let root: HTMLDivElement | null = null;
let commentText: HTMLSpanElement | null = null;

// A pointed remark is anchored to the page, but the cursor is fixed: if the
// reader scrolls on, the remark has lost its subject, so it leaves.
let anchorY = 0;
let watching = false;
const onScroll = () => {
  if (Math.abs(window.scrollY - anchorY) > 220) ghost.hide({ duration: 0.3 });
};
function watch() {
  anchorY = window.scrollY;
  if (watching) return;
  watching = true;
  window.addEventListener("scroll", onScroll, { passive: true });
}
function unwatch() {
  if (!watching) return;
  watching = false;
  window.removeEventListener("scroll", onScroll);
}

export const ghost = {
  available() {
    return !!root && !motion.reduce && !motion.coarse;
  },
  set(x: number, y: number) {
    if (root) gsap.set(root, { x, y });
  },
  /** Returns a tween so it can be placed on a timeline. */
  to(x: number, y: number, vars: gsap.TweenVars = {}) {
    if (!root) return gsap.to({}, { duration: 0 });
    return gsap.to(root, { x, y, duration: 0.9, ease: "power3.inOut", ...vars });
  },
  show(vars: gsap.TweenVars = {}) {
    if (!root) return gsap.to({}, { duration: 0 });
    watch();
    return gsap.to(root, { opacity: 1, duration: 0.35, ...vars });
  },
  hide(vars: gsap.TweenVars = {}) {
    unwatch();
    if (!root) return gsap.to({}, { duration: 0 });
    return gsap.to(root, {
      opacity: 0,
      duration: 0.4,
      overwrite: "auto",
      ...vars,
      onComplete: () => {
        root?.classList.remove("has-comment");
        vars.onComplete?.();
      },
    });
  },
  /** Coordinates of a point inside an element, as viewport x/y. */
  at(el: Element, ax = 0.5, ay = 0.5, dx = 0, dy = 0) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * ax + dx, y: r.top + r.height * ay + dy };
  },
  comment(text: string | null) {
    if (!root || !commentText) return;
    if (text) {
      commentText.textContent = text;
      root.classList.add("has-comment");
    } else {
      root.classList.remove("has-comment");
    }
  },
};

export function GhostCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  // Layout effect, and mounted before the page tree, so the hero's own layout
  // effect finds the instrument ready.
  useLayoutEffect(() => {
    root = ref.current;
    commentText = textRef.current;
    return () => {
      root = null;
      commentText = null;
    };
  }, []);

  return (
    <div ref={ref} className="ghost" aria-hidden="true">
      <svg className="ghost__arrow" viewBox="0 0 18 18" fill="none">
        <path
          d="M2.5 1.5v13.2l3.6-3.1 2.6 5.4 2.5-1.2-2.6-5.3h4.9z"
          fill="#141412"
          stroke="#f4f1ea"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="ghost__tag">Divyansh</span>
      <div className="ghost__comment">
        <b>Divyansh · comment</b>
        <span ref={textRef} />
      </div>
    </div>
  );
}
