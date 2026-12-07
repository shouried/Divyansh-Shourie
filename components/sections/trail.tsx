"use client";

import { useRef, type CSSProperties } from "react";
import { trail } from "@/content/profile";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";
import { pad } from "@/lib/utils";
import { SectionHead } from "@/components/layout/section-head";

type Pt = { x: number; y: number };

/** A smooth path through every point, Catmull-Rom converted to cubic Béziers. */
function spline(pts: Pt[]) {
  if (pts.length < 2) return "";
  const p = [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [p0, p1, p2, p3] = [p[i - 1], p[i], p[i + 1], p[i + 2]];
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x.toFixed(1)} ${c1.y.toFixed(1)}, ${c2.x.toFixed(1)} ${c2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

/** Horizontal run from one stop to the next, as a share of the stage width. */
const SEGMENT = 0.72;
/** Narrow screens keep a lazy curve rather than a tight wiggle. */
const MIN_SEGMENT = 560;
/** Crest height as a share of the stage height; the copy sits in the middle. */
const AMPLITUDE = 0.36;
/** Scroll spent walking from one stop to the next, in stage heights. */
const SCROLL_PER_STOP = 0.8;
/** Scroll spent resting on the last stop before the frame lets go. */
const HOLD = 0.5;

const COUNT = trail.length;
/** Track height in stage heights: the pinned viewport, the walk, the hold. */
const TRACK = 1 + (COUNT - 1) * SCROLL_PER_STOP + HOLD;

/**
 * Frame 04: the route, in one pinned viewport, walked oldest stop first.
 *
 * The line is a sine drawn once, wider than the page: every stop sits on a
 * crest or a trough. The stage sticks while you scroll and the route slides
 * left under a lit node that never leaves the centre, so the node rides over
 * the copy on the crests and under it on the troughs. Each stop's copy
 * crossfades in place as the node crosses the midline between two stops.
 * Without JS, or under reduced motion, the same markup is a plain list.
 */
export function Trail() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const nodeRef = useRef<SVGSVGElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      const route = routeRef.current;
      const path = pathRef.current;
      const glow = glowRef.current;
      const node = nodeRef.current;
      if (!track || !stage || !route || !path || !glow || !node) return;
      // The stylesheet already lays the stops out as a list; nothing to walk.
      if (motion.reduce) return;

      const stops = Array.from(stage.querySelectorAll<HTMLElement>("[data-stop]"));
      let W = 0;
      let H = 0;
      let seg = 0;
      let amp = 0;
      let total = 0;

      /** Stop 0 is a crest; each stop after alternates. */
      const yAt = (x: number) => H / 2 - amp * Math.cos((Math.PI * x) / seg);

      const draw = () => {
        const r = stage.getBoundingClientRect();
        W = r.width;
        H = r.height;
        seg = Math.max(MIN_SEGMENT, W * SEGMENT);
        amp = H * AMPLITUDE;
        total = seg * (COUNT - 1);

        const N = 32 * (COUNT - 1);
        const pts: Pt[] = [];
        for (let i = 0; i <= N; i++) {
          const x = (total * i) / N;
          pts.push({ x, y: yAt(x) });
        }
        route.setAttribute("viewBox", `0 0 ${total} ${H}`);
        route.setAttribute("width", `${total}`);
        route.setAttribute("height", `${H}`);
        const d = spline(pts);
        path.setAttribute("d", d);
        glow.setAttribute("d", d);
      };

      let current = -1;
      /** Scroll slides the route; the node only rises and falls. */
      const apply = (progress: number) => {
        const x = total * Math.min(1, Math.max(0, progress));
        route.style.transform = `translate3d(${W / 2 - x}px, 0, 0)`;
        node.style.transform = `translate3d(0, ${yAt(x)}px, 0)`;

        const i = Math.min(COUNT - 1, Math.max(0, Math.round(x / seg)));
        if (i === current) return;
        current = i;
        stops.forEach((el, k) => {
          el.classList.toggle("is-active", k === i);
          el.classList.toggle("is-past", k < i);
        });
        if (countRef.current) countRef.current.textContent = pad(i);
      };

      draw();
      const st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: () =>
          `+=${(COUNT - 1) * SCROLL_PER_STOP * stage.getBoundingClientRect().height}`,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          draw();
          apply(self.progress);
        },
        onUpdate: (self) => apply(self.progress),
      });
      apply(st.progress);

      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      ro.observe(stage);

      return () => {
        ro.disconnect();
        st.kill();
      };
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-frame="trail"
      data-frame-label="Trail"
      id="trail"
      className="relative py-20 lg:py-28"
    >
      <div className="gutter">
        <SectionHead
          index={3}
          label="Trail"
          title="The route so far, in the order it happened."
          lede="A luggage platform that made a Forbes list, a community of 10,000 students, then five design roles that end at leading UX on a live product."
        />
      </div>

      {/* The track is the scroll distance; the stage sticks inside it. */}
      <div
        ref={trackRef}
        className="trail__track mt-14 lg:mt-24"
        style={{ "--trail-track": TRACK } as CSSProperties}
      >
        <div ref={stageRef} className="trail__stage relative grid place-items-center">
          <svg
            ref={routeRef}
            aria-hidden="true"
            className="trail__route pointer-events-none absolute top-0 left-0 overflow-visible will-change-transform"
          >
            <path
              ref={glowRef}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.12"
              className="blur-[8px]"
            />
            <path
              ref={pathRef}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>

          {/* The lit node: fixed to the centre column, moved only in y. */}
          <svg
            ref={nodeRef}
            aria-hidden="true"
            width="40"
            height="40"
            viewBox="-20 -20 40 40"
            className="trail__node pointer-events-none absolute top-0 left-1/2 -mt-5 -ml-5 overflow-visible will-change-transform"
          >
            <circle r="14" fill="var(--accent)" opacity="0.1" />
            <circle r="4" fill="var(--accent)" />
            <circle r="1.4" fill="var(--bg)" />
          </svg>

          <div className="trail__stops gutter w-full max-w-[36rem] lg:px-0">
            {trail.map((stop) => (
              <article
                key={`${stop.org}-${stop.years}`}
                data-stop
                className="trail__stop"
              >
                <p className="label tnum text-accent">{stop.years}</p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3
                    data-inspect="type"
                    data-inspect-name="h3 / org"
                    className="display text-fg text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.02]"
                  >
                    {stop.org}
                  </h3>
                  {stop.kind && (
                    <span className="label border-line rounded-full border px-2.5 py-1 text-[0.6rem]">
                      {stop.kind}
                    </span>
                  )}
                </div>
                <p className="label text-fg/70 mt-3">{stop.role}</p>
                <p className="text-muted mt-4 max-w-md leading-relaxed">{stop.note}</p>
                {stop.href && (
                  <a
                    href={stop.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="Visit"
                    className="label text-fg/80 hover:text-accent mt-5 inline-flex items-center gap-2 transition-colors"
                  >
                    Visit <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>

          {/* Where you are on the route. */}
          <p
            aria-hidden="true"
            data-inspect-ignore
            className="trail__count label tnum text-fg/50 absolute right-[var(--gutter)] bottom-8"
          >
            <span ref={countRef} className="text-fg">
              01
            </span>{" "}
            / {pad(COUNT - 1)}
          </p>
        </div>
      </div>
    </section>
  );
}
