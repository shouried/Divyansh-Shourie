"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Fit, useInView } from "./fit";

type Phase = "idle" | "scan" | "generate" | "dark" | "sync";

const ORDER: Phase[] = ["idle", "scan", "generate", "dark", "sync"];
const MS: Record<Phase, number> = {
  idle: 1400,
  scan: 1900,
  generate: 3600,
  dark: 2400,
  sync: 3200,
};

/** Near-duplicate blues the way they live in an untokenized file. */
const RAW = ["#3B7DD8", "#3A7CD9", "#3C7ED7", "#3B7DD8", "#F2B84B", "#3D7FD6"];
const SPACING_RAW = ["7px", "9px", "12px", "13px", "7px", "17px"];
const SPACING_FIXED = ["8px", "8px", "12px", "16px", "8px", "16px"];

const SCALE = [
  ["50", "#EAF1FB"],
  ["100", "#D2E1F6"],
  ["200", "#A9C6EE"],
  ["300", "#7FAAE5"],
  ["400", "#5A93DE"],
  ["500", "#3B7DD8"],
  ["600", "#2F66B4"],
  ["700", "#244F8E"],
  ["800", "#193967"],
  ["900", "#102541"],
] as const;

/**
 * Bloq, rebuilt: scan a page, find every untokenized style, generate a shade
 * scale with semantic names, normalise spacing to 8pt, flip a dark theme out
 * of the structured palette, and sync the tokens to a pull request.
 */
export function BloqDemo({ mini = false }: { mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "80px");
  const [phase, setPhase] = useState<Phase>("idle");
  const [pausedUntil, setPausedUntil] = useState(0);
  const [found, setFound] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const wait = Math.max(MS[phase], pausedUntil - Date.now());
    const id = setTimeout(() => {
      setPhase((p) => ORDER[(ORDER.indexOf(p) + 1) % ORDER.length]);
    }, wait);
    return () => clearTimeout(id);
  }, [phase, inView, pausedUntil]);

  // Count up the findings during the scan.
  useEffect(() => {
    if (phase !== "scan") return;
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setFound(Math.min(14, n));
      if (n >= 14) clearInterval(id);
    }, 90);
    return () => clearInterval(id);
  }, [phase]);

  const go = (p: Phase) => () => {
    setPausedUntil(Date.now() + 7000);
    setPhase(p);
  };

  const idx = ORDER.indexOf(phase);
  const tokenized = idx >= 2;
  const dark = idx >= 3;
  const synced = idx >= 4;

  const width = mini ? 640 : 760;
  const height = mini ? 460 : 520;

  return (
    <div ref={ref} className="w-full">
      <Fit width={width} height={height}>
        <div className="text-ink flex h-full w-full gap-4">
          {/* the page */}
          <div
            className={cn(
              "relative flex flex-1 flex-col overflow-hidden rounded-xl border transition-colors duration-700",
              dark
                ? "border-white/10 bg-[#15161a] text-white"
                : "border-ink/10 bg-white",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between border-b px-4 py-2.5 font-mono text-[9px] tracking-[0.12em] uppercase",
                dark ? "border-white/10 text-white/60" : "border-ink/10 text-ink/60",
              )}
            >
              <span>Page · Dashboard</span>
              <span
                className={cn("transition-opacity", dark ? "opacity-100" : "opacity-0")}
              >
                theme · dark
              </span>
            </div>

            {phase === "scan" && (
              <div className="pointer-events-none absolute inset-x-0 top-0 bottom-0 overflow-hidden">
                <div className="scan h-full w-full bg-[linear-gradient(to_bottom,transparent_0%,rgb(36_64_255_/_0.18)_48%,rgb(36_64_255_/_0.6)_50%,transparent_52%)]" />
              </div>
            )}

            <div className="flex flex-1 flex-col gap-3 p-4">
              {/* header row */}
              <div className="flex items-center justify-between">
                <div
                  className={cn(
                    "h-2.5 w-24 rounded-full",
                    dark ? "bg-white/80" : "bg-ink/80",
                  )}
                />
                <div className="flex gap-2">
                  <Swatch
                    raw={RAW[0]}
                    token="brand.500"
                    tokenized={tokenized}
                    dark={dark}
                    wide
                  />
                  <Swatch
                    raw={RAW[4]}
                    token="warning.400"
                    tokenized={tokenized}
                    dark={dark}
                    wide
                  />
                </div>
              </div>
              {/* cards */}
              <div className="grid flex-1 grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex flex-col rounded-lg border p-3 transition-colors duration-700",
                      dark
                        ? "border-white/10 bg-white/[0.04]"
                        : "border-ink/10 bg-[#fbfaf7]",
                    )}
                  >
                    <Swatch
                      raw={RAW[i]}
                      token={i === 2 ? "brand.600" : "brand.500"}
                      tokenized={tokenized}
                      dark={dark}
                    />
                    <div
                      className={cn(
                        "mt-3 h-1.5 w-4/5 rounded-full",
                        dark ? "bg-white/60" : "bg-ink/60",
                      )}
                    />
                    <div
                      className={cn(
                        "mt-1.5 h-1.5 w-1/2 rounded-full",
                        dark ? "bg-white/25" : "bg-ink/25",
                      )}
                    />
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <span
                        className={cn(
                          "font-mono text-[8px] tracking-[0.08em] transition-colors duration-500",
                          tokenized
                            ? dark
                              ? "text-emerald-300"
                              : "text-emerald-700"
                            : "text-redline",
                        )}
                      >
                        gap {tokenized ? SPACING_FIXED[i] : SPACING_RAW[i]}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[8px] tracking-[0.08em] transition-colors duration-500",
                          tokenized
                            ? dark
                              ? "text-emerald-300"
                              : "text-emerald-700"
                            : "text-redline",
                        )}
                      >
                        pad {tokenized ? SPACING_FIXED[i + 3] : SPACING_RAW[i + 3]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* the plugin */}
          <div
            className={cn(
              "border-ink/10 flex shrink-0 flex-col rounded-xl border bg-[#f8f6f1]",
              mini ? "w-[230px]" : "w-[250px]",
            )}
          >
            <div className="border-ink/10 flex items-center gap-2 border-b px-3.5 py-2.5">
              <span className="bg-accent h-3 w-3 rounded-[3px]" />
              <span className="text-ink/70 font-mono text-[9px] tracking-[0.12em] uppercase">
                Bloq · Fix a page
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-3.5 text-[11px]">
              {/* findings */}
              <div className="border-ink/10 rounded-lg border bg-white p-3">
                <div className="text-ink/50 font-mono text-[8px] tracking-[0.1em] uppercase">
                  Diagnostics
                </div>
                <ul className="mt-2 space-y-1.5 font-mono text-[9.5px]">
                  <li className="flex justify-between">
                    <span>untokenized colours</span>
                    <span
                      className={cn(
                        "tnum",
                        tokenized ? "text-emerald-700" : "text-redline",
                      )}
                    >
                      {tokenized ? "0" : idx === 0 ? 0 : found}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span>spacing scales</span>
                    <span
                      className={cn(
                        "tnum",
                        tokenized ? "text-emerald-700" : "text-redline",
                      )}
                    >
                      {idx === 0 ? "·" : tokenized ? "1 · 8pt" : "3"}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span>variables</span>
                    <span
                      className={cn(
                        "tnum",
                        tokenized ? "text-emerald-700" : "text-redline",
                      )}
                    >
                      {idx === 0 ? "·" : tokenized ? "24" : "0"}
                    </span>
                  </li>
                </ul>
              </div>

              {/* scale */}
              <div
                className={cn(
                  "border-ink/10 rounded-lg border bg-white p-3 transition-opacity duration-500",
                  tokenized ? "opacity-100" : "opacity-40",
                )}
              >
                <div className="text-ink/50 flex items-center justify-between font-mono text-[8px] tracking-[0.1em] uppercase">
                  <span>color.brand</span>
                  <span>{tokenized ? "generated" : "·"}</span>
                </div>
                <div className="mt-2 flex gap-[3px]">
                  {SCALE.map(([step, hex], i) => (
                    <span
                      key={step}
                      className="h-6 flex-1 rounded-[3px] transition-[transform,opacity] duration-500 ease-[var(--ease-out-expo)]"
                      style={{
                        background: hex,
                        opacity: tokenized ? 1 : 0,
                        transform: tokenized ? "scaleY(1)" : "scaleY(0.2)",
                        transitionDelay: tokenized ? `${i * 60}ms` : "0ms",
                      }}
                    />
                  ))}
                </div>
                <div className="text-ink/70 mt-2 font-mono text-[8.5px]">
                  {tokenized ? (
                    <span className="caret">color.brand.500 → #3B7DD8</span>
                  ) : (
                    <span>&nbsp;</span>
                  )}
                </div>
              </div>

              {/* sync */}
              <div
                className={cn(
                  "rounded-lg border p-3 transition-all duration-500",
                  synced
                    ? "border-emerald-600/40 bg-emerald-50"
                    : "border-ink/10 bg-white opacity-40",
                )}
              >
                <div className="text-ink/50 font-mono text-[8px] tracking-[0.1em] uppercase">
                  GitHub
                </div>
                <div className="mt-1.5 font-mono text-[9.5px]">
                  {synced ? (
                    <span className="text-emerald-800">
                      PR #42 · tokens.json · +212 −0 · opened
                    </span>
                  ) : (
                    <span>awaiting sync</span>
                  )}
                </div>
              </div>

              <div className="mt-auto flex gap-2">
                {!mini && (
                  <button
                    type="button"
                    onClick={go(idx >= 3 ? "idle" : "dark")}
                    disabled={!tokenized}
                    className="border-ink/15 flex-1 rounded-md border py-2 font-mono text-[9px] tracking-[0.1em] uppercase transition-colors disabled:opacity-40"
                  >
                    {dark ? "Light" : "Dark theme"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={go(
                    phase === "idle"
                      ? "scan"
                      : phase === "scan"
                        ? "generate"
                        : phase === "generate"
                          ? "dark"
                          : phase === "dark"
                            ? "sync"
                            : "idle",
                  )}
                  className="bg-accent text-paper hover:bg-ink flex-1 rounded-md py-2 font-mono text-[9px] tracking-[0.1em] uppercase transition-colors"
                >
                  {phase === "idle"
                    ? "Scan page"
                    : phase === "scan"
                      ? "Scanning…"
                      : phase === "generate"
                        ? "Generating…"
                        : phase === "dark"
                          ? "Sync to GitHub"
                          : "Run again"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Fit>
    </div>
  );
}

function Swatch({
  raw,
  token,
  tokenized,
  dark,
  wide = false,
}: {
  raw: string;
  token: string;
  tokenized: boolean;
  dark: boolean;
  wide?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5",
        wide && "rounded-full border px-1.5 py-1",
        wide && (dark ? "border-white/15" : "border-ink/10"),
      )}
    >
      <span className="h-3.5 w-3.5 rounded-[3px]" style={{ background: raw }} />
      <span
        className={cn(
          "font-mono text-[8px] tracking-[0.06em] transition-colors duration-500",
          tokenized
            ? dark
              ? "text-emerald-300"
              : "text-emerald-700"
            : dark
              ? "text-white/60"
              : "text-redline",
        )}
      >
        {tokenized ? token : raw}
      </span>
    </span>
  );
}
