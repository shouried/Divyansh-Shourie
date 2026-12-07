import { site } from "@/content/site";
import { toolkit } from "@/content/profile";
import { SectionHead } from "@/components/layout/section-head";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Marquee } from "@/components/motion/marquee";
import { LocalTime } from "@/components/ui/local-time";
import { PhotoCanvas } from "@/components/ui/photo-canvas";

const everything = [...toolkit.design, ...toolkit.growth, ...toolkit.tools];

/** Frame 05: who he is, what he uses, where he is, and the rest of it. */
export function About() {
  return (
    <section
      data-frame="about"
      data-frame-label="About"
      id="about"
      className="relative py-20 lg:py-28"
    >
      <div className="gutter">
        <SectionHead
          index={4}
          label="About"
          title="An engineer's education, a designer's job, a founder's hours."
        />

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12">
          <SplitReveal
            as="p"
            data-inspect="type"
            data-inspect-name="p / statement"
            className="display-tight text-fg text-[clamp(1.5rem,2.6vw,2.3rem)] leading-[1.25] lg:col-span-7"
          >
            My path hasn&apos;t been linear: an engineer turned designer, then Head of
            Product at a startup I helped found. Since then, I&apos;ve helped an
            established company through a product rebrand, and occasionally take on
            freelance work to scratch my design itch. 4+ years taking products from
            0→growth, inside fast-moving teams, next to founders and engineers.
          </SplitReveal>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <Reveal>
              <h3 className="label text-fg/55">Most recently</h3>
              <dl className="hairline mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t pt-4 text-sm">
                <dt className="label">Role</dt>
                <dd className="text-fg/85">
                  {site.current.role}, {site.current.company}
                </dd>
                <dt className="label">When</dt>
                <dd className="text-fg/85">{site.current.years}</dd>
                <dt className="label">Based in</dt>
                <dd className="text-fg/85">{site.location}</dd>
                <dt className="label">Local time</dt>
                <dd className="text-fg/85">
                  <LocalTime /> IST
                </dd>
              </dl>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="label text-fg/55">Also</h3>
              <ul className="hairline mt-4 space-y-3 border-t pt-4 text-sm">
                <li className="text-fg/85">
                  <a
                    href={site.forbes}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="Forbes"
                    className="decoration-fg/30 hover:decoration-accent underline underline-offset-4 transition-colors"
                  >
                    Forbes India 30 Under 30
                  </a>
                  , January 2021, for Segura, a luggage-management platform for
                  students.
                </li>
                <li className="text-fg/85">
                  Built Mentorr, a community for guidance from exam toppers: 10,000+
                  students on Discord.
                </li>
                <li className="text-fg/85">
                  B.Tech, Mechatronics, Guru Gobind Singh Indraprastha University, 8.2
                  GPA.
                </li>
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal className="hairline mt-16 grid gap-8 border-t pt-8 md:grid-cols-3">
          {(
            [
              ["Product design", toolkit.design],
              ["Growth & analytics", toolkit.growth],
              ["Tools", toolkit.tools],
            ] as const
          ).map(([title, items]) => (
            <div key={title}>
              <h3 className="label text-fg/55">{title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="border-line text-fg/80 rounded-full border px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.12em] uppercase"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="mt-16">
          <PhotoCanvas />
        </Reveal>
      </div>

      <div className="mt-20 lg:mt-28" aria-hidden="true">
        <Marquee duration="60s">
          {everything.map((item) => (
            <span
              key={item}
              className="display text-fg/70 flex shrink-0 items-center gap-8 pr-8 text-3xl whitespace-nowrap lg:text-5xl"
            >
              {item}
              <span className="bg-accent h-2 w-2" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
