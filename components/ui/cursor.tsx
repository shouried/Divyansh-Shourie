"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const INTERACTIVE =
  "[data-cursor], a, button, [role='button'], input, textarea, select, label, summary";

/**
 * Custom cursor: a dot that tracks tightly, a ring that lags, and a label
 * pill for elements that declare `data-cursor="Open"`. The dot and ring are
 * white on a `difference` blend, so they always read as the inverse of what
 * is under them — dark on paper, light on ink, yellow on cobalt. The pill
 * lives in its own element so it keeps its colours. In inspect mode the
 * cursor becomes a crosshair with page coordinates. Event delegation on the
 * document means new content needs no wiring. Fine pointers only.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const xyRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    const tag = tagRef.current;
    const label = labelRef.current;
    const xy = xyRef.current;
    if (!fine || reduce || !el || !tag || !label || !xy) return;

    document.documentElement.classList.add("has-cursor");

    // The blended cursor and the plain label pill move as one.
    const both = [el, tag];
    const to = (prop: "x" | "y") =>
      both.map((node) => gsap.quickTo(node, prop, { duration: 0.16, ease: "power3.out" }));
    const xTo = to("x");
    const yTo = to("y");
    const state = (add: string[], remove: string[]) =>
      both.forEach((node) => {
        node.classList.add(...add);
        node.classList.remove(...remove);
      });
    let shown = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      xTo.forEach((fn) => fn(e.clientX));
      yTo.forEach((fn) => fn(e.clientY));
      if (document.documentElement.classList.contains("inspect")) {
        xy.textContent = `${Math.round(e.clientX)}, ${Math.round(e.clientY + window.scrollY)}`;
      }
      if (!shown) {
        shown = true;
        gsap.set(both, { x: e.clientX, y: e.clientY });
        gsap.to(both, { opacity: 1, duration: 0.3 });
      }
    };

    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>(INTERACTIVE);
      if (!target) {
        state([], ["is-hover", "is-label"]);
        return;
      }
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const text = labelled?.dataset.cursor;
      if (text) {
        label.textContent = text;
        state(["is-label"], ["is-hover"]);
      } else {
        state(["is-hover"], ["is-label"]);
      }
    };

    const onDown = () => state(["is-down"], []);
    const onUp = () => state([], ["is-down"]);
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) gsap.to(both, { opacity: 0, duration: 0.25 });
    };
    const onEnter = () => {
      if (shown) gsap.to(both, { opacity: 1, duration: 0.25 });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointerout", onOut);
    document.addEventListener("pointerenter", onEnter);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, []);

  return (
    <>
      <div ref={ref} className="cursor" aria-hidden="true">
        <div className="cursor__ring" />
        <div className="cursor__dot" />
        <span ref={xyRef} className="cursor__xy" />
      </div>
      <div ref={tagRef} className="cursor-tag" aria-hidden="true">
        <span ref={labelRef} className="cursor__label" />
      </div>
    </>
  );
}
