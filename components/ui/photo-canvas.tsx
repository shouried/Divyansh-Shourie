"use client";

import { useRef, useState } from "react";
import { corners } from "@/content/profile";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * One plate on the canvas. If the file isn't in `public/about/` yet the plate
 * stays — an empty frame naming what it wants — so the layout is right before
 * the photographs are.
 */
function Plate({ index }: { index: number }) {
  const corner = corners[index];
  const [missing, setMissing] = useState(false);

  return (
    <figure
      data-plate
      style={{ left: `${corner.x}%`, top: `${corner.y}%` }}
      className={cn(
        "absolute w-[38vw] max-w-[13.5rem] min-w-[8.5rem] touch-none select-none",
        "cursor-grab active:cursor-grabbing",
      )}
    >
      <div className="bg-paper border-line rounded-[3px] border p-2 shadow-[0_18px_40px_-24px_rgb(20_20_18/0.55)]">
        <div
          className={cn(
            "bg-surface relative overflow-hidden",
            corner.tall ? "aspect-[3/4]" : "aspect-[4/3]",
          )}
        >
          {missing ? (
            <span className="border-line/80 text-muted absolute inset-1.5 flex items-center justify-center border border-dashed p-3 text-center font-mono text-[0.58rem] tracking-[0.1em] uppercase">
              {corner.hint}
            </span>
          ) : (
            // Plain <img>: the files are user-dropped and may not exist, and
            // next/image would need dimensions it can't know for a missing file.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={corner.src}
              alt={corner.caption ?? corner.hint}
              draggable={false}
              // The 404 lands before hydration, so the error event is gone by
              // the time React is listening: check the decoded size on mount
              // as well as handling a later failure.
              ref={(el) => {
                if (el?.complete && el.naturalWidth === 0) setMissing(true);
              }}
              onError={() => setMissing(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        {corner.caption && (
          <figcaption className="display-tight text-muted mt-2 px-0.5 text-[0.7rem] italic">
            {corner.caption}
          </figcaption>
        )}
      </div>
    </figure>
  );
}

/**
 * "Drag to see corners of my life." Plates scattered on a canvas, each one
 * throwable with a pointer. Works with mouse, pen and touch; the plates are
 * decorative, so nothing here is in the tab order.
 */
export function PhotoCanvas() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const plates = gsap.utils.toArray<HTMLElement>("[data-plate]", root);
      let top = 10;

      const cleanups = plates.map((plate) => {
        const pos = { x: 0, y: 0 };
        let id: number | null = null;
        let ox = 0;
        let oy = 0;

        const down = (e: PointerEvent) => {
          if (id !== null) return;
          id = e.pointerId;
          plate.setPointerCapture(id);
          plate.style.zIndex = `${++top}`;
          ox = e.clientX - pos.x;
          oy = e.clientY - pos.y;
          gsap.to(plate, { scale: 1.03, duration: 0.25, ease: "power3.out" });
        };
        const move = (e: PointerEvent) => {
          if (e.pointerId !== id) return;
          const box = root.getBoundingClientRect();
          const r = plate.getBoundingClientRect();
          pos.x = e.clientX - ox;
          pos.y = e.clientY - oy;
          // Keep a corner of every plate on the canvas.
          const maxX = box.width - (r.left - box.left - pos.x) - 40;
          const minX = -(r.left - box.left - pos.x) - r.width + 40;
          const maxY = box.height - (r.top - box.top - pos.y) - 40;
          const minY = -(r.top - box.top - pos.y) - r.height + 40;
          pos.x = Math.min(maxX, Math.max(minX, pos.x));
          pos.y = Math.min(maxY, Math.max(minY, pos.y));
          gsap.set(plate, { x: pos.x, y: pos.y });
        };
        const up = (e: PointerEvent) => {
          if (e.pointerId !== id) return;
          plate.releasePointerCapture(id);
          id = null;
          gsap.to(plate, { scale: 1, duration: 0.4, ease: "power3.out" });
        };

        plate.addEventListener("pointerdown", down);
        plate.addEventListener("pointermove", move);
        plate.addEventListener("pointerup", up);
        plate.addEventListener("pointercancel", up);
        return () => {
          plate.removeEventListener("pointerdown", down);
          plate.removeEventListener("pointermove", move);
          plate.removeEventListener("pointerup", up);
          plate.removeEventListener("pointercancel", up);
        };
      });

      // The resting scatter: each plate arrives with its own tilt.
      gsap.set(plates, { rotate: (i) => corners[i].rotate });

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: ref },
  );

  return (
    <div className="scheme-ink bg-bg relative overflow-hidden rounded-[1.5rem] p-5 sm:p-7">
      <p className="display-tight text-muted text-[0.9rem] italic">
        Drag to see corners of my life
      </p>
      <div
        ref={ref}
        data-cursor="Drag"
        aria-hidden="true"
        className="relative mt-4 h-[62vw] max-h-[30rem] min-h-[20rem] w-full"
      >
        {corners.map((corner, i) => (
          <Plate key={corner.src} index={i} />
        ))}
      </div>
    </div>
  );
}
