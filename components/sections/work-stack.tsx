"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { projects, type Project } from "@/content/work";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";
import { pad } from "@/lib/utils";
import { SectionHead } from "@/components/layout/section-head";
import { ArrowIcon } from "@/components/ui/button";
import { Demo } from "@/components/demos";
import { ghost } from "@/components/ui/ghost-cursor";

/** The pitch, with the numbers set in the display face. */
function Pitch({ parts }: { parts: Project["pitch"] }) {
  return (
    <p className="text-ink/85 mt-5 max-w-xl text-[1.05rem] leading-relaxed lg:text-[1.2rem]">
      {parts.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <strong key={i} className="display-tight text-ink font-medium">
            {part.b}
          </strong>
        ),
      )}
    </p>
  );
}

function WorkCard({ project, index }: { project: Project; index: number }) {
  const total = projects.length;
  return (
    // Sticks under the header, unless the card is taller than the space left
    // there: then it sticks with its bottom (and the CTA) on screen instead,
    // so the next card never covers the CTA before it has been seen.
    <li
      data-stack-card
      className="lg:sticky lg:top-[min(calc(var(--header-h)_+_1.25rem),calc(100svh_-_var(--card-h,0px)_-_1.25rem))]"
      style={{ "--tint": project.tint } as CSSProperties}
    >
      <article
        data-stack-inner
        data-inspect="box"
        data-inspect-name={`frame / ${project.title}`}
        className="text-ink border-ink/12 relative isolate overflow-hidden rounded-[1.5rem] border bg-[var(--tint)]"
      >
        {/* The whole card opens the case study; the CTA below is the visible
            affordance, this is the target you actually hit. */}
        <Link
          href={`/work/${project.slug}`}
          data-cursor="Open ↗"
          aria-label={`Open the ${project.title} case study`}
          className="absolute inset-0 z-20 rounded-[1.5rem]"
          tabIndex={-1}
          aria-hidden="true"
        />

        {/* Meta rail across the top. */}
        <div className="border-ink/12 relative z-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-b px-6 py-4 sm:px-8 lg:px-10">
          <span className="label text-ink tnum">
            {pad(index)} <span className="text-ink/35">/</span> {pad(total - 1)}
          </span>
          <span className="label text-ink/60 tnum">{project.year}</span>
          <span className="label text-ink/60 hidden sm:inline">{project.role}</span>
          <span
            data-stack-note={index === 0 ? "" : undefined}
            className="border-ink/35 text-ink label ml-auto rounded-full border px-3 py-1.5"
          >
            {project.badge}
          </span>
        </div>

        <div className="relative grid gap-10 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          <div className="flex min-w-0 flex-col lg:col-span-6">
            <h3 className="display text-ink text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.9]">
              {project.title}
            </h3>

            <Pitch parts={project.pitch} />

            <dl className="border-ink/15 divide-ink/15 mt-7 grid grid-cols-3 divide-x border-y">
              {project.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={i === 0 ? "py-4 pr-3 sm:pr-4" : "px-3 py-4 sm:px-4"}
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="display-tight tnum text-ink block text-[clamp(1.5rem,7vw,2rem)] leading-none sm:text-[clamp(2rem,3.4vw,2.9rem)]">
                      {stat.value}
                    </span>
                    <span className="text-ink/65 mt-2.5 block text-[0.8rem] leading-snug">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <blockquote className="border-accent mt-7 border-l-2 pl-5">
              <p className="display-tight text-ink text-[1.35rem] leading-snug italic lg:text-[1.6rem]">
                &ldquo;{project.quote.text}&rdquo;
              </p>
              <cite className="label text-ink/55 mt-2.5 block not-italic">
                {project.quote.cite}
              </cite>
            </blockquote>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.chips.map((chip) => (
                <li
                  key={chip}
                  className="border-ink/25 text-ink/80 rounded-full border px-3.5 py-2 font-mono text-[0.7rem] tracking-[0.12em] uppercase"
                >
                  {chip}
                </li>
              ))}
            </ul>

            <Link
              href={`/work/${project.slug}`}
              data-cursor="Open ↗"
              className="group/open label border-ink bg-ink text-paper hover:bg-accent hover:border-accent relative z-30 mt-8 inline-flex w-fit items-center gap-4 rounded-full border px-7 py-4.5 text-[0.85rem] tracking-[0.12em] transition-colors duration-500"
            >
              Read the case study
              <ArrowIcon className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/open:translate-x-1" />
            </Link>
          </div>

          <div className="relative flex min-w-0 items-center lg:col-span-6">
            {/* Above the card link so the demos stay operable. */}
            <div className="border-ink/10 bg-paper/70 relative z-30 w-full rounded-xl border p-3 shadow-[0_30px_80px_-40px_rgb(0_0_0_/_0.35)] backdrop-blur-sm sm:p-4">
              <div className="label text-ink/55 mb-3 flex items-center justify-between">
                <span>Demo · {project.title}</span>
                <span className="hidden sm:inline">rebuilt, interactive</span>
              </div>
              <Demo id={project.demo} mini />
            </div>
          </div>
        </div>
      </article>
    </li>
  );
}

/**
 * Frame 03: three frames in a sticky stack. Each one recedes a little as the
 * next arrives, so the work reads as layers being placed on the canvas, but
 * only a little: the card underneath has to stay readable and its CTA
 * reachable right up to the handover. Stacks vertically below lg.
 */
export function WorkStack() {
  const ref = useRef<HTMLElement>(null);

  // Each card's height feeds its sticky offset (see WorkCard).
  useEffect(() => {
    const cards = ref.current?.querySelectorAll<HTMLElement>("[data-stack-card]");
    if (!cards) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const inner = entry.target as HTMLElement;
        inner
          .closest<HTMLElement>("[data-stack-card]")
          ?.style.setProperty("--card-h", `${inner.offsetHeight}px`);
      }
    });
    cards.forEach((card) => {
      const inner = card.querySelector("[data-stack-inner]");
      if (inner) ro.observe(inner);
    });
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      if (motion.reduce) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        const tweens = cards.map((card, i) => {
          const next = cards[i + 1];
          const inner = card.querySelector<HTMLElement>("[data-stack-inner]");
          if (!next || !inner) return null;
          return gsap.to(inner, {
            scale: 0.975,
            y: -8,
            opacity: 0.72,
            ease: "none",
            transformOrigin: "center top",
            scrollTrigger: {
              trigger: next,
              // Starts only once the next card is genuinely arriving, and the
              // card below is still legible when it does.
              start: "top bottom-=4%",
              end: "top top+=140",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
        return () => tweens.forEach((t) => t?.scrollTrigger?.kill());
      });

      // A single pointed remark, parked on the badge where there is room for
      // the comment to open without covering the card.
      const note = ref.current?.querySelector<HTMLElement>("[data-stack-note]");
      let trigger: ScrollTrigger | undefined;
      if (note && ghost.available()) {
        trigger = ScrollTrigger.create({
          trigger: note,
          start: "top 60%",
          once: true,
          onEnter: () => {
            const { x, y } = ghost.at(note, 0.5, 1, 0, 6);
            ghost.set(x + 70, y - 40);
            ghost.show({ duration: 0.3 });
            ghost.to(x, y, {
              duration: 0.9,
              onComplete: () =>
                ghost.comment(
                  "The seed closed six weeks after launch, with the product as the centrepiece.",
                ),
            });
            gsap.delayedCall(5.4, () => ghost.hide({ duration: 0.5 }));
          },
        });
      }

      return () => {
        mm.revert();
        trigger?.kill();
      };
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-frame="work"
      data-frame-label="Work"
      id="work"
      className="relative py-20 lg:py-28"
    >
      <div className="gutter">
        <SectionHead
          index={2}
          label="Work"
          title="Three products, written as the decisions that made them."
          lede="Each case study is the calls that were made, including the ones that were killed. The product moments are rebuilt as small working interfaces. Try them."
        />
      </div>

      <ol className="gutter mt-16 space-y-6 lg:mt-24 lg:space-y-[5vh]">
        {projects.map((project, i) => (
          <WorkCard key={project.slug} project={project} index={i} />
        ))}
      </ol>
    </section>
  );
}
