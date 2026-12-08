"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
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
 * Lenis keeps its own scroll position, so a client navigation would land the
 * new page wherever the old one was. Start each new page at the top, except
 * on Back/Forward (the browser restores the position) and when the URL
 * carries a hash (the anchor decides).
 */
function ScrollReset() {
  const lenis = useLenis();
  const pathname = usePathname();
  const first = useRef(true);
  const popped = useRef(false);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const wasPop = popped.current;
    popped.current = false;
    if (wasPop || window.location.hash) {
      // Re-sync Lenis with wherever the browser put the page.
      if (lenis && !lenis.isStopped) {
        lenis.stop();
        lenis.start();
      }
      return;
    }
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname, lenis]);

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
      <ScrollReset />
      {children}
    </ReactLenis>
  );
}
