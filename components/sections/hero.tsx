"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";
import { useScrollTo } from "@/lib/scroll";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { Frame } from "@/components/ui/frame";
import { DotField, dotField } from "@/components/ui/dot-field";
import { ghost } from "@/components/ui/ghost-cursor";

/**
 * Frame 01. Owns the intro: the ghost cursor drags a selection over the
 * headline block, the selection snaps into a labelled frame, the statement
 * rises through line masks, then copy, CTAs and chrome. On a return visit, on
 * touch and under reduced motion the frame is simply there.
 *
 * The name is not here — it lives in the header as a selected layer. This
 * frame says what he does, on a canvas of dots.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      motion.introClaimed = true;

      const finish = () => {
        document.documentElement.classList.add("intro-done");
        motion.visited = true;
      };
      // Not gsap.utils.toArray: inside a scoped context that would only search the hero.
      const chrome = Array.from(
        document.querySelectorAll<HTMLElement>("[data-intro]"),
      ).filter((el) => !root.contains(el));
      const copy = gsap.utils.toArray<HTMLElement>(
        "[data-intro]:not([data-hero-name])",
        root,
      );
      const name = root.querySelector<HTMLElement>("[data-hero-name]");
      const block = root.querySelector<HTMLElement>("[data-hero-block]");
      const frame = root.querySelector<HTMLElement>("[data-hero-frame]");
      const cta = root.querySelector<HTMLElement>("[data-hero-cta]");

      if (motion.reduce || !name || !block || !frame) {
        gsap.set("[data-intro]", { opacity: 1 });
        finish();
        return () => {
          motion.introClaimed = false;
        };
      }

      const quick = motion.visited || motion.coarse || !ghost.available();
      const split = SplitText.create(name, {
        type: "lines,words,chars",
        mask: "lines",
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
      });
      const handles = frame.querySelectorAll<HTMLElement>(".handle");
      const tab = frame.querySelector<HTMLElement>(".frame-tab");

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      let at = 0.1;

      if (!quick) {
        const r = block.getBoundingClientRect();
        const sr = root.getBoundingClientRect();
        gsap.set(frame, { clipPath: "inset(0 100% 100% 0)" });
        gsap.set(handles, { scale: 0 });
        if (tab) gsap.set(tab, { opacity: 0, y: 6 });
        ghost.set(r.left - 28, r.top - 36);

        const p = { v: 0 };
        tl.add(ghost.show({ duration: 0.3 }), 0.15)
          .add(ghost.to(r.left, r.top, { duration: 0.5 }), 0.2)
          .to(
            p,
            {
              v: 1,
              duration: 1.05,
              ease: "power3.inOut",
              onUpdate: () => {
                const w = r.width * p.v;
                const h = r.height * p.v;
                frame.style.clipPath = `inset(0 ${(1 - p.v) * 100}% ${(1 - p.v) * 100}% 0)`;
                ghost.set(r.left + w, r.top + h);
                dotField.select({ x: r.left - sr.left, y: r.top - sr.top, w, h });
              },
              // The tab sits outside the box, so the clip has to go once drawn.
              onComplete: () => {
                frame.style.clipPath = "";
              },
            },
            0.7,
          )
          .to(handles, { scale: 1, duration: 0.45, stagger: 0.04 }, 1.7)
          .to(tab ?? {}, { opacity: 1, y: 0, duration: 0.45 }, 1.78)
          .call(() => dotField.select(null), [], 2.7);
        at = 1.85;
      }

      tl.set(name, { opacity: 1 }, at)
        .from(
          split.chars,
          {
            yPercent: 112,
            rotate: 4,
            transformOrigin: "0% 100%",
            duration: 1.35,
            stagger: { each: 0.028, from: "start" },
          },
          at,
        )
        .fromTo(
          copy,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 },
          at + 0.5,
        )
        .fromTo(
          chrome,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.08 },
          at + 0.8,
        );

      if (!quick && cta) {
        tl.call(
          () => {
            const { x, y } = ghost.at(cta, 0.62, 0.55, 0, 4);
            ghost.to(x, y, { duration: 1.0 });
          },
          [],
          at + 0.95,
        )
          .call(() => cta.classList.add("is-ghost-hover"), [], at + 1.85)
          .call(
            () => {
              cta.classList.remove("is-ghost-hover");
              ghost.hide({ duration: 0.5 });
            },
            [],
            at + 2.7,
          );
      }

      tl.call(finish);

      return () => {
        split.revert();
        motion.introClaimed = false;
        dotField.select(null);
        ghost.hide({ duration: 0 });
      };
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-frame="hero"
      data-frame-label="Hero"
      id="hero"
      className="gutter relative flex min-h-svh flex-col justify-end overflow-hidden pt-[calc(var(--header-h)+2rem)] pb-[7vh]"
    >
      <DotField className="absolute inset-0 h-full w-full" />

      <div className="relative z-10">
        <div
          data-hero-block
          className="relative -mx-3 inline-block max-w-full px-3 py-3"
        >
          <Frame label="Hero" data-hero-frame="" />

          <p data-intro className="label text-fg/85 flex items-center gap-3 text-[0.8rem]">
            <span className="bg-accent h-px w-10" aria-hidden="true" />
            {site.role}
            <span className="hidden sm:inline"> · {site.location}</span>
          </p>

          <h1
            data-intro
            data-hero-name
            data-inspect="type"
            data-inspect-name="h1 / statement"
            className="display text-fg mt-5 max-w-[14ch] text-[clamp(3.2rem,9.4vw,10rem)] leading-[0.92]"
          >
            {site.headline.lead} <span className="hl">{site.headline.accent}</span>
          </h1>
        </div>

        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <p
            data-intro
            data-inspect="type"
            data-inspect-name="p / lede"
            className="text-fg/90 max-w-xl text-[1.15rem] leading-relaxed md:col-span-7 md:text-[1.35rem]"
          >
            {site.tagline}{" "}
            <span className="text-muted">
              Founding Designer → Head of Product at{" "}
              <a
                href={site.previous.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="Creatr"
                className="text-fg/80 decoration-fg/30 hover:decoration-accent underline underline-offset-4 transition-colors"
              >
                Creatr
              </a>{" "}
              (Accel-backed, $1.2M seed); now leading UX at{" "}
              <a
                href={site.current.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="Stride"
                className="text-fg/80 decoration-fg/30 hover:decoration-accent underline underline-offset-4 transition-colors"
              >
                Stride
              </a>
              .
            </span>
          </p>

          <div
            data-intro
            className="flex flex-wrap items-center gap-5 md:col-span-5 md:justify-end"
          >
            <Magnetic>
              <Button
                href="#work"
                arrow="down"
                data-cursor="Scroll"
                data-hero-cta
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#work");
                }}
              >
                See the work
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                href="/Divyansh-Shourie-Resume.pdf"
                variant="ghost"
                arrow="up-right"
                data-cursor="PDF"
                target="_blank"
                rel="noreferrer"
              >
                Résumé
              </Button>
            </Magnetic>
          </div>
        </div>

        <ul
          data-intro
          className="label text-fg/60 mt-12 flex flex-wrap gap-x-8 gap-y-2.5 text-[0.78rem]"
          aria-label="Highlights"
        >
          <li>Forbes India 30 Under 30 · 2021</li>
          <li>#7 Product of the Day</li>
          <li>25K+ designers on Bloq</li>
          <li>4+ years, 0 → growth</li>
        </ul>
      </div>

      <div
        data-intro
        aria-hidden="true"
        className="label text-fg/60 absolute right-[var(--gutter)] bottom-7 hidden flex-col items-center gap-3 lg:flex"
      >
        <span className="rotate-180 [writing-mode:vertical-rl]">Scroll</span>
        <span className="bg-fg/15 block h-12 w-px overflow-hidden">
          <span className="scroll-cue bg-accent block h-full w-full" />
        </span>
      </div>
    </section>
  );
}
