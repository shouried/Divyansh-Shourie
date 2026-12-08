"use client";

import { useRef } from "react";
import type { Region, Regions } from "@/content/work";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  EUROPE_ANCHORS,
  EUROPE_COLS,
  EUROPE_GRID,
  EUROPE_ROWS,
} from "@/components/work/europe-grid";

/*
 * The rollout as a working file: Western Europe as a dot grid, the live
 * countries selected in cobalt. On arrival the selection hops from country
 * to country as each one opens, the counter ticks with it, and it ends by
 * selecting the whole live group. The markup is the final state, so no-JS and
 * reduced motion get the finished map.
 */

const W = EUROPE_COLS + 0.5;
const H = EUROPE_ROWS;

type Dot = { x: number; y: number; code: string };

const DOTS: Dot[] = EUROPE_GRID.flatMap((row, r) =>
  [...row].flatMap((code, c) =>
    code === "." ? [] : [{ x: c + 0.5 + (r % 2 ? 0.5 : 0), y: r + 0.5, code }],
  ),
);

type Box = { x: number; y: number; w: number; h: number };

/** Bounding box of a country's largest connected patch (France without Corsica). */
function boxOf(code: string): Box {
  const cells = new Set<string>();
  EUROPE_GRID.forEach((row, r) =>
    [...row].forEach((ch, c) => ch === code && cells.add(`${r},${c}`)),
  );
  let best: [number, number][] = [];
  const seen = new Set<string>();
  for (const start of cells) {
    if (seen.has(start)) continue;
    const patch: [number, number][] = [];
    const stack = [start];
    seen.add(start);
    while (stack.length) {
      const [r, c] = stack.pop()!.split(",").map(Number);
      patch.push([r, c]);
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, r % 2 ? 1 : -1],
        [-1, r % 2 ? 1 : -1],
      ]) {
        const k = `${r + dr},${c + dc}`;
        if (cells.has(k) && !seen.has(k)) {
          seen.add(k);
          stack.push(k);
        }
      }
    }
    if (patch.length > best.length) best = patch;
  }
  const xs = best.map(([r, c]) => c + 0.5 + (r % 2 ? 0.5 : 0));
  const ys = best.map(([r]) => r + 0.5);
  const pad = 0.9;
  const x = Math.min(...xs) - pad;
  const y = Math.min(...ys) - pad;
  return { x, y, w: Math.max(...xs) + pad - x, h: Math.max(...ys) + pad - y };
}

function union(boxes: Box[]): Box {
  const x = Math.min(...boxes.map((b) => b.x));
  const y = Math.min(...boxes.map((b) => b.y));
  const r = Math.max(...boxes.map((b) => b.x + b.w));
  const b = Math.max(...boxes.map((b) => b.y + b.h));
  return { x, y, w: r - x, h: b - y };
}

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;
const boxStyle = (b: Box) => ({
  left: pct(b.x, W),
  top: pct(b.y, H),
  width: pct(b.w, W),
  height: pct(b.h, H),
});

/** Which side of its anchor a tag sits on, so neighbours don't collide. */
const SIDE: Record<string, "left" | "right" | "below"> = {
  N: "left",
  B: "left",
  F: "left",
  P: "below",
  S: "right",
  G: "right",
  I: "right",
  A: "right",
  C: "below",
};

const ACCENT = "#2440ff";
const DORMANT = "#bdb7a9";
const LAND = "#d9d3c5";

function Tag({ region, pipeline }: { region: Region; pipeline?: boolean }) {
  const [ax, ay] = EUROPE_ANCHORS[region.code] ?? [0, 0];
  const side = SIDE[region.code] ?? "right";
  return (
    <span
      data-tag={region.code}
      className="absolute"
      style={{ left: pct(ax, W), top: pct(ay, H) }}
    >
      <span
        className={cn(
          "absolute top-0 left-0 block h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2",
          pipeline
            ? "border-accent bg-paper rounded-full border border-dashed"
            : "border-accent bg-paper border",
        )}
      />
      <span
        className={cn(
          "label absolute rounded-[3px] px-1.5 py-[3px] text-[0.55rem] leading-none whitespace-nowrap sm:text-[0.6rem]",
          pipeline
            ? "border-accent text-accent bg-paper border border-dashed"
            : "bg-accent text-paper",
          side === "left" && "right-[9px] -translate-y-1/2",
          side === "right" && "left-[9px] -translate-y-1/2",
          side === "below" && "top-[9px] -translate-x-1/2",
        )}
      >
        {region.name}
      </span>
    </span>
  );
}

export function RegionsMap({ regions }: { regions: Regions }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = [...regions.before, ...regions.opened];
  const liveCodes = new Set(live.map((r) => r.code));
  const pipeCodes = new Set(regions.pipeline.map((r) => r.code));
  const marketCodes = new Set([...liveCodes, ...pipeCodes]);
  const group = union(live.map((r) => boxOf(r.code)));
  const from = regions.before.length;
  const to = live.length;

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || motion.reduce) return;
      const q = gsap.utils.selector(root);
      const count = root.querySelector<HTMLElement>("[data-count]");
      const sel = root.querySelector<HTMLElement>("[data-sel]");
      const selName = root.querySelector<HTMLElement>("[data-sel-name]");
      const replay = root.querySelector<HTMLButtonElement>("[data-replay]");
      if (!count || !sel || !selName) return;

      const setCount = (n: number) => {
        if (count.textContent === String(n)) return;
        count.textContent = String(n);
        gsap.fromTo(
          count,
          { yPercent: 35, opacity: 0.2 },
          { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
        );
      };

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.inOut" },
        onStart: () => replay?.setAttribute("disabled", ""),
        onComplete: () => replay?.removeAttribute("disabled"),
      });

      // Starting state: only the regions that were live before.
      tl.set(count, { textContent: String(from) })
        .set(q("[data-live-dot]"), { opacity: 1, scale: 1 })
        .set(regions.opened.map((r) => q(`[data-live-dot="${r.code}"]`)).flat(), {
          opacity: 0,
          scale: 0,
        })
        .set(regions.opened.map((r) => q(`[data-tag="${r.code}"]`)).flat(), {
          opacity: 0,
          y: 4,
        })
        .set(q("[data-pipe]"), { opacity: 0 })
        .set(q("[data-pending]"), { opacity: 0 })
        .set(selName, { textContent: regions.before.map((r) => r.name).join(" + ") })
        .set(sel, {
          ...boxStyle(union(regions.before.map((r) => boxOf(r.code)))),
          opacity: 0,
        })
        .to(sel, { opacity: 1, duration: 0.3 }, 0.15);

      let at = 0.75;
      regions.opened.forEach((region, i) => {
        const [ax, ay] = EUROPE_ANCHORS[region.code] ?? [0, 0];
        const dots = [
          ...root.querySelectorAll<SVGCircleElement>(
            `[data-live-dot="${region.code}"]`,
          ),
        ];
        const far = Math.max(
          1,
          ...dots.map((d) =>
            Math.hypot(+d.getAttribute("cx")! - ax, +d.getAttribute("cy")! - ay),
          ),
        );
        tl.to(sel, { ...boxStyle(boxOf(region.code)), duration: 0.5 }, at)
          .set(selName, { textContent: `${region.name} · opening` }, at + 0.12)
          .to(
            dots,
            {
              opacity: 1,
              scale: 1,
              transformOrigin: "50% 50%",
              duration: 0.35,
              ease: "back.out(2.4)",
              // Spread out from the label, like a fill finding its edges.
              delay: (_, el: SVGCircleElement) =>
                (Math.hypot(
                  +el.getAttribute("cx")! - ax,
                  +el.getAttribute("cy")! - ay,
                ) /
                  far) *
                0.45,
            },
            at + 0.35,
          )
          .to(
            q(`[data-tag="${region.code}"]`),
            { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" },
            at + 0.5,
          )
          .call(() => setCount(from + i + 1), [], at + 0.55);
        at += 0.95;
      });

      tl.to(sel, { ...boxStyle(group), duration: 0.7 }, at)
        .set(selName, { textContent: `Live · ${to} regions` }, at + 0.2)
        .to(q("[data-pipe]"), { opacity: 1, duration: 0.5, stagger: 0.004 }, at + 0.35)
        .to(
          q("[data-pending]"),
          { opacity: 1, duration: 0.5, ease: "power3.out" },
          at + 0.55,
        );

      // Park on the starting state until the map is on screen.
      tl.progress(0.0001).pause();
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top 70%",
        once: true,
        onEnter: () => tl.restart(),
      });

      const onReplay = () => tl.restart();
      replay?.addEventListener("click", onReplay);
      return () => {
        replay?.removeEventListener("click", onReplay);
        st.kill();
      };
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8"
      data-inspect="box"
      data-inspect-name="regions"
    >
      <div className="lg:col-span-5">
        <p className="label text-fg/55">{regions.label}</p>
        <p
          className="display tnum text-fg mt-4 flex items-baseline gap-3 text-[clamp(4.5rem,10vw,8.5rem)] leading-[0.8]"
          data-inspect="type"
          data-inspect-name="counter"
          aria-label={`${from} to ${to} regions live`}
        >
          <span className="text-fg/20" aria-hidden="true">
            {from}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 48 24"
            className="text-accent w-[0.45em] shrink-0 self-center"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M2 12h40M32 3l10 9-10 9" />
          </svg>
          <span className="text-accent inline-block" data-count aria-hidden="true">
            {to}
          </span>
        </p>
        {regions.statement && (
          <p
            className="display-tight text-fg mt-8 max-w-[24ch] text-[clamp(1.4rem,2.3vw,1.9rem)] leading-[1.15]"
            data-inspect="type"
            data-inspect-name="p / statement"
          >
            {/* Keep hyphenated words whole ("self-serve" should not break). */}
            {regions.statement.split(/(\S+-\S+)/).map((part, i) =>
              i % 2 ? (
                <span key={i} className="whitespace-nowrap">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </p>
        )}
        <p className="label text-accent mt-6 flex items-center gap-2" data-pending>
          <span className="border-accent inline-block h-2 w-2 rounded-full border border-dashed" />
          +{regions.pipeline.length} in the pipeline
        </p>
      </div>

      <figure className="lg:col-span-7">
        <div className="border-ink/10 bg-paper-2 relative rounded-[1.25rem] border p-3 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="label text-fg/55 text-[0.6rem]">
              Rollout · Western Europe
            </span>
            <button
              type="button"
              data-replay
              data-cursor="Replay"
              className="label text-fg/55 hover:text-accent text-[0.6rem] transition-colors disabled:opacity-40"
            >
              ↺ Replay
            </button>
          </div>
          <div className="relative mt-4" style={{ aspectRatio: `${W} / ${H}` }}>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="absolute inset-0 h-full w-full"
              role="img"
              aria-label={`Map of Western Europe. Live: ${live
                .map((r) => r.name)
                .join(
                  ", ",
                )}. In the pipeline: ${regions.pipeline.map((r) => r.name).join(", ")}.`}
            >
              {DOTS.map((d, i) => (
                <circle
                  key={i}
                  cx={d.x}
                  cy={d.y}
                  r={marketCodes.has(d.code) ? 0.3 : 0.24}
                  fill={marketCodes.has(d.code) ? DORMANT : LAND}
                />
              ))}
              {DOTS.filter((d) => pipeCodes.has(d.code)).map((d, i) => (
                <circle
                  key={`p${i}`}
                  data-pipe
                  cx={d.x}
                  cy={d.y}
                  r={0.27}
                  fill="var(--paper-2)"
                  stroke={ACCENT}
                  strokeWidth={0.09}
                />
              ))}
              {DOTS.filter((d) => liveCodes.has(d.code)).map((d, i) => (
                <circle
                  key={`l${i}`}
                  data-live-dot={d.code}
                  cx={d.x}
                  cy={d.y}
                  r={0.34}
                  fill={ACCENT}
                />
              ))}
            </svg>

            <div
              data-sel
              className="pointer-events-none absolute"
              style={boxStyle(group)}
              aria-hidden="true"
            >
              <div className="sel-frame">
                <span className="handle handle-tl" />
                <span className="handle handle-tr" />
                <span className="handle handle-bl" />
                <span className="handle handle-br" />
                <span className="frame-tab text-[0.55rem]">
                  <span data-sel-name>{`Live · ${to} regions`}</span>
                </span>
              </div>
            </div>

            <div aria-hidden="true">
              {live.map((r) => (
                <Tag key={r.code} region={r} />
              ))}
              <div data-pipe>
                {regions.pipeline.map((r) => (
                  <Tag key={r.code} region={r} pipeline />
                ))}
              </div>
            </div>
          </div>
          <div className="label text-fg/55 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.6rem]">
            <span className="flex items-center gap-2">
              <span className="bg-accent inline-block h-2 w-2 rounded-full" /> Live
            </span>
            <span className="flex items-center gap-2">
              <span className="border-accent inline-block h-2 w-2 rounded-full border" />{" "}
              In the pipeline
            </span>
          </div>
        </div>
      </figure>
    </div>
  );
}
