"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "@/lib/motion";

/** The stations of the old way of building, round the loop in order. */
const STATIONS = [
  "Docs",
  "Feedback",
  "Docs, again",
  "Wireframes",
  "Designer",
  "PM",
  "Dev",
];

/** The loop's geometry: an ellipse the stations sit on, Idea in and Ship out. */
type Layout = {
  w: number;
  h: number;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  /** Where Idea joins the loop, and where the (never taken) way out leaves it, in degrees. */
  entry: number;
  exit: number;
  /** The space left either side of the entry, in degrees. */
  gap: number;
  idea: { x: number; y: number };
  ship: { x: number; y: number };
  card: { w: number; h: number; font: number };
};

/** Wide: left to right. */
const WIDE: Layout = {
  w: 1000,
  h: 440,
  cx: 520,
  cy: 222,
  rx: 290,
  ry: 158,
  entry: 180,
  exit: 0,
  gap: 15,
  idea: { x: 88, y: 222 },
  ship: { x: 930, y: 222 },
  card: { w: 124, h: 44, font: 16 },
};

/** Narrow: top to bottom. */
const TALL: Layout = {
  w: 400,
  h: 720,
  cx: 200,
  cy: 368,
  rx: 128,
  ry: 236,
  entry: 270,
  exit: 90,
  gap: 30,
  idea: { x: 200, y: 44 },
  ship: { x: 200, y: 686 },
  card: { w: 116, h: 40, font: 15 },
};

/** Degrees the marker travels per second. */
const SPEED = 48;

const rad = (deg: number) => (deg * Math.PI) / 180;

function at(l: Layout, deg: number) {
  return { x: l.cx + l.rx * Math.cos(rad(deg)), y: l.cy + l.ry * Math.sin(rad(deg)) };
}

/** The angle of station `i`, spread evenly round the loop past the entry gap. */
function stationAngle(l: Layout, i: number) {
  return (l.entry + l.gap + (i * (360 - 2 * l.gap)) / (STATIONS.length - 1)) % 360;
}

function Loop({ l, angle, round }: { l: Layout; angle: number; round: number }) {
  const marker = at(l, angle);
  const entry = at(l, l.entry);
  const exit = at(l, l.exit);
  const wide = l === WIDE;
  const { w: cw, h: ch, font } = l.card;
  // Chevrons between stations, pointing along the loop.
  const arrows = STATIONS.slice(1).map((_, i) => {
    const deg = stationAngle(l, i) + (360 - 2 * l.gap) / (STATIONS.length - 1) / 2;
    const p = at(l, deg);
    const dx = -l.rx * Math.sin(rad(deg));
    const rot = (180 * Math.atan2(l.ry * Math.cos(rad(deg)), dx)) / Math.PI;
    return { ...p, rot };
  });

  return (
    <svg
      viewBox={`0 0 ${l.w} ${l.h}`}
      className="block h-auto w-full"
      fill="none"
      stroke="var(--ink)"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} strokeOpacity={0.35} />
      {arrows.map((a, i) => (
        <path
          key={i}
          d="M-5 -6 L3 0 L-5 6"
          transform={`translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${a.rot.toFixed(1)})`}
          strokeOpacity={0.55}
        />
      ))}
      {/* Idea into the loop */}
      <path
        d={
          wide
            ? `M${l.idea.x + 52} ${l.idea.y} H${entry.x - 8}`
            : `M${l.idea.x} ${l.idea.y + 24} V${entry.y - 8}`
        }
      />
      <path
        d={
          wide
            ? `M${entry.x - 16} ${entry.y - 6} L${entry.x - 8} ${entry.y} L${entry.x - 16} ${entry.y + 6}`
            : `M${entry.x - 6} ${entry.y - 16} L${entry.x} ${entry.y - 8} L${entry.x + 6} ${entry.y - 16}`
        }
      />
      <g>
        <rect
          x={l.idea.x - 50}
          y={l.idea.y - 22}
          width={100}
          height={44}
          rx={22}
          fill="var(--accent)"
          stroke="var(--accent)"
        />
        <text
          x={l.idea.x}
          y={l.idea.y + 5.5}
          textAnchor="middle"
          fill="var(--paper)"
          stroke="none"
          fontSize={font}
          className="font-sans"
        >
          Idea
        </text>
      </g>
      {/* The way out, faint: nothing ever ships */}
      <path
        d={
          wide
            ? `M${exit.x + cw / 2 + 6} ${exit.y} H${l.ship.x - 50}`
            : `M${exit.x} ${exit.y + ch / 2 + 6} V${l.ship.y - 26}`
        }
        strokeDasharray="4 7"
        strokeOpacity={0.35}
      />
      <g opacity={0.35}>
        <rect
          x={l.ship.x - 44}
          y={l.ship.y - 20}
          width={88}
          height={40}
          rx={20}
          fill="var(--paper)"
          strokeDasharray="4 5"
        />
        <text
          x={l.ship.x}
          y={l.ship.y + 5.5}
          textAnchor="middle"
          fill="var(--ink)"
          stroke="none"
          fontSize={font}
          className="font-sans"
        >
          Ship
        </text>
      </g>
      {STATIONS.map((name, i) => {
        const deg = stationAngle(l, i);
        const p = at(l, deg);
        // Lit while the marker is just past it.
        const lit = (angle - deg + 360) % 360 < 26;
        return (
          <g key={name}>
            <rect
              x={p.x - cw / 2}
              y={p.y - ch / 2}
              width={cw}
              height={ch}
              rx={10}
              fill={lit ? "var(--ink)" : "#fff"}
              style={{ transition: "fill 220ms" }}
            />
            <text
              x={p.x}
              y={p.y + font * 0.34}
              textAnchor="middle"
              fill={lit ? "var(--paper)" : "var(--ink)"}
              stroke="none"
              fontSize={font}
              className="font-sans"
              style={{ transition: "fill 220ms" }}
            >
              {name}
            </text>
          </g>
        );
      })}
      <circle
        cx={marker.x}
        cy={marker.y}
        r={7}
        fill="var(--accent)"
        stroke="var(--paper)"
        strokeWidth={2.5}
      />
      <text
        x={l.cx}
        y={l.cy - (wide ? 16 : 20)}
        textAnchor="middle"
        fill="var(--ink)"
        fillOpacity={0.55}
        stroke="none"
        fontSize={wide ? 13 : 12}
        letterSpacing="0.14em"
        className="font-mono"
      >
        ROUND
      </text>
      <text
        x={l.cx}
        y={l.cy + (wide ? 40 : 34)}
        textAnchor="middle"
        fill="var(--ink)"
        stroke="none"
        fontSize={wide ? 60 : 52}
        className="font-display tnum"
      >
        {String(round).padStart(2, "0")}
      </text>
    </svg>
  );
}

/**
 * How products got built before Creatr: an idea goes into a loop of docs,
 * feedback, wireframes and handoffs, and a marker goes round it, counting
 * rounds, while the way out to Ship stays faint. It runs only while on
 * screen; under reduced motion it rests mid-loop on round 07.
 */
export function ProblemLoop({
  label,
  caption,
  tint,
}: {
  label: string;
  caption?: string;
  tint: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [pos, setPos] = useState({ angle: 330, round: 7 });

  useEffect(() => {
    const el = ref.current;
    if (!el || motion.reduce) return;
    let raf = 0;
    let last = 0;
    let running = false;
    let travelled = 150;
    let round = 1;
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;
      travelled += (dt / 1000) * SPEED;
      if (travelled >= 360) {
        travelled -= 360;
        round = round >= 99 ? 1 : round + 1;
      }
      setPos({ angle: (180 + travelled) % 360, round });
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // The tall layout's loop starts a quarter turn on from the wide one's.
  const tallAngle = (pos.angle + (TALL.entry - WIDE.entry) + 360) % 360;

  return (
    <figure
      ref={ref}
      className="relative mt-12"
      data-inspect="box"
      data-inspect-name="figure"
    >
      <div
        className="border-ink/10 relative rounded-[1.25rem] border p-3 sm:p-5"
        style={{ background: tint }}
      >
        <span className="frame-tab bg-ink text-paper !top-0 !bottom-auto !left-0 max-w-full truncate rounded-br-md">
          {label}
        </span>
        <div className="bg-paper mt-6 rounded-xl px-2 py-6 sm:px-6 sm:py-10">
          <div className="hidden md:block">
            <Loop l={WIDE} angle={pos.angle} round={pos.round} />
          </div>
          <div className="mx-auto max-w-[24rem] md:hidden">
            <Loop l={TALL} angle={tallAngle} round={pos.round} />
          </div>
        </div>
      </div>
      {caption && (
        <figcaption className="text-muted mt-4 text-sm leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
