import type { Block, Figure, PainArtId } from "@/content/work";
import { cn, pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Demo } from "@/components/demos";
import { DemoVideo } from "@/components/work/demo-video";
import { ArrowIcon } from "@/components/ui/button";
import { ScrollSteps } from "@/components/work/scroll-steps";
import { PainArt } from "@/components/work/pain-art";
import { LaunchCard } from "@/components/work/launch-card";
import { Snapshots } from "@/components/work/snapshots";
import { Compare } from "@/components/work/compare";
import { AttemptsTimeline } from "@/components/work/attempts-timeline";
import { MarketsFigure } from "@/components/work/markets-figure";
import { ProblemLoop } from "@/components/work/problem-loop";

/** The prompt-style eyebrow the case studies are written with. */
function Eyebrow({ children }: { children: string }) {
  return (
    <Reveal className="label text-fg/55 flex items-center gap-2">
      <span className="text-accent">&gt;</span>
      <span className="tracking-[0.08em] normal-case">{children}</span>
    </Reveal>
  );
}

function Heading({
  children,
  name,
  className,
}: {
  children: string;
  name: string;
  className?: string;
}) {
  return (
    <SplitReveal
      as="h2"
      data-inspect="type"
      data-inspect-name={`h2 / ${name}`}
      className={cn(
        "display text-fg mt-5 max-w-[18ch] text-[clamp(2rem,4.2vw,3.9rem)] leading-[0.98]",
        className,
      )}
    >
      {children}
    </SplitReveal>
  );
}

function Paragraphs({ items, className }: { items: string[]; className?: string }) {
  return (
    <Reveal stagger={0.08} className={cn("space-y-5", className)}>
      {items.map((p, i) => (
        <p key={i} className="text-fg/85 text-[1.05rem] leading-relaxed lg:text-lg">
          {p}
        </p>
      ))}
    </Reveal>
  );
}

function Statement({ children }: { children: string }) {
  return (
    <Reveal className="border-accent mt-10 border-l-2 pl-6">
      <p className="display-tight text-fg text-[clamp(1.35rem,2.3vw,1.9rem)] leading-[1.25]">
        {children}
      </p>
    </Reveal>
  );
}

/**
 * A full-width image in the same labelled frame as the demos. It opens at
 * full size in a new tab: working files are denser than any column.
 */
function FigureFrame({ figure, tint }: { figure: Figure; tint: string }) {
  return (
    <Reveal
      as="figure"
      y={36}
      className="relative mt-12"
      data-inspect="box"
      data-inspect-name="figure"
    >
      <div
        className="border-ink/10 relative rounded-[1.25rem] border p-3 sm:p-5"
        style={{ background: tint }}
      >
        <span className="frame-tab bg-ink text-paper !top-0 !bottom-auto !left-0 max-w-full truncate rounded-br-md">
          {figure.label}
        </span>
        <a
          href={figure.src}
          target="_blank"
          rel="noreferrer"
          data-cursor="Open"
          className="group relative mt-6 block overflow-hidden rounded-xl"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={figure.src}
            alt={figure.alt}
            width={figure.width}
            height={figure.height}
            loading="lazy"
            className="block h-auto w-full"
          />
          <span className="label bg-ink/85 text-paper group-hover:bg-accent absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.6rem] backdrop-blur-sm transition-colors">
            Full size <span aria-hidden="true">↗</span>
          </span>
        </a>
      </div>
      {figure.caption && (
        <figcaption className="text-muted mt-4 text-sm leading-relaxed">
          {figure.caption}
        </figcaption>
      )}
    </Reveal>
  );
}

function Section({
  block,
  children,
  className,
}: {
  block: { id: string; nav: string };
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={block.id}
      data-frame={block.id}
      data-frame-label={block.nav}
      className={cn("scroll-mt-28", className)}
    >
      {children}
    </section>
  );
}

/**
 * Bullets as small numbered cards, each with its drawing. They size to the
 * column, not the window: a row each when narrow (drawing beside the text),
 * two across, then five as three over two.
 */
function PainCards({
  cards,
}: {
  cards: { art: PainArtId; title: string; text: string }[];
}) {
  const n = cards.length;
  return (
    <div className="@container mt-10">
      <Reveal
        as="ul"
        stagger={0.08}
        className="grid gap-3 @min-[40rem]:grid-cols-2 @min-[58rem]:grid-cols-6"
      >
        {cards.map((card, i) => (
          <li
            key={card.art}
            data-inspect="box"
            data-inspect-name="card / pain"
            className={cn(
              "text-ink hairline flex items-center gap-4 rounded-2xl border bg-[#fff] p-3 @min-[40rem]:flex-col @min-[40rem]:items-stretch @min-[40rem]:gap-4 @min-[40rem]:p-4",
              n % 2 === 1 && i === n - 1 && "@min-[40rem]:col-span-2",
              n % 3 === 2 && i >= n - 2
                ? "@min-[58rem]:col-span-3"
                : "@min-[58rem]:col-span-2",
            )}
          >
            <div className="aspect-[6/5] w-24 shrink-0 @min-[40rem]:aspect-auto @min-[40rem]:h-32 @min-[40rem]:w-full">
              <PainArt id={card.art} className="h-full w-full" />
            </div>
            <div className="min-w-0">
              <span className="label text-accent block text-[0.6875rem]">{pad(i)}</span>
              <h3 className="display-tight mt-1.5 text-lg leading-tight">
                {card.title}
              </h3>
              <p className="text-muted mt-1 text-sm leading-snug">{card.text}</p>
            </div>
          </li>
        ))}
      </Reveal>
    </div>
  );
}

export function BlockView({ block, tint }: { block: Block; tint: string }) {
  switch (block.type) {
    case "text":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          <Paragraphs items={block.paragraphs} className="mt-8" />
          {block.bullets && (
            <Reveal as="ul" stagger={0.06} className="mt-6 space-y-2.5">
              {block.bullets.map((b) => (
                <li
                  key={b}
                  className="text-fg/85 flex items-start gap-3 leading-relaxed"
                >
                  <span
                    className="bg-accent mt-2.5 h-1.5 w-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  {b}
                </li>
              ))}
            </Reveal>
          )}
          {block.cards && <PainCards cards={block.cards} />}
          {block.after && (
            <Paragraphs
              items={block.after}
              className={block.cards ? "mt-10" : "mt-6"}
            />
          )}
          {block.figure && <FigureFrame figure={block.figure} tint={tint} />}
          {block.loop && (
            <ProblemLoop
              label={block.loop.label}
              caption={block.loop.caption}
              tint={tint}
            />
          )}
          {block.statement && <Statement>{block.statement}</Statement>}
        </Section>
      );

    case "reframe":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          <Paragraphs items={block.paragraphs} className="mt-8" />
          <Reveal
            y={36}
            className="scheme-ink bg-bg text-fg relative mt-10 overflow-hidden rounded-[1.25rem] px-7 py-12 sm:px-10 lg:px-14 lg:py-16"
          >
            <span
              aria-hidden="true"
              className="text-accent font-display absolute top-6 left-7 text-[5rem] leading-none opacity-60 sm:left-9"
            >
              &ldquo;
            </span>
            <blockquote className="relative">
              <p
                data-inspect="type"
                data-inspect-name="blockquote / reframe"
                className="display text-fg text-[clamp(1.8rem,3.8vw,3.4rem)] leading-[1.02]"
              >
                {block.quote.text}
              </p>
              {block.quote.cite && (
                <footer className="label text-fg/60 mt-8">{block.quote.cite}</footer>
              )}
            </blockquote>
          </Reveal>
          <Paragraphs items={block.after} className="mt-10" />
          {block.figure && <FigureFrame figure={block.figure} tint={tint} />}
        </Section>
      );

    case "constraints":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          <Paragraphs items={[block.intro]} className="mt-8" />
          <Reveal as="ol" stagger={0.07} className="border-fg mt-10 border-t">
            {block.items.map((item) => (
              <li
                key={item.title}
                className="hairline grid gap-3 border-b py-6 md:grid-cols-[10rem_1fr] md:gap-8"
              >
                <span
                  className={cn(
                    "label flex items-center gap-2",
                    item.ruledOut ? "text-redline" : "text-fg/70",
                  )}
                >
                  {item.ruledOut && <span aria-hidden="true">✕</span>}
                  {item.flag}
                </span>
                <div>
                  <h3
                    className={cn(
                      "display-tight text-fg text-xl lg:text-2xl",
                      item.ruledOut && "strike",
                    )}
                  >
                    {item.title}
                  </h3>
                  <p className="text-fg/75 mt-2 leading-relaxed">{item.body}</p>
                </div>
              </li>
            ))}
          </Reveal>
          {block.outro && (
            <Reveal className="bg-accent text-accent-ink mt-8 rounded-[1rem] px-7 py-8 lg:px-9">
              <p className="display-tight text-[clamp(1.25rem,2.2vw,1.8rem)] leading-[1.25]">
                {block.outro}
              </p>
            </Reveal>
          )}
        </Section>
      );

    case "compare":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          {block.intro && <Paragraphs items={[block.intro]} className="mt-8" />}
          <Reveal y={36} className="mt-10">
            <Compare
              before={block.before}
              after={block.after}
              width={block.width}
              height={block.height}
            />
            {block.caption && (
              <p className="text-muted mt-4 text-sm leading-relaxed">{block.caption}</p>
            )}
          </Reveal>
        </Section>
      );

    case "features":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          {block.intro && <Paragraphs items={[block.intro]} className="mt-8" />}

          <Reveal
            y={36}
            className="relative mt-12"
            data-inspect="box"
            data-inspect-name="demo"
          >
            <div
              className="border-ink/10 relative rounded-[1.25rem] border p-3 sm:p-5"
              style={{ background: tint }}
            >
              <span className="frame-tab bg-ink text-paper !top-0 !bottom-auto !left-0 rounded-br-md">
                {block.demo.label ?? "Demo · rebuilt, interactive"}
              </span>
              <div className="bg-paper/80 mt-6 rounded-xl p-3 sm:p-5">
                {block.demo.video ? (
                  <DemoVideo video={block.demo.video} />
                ) : (
                  <Demo id={block.demo.id} />
                )}
              </div>
            </div>
            <p className="text-muted mt-4 text-sm leading-relaxed">
              {block.demo.caption}
            </p>
          </Reveal>

          {block.layout === "steps" ? (
            <ScrollSteps items={block.items} shape={block.shape} />
          ) : (
            <Reveal as="ol" stagger={0.08} className="mt-14 space-y-12">
              {block.items.map((item, i) => (
                <li key={item.title} className="grid gap-4 md:grid-cols-[3rem_1fr]">
                  <span className="label tnum text-accent pt-2">{pad(i)}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3
                        data-inspect="type"
                        data-inspect-name="h3 / feature"
                        className="display-tight text-fg text-[clamp(1.4rem,2.4vw,2rem)] leading-tight"
                      >
                        {item.title}
                      </h3>
                      {item.tag && (
                        <span className="label border-line rounded-full border px-2.5 py-1 text-[0.6rem]">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-fg/85 mt-4 leading-relaxed lg:text-lg">
                      {item.body}
                    </p>
                    {item.aside && (
                      <p className="border-accent text-fg/70 mt-5 border-l-2 pl-5 text-[0.95rem] leading-relaxed">
                        {item.aside}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </Reveal>
          )}
        </Section>
      );

    case "killed":
      return (
        <Section block={block}>
          <div className="scheme-ink bg-bg text-fg rounded-[1.25rem] px-6 py-12 sm:px-9 lg:px-12 lg:py-16">
            {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
            <Heading name={block.id}>{block.heading}</Heading>
            {block.intro && <Paragraphs items={[block.intro]} className="mt-8" />}
            <Reveal as="ol" stagger={0.1} className="mt-10 grid gap-5 lg:grid-cols-2">
              {block.items.map((item) => (
                <li
                  key={item.title}
                  className="hairline bg-surface/60 flex flex-col rounded-[1rem] border p-6 lg:p-8"
                >
                  <span
                    className={cn(
                      "label inline-flex w-fit items-center gap-2 rounded-full border px-2.5 py-1",
                      item.stamp === "dead"
                        ? "border-redline text-redline"
                        : "border-accent text-accent",
                    )}
                  >
                    <span aria-hidden="true">{item.stamp === "dead" ? "✝" : "○"}</span>
                    {item.label}
                  </span>
                  <h3
                    className={cn(
                      "display-tight text-fg mt-5 text-xl leading-tight lg:text-2xl",
                      item.stamp === "dead" && "strike",
                    )}
                  >
                    {item.title}
                  </h3>
                  <p className="text-fg/75 mt-4 leading-relaxed">{item.body}</p>
                  <div className="hairline mt-6 border-t border-dashed pt-5">
                    <span
                      className={cn(
                        "label",
                        item.stamp === "dead" ? "text-redline" : "text-accent",
                      )}
                    >
                      {item.verdictLabel}
                    </span>
                    <p className="text-fg/90 mt-2 leading-relaxed">{item.verdict}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
        </Section>
      );

    case "attempts":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          <Paragraphs items={[block.intro]} className="mt-8" />
          <Reveal y={36}>
            <AttemptsTimeline items={block.items} takeaway={block.takeaway} />
          </Reveal>
        </Section>
      );

    case "hardcall":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id} className="max-w-[30ch]">
            {block.heading}
          </Heading>
          {block.paragraphs && <Paragraphs items={block.paragraphs} className="mt-8" />}
          {block.items && (
            <Reveal as="ol" stagger={0.1} className="mt-10 space-y-6">
              {block.items.map((item) => (
                <li
                  key={item.title}
                  className="border-fg rounded-[1rem] border p-6 lg:p-8"
                >
                  <span className="label border-redline text-redline inline-block rounded-full border px-2.5 py-1">
                    {item.stamp}
                  </span>
                  <h3 className="display-tight text-fg mt-5 text-xl lg:text-2xl">
                    {item.title}
                  </h3>
                  <div className="mt-4 space-y-4">
                    {item.body.map((p, i) => (
                      <p key={i} className="text-fg/80 leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </Reveal>
          )}
          {block.photos && <Snapshots photos={block.photos} />}
          {block.outro && (
            <Reveal className="border-fg mt-12 border-y py-10">
              <p
                data-inspect="type"
                data-inspect-name="p / pull quote"
                className="display text-fg text-[clamp(1.7rem,3.6vw,3.2rem)] leading-[1.02]"
              >
                {block.outro}
              </p>
            </Reveal>
          )}
        </Section>
      );

    case "impact":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          {block.intro && (
            <Reveal className="label text-fg/60 mt-6 tracking-[0.06em] normal-case">
              {block.intro}
            </Reveal>
          )}
          {block.stats.length > 0 && (
            <Reveal
              as="ul"
              stagger={0.08}
              className="hairline mt-10 grid border-t border-l sm:grid-cols-3"
            >
              {block.stats.map((s) => (
                <li
                  key={s.value}
                  data-inspect="box"
                  data-inspect-name="stat"
                  className="hairline border-r border-b p-6 lg:p-8"
                >
                  <div className="display-tight tnum text-fg text-[clamp(2.2rem,4vw,3.6rem)] leading-none">
                    {s.value}
                  </div>
                  <p className="text-muted mt-4 text-sm leading-relaxed">{s.label}</p>
                </li>
              ))}
            </Reveal>
          )}
          {block.outcomes && (
            <Reveal as="ul" stagger={0.08} className="mt-10 grid gap-5 md:grid-cols-3">
              {block.outcomes.map((o) => (
                <li key={o.title} className="hairline rounded-[1rem] border p-6">
                  <h3 className="display-tight text-accent text-2xl">{o.title}</h3>
                  <p className="text-fg/80 mt-3 leading-relaxed">{o.body}</p>
                </li>
              ))}
            </Reveal>
          )}
          {block.link && (
            <Reveal className="mt-8">
              <a
                href={block.link.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="Visit"
                className="group label text-fg hover:text-accent inline-flex items-center gap-3 transition-colors"
              >
                {block.link.label}
                <ArrowIcon className="-rotate-45 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          )}
        </Section>
      );

    case "markets":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          <Paragraphs items={[block.lead]} className="mt-8" />
          <Reveal y={36}>
            <MarketsFigure regions={block.regions} />
          </Reveal>
          <Reveal
            as="ol"
            stagger={0.08}
            className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6"
          >
            {block.why.map((point, i) => (
              <li key={point.title} className="border-fg border-t pt-5">
                <span className="label tnum text-accent">{pad(i)}</span>
                <h3 className="display-tight text-fg mt-3 text-[clamp(1.25rem,1.9vw,1.6rem)] leading-tight">
                  {point.title}
                </h3>
                <p className="text-fg/80 mt-3 leading-relaxed">{point.body}</p>
              </li>
            ))}
          </Reveal>
          {block.note && (
            <Reveal className="label text-fg/60 mt-10 tracking-[0.06em] normal-case">
              {block.note}
            </Reveal>
          )}
          {block.outcomes && (
            <>
              <Reveal className="label text-fg/60 mt-14">Along the way</Reveal>
              <Reveal as="ul" stagger={0.08} className="mt-4 grid gap-4 md:grid-cols-3">
                {block.outcomes.map((o) => (
                  <li key={o.title} className="hairline rounded-[1rem] border p-5">
                    <h3 className="display-tight text-accent text-xl">{o.title}</h3>
                    <p className="text-fg/75 mt-2 text-[0.95rem] leading-relaxed">
                      {o.body}
                    </p>
                  </li>
                ))}
              </Reveal>
            </>
          )}
        </Section>
      );

    case "launch":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          <Reveal
            y={36}
            className="relative mt-12"
            data-inspect="box"
            data-inspect-name="launch"
          >
            <LaunchCard block={block} />
          </Reveal>
        </Section>
      );

    case "reflection":
      return (
        <Section block={block}>
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading name={block.id}>{block.heading}</Heading>
          <Reveal as="ol" stagger={0.1} className="border-fg mt-10 border-t">
            {block.items.map((item, i) => (
              <li
                key={item.title}
                className="hairline grid gap-3 border-b py-8 md:grid-cols-[4rem_1fr] md:gap-6"
              >
                <span className="display-tight tnum text-accent text-3xl">
                  {pad(i)}
                </span>
                <div>
                  <h3
                    data-inspect="type"
                    data-inspect-name="h3 / reflection"
                    className="display-tight text-fg text-[clamp(1.35rem,2.3vw,1.9rem)] leading-tight"
                  >
                    {item.title}
                  </h3>
                  <p className="text-fg/80 mt-4 leading-relaxed">{item.body}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </Section>
      );
  }
}
