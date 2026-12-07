"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { motion, damp } from "@/lib/motion";

type Rect = { x: number; y: number; w: number; h: number } | null;

/**
 * The canvas behind the hero: a grid of dots that lean away from the pointer
 * and turn cobalt inside a selection. Module-level `select()` lets the hero
 * intro paint the dots under the frame as it is dragged out.
 */
let selection: Rect = null;
let selectionStrength = 0;

export const dotField = {
  select(rect: Rect) {
    selection = rect;
  },
};

const PAPER_DOT = [200, 194, 180];
const ACCENT = [36, 64, 255];

export function DotField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce =
      motion.reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let gap = 28;
    let cols = 0;
    let rows = 0;
    let ox = 0;
    let oy = 0;
    let px = -9999;
    let py = -9999;
    let sx = -9999;
    let sy = -9999;
    let lastMove = 0;
    let visible = true;
    let dirty = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = w < 720 ? 24 : 28;
      cols = Math.ceil(w / gap) + 1;
      rows = Math.ceil(h / gap) + 1;
      ox = (w - (cols - 1) * gap) / 2;
      oy = (h - (rows - 1) * gap) / 2;
      dirty = true;
    };

    const draw = (dt: number) => {
      sx = damp(sx, px, 9, dt);
      sy = damp(sy, py, 9, dt);
      selectionStrength = damp(selectionStrength, selection ? 1 : 0, 6, dt);

      ctx.clearRect(0, 0, w, h);
      const R = 170;
      const sel = selection;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x0 = ox + i * gap;
          const y0 = oy + j * gap;
          let x = x0;
          let y = y0;
          let t = 0;
          if (!reduce) {
            const dx = x0 - sx;
            const dy = y0 - sy;
            const d = Math.hypot(dx, dy);
            if (d < R) {
              t = 1 - d / R;
              const push = t * t * 11;
              x += (dx / (d || 1)) * push;
              y += (dy / (d || 1)) * push;
            }
          }
          let s = 0;
          if (
            sel &&
            x0 >= sel.x &&
            x0 <= sel.x + sel.w &&
            y0 >= sel.y &&
            y0 <= sel.y + sel.h
          ) {
            s = selectionStrength;
          }
          const k = Math.max(t * 0.85, s);
          const r = Math.round(PAPER_DOT[0] + (ACCENT[0] - PAPER_DOT[0]) * k);
          const g = Math.round(PAPER_DOT[1] + (ACCENT[1] - PAPER_DOT[1]) * k);
          const b = Math.round(PAPER_DOT[2] + (ACCENT[2] - PAPER_DOT[2]) * k);
          const rad = 1.15 + k * 0.9;
          ctx.fillStyle = `rgb(${r} ${g} ${b})`;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (_t: number, deltaMs: number) => {
      if (!visible || document.hidden) return;
      const dt = Math.min(deltaMs / 1000, 0.1);
      const hot =
        performance.now() - lastMove < 1400 || !!selection || selectionStrength > 0.01;
      if (!hot && !dirty) return;
      dirty = false;
      draw(dt);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      lastMove = performance.now();
    };
    const onLeave = () => {
      px = -9999;
      py = -9999;
      lastMove = performance.now();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) dirty = true;
    });
    io.observe(canvas);

    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerout", (e) => {
        if (!e.relatedTarget) onLeave();
      });
      window.addEventListener("blur", onLeave);
    }
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      selection = null;
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
