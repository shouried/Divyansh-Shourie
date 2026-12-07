"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useScrollTo } from "@/lib/scroll";
import { pad } from "@/lib/utils";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Button, ArrowIcon } from "@/components/ui/button";
import { InspectToggle } from "@/components/ui/inspect-toggle";
import { LocalTime } from "@/components/ui/local-time";
import { ContactCanvas } from "@/components/ui/contact-canvas";
import { ghost } from "@/components/ui/ghost-cursor";

/** Frame 07: a hard cut to cobalt, one ask, and the footer. */
export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();
  const year = new Date().getFullYear();

  useGSAP(
    () => {
      const title = ref.current?.querySelector<HTMLElement>("[data-contact-title]");
      if (!title || !ghost.available()) return;
      const trigger = ScrollTrigger.create({
        trigger: title,
        start: "top 55%",
        once: true,
        onEnter: () => {
          const { x, y } = ghost.at(title, 1, 0.9, -10, -10);
          ghost.set(x + 80, y + 60);
          ghost.show({ duration: 0.3 });
          ghost.to(x, y, {
            duration: 0.9,
            onComplete: () =>
              ghost.comment("You read the whole file. The email below actually works."),
          });
          gsap.delayedCall(6, () => ghost.hide({ duration: 0.5 }));
        },
      });
      return () => trigger.kill();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-frame="contact"
      data-frame-label="Contact"
      id="contact"
      className="scheme-accent bg-bg text-fg gutter relative flex min-h-svh flex-col justify-between pt-32 lg:pt-40"
    >
      <ContactCanvas />

      <div className="relative">
        <Reveal className="flex items-center gap-4">
          <span className="label text-fg/70">{pad(5)}</span>
          <span className="label text-fg/90">Contact</span>
        </Reveal>

        <SplitReveal
          as="h2"
          data-contact-title
          data-inspect="type"
          data-inspect-name="h2 / contact"
          className="display text-fg mt-8 max-w-[12ch] text-[clamp(3rem,9vw,9.4rem)] leading-[0.9]"
        >
          Let&rsquo;s make the hard call together.
        </SplitReveal>

        <Reveal delay={0.25} className="mt-12 flex flex-wrap items-center gap-4">
          <Magnetic>
            <Button
              href={`mailto:${site.email}`}
              variant="accent"
              size="lg"
              data-cursor="Write"
              className="tracking-[0.02em] normal-case"
            >
              {site.email}
            </Button>
          </Magnetic>
          <Magnetic>
            <Button
              href="/Divyansh-Shourie-Resume.pdf"
              variant="ghost"
              size="lg"
              arrow="up-right"
              data-cursor="PDF"
              target="_blank"
              rel="noreferrer"
            >
              Résumé
            </Button>
          </Magnetic>
        </Reveal>

        <Reveal
          delay={0.35}
          className="text-fg/90 mt-9 max-w-xl text-[1.1rem] leading-relaxed md:text-[1.25rem]"
        >
          Open to product design and founding-designer roles. Also happy to talk anytime
          a product needs to get from 0 to growth: an onboarding that&rsquo;s stuck, an AI
          product looking for its category, or a design system that stopped scaling.
          The résumé has the rest.
        </Reveal>
      </div>

      <footer className="relative mt-28 pb-16 lg:mt-36 lg:pb-20">
        <div className="hairline relative grid gap-12 border-t pt-10 md:grid-cols-12 lg:pt-14">
          <div className="md:col-span-5">
            <Reveal>
              <h3 className="label text-fg/60">Elsewhere</h3>
            </Reveal>
            <Reveal
              as="ul"
              stagger={0.06}
              className="mt-6 space-y-3.5"
              aria-label="Elsewhere"
            >
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    data-cursor={s.label}
                    className="group text-fg/90 hover:text-fg flex items-baseline justify-between gap-6 transition-colors"
                  >
                    <span className="display-tight text-[1.35rem] leading-none">
                      {s.label}
                    </span>
                    <span className="label text-fg/55 group-hover:text-fg flex items-center gap-2 transition-colors">
                      {s.handle}
                      <ArrowIcon className="-rotate-45 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </Reveal>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <Reveal>
              <h3 className="label text-fg/60">Here</h3>
            </Reveal>
            <Reveal delay={0.1} className="mt-6">
              <p className="display-tight text-[1.35rem] leading-none">
                {site.location}
              </p>
              <p className="label text-fg/70 mt-3 flex items-center gap-2.5">
                <span className="bg-fg h-1.5 w-1.5 rounded-full" />
                <LocalTime /> IST
              </p>
            </Reveal>
            <Reveal delay={0.2} as="dl" className="mt-8 space-y-3.5">
              <div className="flex items-baseline justify-between gap-6">
                <dt className="label text-fg/55">Write</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    data-cursor="Mail"
                    className="text-fg/90 hover:text-fg decoration-fg/30 hover:decoration-fg text-sm underline underline-offset-4 transition-colors"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <dt className="label text-fg/55">Call</dt>
                <dd>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    data-cursor="Call"
                    className="text-fg/90 hover:text-fg decoration-fg/30 hover:decoration-fg text-sm underline underline-offset-4 transition-colors"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Last element on the page: it needs a trigger line low enough to
            actually be crossed. */}
        <Reveal
          delay={0.2}
          start="top 99%"
          className="relative mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-5"
        >
          <p className="label text-fg/70">
            &copy; {year} {site.name}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <InspectToggle />
            <Magnetic strength={0.22}>
              <button
                type="button"
                data-cursor="Top"
                onClick={() => scrollTo("#top")}
                className="label border-line text-fg hover:border-fg group flex items-center gap-3 rounded-full border py-3 pr-5 pl-3 transition-colors"
              >
                <span className="bg-fg text-bg flex h-7 w-7 items-center justify-center rounded-full">
                  <ArrowIcon className="-rotate-90 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5" />
                </span>
                Back to the top
              </button>
            </Magnetic>
          </div>
        </Reveal>
      </footer>
    </section>
  );
}
