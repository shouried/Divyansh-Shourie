"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";

type CounterProps = {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
};

/** Counts up from zero the first time it scrolls into view. */
export function Counter({
  target,
  prefix = "",
  suffix = "",
  decimals,
  className,
  duration = 1.8,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const places = decimals ?? (Number.isInteger(target) ? 0 : 1);
  const format = (v: number) => `${prefix}${v.toFixed(places)}${suffix}`;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || motion.reduce) return;
      const state = { v: 0 };
      el.textContent = format(0);
      gsap.to(state, {
        v: target,
        duration,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: () => {
          el.textContent = format(state.v);
        },
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={cn("tnum", className)}>
      {format(target)}
    </span>
  );
}
