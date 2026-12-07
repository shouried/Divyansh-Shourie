"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";

type SplitRevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Split into words (default) or characters. Lines are always masked. */
  by?: "words" | "chars";
  delay?: number;
  stagger?: number;
  duration?: number;
  /** Play immediately on mount instead of waiting for the viewport. */
  immediate?: boolean;
  start?: string;
  id?: string;
  "data-inspect"?: string;
  "data-inspect-name"?: string;
};

/**
 * Masked text reveal. Each line is clipped and its words (or characters) rise
 * into view. SplitText keeps the accessible name intact (aria-label on the
 * element, aria-hidden on the fragments) and re-splits on resize and font
 * load. Without JS, or under reduced motion, the text simply renders.
 */
export function SplitReveal({
  children,
  as,
  className,
  by = "words",
  delay = 0,
  stagger,
  duration = 1.1,
  immediate = false,
  start = "top 86%",
  id,
  ...rest
}: SplitRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Tag = (as ?? "div") as "div";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || motion.reduce) return;

      const split = SplitText.create(el, {
        type: by === "chars" ? "lines,words,chars" : "lines,words",
        mask: "lines",
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        autoSplit: true,
        onSplit: (self) => {
          const targets = by === "chars" ? self.chars : self.words;
          return gsap.from(targets, {
            yPercent: 112,
            rotate: by === "chars" ? 3 : 0,
            duration,
            delay,
            ease: "power4.out",
            stagger: stagger ?? (by === "chars" ? 0.022 : 0.04),
            scrollTrigger: immediate ? undefined : { trigger: el, start, once: true },
          });
        },
      });

      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={cn(className)} {...rest}>
      {children}
    </Tag>
  );
}
