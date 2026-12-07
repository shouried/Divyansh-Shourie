"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";

type MagneticProps = {
  children: ReactNode;
  /** How far the child follows the pointer, as a fraction of the offset. */
  strength?: number;
  className?: string;
};

/**
 * Magnetic wrapper: the child drifts toward the pointer while it is nearby
 * and eases home when it leaves. Translation only — never scale — and off
 * for coarse pointers and reduced motion.
 */
export function Magnetic({ children, strength = 0.26, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const inner = el?.firstElementChild as HTMLElement | null;
      if (!el || !inner || motion.reduce || motion.coarse) return;

      const xTo = gsap.quickTo(inner, "x", { duration: 0.55, ease: "power3.out" });
      const yTo = gsap.quickTo(inner, "y", { duration: 0.55, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * strength);
        yTo((e.clientY - r.top - r.height / 2) * strength);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: ref },
  );

  // Padding widens the magnetic field beyond the child's box.
  return (
    <div ref={ref} className={cn("-m-4 inline-block p-4", className)}>
      {children}
    </div>
  );
}
