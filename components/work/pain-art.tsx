import type { ReactNode } from "react";
import type { PainArtId } from "@/content/work";

const PAPER = "var(--paper)";
const ACCENT = "var(--accent)";

/** Twelve ticks round the clock face; the quarters run longer. */
const TICKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i * Math.PI) / 6;
  const r2 = i % 3 === 0 ? 38 : 35;
  const p = (r: number) =>
    `${(80 + r * Math.sin(a)).toFixed(1)} ${(60 - r * Math.cos(a)).toFixed(1)}`;
  return `M${p(31)} L${p(r2)}`;
}).join(" ");

/** Calendar cells, most of them already crossed off. */
const DAYS = Array.from({ length: 15 }, (_, i) => ({
  x: 20 + (i % 5) * 13,
  y: 58 + Math.floor(i / 5) * 15,
  state: i < 13 ? "gone" : i === 13 ? "today" : "ahead",
}));

const ART: Record<PainArtId, ReactNode> = {
  // Painful to build and keep up: a teetering stack, patched.
  stack: (
    <>
      <path d="M26 109 H134" />
      <rect x="56" y="87" width="48" height="21" rx="3" fill={PAPER} />
      <rect
        x="58"
        y="66"
        width="44"
        height="21"
        rx="3"
        fill={PAPER}
        transform="rotate(-4 80 76)"
      />
      <rect
        x="62"
        y="46"
        width="44"
        height="20"
        rx="3"
        fill={PAPER}
        transform="rotate(5 84 56)"
      />
      <rect
        x="68"
        y="25"
        width="40"
        height="20"
        rx="3"
        fill={ACCENT}
        transform="rotate(-11 88 35)"
      />
      <g transform="rotate(-28 71 77)">
        <rect x="60" y="73" width="23" height="8" rx="4" fill={PAPER} />
        <path d="M68 73 v8 M75 73 v8" />
      </g>
      <path d="M117 21 q5 5 2 11 M124 16 q8 8 3 18 M52 27 q-5 5 -1 11" />
    </>
  ),
  // Variables by hand take hours: colour, type and spacing round a clock.
  clock: (
    <>
      <path d={TICKS} />
      <circle cx="80" cy="60" r="26" fill={PAPER} />
      <path d="M80 60 V42 M80 60 L92 67" />
      <circle cx="80" cy="60" r="2.4" fill="currentColor" />
      <rect x="16" y="20" width="22" height="22" rx="5" fill={ACCENT} />
      <text
        x="120"
        y="41"
        fill="currentColor"
        stroke="none"
        fontSize="21"
        style={{ fontFamily: "var(--font-display-stack)" }}
      >
        Aa
      </text>
      <path d="M16 96 v14 M44 96 v14 M20 103 H40 M25 99 l-4 4 4 4 M35 99 l4 4 -4 4" />
      <path d="M122 90 h18 M122 114 h18 M125 90 c0 9 12 8 12 12 s-12 3 -12 12 M137 90 c0 9 -12 8 -12 12 s12 3 12 12" />
    </>
  ),
  // Consistency by eye: two buttons match, the third drifted.
  mismatch: (
    <>
      <rect x="22" y="18" width="62" height="20" rx="10" fill={ACCENT} />
      <path d="M40 28 h26" stroke={PAPER} />
      <rect x="22" y="47" width="62" height="20" rx="10" fill={ACCENT} />
      <path d="M40 57 h26" stroke={PAPER} />
      <path d="M96 28 l4 4 8 -9 M96 57 l4 4 8 -9" />
      <rect
        x="28"
        y="80"
        width="70"
        height="18"
        rx="2"
        fill={PAPER}
        transform="rotate(-4 63 89)"
      />
      <path d="M44 89 h30" transform="rotate(-4 63 89)" />
      <circle cx="106" cy="89" r="18" fill={PAPER} fillOpacity={0.4} />
      <path d="M119 102 L134 116" strokeWidth={5} />
      <path d="M131 70 l6 -6 M134 80 h8 M126 64 l2 -8" stroke="var(--redline)" />
    </>
  ),
  // Old files, new brand: repainting the stack one sheet at a time.
  repaint: (
    <>
      <path d="M30 32 H80 L92 44 V114 H30 Z" fill={PAPER} />
      <path d="M40 22 H90 L102 34 V106 H40 Z" fill={PAPER} />
      <path d="M41.5 36 H100.5 V58 H41.5 Z" fill={ACCENT} stroke="none" />
      <path d="M90 22 V34 H102" fill={PAPER} />
      <path d="M48 82 H86 M48 90 H92 M48 98 H76" />
      <rect x="34" y="58" width="74" height="14" rx="7" fill={PAPER} />
      <path d="M108 65 H118 V45 L127 31" />
      <rect
        x="122"
        y="9"
        width="10"
        height="22"
        rx="4"
        fill="currentColor"
        transform="rotate(35 127 31)"
      />
    </>
  ),
  // A library from scratch takes weeks: days crossed off, one button drawn.
  calendar: (
    <>
      <rect x="12" y="26" width="74" height="80" rx="6" fill={PAPER} />
      <path d="M12 32 a6 6 0 0 1 6 -6 H80 a6 6 0 0 1 6 6 V44 H12 Z" fill={ACCENT} />
      <path d="M28 19 v13 M70 19 v13" strokeWidth={3} />
      {DAYS.map((d) =>
        d.state === "gone" ? (
          <path
            key={`${d.x}-${d.y}`}
            d={`M${d.x - 3} ${d.y - 3} l6 6 m0 -6 l-6 6`}
            strokeWidth={1.8}
          />
        ) : (
          <circle
            key={`${d.x}-${d.y}`}
            cx={d.x}
            cy={d.y}
            r={d.state === "today" ? 4.5 : 1.2}
            fill={d.state === "today" ? ACCENT : "currentColor"}
            strokeWidth={d.state === "today" ? 1.8 : 0}
          />
        ),
      )}
      <rect
        x="98"
        y="74"
        width="44"
        height="18"
        rx="9"
        strokeDasharray="3 4"
        strokeWidth={1.8}
      />
      <path d="M132 74 H107 A9 9 0 0 0 107 92 H118" />
      <path d="M140.5 68.1 L155.5 42.1 L148.5 38.1 L133.5 64.1 Z" fill={ACCENT} />
      <path d="M133 73 L140.5 68.1 L133.5 64.1 Z" fill={PAPER} />
      <path d="M152.5 47.3 L145.5 43.3" />
    </>
  ),
};

/**
 * Small line drawings for the problem cards, in the site's own inks: ink
 * strokes, paper fills, one accent. Decorative; the card text carries the
 * meaning.
 */
export function PainArt({ id, className }: { id: PainArtId; className?: string }) {
  return (
    <svg
      viewBox="0 0 160 120"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {ART[id]}
    </svg>
  );
}
