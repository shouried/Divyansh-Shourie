"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Markets } from "@/content/work";

type Kind = "start" | "opened" | "pipeline";

/**
 * The regions the company operates in: where it stood when I joined, where
 * it stands now, and what is next. One dot per region, which pop in once
 * the figure is on screen.
 */
export function MarketsFigure({ regions }: { regions: Markets }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const today = regions.start + regions.opened;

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
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const nodes: Kind[] = [
    ...Array.from({ length: regions.start }, () => "start" as const),
    ...Array.from({ length: regions.opened }, () => "opened" as const),
    ...Array.from({ length: regions.pipeline }, () => "pipeline" as const),
  ];
  const legend: { kind: Kind; n: number; label: string }[] = [
    { kind: "start", n: regions.start, label: "when I joined" },
    { kind: "opened", n: regions.opened, label: "opened since" },
    { kind: "pipeline", n: regions.pipeline, label: "in the immediate pipeline" },
  ];

  return (
    <div
      ref={ref}
      data-in={seen ? "" : undefined}
      data-inspect="box"
      data-inspect-name="outcome"
      className="markets scheme-ink bg-bg text-fg mt-12 rounded-[1.25rem] px-6 py-10 sm:px-10 lg:px-14 lg:py-16"
    >
      <p className="label text-fg/60">Regions the company operates in</p>
      <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-4 sm:gap-x-10">
        <div>
          <div className="display-tight tnum text-fg/45 text-[clamp(4.5rem,13vw,11rem)] leading-[0.8]">
            {regions.start}
          </div>
          <p className="label text-fg/55 mt-4">When I joined</p>
        </div>
        <span
          aria-hidden="true"
          className="display-tight text-accent pb-10 text-[clamp(2.5rem,6vw,5rem)] leading-none sm:pb-14"
        >
          →
        </span>
        <div>
          <div className="display-tight tnum text-fg text-[clamp(4.5rem,13vw,11rem)] leading-[0.8]">
            {today}
          </div>
          <p className="label text-fg mt-4">Today</p>
        </div>
        <div className="sm:ml-4">
          <div className="display-tight tnum text-accent text-[clamp(2.5rem,6vw,5rem)] leading-[0.8]">
            +{regions.pipeline}
          </div>
          <p className="label text-fg/55 mt-4">Next, in the pipeline</p>
        </div>
      </div>
      <div className="mt-12 lg:mt-16" aria-hidden="true">
        <div className="flex flex-wrap gap-2.5 sm:gap-3.5">
          {nodes.map((kind, i) => (
            <span
              key={i}
              className={cn(
                "markets__node block h-9 w-9 rounded-full sm:h-12 sm:w-12",
                kind === "start" && "bg-fg/45",
                kind === "opened" && "bg-accent",
                kind === "pipeline" && "border-fg/45 border-2 border-dashed",
              )}
              style={{ transitionDelay: `${0.25 + 0.12 * i}s` }}
            />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5">
          {legend.map((l) => (
            <span key={l.kind} className="label text-fg/60 inline-flex items-center gap-2">
              <span
                className={cn(
                  "inline-block h-2.5 w-2.5 rounded-full",
                  l.kind === "start" && "bg-fg/45",
                  l.kind === "opened" && "bg-accent",
                  l.kind === "pipeline" && "border-fg/60 border border-dashed",
                )}
              />
              {l.n} {l.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
