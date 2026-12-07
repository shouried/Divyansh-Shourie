import Link from "next/link";
import type { CSSProperties } from "react";
import { projects, type Project } from "@/content/work";
import { pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ArrowIcon } from "@/components/ui/button";
import { CaseRail } from "@/components/work/case-rail";
import { BlockView } from "@/components/work/blocks";
import { ReadProgress } from "@/components/work/read-progress";

/** One case study, rendered from its blocks. */
export function CaseStudy({ project }: { project: Project }) {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const rail = [
    { id: "overview", label: "Overview" },
    { id: "tldr", label: "TL;DR" },
    ...project.blocks.map((b) => ({ id: b.id, label: b.nav })),
  ];

  return (
    <article data-case style={{ "--tint": project.tint } as CSSProperties}>
      <ReadProgress />

      {/* Overview: the tinted field */}
      <header
        id="overview"
        data-frame="overview"
        data-frame-label="Overview"
        className="text-ink relative overflow-hidden bg-[var(--tint)]"
      >
        <div className="gutter relative pt-[calc(var(--header-h)+3rem)] pb-16 lg:pb-24">
          <Reveal className="flex items-center gap-3">
            <Link
              href="/#work"
              data-cursor="Work"
              className="label text-ink/70 hover:text-ink inline-flex items-center gap-2 transition-colors"
            >
              <ArrowIcon className="rotate-180" /> Work
            </Link>
            <span className="label text-ink/30">/</span>
            <span className="label text-ink">{pad(index)}</span>
            <span className="label text-ink/30">/</span>
            <span className="label text-ink/70 tnum">{project.year}</span>
          </Reveal>

          <SplitReveal
            as="h1"
            immediate
            delay={0.15}
            data-inspect="type"
            data-inspect-name="h1 / headline"
            className="display text-ink mt-10 max-w-[22ch] text-[clamp(2.3rem,5.4vw,5.6rem)] leading-[0.96]"
          >
            {project.headline.kill ? (
              <>
                <span className="text-accent">{project.headline.kill}</span>{" "}
                {project.headline.rest}
              </>
            ) : (
              project.headline.rest
            )}
          </SplitReveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal
              delay={0.5}
              className="text-ink/85 max-w-2xl text-lg leading-relaxed lg:col-span-7 lg:text-xl"
            >
              {project.dek}
            </Reveal>
            <Reveal
              delay={0.6}
              as="ul"
              className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end lg:self-start"
            >
              {project.tags.map((t) => (
                <li
                  key={t}
                  className="label bg-ink text-paper relative rounded-sm px-3 py-2"
                >
                  {t}
                </li>
              ))}
            </Reveal>
          </div>

          <Reveal
            delay={0.7}
            as="dl"
            data-inspect="box"
            data-inspect-name="meta"
            className="border-ink mt-12 grid border-t border-l sm:grid-cols-2 lg:grid-cols-4"
          >
            {project.meta.map((m, i) => (
              <div
                key={m.k}
                className={`border-ink border-r border-b p-5 lg:p-6 ${
                  i === project.meta.length - 1 ? "bg-paper/70" : ""
                }`}
              >
                <dt className="label text-ink/60">{m.k}</dt>
                <dd className="display-tight text-ink mt-3 text-lg leading-tight lg:text-xl">
                  {m.v}
                  <span className="text-ink/60 mt-1 block font-sans text-sm font-normal tracking-normal">
                    {m.sub}
                  </span>
                </dd>
              </div>
            ))}
          </Reveal>

          {project.links && (
            <Reveal delay={0.8} as="ul" className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {project.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="Visit"
                    className="label text-ink hover:text-accent inline-flex items-center gap-2 transition-colors"
                  >
                    {l.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </Reveal>
          )}
        </div>
      </header>

      <div className="gutter grid gap-10 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-20">
        <aside className="min-w-0 lg:col-span-3">
          <CaseRail items={rail} />
        </aside>

        <div className="min-w-0 space-y-24 lg:col-span-9 lg:space-y-32">
          <section
            id="tldr"
            data-frame="tldr"
            data-frame-label="TL;DR"
            className="scroll-mt-28"
          >
            <Reveal className="label text-fg/55 flex items-center gap-2">
              <span className="text-accent">&gt;</span>
              <span className="tracking-[0.08em] normal-case">
                summarize this case study in one line
              </span>
            </Reveal>
            <Reveal stagger={0.1} className="mt-6 space-y-5">
              {project.tldr.map((p, i) => (
                <p
                  key={i}
                  data-inspect="type"
                  data-inspect-name="p / tl;dr"
                  className="display-tight text-fg text-[clamp(1.4rem,2.6vw,2.25rem)] leading-[1.22]"
                >
                  {p}
                </p>
              ))}
            </Reveal>
          </section>

          {project.blocks.map((block) => (
            <BlockView key={block.id} block={block} tint={project.tint} />
          ))}
        </div>
      </div>

      <nav
        className="gutter hairline mt-28 grid gap-4 border-t pt-8 pb-24 sm:grid-cols-2 lg:mt-36"
        aria-label="More work"
      >
        <Link
          href={`/work/${prev.slug}`}
          data-cursor="Previous"
          className="hairline group hover:border-fg flex items-center justify-between gap-6 rounded-[1.25rem] border p-6 transition-colors"
        >
          <span>
            <span className="label block">Previous</span>
            <span className="display text-fg mt-2 block text-3xl">{prev.title}</span>
            <span className="text-muted mt-1 block text-sm">{prev.kicker}</span>
          </span>
          <ArrowIcon className="rotate-180 transition-transform group-hover:-translate-x-1" />
        </Link>
        <Link
          href={`/work/${next.slug}`}
          data-cursor="Next"
          className="group bg-fg text-bg hover:bg-accent hover:text-accent-ink flex items-center justify-between gap-6 rounded-[1.25rem] p-6 text-right transition-colors"
        >
          <ArrowIcon className="order-2 transition-transform group-hover:translate-x-1" />
          <span className="order-1 flex-1">
            <span className="label block text-current opacity-70">Next case study</span>
            <span className="display mt-2 block text-3xl">{next.title}</span>
            <span className="mt-1 block text-sm opacity-70">{next.kicker}</span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
