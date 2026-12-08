"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Attempt } from "@/content/work";


/** The onboarding's three sub-flows, as shares of the bar. */
const FLOWS = [
  { name: "Company", from: 0, to: 24 },
  { name: "Onboarding", from: 24, to: 68 },
  { name: "Publish", from: 68, to: 100 },
];

/** The hard part of the flow: where the users drop off. */
const HARD = { left: 36, width: 22 };
const HARD_MID = 47;

/** The answer: help within reach all along, biggest at the hard part. */
const EVERYWHERE = [8, 29, 47, 76, 92];

/**
 * Users along the flow, three rows of dots that thin out through the hard
 * part and are mostly gone after it. A seeded scatter, so it is the same on
 * server and client.
 */
const USERS = Array.from({ length: 44 }, (_, i) => {
  const x = 1.5 + 2.23 * i;
  const keep =
    x < HARD.left
      ? 1
      : x < HARD.left + HARD.width
        ? 1 - ((x - HARD.left) / HARD.width) * 0.75
        : 0.22;
  const r = (43758.5453 * Math.sin(12.9898 * i)) % 1;
  return { x, y: [30, 50, 70][i % 3], on: Math.abs(r) < keep };
}).filter((u) => u.on);

function HardPart({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("absolute inset-y-0 border-x border-dashed", className)}
      style={{ left: `${HARD.left}%`, width: `${HARD.width}%` }}
    />
  );
}

function Help({ at, tone, big }: { at: number; tone: "fail" | "won"; big: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-semibold",
        big ? "h-9 w-9 text-base" : "h-6 w-6 text-[0.75rem]",
        tone === "fail"
          ? "border-redline text-redline bg-paper border-2 border-dashed"
          : "bg-paper text-accent",
      )}
      style={{ left: `${at}%` }}
    >
      ?
    </span>
  );
}

function Track({ item }: { item: Attempt }) {
  if (item.won) {
    return (
      <div className="relative h-16">
        <HardPart className="border-paper/35 bg-paper/10" />
        <span
          aria-hidden="true"
          className="attempt-line bg-paper absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full"
        />
        {EVERYWHERE.map((at) => (
          <Help
            key={at}
            at={at}
            tone="won"
            big={at > HARD.left && at < HARD.left + HARD.width}
          />
        ))}
      </div>
    );
  }
  const at = item.at ?? 0;
  return (
    <div className="relative h-16">
      <HardPart className="border-ink/20 bg-ink/[0.04]" />
      <span
        aria-hidden="true"
        className="bg-ink/25 absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
      />
      <span
        aria-hidden="true"
        className="label text-ink/55 absolute bottom-0 -translate-x-1/2 text-[0.58rem] whitespace-nowrap"
        style={{ left: `${HARD_MID}%` }}
      >
        {at < HARD.left ? "stuck, no help" : "already gone"}
      </span>
      <Help at={at} tone="fail" big />
    </div>
  );
}

/**
 * The three placements of "talk to a human", drawn against the flow they
 * sat in: the users along it, where they drop off, and where each attempt
 * put the button. The answer's line draws in once it is on screen.
 */
export function AttemptsTimeline({
  items,
  takeaway,
}: {
  items: Attempt[];
  takeaway: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const failed = items.filter((i) => !i.won);
  const answer = items.find((i) => i.won);

  return (
    <div
      ref={ref}
      data-in={seen ? "" : undefined}
      className="attempts-timeline text-ink mt-10"
    >
      <div className="border-ink/15 bg-paper rounded-[1.25rem] border px-5 py-7 sm:px-8 lg:px-10 lg:py-10">
        <div className="grid gap-3 md:grid-cols-[13rem_1fr] md:gap-8">
          <p className="label text-ink/55 self-end md:pb-1">The flow</p>
          <div className="relative h-6">
            {FLOWS.map((f) => (
              <span
                key={f.name}
                className="label text-ink/70 border-ink/30 absolute bottom-0 truncate border-l pl-2 text-[0.6rem] sm:text-[0.68rem]"
                style={{ left: `${f.from}%`, width: `${f.to - f.from}%` }}
              >
                {f.name}
              </span>
            ))}
          </div>
          <p className="label text-ink/55 self-center">Users</p>
          <div className="relative h-16" aria-hidden="true">
            <HardPart className="border-redline/40 bg-redline/[0.06]" />
            <span
              className="label text-redline absolute -top-1 -translate-x-1/2 text-[0.58rem] whitespace-nowrap"
              style={{ left: `${HARD_MID}%` }}
            >
              the hard part
            </span>
            {USERS.map((u) => (
              <span
                key={u.x}
                className={cn(
                  "absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full",
                  u.x < HARD.left + HARD.width ? "bg-ink" : "bg-ink/35",
                )}
                style={{ left: `${u.x}%`, top: `${u.y}%` }}
              />
            ))}
          </div>
        </div>

        <ol className="mt-4">
          {failed.map((item) => (
            <li
              key={item.label}
              data-inspect="box"
              data-inspect-name="attempt"
              className="border-ink/12 grid gap-3 border-t py-5 md:grid-cols-[13rem_1fr] md:gap-8"
            >
              <div>
                <span className="label text-redline inline-flex items-center gap-1.5 text-[0.62rem]">
                  <span aria-hidden="true">✕</span>
                  {item.label}
                </span>
                <h3 className="display-tight mt-1.5 text-[clamp(1.5rem,2.4vw,2rem)] leading-none">
                  {item.verdict}
                </h3>
                <p className="text-ink/55 mt-1.5 text-sm leading-snug">{item.title}</p>
              </div>
              <div>
                <Track item={item} />
                <p className="text-ink/75 mt-2 leading-snug">{item.line}</p>
              </div>
            </li>
          ))}
        </ol>

        {answer && (
          <div
            data-inspect="box"
            data-inspect-name="attempt / answer"
            className="bg-accent text-paper -mx-2 mt-2 grid gap-3 rounded-[1rem] px-5 py-6 sm:-mx-3 md:grid-cols-[13rem_1fr] md:gap-8 lg:px-7"
          >
            <div>
              <span className="label text-paper/80 inline-flex items-center gap-1.5 text-[0.62rem]">
                <span aria-hidden="true">✓</span>
                {answer.label}
              </span>
              <h3 className="display-tight mt-1.5 text-[clamp(1.5rem,2.4vw,2rem)] leading-none">
                {answer.verdict}
              </h3>
              <p className="text-paper/75 mt-1.5 text-sm leading-snug">{answer.title}</p>
            </div>
            <div>
              <Track item={answer} />
              <p className="text-paper/90 mt-2 leading-snug">{answer.line}</p>
            </div>
          </div>
        )}
      </div>
      <p className="display text-fg mt-10 text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.02]">
        {takeaway}
      </p>
    </div>
  );
}
