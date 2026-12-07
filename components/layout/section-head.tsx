import type { ReactNode } from "react";
import { cn, pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";

type SectionHeadProps = {
  index: number;
  label: string;
  title: string;
  lede?: ReactNode;
  className?: string;
  /** Narrower title column for long headings. */
  wide?: boolean;
};

/** Frame opener: number and name on the left, masked title on the right. */
export function SectionHead({
  index,
  label,
  title,
  lede,
  className,
  wide = false,
}: SectionHeadProps) {
  return (
    <header
      className={cn("hairline grid gap-6 border-t pt-7 md:grid-cols-12", className)}
    >
      <Reveal className="flex items-start gap-4 md:col-span-3">
        <span className="label text-accent tnum">{pad(index)}</span>
        <span className="label text-fg/80 whitespace-nowrap">{label}</span>
      </Reveal>
      <div className={cn("md:col-span-9 md:col-start-4", wide && "md:col-span-9")}>
        <SplitReveal
          as="h2"
          data-inspect="type"
          data-inspect-name={`h2 / ${label}`}
          className="display text-fg text-[clamp(2.5rem,5.6vw,5.4rem)] leading-[0.96]"
        >
          {title}
        </SplitReveal>
        {lede && (
          <Reveal
            delay={0.15}
            className="text-fg/75 mt-7 max-w-xl text-lg leading-relaxed"
          >
            {lede}
          </Reveal>
        )}
      </div>
    </header>
  );
}
