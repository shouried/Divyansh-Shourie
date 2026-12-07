"use client";

import { useCallback } from "react";
import { useLenis } from "lenis/react";
import { motion } from "@/lib/motion";

/**
 * Smooth in-page navigation through Lenis, falling back to native scrolling
 * when Lenis is absent or motion is reduced.
 */
export function useScrollTo() {
  const lenis = useLenis();
  return useCallback(
    (selector: string, offset = 0) => {
      const el = document.querySelector<HTMLElement>(selector);
      if (!el) return;
      if (lenis && !motion.reduce) {
        lenis.scrollTo(el, {
          offset,
          duration: 1.5,
          easing: (t: number) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        el.scrollIntoView({ behavior: motion.reduce ? "auto" : "smooth" });
      }
      if (selector.startsWith("#")) history.replaceState(null, "", selector);
    },
    [lenis],
  );
}
