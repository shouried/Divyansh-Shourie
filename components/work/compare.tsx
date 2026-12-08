"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";
import type { Shot } from "@/content/work";

/**
 * Before and after, stacked: the before is clipped to the left of a divider
 * that follows the pointer (or a drag on touch). A hidden range input under
 * it keeps the divider reachable from the keyboard.
 */
export function Compare({
  before,
  after,
  width,
  height,
}: {
  before: Shot;
  after: Shot;
  width: number;
  height: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const moveTo = useRef<(to: number) => void>(() => {});

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const state = { pos: 50 };
      const paint = () => el.style.setProperty("--pos", `${state.pos}%`);
      const glide = gsap.quickTo(state, "pos", {
        duration: 0.55,
        ease: "power3.out",
        onUpdate: paint,
      });
      moveTo.current = (to) => {
        const next = Math.min(100, Math.max(0, to));
        setPos(Math.round(next));
        if (motion.reduce) {
          gsap.killTweensOf(state);
          state.pos = next;
          paint();
        } else {
          glide(next);
        }
      };
    },
    { scope: ref },
  );

  const follow = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    moveTo.current(((e.clientX - box.left) / box.width) * 100);
  };

  return (
    <div
      ref={ref}
      data-inspect="box"
      data-inspect-name="before / after"
      className="compare border-ink/10 relative overflow-hidden rounded-[1.25rem] border select-none"
      style={{ aspectRatio: `${width} / ${height}` }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" || e.buttons) follow(e);
      }}
      onPointerDown={follow}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={after.src}
        alt={after.alt}
        width={width}
        height={height}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={before.src}
        alt={before.alt}
        width={width}
        height={height}
        draggable={false}
        className="compare__before absolute inset-0 h-full w-full object-cover"
      />
      <span className="compare__tag left-3 sm:left-4">Before</span>
      <span className="compare__tag right-3 sm:right-4">After</span>
      <div className="compare__line" aria-hidden="true">
        <span className="compare__handle">
          <svg
            viewBox="0 0 16 10"
            className="h-2.5 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 1 1 5l4 4M11 1l4 4-4 4" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => moveTo.current(Number(e.target.value))}
        aria-label="Before and after: move the divider"
        className="compare__range"
      />
    </div>
  );
}
