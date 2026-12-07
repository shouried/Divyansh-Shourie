"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Fit, useInView } from "./fit";

const PROMPT = "A booking app for a small salon: onboarding and the first appointment";

type Phase = "typing" | "generating" | "screens" | "more";

const SCREENS = [
  { title: "Welcome", kind: "hero" },
  { title: "Pick a service", kind: "list" },
  { title: "Choose a time", kind: "grid" },
  { title: "Confirm", kind: "summary" },
  { title: "Booked", kind: "done" },
] as const;

function Screen({
  title,
  kind,
  index,
  visible,
}: {
  title: string;
  kind: (typeof SCREENS)[number]["kind"];
  index: number;
  visible: boolean;
}) {
  return (
    <div
      className={cn(
        "border-ink/12 text-ink relative flex h-[236px] w-[132px] shrink-0 flex-col overflow-hidden rounded-[var(--r)] border bg-white shadow-[0_18px_40px_-24px_rgb(0_0_0_/_0.35)] transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]",
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
      style={{ transitionDelay: visible ? `${index * 140}ms` : "0ms" }}
    >
      <span className="text-ink/50 absolute -top-5 left-0 font-mono text-[8px] tracking-[0.1em] uppercase">
        {String(index + 1).padStart(2, "0")} · {title}
      </span>
      <div className="flex items-center justify-between px-2.5 pt-2.5">
        <span className="h-1.5 w-8 rounded-full bg-[var(--p)]" />
        <span className="border-ink/20 h-3 w-3 rounded-full border" />
      </div>
      <div className="flex flex-1 flex-col px-2.5 pt-3">
        {kind === "hero" && (
          <>
            <div className="h-16 rounded-[calc(var(--r)-6px)] bg-[var(--p)]/12" />
            <div className="bg-ink/70 mt-2.5 h-2 w-3/4 rounded-full" />
            <div className="bg-ink/25 mt-1.5 h-1.5 w-1/2 rounded-full" />
            <div className="mt-auto mb-2.5 h-7 rounded-[calc(var(--r)-8px)] bg-[var(--p)]" />
          </>
        )}
        {kind === "list" && (
          <>
            <div className="bg-ink/70 h-2 w-2/3 rounded-full" />
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="mt-2 flex items-center gap-2">
                <span className="h-6 w-6 rounded-[calc(var(--r)-10px)] bg-[var(--p)]/15" />
                <span className="flex-1">
                  <span className="bg-ink/60 block h-1.5 w-4/5 rounded-full" />
                  <span className="bg-ink/25 mt-1 block h-1 w-1/2 rounded-full" />
                </span>
              </div>
            ))}
            <div className="mt-auto mb-2.5 h-7 rounded-[calc(var(--r)-8px)] bg-[var(--p)]" />
          </>
        )}
        {kind === "grid" && (
          <>
            <div className="bg-ink/70 h-2 w-2/3 rounded-full" />
            <div className="mt-2.5 grid grid-cols-4 gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "border-ink/10 h-5 rounded-[3px] border",
                    i === 6 && "border-[var(--p)] bg-[var(--p)]/20",
                  )}
                />
              ))}
            </div>
            <div className="mt-2.5 space-y-1.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "border-ink/10 block h-4 rounded-full border",
                    i === 1 && "border-[var(--p)] bg-[var(--p)]/12",
                  )}
                />
              ))}
            </div>
            <div className="mt-auto mb-2.5 h-7 rounded-[calc(var(--r)-8px)] bg-[var(--p)]" />
          </>
        )}
        {kind === "summary" && (
          <>
            <div className="bg-ink/70 h-2 w-1/2 rounded-full" />
            <div className="border-ink/10 mt-2.5 rounded-[calc(var(--r)-6px)] border p-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="mt-1 flex justify-between first:mt-0">
                  <span className="bg-ink/30 h-1.5 w-8 rounded-full" />
                  <span className="bg-ink/60 h-1.5 w-10 rounded-full" />
                </div>
              ))}
            </div>
            <div className="mt-auto mb-2.5 h-7 rounded-[calc(var(--r)-8px)] bg-[var(--p)]" />
          </>
        )}
        {kind === "done" && (
          <>
            <div className="mx-auto mt-6 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--p)] text-[14px] text-white">
              ✓
            </div>
            <div className="bg-ink/70 mx-auto mt-3 h-2 w-2/3 rounded-full" />
            <div className="bg-ink/25 mx-auto mt-1.5 h-1.5 w-1/2 rounded-full" />
            <div className="mt-auto mb-2.5 h-7 rounded-[calc(var(--r)-8px)] border border-[var(--p)]" />
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Creatr, rebuilt: type what you need, get two or three screens on canvas,
 * generate the next ones on demand. The switch shows the later version that
 * generated into a team's own design system instead of a generic one.
 */
export function CreatrDemo({ mini = false }: { mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "80px");
  const [phase, setPhase] = useState<Phase>("typing");
  const [typed, setTyped] = useState("");
  const [ds, setDs] = useState(false);
  const [pausedUntil, setPausedUntil] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (phase === "typing") {
      let i = 0;
      const id = setInterval(() => {
        i += 1;
        setTyped(PROMPT.slice(0, i));
        if (i >= PROMPT.length) {
          clearInterval(id);
          setTimeout(() => setPhase("generating"), 500);
        }
      }, 38);
      return () => clearInterval(id);
    }
    if (phase === "generating") {
      const id = setTimeout(() => setPhase("screens"), 1500);
      return () => clearTimeout(id);
    }
    if (phase === "screens") {
      const id = setTimeout(
        () => setPhase("more"),
        Math.max(3600, pausedUntil - Date.now()),
      );
      return () => clearTimeout(id);
    }
    if (phase === "more") {
      const id = setTimeout(
        () => {
          setDs(false);
          setTyped("");
          setPhase("typing");
        },
        Math.max(5200, pausedUntil - Date.now()),
      );
      return () => clearTimeout(id);
    }
  }, [phase, inView, pausedUntil]);

  const interact = (fn: () => void) => () => {
    setPausedUntil(Date.now() + 7000);
    fn();
  };

  const count = phase === "more" ? 5 : phase === "screens" ? 3 : 0;
  const vars = {
    "--p": ds ? "#c2410c" : "#141412",
    "--r": ds ? "18px" : "8px",
  } as CSSProperties;

  const width = mini ? 620 : 760;
  const height = mini ? 460 : 520;

  return (
    <div ref={ref} className="w-full">
      <Fit width={width} height={height}>
        <div
          className="border-ink/10 text-ink relative flex h-full w-full flex-col overflow-hidden rounded-xl border bg-[#f8f6f1]"
          style={{
            ...vars,
            backgroundImage:
              "radial-gradient(rgb(20 20 18 / 0.14) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          {/* chrome */}
          <div className="border-ink/10 flex items-center justify-between border-b bg-white/70 px-4 py-2.5 backdrop-blur">
            <span className="text-ink/60 font-mono text-[9px] tracking-[0.12em] uppercase">
              Creatr · canvas
            </span>
            {!mini && (
              <label className="text-ink/70 flex cursor-pointer items-center gap-2 font-mono text-[9px] tracking-[0.1em] uppercase">
                <span>Use my design system</span>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={ds}
                  onChange={interact(() => setDs((v) => !v))}
                />
                <span
                  className={cn(
                    "relative h-4 w-7 rounded-full transition-colors",
                    ds ? "bg-[#c2410c]" : "bg-ink/25",
                  )}
                  aria-hidden="true"
                >
                  <span
                    className={cn(
                      "absolute top-0.5 left-0.5 h-3 w-3 rounded-full bg-white transition-transform",
                      ds && "translate-x-3",
                    )}
                  />
                </span>
              </label>
            )}
          </div>

          {/* canvas */}
          <div className="relative flex flex-1 items-center justify-center">
            <div
              className={cn(
                "flex items-start gap-[18px] transition-transform duration-700 ease-[var(--ease-out-expo)]",
                mini && "scale-[0.82]",
              )}
            >
              {phase === "generating"
                ? [0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="shimmer border-ink/10 h-[236px] w-[132px] rounded-lg border"
                      style={{ animationDelay: `${i * 120}ms` }}
                    />
                  ))
                : SCREENS.slice(0, Math.max(count, 0)).map((s, i) => (
                    <Screen
                      key={s.title}
                      title={s.title}
                      kind={s.kind}
                      index={i}
                      visible={i < count}
                    />
                  ))}
              {phase === "screens" && (
                <button
                  type="button"
                  onClick={interact(() => setPhase("more"))}
                  className="border-ink/30 text-ink/70 flex h-[236px] w-[132px] shrink-0 animate-[fade-up_0.6s_var(--ease-out-expo)_0.6s_both] flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-[10px] transition-colors hover:border-[var(--p)] hover:text-[var(--p)]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current text-[13px]">
                    +
                  </span>
                  Generate next screens
                </button>
              )}
              {phase === "typing" && (
                <p className="text-ink/45 max-w-[280px] text-center text-[12px] leading-relaxed">
                  Describe the product you need. Get editable screens, two or three at a
                  time.
                </p>
              )}
            </div>
            {phase === "more" && (
              <span className="text-ink/50 absolute top-3 right-4 font-mono text-[8.5px] tracking-[0.1em] uppercase">
                5 screens · on demand, not a 25-screen dump
              </span>
            )}
          </div>

          {/* prompt bar */}
          <div className="px-4 pb-4">
            <div className="border-ink/15 flex items-center gap-3 rounded-full border bg-white py-2 pr-2 pl-4 shadow-[0_10px_30px_-16px_rgb(0_0_0_/_0.3)]">
              <span
                className={cn(
                  "flex-1 truncate text-[12px]",
                  typed ? "text-ink" : "text-ink/40",
                  phase === "typing" && "caret",
                )}
              >
                {phase === "generating"
                  ? "Generating 3 screens…"
                  : typed || "Describe what you need"}
              </span>
              <button
                type="button"
                onClick={interact(() => {
                  if (phase === "typing") {
                    setTyped(PROMPT);
                    setPhase("generating");
                  } else {
                    setTyped("");
                    setPhase("typing");
                  }
                })}
                className="rounded-full bg-[var(--p)] px-3.5 py-1.5 font-mono text-[9px] tracking-[0.12em] text-white uppercase transition-colors"
              >
                {phase === "typing" ? "Generate" : "New prompt"}
              </button>
            </div>
          </div>
        </div>
      </Fit>
    </div>
  );
}
