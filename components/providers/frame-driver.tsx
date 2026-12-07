"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { motion, setInspect, syncMotionFlags, toggleInspect } from "@/lib/motion";

type Range = { top: number; height: number; label: string; index: number };

/**
 * Knows which frame you are in.
 *
 * Every `[data-frame]` section is one frame. Each tick the driver finds the
 * frame under the reading line (38% down the viewport), writes the index and
 * label to `motion` and to `--frame-*` custom properties on `<html>`, and
 * dispatches a `framechange` event the header and rail listen to. It also
 * owns the reduced-motion / coarse-pointer flags and the `I` shortcut.
 */
export function FrameDriver() {
  const pathname = usePathname();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const sync = () => {
      syncMotionFlags();
      document.documentElement.classList.toggle("reduce", motion.reduce);
    };
    sync();
    mq.addEventListener("change", sync);
    coarse.addEventListener("change", sync);

    ScrollTrigger.config({ ignoreMobileResize: true });

    // Pages without a hero intro reveal the chrome immediately.
    if (!motion.introClaimed) {
      gsap.set("[data-intro]", { opacity: 1 });
      document.documentElement.classList.add("intro-done");
    }

    let ranges: Range[] = [];
    const measure = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-frame]"),
      );
      const y = window.scrollY;
      ranges = sections.map((el, index) => {
        const r = el.getBoundingClientRect();
        return {
          top: r.top + y,
          height: Math.max(r.height, 1),
          label: el.dataset.frameLabel ?? el.dataset.frame ?? "",
          index,
        };
      });
    };
    measure();
    ScrollTrigger.addEventListener("refresh", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)
      )
        return;
      if (e.key === "i" || e.key === "I") {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        toggleInspect();
      }
      if (e.key === "Escape") setInspect(false);
    };
    window.addEventListener("keydown", onKey);

    let last = -1;
    const tick = () => {
      const line = window.scrollY + window.innerHeight * 0.38;
      let active = ranges[0];
      for (const r of ranges) if (line >= r.top) active = r;
      if (!active) return;
      motion.frame = active.index;
      motion.frameProgress = Math.min(
        1,
        Math.max(0, (line - active.top) / active.height),
      );
      if (active.index !== last) {
        last = active.index;
        window.dispatchEvent(
          new CustomEvent("framechange", {
            detail: { index: active.index, label: active.label, total: ranges.length },
          }),
        );
      }
    };
    gsap.ticker.add(tick);

    return () => {
      mq.removeEventListener("change", sync);
      coarse.removeEventListener("change", sync);
      ScrollTrigger.removeEventListener("refresh", measure);
      ro.disconnect();
      window.removeEventListener("keydown", onKey);
      gsap.ticker.remove(tick);
    };
  }, [pathname]);

  return null;
}
