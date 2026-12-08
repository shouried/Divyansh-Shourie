"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "@/lib/motion";
import type { PainArtId } from "@/content/work";

const PAPER = "#fff";
const ACCENT = "var(--accent)";

/** The line everything stands on. */
const GROUND = <path d="M34 106 H126" />;

/** A small motion mark beside a drawing, either side. */
function Tick({ x, y, side }: { x: number; y: number; side: "l" | "r" }) {
  return (
    <path className="pa-tick" d={`M${x} ${y - 5} q${side === "l" ? -3 : 3} 5 0 10`} />
  );
}

/** The three columns of bricks in the calendar drawing. */
const BRICK_X = [45, 69, 93];

/** One sock, drawn at the origin. */
const SOCK =
  "M0 0 V34 C0 41 4 44 10 44 H21 C25 44 27 41 27 38 C27 35 25 33 21 33 H13 V0 Z";

const ART: Record<PainArtId, ReactNode> = {
  stack: (
    <>
      {GROUND}
      <rect x="57" y="90" width="46" height="16" rx="3" fill={PAPER} />
      <g className="pa-sway">
        <g transform="rotate(-4 80 82)">
          <rect x="59" y="74" width="42" height="16" rx="3" fill={PAPER} />
          <path d="M72 85 l6 -5 M76 87 l6 -5" />
        </g>
        <rect
          x="60"
          y="58"
          width="42"
          height="16"
          rx="3"
          fill={PAPER}
          transform="rotate(4 81 66)"
        />
        <g className="pa-slip">
          <rect
            x="61"
            y="41"
            width="40"
            height="16"
            rx="3"
            fill={ACCENT}
            transform="rotate(-8 81 49)"
          />
        </g>
      </g>
      <Tick x={51} y={46} side="l" />
      <Tick x={112} y={42} side="r" />
    </>
  ),
  clock: (
    <>
      {GROUND}
      <path
        className="pa-sand-top"
        d="M70 42 H90 L80 62 Z"
        fill={ACCENT}
        stroke="none"
      />
      <path className="pa-stream" d="M80 66 V88" stroke={ACCENT} strokeWidth={1.6} />
      <path
        className="pa-sand"
        d="M68 99.5 C70 91 75 87 80 87 C85 87 90 91 92 99.5 Z"
        fill={ACCENT}
        stroke="none"
      />
      <g className="pa-glass">
        <path d="M66 32 C66 50 78 56 78 66 C78 76 66 82 66 100 M94 32 C94 50 82 56 82 66 C82 76 94 82 94 100" />
        <rect x="61" y="26" width="38" height="6" rx="2" fill={PAPER} />
        <rect x="61" y="100" width="38" height="6" rx="2" fill={PAPER} />
      </g>
      <Tick x={52} y={62} side="l" />
      <Tick x={108} y={62} side="r" />
    </>
  ),
  mismatch: (
    <>
      {GROUND}
      <path d="M36 28 Q80 40 124 28" />
      <g className="pa-sock">
        <path d={SOCK} transform="translate(56 34)" fill={PAPER} />
        <rect x="58.5" y="27" width="8" height="13" rx="2" fill={PAPER} />
      </g>
      <g className="pa-sock pa-sock-b">
        <path d={SOCK} transform="translate(88 34)" fill={ACCENT} />
        <rect x="90.5" y="27" width="8" height="13" rx="2" fill={PAPER} />
      </g>
      <Tick x={49} y={58} side="l" />
      <Tick x={122} y={58} side="r" />
    </>
  ),
  repaint: (
    <>
      {GROUND}
      <g className="pa-cap">
        <rect x="62" y="36" width="10" height="8" rx="2.5" fill={PAPER} />
        <path d="M72 40 h4" />
      </g>
      <rect x="58" y="44" width="18" height="9" rx="2" fill={PAPER} />
      <rect x="54" y="53" width="26" height="53" rx="3" fill={PAPER} />
      <g fill={ACCENT} stroke="none">
        {[
          [85, 37, 2.2],
          [91, 31, 2.6],
          [92, 41, 2.2],
          [98, 26, 2.4],
          [99, 36, 2.8],
          [105, 30, 2.4],
          [104, 20, 2.2],
          [108, 40, 2],
        ].map(([cx, cy, r], i) => (
          <circle
            key={`${cx}-${cy}`}
            className="pa-dot"
            cx={cx}
            cy={cy}
            r={r}
            style={{
              animationDelay: `${0.12 * i}s`,
            }}
          />
        ))}
      </g>
      <Tick x={46} y={74} side="l" />
      <Tick x={119} y={28} side="r" />
    </>
  ),
  calendar: (
    <>
      {GROUND}
      {BRICK_X.map((x) => (
        <rect key={x} x={x} y="94" width="22" height="12" rx="2" fill={PAPER} />
      ))}
      <rect x="57" y="82" width="22" height="12" rx="2" fill={PAPER} />
      <rect x="81" y="82" width="22" height="12" rx="2" strokeDasharray="3 3" />
      {BRICK_X.map((x) => (
        <rect
          key={x}
          x={x}
          y="70"
          width="22"
          height="12"
          rx="2"
          strokeDasharray="3 3"
        />
      ))}
      {BRICK_X.map((x, i) => (
        <rect
          key={x}
          className={`pa-lay pa-lay-${i + 1}`}
          x={x}
          y="70"
          width="22"
          height="12"
          rx="2"
          fill={PAPER}
        />
      ))}
      <rect
        className="pa-brick"
        x="81"
        y="44"
        width="22"
        height="12"
        rx="2"
        fill={ACCENT}
      />
      <g className="pa-brick-ticks">
        <Tick x={73} y={50} side="l" />
        <Tick x={111} y={49} side="r" />
      </g>
    </>
  ),
};

/**
 * Line drawings for the problem cards: ink strokes, white fills, one accent.
 * Each moves a little (a stack swaying, sand running, a sock that does not
 * match, paint splatter, bricks being laid) while it is on screen, through
 * the pa-* keyframes in globals.css; under reduced motion they stay still.
 */
export function PainArt({ id, className }: { id: PainArtId; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || motion.reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.setAttribute("data-live", "");
        else el.removeAttribute("data-live");
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 120 100"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      data-art={id}
      className={["pain-art", className].filter(Boolean).join(" ")}
    >
      <g transform="translate(-20 -12)">{ART[id]}</g>
    </svg>
  );
}
