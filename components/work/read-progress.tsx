"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * A hairline across the very top of a case study that fills as you read it.
 * Sits above the header, measured from the article rather than the document
 * so the footer and the next-case nav don't count as reading.
 */
export function ReadProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const fill = ref.current;
    if (!fill) return;
    const article = document.querySelector<HTMLElement>("[data-case]");
    if (!article) return;

    const st = ScrollTrigger.create({
      trigger: article,
      start: "top top",
      end: "bottom bottom",
      invalidateOnRefresh: true,
      onUpdate: (self) => gsap.set(fill, { scaleX: self.progress }),
    });
    return () => st.kill();
  });

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent"
    >
      <div
        ref={ref}
        className="bg-accent h-full w-full origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
