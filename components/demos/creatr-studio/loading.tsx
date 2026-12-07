"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { BLUE, FAINT, INK, JAKARTA, MUT } from "./model";

/**
 * The waits between steps, from the Creatr Prototype file: the thread
 * "thinks" in place before the brief, the PRD and the features, and a
 * full-window overlay covers wireframe and design generation. Animations are
 * classes (`.proto-*` in globals.css) so reduced motion can switch them off.
 */

export type Load = "brief" | "prd" | "feats" | "wire" | "design";

/** How long each wait lasts, as the file times it. */
export const WAIT: Record<Load, number> = {
  brief: 1700,
  prd: 2500,
  feats: 1900,
  wire: 3600,
  design: 3600,
};

/** The PRD's progress line changes twice while it drafts. */
export const PRD_BEATS = [800, 1600];
const PRD_LINES = [
  "Outlining eight sections …",
  "Drafting section 4 of 8 …",
  "Tightening the success metrics …",
];

export const isOverlay = (load: Load): load is "wire" | "design" =>
  load === "wire" || load === "design";

const SPARK = "M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5z";

/** A skeleton bar with the file's light sweep running across it. */
function Shimmer({
  delay = 0,
  soft = false,
  style,
}: {
  delay?: number;
  soft?: boolean;
  style: CSSProperties;
}) {
  const [a, b] = soft ? ["rgb(246,247,250)", "rgb(235,237,242)"] : ["rgb(244,245,248)", "rgb(232,234,240)"];
  return (
    <div
      className="proto-shimmer"
      style={{
        background: `linear-gradient(90deg,${a} 25%,${b} 37%,${a} 63%)`,
        backgroundSize: "200% 100%",
        animationDelay: `${delay}s`,
        ...style,
      }}
    />
  );
}

/** Creatr's avatar pulsing, three dots, and what it is doing right now. */
function Thinking({ line, children }: { line: string; children: ReactNode }) {
  return (
    <div className="proto-fade-up" style={{ display: "flex", gap: 14 }}>
      <span
        className="proto-glow"
        style={{ width: 30, height: 30, borderRadius: 10, background: INK, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
          <path d={SPARK} />
        </svg>
      </span>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 14, paddingTop: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="proto-dots" style={{ display: "flex", gap: 4 }}>
            {[0, 0.15, 0.3].map((d) => (
              <span key={d} style={{ width: 6, height: 6, borderRadius: "50%", background: BLUE, animationDelay: `${d}s` }} />
            ))}
          </span>
          <span style={{ fontSize: 14, fontWeight: 500, color: MUT }}>{line}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ThinkBrief() {
  return (
    <Thinking line="Reading your prompt and shaping the brief …">
      <div style={{ display: "flex", flexDirection: "column", gap: 9, maxWidth: 520 }}>
        <Shimmer style={{ height: 11, borderRadius: 6, width: "88%" }} />
        <Shimmer delay={0.15} style={{ height: 11, borderRadius: 6, width: "64%" }} />
        <Shimmer delay={0.3} style={{ height: 11, borderRadius: 6, width: "42%" }} />
      </div>
    </Thinking>
  );
}

export function ThinkPrd({ beat }: { beat: number }) {
  const line = (w: string, h = 4): CSSProperties => ({ height: h, width: w, borderRadius: h > 4 ? 3 : 2, background: "rgb(233,235,240)" });
  return (
    <Thinking line={PRD_LINES[Math.min(beat, PRD_LINES.length - 1)]}>
      <div style={{ borderRadius: 18, boxShadow: "inset 0 0 0 1px rgb(240,241,244)", padding: 20, display: "flex", gap: 20, alignItems: "flex-start", position: "relative", overflow: "hidden" }}>
        <div
          className="proto-sweep"
          style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: "38%", background: "linear-gradient(90deg,rgba(51,92,255,0) 0%,rgba(51,92,255,0.06) 50%,rgba(51,92,255,0) 100%)" }}
        />
        <div style={{ width: 96, flexShrink: 0, borderRadius: 10, background: "rgb(249,250,252)", padding: "12px 10px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 5 }}>
          <div style={{ ...line("70%", 6), background: "rgb(225,228,234)" }} />
          <div style={line("100%")} />
          <div style={line("82%")} />
          <div style={line("100%")} />
          <div style={{ height: 24, borderRadius: 5, background: "#fff", marginTop: 4 }} />
          <div style={line("66%")} />
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 11 }}>
          <Shimmer style={{ height: 13, width: "58%", borderRadius: 6 }} />
          <Shimmer delay={0.1} style={{ height: 10, width: "34%", borderRadius: 5 }} />
          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <div style={{ height: 36, width: 140, borderRadius: 100, background: "rgb(244,245,248)" }} />
            <div style={{ height: 36, width: 170, borderRadius: 100, background: "rgb(248,249,251)" }} />
          </div>
        </div>
      </div>
    </Thinking>
  );
}

export function ThinkFeats() {
  return (
    <Thinking line="Reading section 6 and pulling out features …">
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Shimmer soft style={{ height: 74, borderRadius: 16 }} />
        <Shimmer soft delay={0.12} style={{ height: 74, borderRadius: 16 }} />
      </div>
    </Thinking>
  );
}

const OVERLAYS = {
  wire: {
    title: "Generating wireframes",
    sub: "Two features · turning section 6 of the PRD into flows and screens.",
    steps: ["Mapping flows", "Screen structure", "Components", "Rendering board"],
    tip: "Tip: you can re-order or delete any flow once the board opens.",
    cards: 6,
    accent: false,
  },
  design: {
    title: "Generating designs",
    sub: "Applying your design language across 18 generated screens.",
    steps: ["Reading wireframes", "Layout candidates", "Type & colour", "Opening editor"],
    tip: "Tip: every screen keeps three alternate layouts you can swap in.",
    cards: 5,
    accent: true,
  },
};

/** The skeleton screens that deal themselves in as generation runs. */
function cardParts(i: number, accent: boolean) {
  const blue = BLUE;
  const soft = "rgb(232,237,255)";
  const g1 = "rgb(232,234,240)";
  const g2 = "rgb(242,243,246)";
  const dark = INK;
  const part = (w: string, h: number, c: string): CSSProperties => ({ width: w, height: h, borderRadius: h > 20 ? 5 : 3, background: c, flexShrink: 0 });
  const sets = [
    [part("60%", 7, accent ? dark : g1), part("100%", 34, accent ? soft : g2), part("100%", 5, g1), part("72%", 5, g2)],
    [part("46%", 7, g1), part("100%", 16, g2), part("100%", 16, g2), part("56%", 9, accent ? blue : g1)],
    [part("70%", 7, accent ? dark : g1), part("100%", 22, g2), part("100%", 5, g1), part("100%", 5, g2), part("40%", 9, accent ? blue : g1)],
    [part("52%", 7, g1), part("100%", 46, accent ? soft : g2), part("84%", 5, g1)],
    [part("64%", 7, accent ? dark : g1), part("100%", 12, g2), part("100%", 12, g2), part("100%", 12, g2)],
    [part("44%", 7, g1), part("100%", 28, g2), part("62%", 9, accent ? blue : g1)],
  ];
  return sets[i % sets.length];
}

/**
 * "Creatr is working": skeleton screens dealing in, a progress bar with a
 * sweep, the four stages ticking off, and a tip. It keeps its own clock so
 * only it re-renders while it runs.
 */
export function Overlay({ kind }: { kind: "wire" | "design" }) {
  const cfg = OVERLAYS[kind];
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const t0 = performance.now();
    const id = window.setInterval(() => {
      setPct(Math.min(99, ((performance.now() - t0) / WAIT[kind]) * 100));
    }, 60);
    return () => window.clearInterval(id);
  }, [kind]);

  const now = Math.min(3, Math.floor(pct / 25));
  const shown = Math.ceil((pct / 100) * cfg.cards);

  return (
    <div
      className="proto-fade"
      style={{ position: "absolute", inset: 0, zIndex: 40, background: "rgba(250,251,252,0.88)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div className="proto-pop" style={{ width: 700, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, background: "#fff", borderRadius: 100, padding: "7px 16px 7px 11px", boxShadow: "0 2px 12px rgba(16,24,40,0.07), inset 0 0 0 1px rgb(240,241,244)" }}>
          <span className="proto-glow" style={{ width: 7, height: 7, borderRadius: "50%", background: BLUE, flexShrink: 0 }} />
          <span style={{ fontSize: 12.5, fontWeight: 600, color: INK }}>Creatr is working</span>
          <span style={{ width: 1, height: 12, background: "rgb(233,235,240)" }} />
          <span style={{ fontSize: 12.5, fontWeight: 500, color: FAINT, fontVariantNumeric: "tabular-nums" }}>
            {Math.max(1, Math.ceil((100 - pct) / 28))}s left
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, height: 132 }}>
          {Array.from({ length: cfg.cards }, (_, i) => {
            const on = i < shown;
            return (
              <div
                key={i}
                style={{
                  width: 84,
                  height: 124,
                  borderRadius: 12,
                  background: "#fff",
                  boxShadow: "0 8px 22px rgba(16,24,40,0.08), inset 0 0 0 1px rgb(238,240,244)",
                  padding: 10,
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  flexShrink: 0,
                  transition: "opacity .5s ease, transform .5s cubic-bezier(.22,.61,.36,1)",
                  opacity: on ? 1 : 0,
                  transform: on ? "translateY(0) scale(1)" : "translateY(16px) scale(.94)",
                }}
              >
                {cardParts(i, cfg.accent).map((style, j) => (
                  <div key={j} style={style} />
                ))}
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: JAKARTA, fontSize: 24, fontWeight: 600, color: INK, letterSpacing: "-0.024em" }}>{cfg.title}</div>
          <div style={{ fontSize: 14, fontWeight: 500, color: MUT, marginTop: 6, lineHeight: 1.5 }}>{cfg.sub}</div>
        </div>

        <div style={{ width: 460, display: "flex", flexDirection: "column", gap: 13 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: INK }}>{cfg.steps[now]}</span>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: MUT, fontVariantNumeric: "tabular-nums" }}>{Math.round(pct)}%</span>
          </div>
          <div style={{ height: 6, borderRadius: 6, background: "rgb(237,239,243)", overflow: "hidden" }}>
            <div style={{ position: "relative", height: 6, borderRadius: 6, background: BLUE, overflow: "hidden", width: `${Math.max(2, pct)}%`, transition: "width .25s linear" }}>
              <div
                className="proto-sweep"
                style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0.5) 50%,rgba(255,255,255,0) 100%)" }}
              />
            </div>
          </div>
          {/* Wider than the bar, so the four stages sit on one line. */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, justifyContent: "center", margin: "3px -80px 0" }}>
            {cfg.steps.map((label, i) => {
              const done = i < now;
              const live = i === now;
              return (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    borderRadius: 100,
                    padding: "6px 12px 6px 7px",
                    transition: "background .3s ease, box-shadow .3s ease",
                    background: live ? "#fff" : "transparent",
                    boxShadow: live ? "0 2px 10px rgba(16,24,40,0.07), inset 0 0 0 1px rgb(240,241,244)" : "none",
                  }}
                >
                  <span
                    className={live ? "proto-glow" : undefined}
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: done ? BLUE : "#fff",
                      boxShadow: done ? "none" : live ? `inset 0 0 0 2px ${BLUE}` : "inset 0 0 0 1.5px rgb(228,231,238)",
                    }}
                  >
                    {done && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.8">
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                    )}
                  </span>
                  <span
                    style={{
                      fontSize: 12.5,
                      transition: "color .3s ease",
                      fontWeight: live ? 600 : 500,
                      color: done ? MUT : live ? INK : "rgb(203,208,219)",
                    }}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, fontWeight: 500, color: FAINT }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(203,208,219)" strokeWidth="1.7">
            <path d="M9 18h6" />
            <path d="M10 21h4" />
            <path d="M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3z" />
          </svg>
          {cfg.tip}
        </div>
      </div>
    </div>
  );
}
