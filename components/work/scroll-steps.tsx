"use client";

import { useRef, useState } from "react";
import type { Shot } from "@/content/work";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";

type Step = {
  title: string;
  body: string;
  aside?: string;
  tag?: string;
  images?: Shot[];
};

/** A beat goes live once its marker rises past this share of the viewport. */
const LINE = 0.55;

/**
 * A phone around a screen capture: body, side buttons, the status bar and the
 * Dynamic Island, all sized in container units (`.iphone` in globals.css) so
 * it scales with the column. The capture fills the view under the status bar.
 */
function IPhone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("iphone", className)}>
      <div className="iphone__body">
        <span className="iphone__btn iphone__btn--action" aria-hidden="true" />
        <span className="iphone__btn iphone__btn--up" aria-hidden="true" />
        <span className="iphone__btn iphone__btn--down" aria-hidden="true" />
        <span className="iphone__btn iphone__btn--power" aria-hidden="true" />
        <div className="iphone__screen">
          <div className="iphone__status" aria-hidden="true">
            <span className="iphone__time">9:41</span>
            <span className="iphone__island" />
            <svg viewBox="0 0 66 12" className="iphone__icons">
              <rect x="0" y="8" width="3" height="4" rx="1" />
              <rect x="4.5" y="6" width="3" height="6" rx="1" />
              <rect x="9" y="3.5" width="3" height="8.5" rx="1" />
              <rect x="13.5" y="1" width="3" height="11" rx="1" />
              <path d="M29 3.2a10 10 0 0 1 13 0l-1.4 1.5a8 8 0 0 0-10.2 0zM31.3 5.8a6.6 6.6 0 0 1 8.4 0l-1.4 1.5a4.6 4.6 0 0 0-5.6 0zM33.6 8.4a3 3 0 0 1 3.8 0L35.5 10.5z" />
              <rect
                x="46"
                y="1"
                width="17"
                height="10"
                rx="2.6"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.4"
              />
              <rect x="47.7" y="2.7" width="13.6" height="6.6" rx="1.4" />
              <path d="M64.3 4.2v3.6a1.9 1.9 0 0 0 0-3.6z" fillOpacity="0.45" />
            </svg>
          </div>
          <div className="iphone__view">{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * A pinned screen beside a column of steps. Each step lights up as its copy
 * crosses the reading line and the screen crossfades to that step's image;
 * the step before it has already scrolled away by then. A step with several
 * images holds its copy on the line while the screen moves through them —
 * one beat per image, each marked by a spacer half a viewport further down.
 *
 * The stylesheet (`.steps` in globals.css) owns the layout: the base rules are
 * the no-JS, reduced-motion and narrow-screen version, a plain list with each
 * image under its own step. `shape` sets the screen's proportions; landscape
 * screens only pin once there is room for them beside the copy. Images are
 * plain `<img>` so a screen of any size can be dropped in.
 */
export function ScrollSteps({
  items,
  shape = "portrait",
}: {
  items: Step[];
  shape?: "portrait" | "landscape" | "phone";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Beats in reading order: at least one per step, one per image.
  const beats = items.flatMap((item, step) =>
    Array.from({ length: Math.max(1, item.images?.length ?? 0) }, () => step),
  );
  const shots = items.flatMap((item) => item.images ?? []);
  // The screen for each beat: the latest image at or before it.
  const shotAt: number[] = [];
  let seen = -1;
  items.forEach((item) => {
    const n = item.images?.length ?? 0;
    for (let j = 0; j < Math.max(1, n); j++) {
      if (j < n) seen++;
      shotAt.push(Math.max(0, seen));
    }
  });

  useGSAP(
    () => {
      if (motion.reduce || !ref.current) return;
      const marks = gsap.utils.toArray<HTMLElement>("[data-beat]", ref.current);
      let current = 0;
      const update = () => {
        const line = window.innerHeight * LINE;
        let next = 0;
        marks.forEach((el, i) => {
          // Beat spacers are hidden in the list layout; they mark nothing there.
          if (!el.getClientRects().length) return;
          if (el.getBoundingClientRect().top <= line) next = i;
        });
        if (next === current) return;
        current = next;
        setActive(next);
      };
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: update,
        onRefresh: update,
      });
    },
    { scope: ref },
  );

  const step = beats[active] ?? 0;
  const shown = shotAt[active] ?? 0;
  const last = pad(items.length - 1);
  const phone = shape === "phone";

  // Screens are denser than the column: the live one opens full size.
  const screen = (
    <a
      href={shots[shown]?.src}
      target="_blank"
      rel="noreferrer"
      data-cursor="Open"
      aria-label={`Open full size: ${shots[shown]?.alt ?? ""}`}
      className="absolute inset-0 rounded-[inherit]"
    >
      {shots.map((shot, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          draggable={false}
          className={cn(
            "steps__shot absolute inset-0 h-full w-full rounded-[inherit]",
            phone ? "object-cover object-top" : "object-contain",
            i === shown && "is-active",
          )}
        />
      ))}
    </a>
  );

  return (
    <div ref={ref} className={cn("steps mt-16 lg:mt-20", `steps--${shape}`)}>
      <div className="steps__media">
        <div
          data-inspect="box"
          data-inspect-name="screen"
          className={cn(
            "steps__screen relative",
            !phone && "border-ink/10 rounded-[1.25rem] border",
          )}
        >
          {/* The frame's name, above it as on the canvas: clear of the screen. */}
          <span
            data-inspect-ignore
            className="label bg-ink text-paper tnum absolute bottom-full left-5 rounded-t-md px-2.5 py-1.5 text-[0.6rem]"
          >
            {pad(step)} / {last}
          </span>
          {phone ? <IPhone>{screen}</IPhone> : screen}
        </div>
      </div>

      <ol className="steps__list">
        {items.map((item, i) => {
          const n = item.images?.length ?? 0;
          return (
            <li
              key={item.title}
              className={cn(
                "steps__step",
                n > 1 && "steps__step--beats",
                i === step && "is-active",
              )}
            >
              <div data-beat className="steps__copy">
                <span className="label tnum text-accent">
                  {pad(i)} <span className="text-fg/35">/ {last}</span>
                </span>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3
                    data-inspect="type"
                    data-inspect-name="h3 / step"
                    className="display-tight text-fg text-[clamp(1.35rem,2vw,1.85rem)] leading-tight"
                  >
                    {item.title}
                  </h3>
                  {item.tag && (
                    <span className="label border-line rounded-full border px-2.5 py-1 text-[0.6rem]">
                      {item.tag}
                    </span>
                  )}
                </div>
                <p className="text-fg/75 mt-3 leading-relaxed lg:text-[1.05rem]">
                  {item.body}
                </p>
                {item.aside && (
                  <p className="border-accent text-fg/70 mt-5 border-l-2 pl-5 text-[0.95rem] leading-relaxed">
                    {item.aside}
                  </p>
                )}
              </div>
              {Array.from({ length: Math.max(0, n - 1) }, (_, j) => (
                <div key={j} data-beat aria-hidden="true" className="steps__beat" />
              ))}
              {item.images?.map((image) => {
                const img = (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                );
                return phone ? (
                  <figure key={image.src} className="steps__inline mt-8">
                    <IPhone>{img}</IPhone>
                  </figure>
                ) : (
                  <figure
                    key={image.src}
                    className="steps__inline border-ink/10 mt-6 overflow-hidden rounded-[1rem] border"
                  >
                    {img}
                  </figure>
                );
              })}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
