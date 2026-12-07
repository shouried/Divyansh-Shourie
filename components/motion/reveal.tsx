"use client";

import { useRef } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Seconds to wait after the element enters the viewport. */
  delay?: number;
  y?: number;
  x?: number;
  /** Soft blur-in; keep it for text and small elements. */
  blur?: boolean;
  scale?: number;
  duration?: number;
  /** Animate direct children one after another instead of the element itself. */
  stagger?: number;
  start?: string;
  id?: string;
  style?: CSSProperties;
  "aria-label"?: string;
  "data-inspect"?: string;
  "data-inspect-name"?: string;
};

/**
 * Fade-and-rise on scroll — the workhorse entrance.
 *
 * The hidden starting state is applied by GSAP inside useGSAP (a layout
 * effect, so it lands before first paint) rather than by a class, so the
 * markup reads normally if JS fails or scripts are off. Reduced-motion
 * visitors skip the animation entirely.
 */
export function Reveal({
  children,
  className,
  as,
  delay = 0,
  y = 26,
  x = 0,
  blur = false,
  scale = 1,
  duration = 1,
  stagger,
  start = "top 88%",
  id,
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // React 19 types cannot express a polymorphic tag with a ref; treat it as a div.
  const Tag = (as ?? "div") as "div";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || motion.reduce) return;

      const targets = stagger !== undefined ? Array.from(el.children) : el;
      gsap.fromTo(
        targets,
        { opacity: 0, y, x, scale, filter: blur ? "blur(10px)" : "none" },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          filter: "blur(0px)",
          duration,
          delay,
          ease: "power4.out",
          stagger: stagger ?? 0,
          clearProps: "filter",
          scrollTrigger: { trigger: el, start, once: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} style={style} className={cn(className)} {...rest}>
      {children}
    </Tag>
  );
}
