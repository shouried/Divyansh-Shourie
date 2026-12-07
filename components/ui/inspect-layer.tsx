"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { setInspect, useInspect } from "@/lib/motion";

type Tracked = {
  el: HTMLElement;
  kind: "type" | "box";
  name: string;
  /** Built on first intersection, not up front. */
  box: HTMLDivElement | null;
  size: HTMLSpanElement | null;
  w: number;
  h: number;
};

const FAMILY: Record<string, string> = {
  "Bricolage Grotesque": "Bricolage",
  Geist: "Geist",
  "Geist Mono": "Geist Mono",
};

function familyName(raw: string) {
  const first = raw.split(",")[0].replace(/['"]/g, "").trim();
  for (const key of Object.keys(FAMILY)) if (first.includes(key)) return FAMILY[key];
  return first.replace(/^__/, "").replace(/_[0-9a-f]+$/i, "");
}

function typeSpec(el: HTMLElement) {
  const cs = getComputedStyle(el);
  const size = Math.round(parseFloat(cs.fontSize));
  const lh = cs.lineHeight === "normal" ? "auto" : Math.round(parseFloat(cs.lineHeight));
  const ls =
    cs.letterSpacing === "normal"
      ? ""
      : ` · ${(parseFloat(cs.letterSpacing) / size).toFixed(2)}em`;
  return `${familyName(cs.fontFamily)} ${size}/${lh} · ${cs.fontWeight}${ls}`;
}

/**
 * What the mode outlines when nothing has opted in: every heading, every
 * paragraph, every control, every frame, every plate. The explicit
 * `[data-inspect]` elements keep their hand-written names on top of this.
 */
const AUTO =
  "h1, h2, h3, h4, p, li > a[href], nav a[href], button, figure, img, blockquote, dl, [data-frame], [data-inspect]";

/** Things the mode should never measure: its own chrome, and the cursors. */
const SKIP =
  ".inspect-layer, .insp-hud, .grain, .cursor, .cursor-tag, .ghost, [data-inspect-ignore]";

function labelFor(el: HTMLElement) {
  if (el.dataset.inspectName) return el.dataset.inspectName;
  if (el.dataset.frame)
    return `frame / ${el.dataset.frameLabel ?? el.dataset.frame}`.toLowerCase();
  const tag = el.tagName.toLowerCase();
  if (tag === "img") return `img / ${(el as HTMLImageElement).alt.slice(0, 22)}`;
  const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  if (!text) return tag;
  return `${tag} / ${text.length > 26 ? `${text.slice(0, 26)}…` : text}`.toLowerCase();
}

/** Text-bearing elements get a type spec; everything else is just a box. */
function kindFor(el: HTMLElement): "type" | "box" {
  if (el.dataset.inspect === "type") return "type";
  if (el.dataset.inspect === "box") return "box";
  return /^(h1|h2|h3|h4|p|a|button|blockquote|cite)$/.test(el.tagName.toLowerCase())
    ? "type"
    : "box";
}

/**
 * Inspect mode: the site measured against itself. Everything on the page that
 * carries meaning gets a live redline box with its real size; text shows the
 * computed type spec; a 12-column grid sits over the page; a HUD lists the
 * tokens.
 *
 * Boxes are plain DOM nodes built on first intersection and positioned from
 * one ticker over only the elements currently on screen, so outlining the
 * whole page costs about as much as outlining a handful of it — and toggling
 * the mode costs nothing the rest of the time.
 */
export function InspectLayer() {
  const on = useInspect();
  const layerRef = useRef<HTMLDivElement>(null);
  const [tokens, setTokens] = useState<{ name: string; value: string }[]>([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!on) return;
    const layer = layerRef.current;
    if (!layer) return;

    const cs = getComputedStyle(document.documentElement);
    setTokens(
      ["paper", "paper-2", "ink", "accent", "redline", "line"].map((name) => ({
        name,
        value: cs.getPropertyValue(`--${name}`).trim(),
      })),
    );

    const host = document.createElement("div");
    host.style.position = "absolute";
    host.style.inset = "0";
    layer.appendChild(host);

    const seen = new Set<HTMLElement>();
    const tracked: Tracked[] = [];
    for (const el of Array.from(document.querySelectorAll<HTMLElement>(AUTO))) {
      if (seen.has(el) || el.closest(SKIP)) continue;
      const r = el.getBoundingClientRect();
      // Empty wrappers and collapsed elements have nothing to measure.
      if (r.width < 8 || r.height < 6) continue;
      seen.add(el);
      tracked.push({
        el,
        kind: kindFor(el),
        name: labelFor(el),
        box: null,
        size: null,
        w: -1,
        h: -1,
      });
    }
    setCount(tracked.length);

    const build = (t: Tracked) => {
      const box = document.createElement("div");
      box.className = "insp-box";
      box.innerHTML =
        '<span class="handle handle-tl"></span><span class="handle handle-tr"></span><span class="handle handle-bl"></span><span class="handle handle-br"></span>';
      const tag = document.createElement("span");
      tag.className = "insp-tag";
      tag.textContent = t.name;
      box.appendChild(tag);
      if (t.kind === "type") {
        const spec = document.createElement("span");
        spec.className = "insp-spec";
        spec.textContent = typeSpec(t.el);
        box.appendChild(spec);
      }
      const size = document.createElement("span");
      size.className = "insp-size";
      box.appendChild(size);
      host.appendChild(box);
      t.box = box;
      t.size = size;
    };

    // Only what is on screen is measured each frame.
    const visible = new Set<Tracked>();
    const byEl = new Map<HTMLElement, Tracked>(tracked.map((t) => [t.el, t]));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const t = byEl.get(entry.target as HTMLElement);
          if (!t) continue;
          if (entry.isIntersecting) {
            if (!t.box) build(t);
            if (t.box) t.box.style.display = "";
            visible.add(t);
          } else {
            visible.delete(t);
            if (t.box) t.box.style.display = "none";
          }
        }
      },
      { rootMargin: "120px 0px" },
    );
    for (const t of tracked) io.observe(t.el);

    const tick = () => {
      for (const t of visible) {
        if (!t.box || !t.size) continue;
        const r = t.el.getBoundingClientRect();
        // Collapsed, or hidden in place (the trail's off-stops).
        if (
          r.width === 0 ||
          t.el.checkVisibility?.({ visibilityProperty: true, checkVisibilityCSS: true }) ===
            false
        ) {
          t.box.style.display = "none";
          continue;
        }
        const w = Math.round(r.width);
        const h = Math.round(r.height);
        if (w !== t.w || h !== t.h) {
          t.w = w;
          t.h = h;
          t.box.style.width = `${w}px`;
          t.box.style.height = `${h}px`;
          t.size.textContent = `${w} × ${h}`;
        }
        t.box.style.transform = `translate(${r.left}px, ${r.top}px)`;
      }
    };
    tick();
    gsap.ticker.add(tick);

    // The smallest box under the pointer gets its labels; the rest stay quiet.
    let hot: Tracked | null = null;
    const onMove = (e: PointerEvent) => {
      let best: Tracked | null = null;
      let bestArea = Infinity;
      for (const t of visible) {
        const r = t.el.getBoundingClientRect();
        if (
          e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom
        ) {
          const area = r.width * r.height;
          if (area < bestArea) {
            bestArea = area;
            best = t;
          }
        }
      }
      if (best !== hot) {
        hot?.box?.classList.remove("is-hot");
        best?.box?.classList.add("is-hot");
        hot = best;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      host.remove();
    };
  }, [on]);

  return (
    <div ref={layerRef} className="inspect-layer" aria-hidden={!on}>
      <div className="inspect-grid" />
      <style>{`
        .insp-box .insp-tag,.insp-box .insp-spec,.insp-box .insp-size{opacity:0;transition:opacity .2s ease}
        .insp-box.is-hot{border-width:1.5px;z-index:2;background:rgb(255 59 92 / .04)}
        .insp-box.is-hot .insp-tag,.insp-box.is-hot .insp-spec,.insp-box.is-hot .insp-size{opacity:1}
      `}</style>
      {on && (
        <aside className="insp-hud" aria-label="Inspect panel">
          <div className="flex items-center justify-between gap-4">
            <span className="text-redline font-mono text-[0.62rem] tracking-[0.16em] uppercase">
              Inspect · on
            </span>
            <button
              type="button"
              onClick={() => setInspect(false)}
              className="font-mono text-[0.62rem] tracking-[0.12em] uppercase underline underline-offset-4"
            >
              Esc to exit
            </button>
          </div>
          <p className="text-ink/80 mt-3 text-[0.8rem] leading-snug">
            <span className="tnum">{count}</span> elements on this page are measured
            live from the DOM. Hover anything outlined to read its size and type spec.
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {tokens.map((t) => (
              <li key={t.name} className="flex items-center gap-2">
                <span
                  className="border-ink/20 h-3.5 w-3.5 shrink-0 border"
                  style={{ background: t.value }}
                />
                <span className="font-mono text-[0.62rem] tracking-[0.08em]">
                  --{t.name}
                  <span className="text-ink/50 ml-1">{t.value}</span>
                </span>
              </li>
            ))}
          </ul>
          <dl className="border-ink/10 mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t pt-3 font-mono text-[0.62rem] tracking-[0.08em]">
            <dt className="text-ink/50">Display</dt>
            <dd>Bricolage Grotesque · opsz 96 · wdth 88</dd>
            <dt className="text-ink/50">Text</dt>
            <dd>Geist</dd>
            <dt className="text-ink/50">Label</dt>
            <dd>Geist Mono · 11 · 0.16em</dd>
            <dt className="text-ink/50">Grid</dt>
            <dd>12 col · 20 gap · gutter clamp(20, 5vw, 72)</dd>
          </dl>
        </aside>
      )}
    </div>
  );
}
