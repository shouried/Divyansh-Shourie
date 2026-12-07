"use client";

import { useRef } from "react";
import type { Block } from "@/content/work";
import { gsap, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Launch = Extract<Block, { type: "launch" }>;

const PAPER = "var(--paper)";
const ACCENT = "var(--accent)";

/** The medal's centre, and the radius the laurels grow along. */
const CX = 100;
const CY = 90;
const R = 64;

const at = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) };
};

/**
 * One laurel branch up the left side, from the ribbon to the crown; the
 * right one is its mirror. Leaves alternate out and in along the stem, each
 * pointing the way the branch grows (y runs down, so the angles climb
 * clockwise from the bottom).
 */
const STEM = (() => {
  const a = at(108);
  const b = at(236);
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} A${R} ${R} 0 0 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
})();
const LEAVES = Array.from({ length: 7 }, (_, i) => {
  const deg = 116 + i * 19;
  const out = i % 2 === 0;
  const p = at(deg, R + (out ? 4 : -4));
  return { x: p.x, y: p.y, rotate: deg + 90 + (out ? 28 : -28) };
});
const LEAF = "M0 0 C5 -6.5 15 -6.5 21 0 C15 6.5 5 6.5 0 0 Z";

/** Round the top of the disc, for the rim label. */
const RIM = (() => {
  const a = at(180, 37);
  const b = at(360, 37);
  return `M${a.x} ${a.y} A37 37 0 0 1 ${b.x} ${b.y}`;
})();

function Branch() {
  return (
    <g data-branch>
      <path data-stem d={STEM} fill="none" />
      {LEAVES.map((l, i) => (
        <g key={i} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)})`}>
          <path
            data-leaf
            d={LEAF}
            fill={i === LEAVES.length - 1 ? ACCENT : PAPER}
            transform={`rotate(${l.rotate.toFixed(1)})`}
          />
        </g>
      ))}
    </g>
  );
}

/**
 * The placing as a medal, drawn like the problem cards: ink strokes, paper
 * fills, one accent. On arrival the laurels grow up both sides and the rank
 * ticks down to where the product finished.
 */
function Medal({ rank, className }: { rank: Launch["rank"]; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg || motion.reduce) return;
      const q = gsap.utils.selector(svg);
      const value = svg.querySelector<SVGTSpanElement>("[data-rank]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: svg, start: "top 82%", once: true },
        defaults: { ease: "power3.out" },
      });
      tl.from(q("[data-disc]"), {
        scale: 0.6,
        rotate: -30,
        opacity: 0,
        transformOrigin: "50% 50%",
        duration: 0.9,
        ease: "back.out(1.6)",
      })
        .from(q("[data-ribbon]"), { y: -18, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.1)
        .fromTo(
          q("[data-stem]"),
          { strokeDasharray: 200, strokeDashoffset: 200 },
          { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
          0.15,
        )
        .from(
          q("[data-leaf]"),
          {
            scale: 0,
            transformOrigin: "0% 50%",
            duration: 0.45,
            ease: "back.out(2)",
            // Both branches, bottom to top, together.
            stagger: (i) => (i % LEAVES.length) * 0.07,
          },
          0.3,
        );
      if (value) {
        const state = { v: 40 };
        value.textContent = "40";
        tl.to(
          state,
          {
            v: rank.value,
            duration: 1.3,
            ease: "power2.out",
            onUpdate: () => {
              value.textContent = String(Math.round(state.v));
            },
          },
          0.2,
        );
      }
    },
    { scope: ref },
  );

  return (
    <svg
      ref={ref}
      viewBox="0 0 200 200"
      role="img"
      aria-label={`#${rank.value} ${rank.label}`}
      stroke="var(--ink)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "h-auto overflow-visible motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-out-expo)] motion-safe:group-hover:-rotate-3",
        className,
      )}
    >
      <path
        data-ribbon
        d="M86 128 L70 186 L82 178 L91 190 L104 134 Z"
        fill={ACCENT}
      />
      <path
        data-ribbon
        d="M114 128 L130 186 L118 178 L109 190 L96 134 Z"
        fill={ACCENT}
      />
      <Branch />
      <g transform="translate(200 0) scale(-1 1)">
        <Branch />
      </g>
      <g data-disc>
        <circle cx={CX} cy={CY} r="50" fill={PAPER} />
        <circle
          cx={CX}
          cy={CY}
          r="45"
          fill="none"
          strokeWidth="1.2"
          strokeDasharray="1.5 4"
        />
        <path id="launch-rim" d={RIM} fill="none" stroke="none" />
        <text
          fill="var(--ink)"
          stroke="none"
          fontFamily="var(--font-mono-stack)"
          fontSize="8"
          letterSpacing="1.2"
          textAnchor="middle"
        >
          <textPath href="#launch-rim" startOffset="50%">
            {rank.label.toUpperCase()}
          </textPath>
        </text>
        <text
          x={CX}
          y={CY + 14}
          fill="var(--ink)"
          stroke="none"
          className="display"
          fontSize="40"
          textAnchor="middle"
        >
          #<tspan data-rank>{rank.value}</tspan>
        </text>
        {/* The upvote, small, where a coin carries its mint mark. */}
        <path d={`M${CX - 5} ${CY + 30} L${CX} ${CY + 24} L${CX + 5} ${CY + 30} Z`} fill={ACCENT} strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/**
 * Where the product shipped: the medal, one line, and two ways out — the
 * official Product Hunt badge (their live embed) and a plain button.
 */
export function LaunchCard({ block }: { block: Launch }) {
  return (
    <div className="group text-ink border-ink/10 relative overflow-hidden rounded-[1.25rem] border bg-[var(--tint)] px-6 pt-14 pb-10 sm:px-10 lg:px-14 lg:pt-16 lg:pb-14">
      <span className="frame-tab bg-ink text-paper !top-0 !bottom-auto !left-0 rounded-br-md">
        Launch · producthunt.com
      </span>
      {/* A faint dot grid, fading out to the right: the canvas under the card. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgb(20_20_18/0.16)_1px,transparent_1.2px)] [background-size:16px_16px] [mask-image:linear-gradient(100deg,black,transparent_70%)]"
      />
      <div className="relative grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12 lg:gap-16">
        <Medal rank={block.rank} className="mx-auto w-48 sm:w-56 md:mx-0 lg:w-64" />
        <div>
          <p
            data-inspect="type"
            data-inspect-name="p / launch"
            className="display-tight text-[clamp(1.5rem,2.6vw,2.3rem)] leading-[1.15]"
          >
            {block.body}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={block.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="Visit"
              className="inline-block rounded-[10px] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5"
            >
              {/* The official embed: Product Hunt serves it, count and all. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={block.badge.src}
                alt={block.badge.alt}
                width={block.badge.width}
                height={block.badge.height}
                loading="lazy"
                className="block h-[54px] w-[250px]"
              />
            </a>
            <Button
              href={block.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="Visit"
              arrow="up-right"
            >
              {block.cta}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
