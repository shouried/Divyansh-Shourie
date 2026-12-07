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

  return (
    <div ref={ref} className={cn("steps mt-16 lg:mt-20", `steps--${shape}`)}>
      <div className="steps__media">
        <div
          data-inspect="box"
          data-inspect-name="screen"
          className="steps__screen border-ink/10 relative rounded-[1.25rem] border"
        >
          {/* The frame's name, above it as on the canvas: clear of the screen. */}
          <span
            data-inspect-ignore
            className="label bg-ink text-paper tnum absolute bottom-full left-5 rounded-t-md px-2.5 py-1.5 text-[0.6rem]"
          >
            {pad(step)} / {last}
          </span>
          {/* Screens are denser than the column: the live one opens full size. */}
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
                  "steps__shot absolute inset-0 h-full w-full rounded-[inherit] object-contain",
                  i === shown && "is-active",
                )}
              />
            ))}
          </a>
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
              {item.images?.map((image) => (
                <figure
                  key={image.src}
                  className="steps__inline border-ink/10 mt-6 overflow-hidden rounded-[1rem] border"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </figure>
              ))}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
