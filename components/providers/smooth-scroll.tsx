"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { motion } from "@/lib/motion";

/**
 * Drives Lenis from the GSAP ticker so smooth scroll and ScrollTrigger share
 * one clock, and keeps ScrollTrigger's measurements honest after fonts load.
 */
function LenisTicker() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      gsap.ticker.remove(update);
      lenis.off("scroll", onScroll);
      window.removeEventListener("load", refresh);
    };
  }, [lenis]);

  return null;
}

/**
 * The one smooth-scroll engine. Under `prefers-reduced-motion` Lenis stays
 * mounted but steps aside: `prevent` hands every wheel event back to the
 * browser, so nothing is hijacked.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        autoRaf: false,
        anchors: false,
        prevent: () => motion.reduce,
      }}
    >
      <LenisTicker />
      {children}
    </ReactLenis>
  );
}
