import { proof } from "@/content/profile";
import { SectionHead } from "@/components/layout/section-head";
import { Reveal } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";

/** Frame 02: the numbers, on a measured grid. */
export function Proof() {
  return (
    <section
      data-frame="proof"
      data-frame-label="Proof"
      id="proof"
      className="gutter relative py-20 lg:py-28"
    >
      <SectionHead
        index={1}
        label="Proof"
        title="Numbers that came from shipping, not from slides."
        lede="Every figure on this page is from the résumé or the case studies. Nothing was rounded up."
      />

      <Reveal
        as="ul"
        stagger={0.07}
        className="hairline mt-16 grid grid-cols-2 border-t border-l lg:mt-24 lg:grid-cols-3"
        aria-label="Proof"
      >
        {proof.map((p) => (
          <li
            key={p.label}
            data-inspect="box"
            data-inspect-name={`stat / ${p.source}`}
            className="group hairline relative border-r border-b p-5 sm:p-7 lg:p-9"
          >
            <span className="label text-fg/55">{p.source}</span>
            <div className="display-tight text-fg mt-8 text-[clamp(2.4rem,4.8vw,4.6rem)] leading-none">
              {p.target !== null ? (
                <Counter
                  target={p.target}
                  prefix={p.prefix}
                  suffix={p.suffix}
                  decimals={p.decimals}
                />
              ) : (
                p.value
              )}
            </div>
            <p className="text-muted mt-5 max-w-[17rem] text-sm leading-relaxed">
              {p.label}
            </p>
            <span
              aria-hidden="true"
              className="bg-accent absolute top-0 left-0 h-px w-0 transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-full"
            />
          </li>
        ))}
      </Reveal>
    </section>
  );
}
