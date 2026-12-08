"use client";

import { useEffect, useState } from "react";
import { useScrollTo } from "@/lib/scroll";
import { cn, pad } from "@/lib/utils";

type Item = { id: string; label: string };

/**
 * Sticky section rail for a case study. Every section is a `[data-frame]`,
 * so the active item follows the same `framechange` event as the header.
 */
export function CaseRail({ items }: { items: Item[] }) {
  const scrollTo = useScrollTo();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onChange = (e: Event) => setActive((e as CustomEvent).detail.index);
    window.addEventListener("framechange", onChange);
    return () => window.removeEventListener("framechange", onChange);
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]"
    >
      <ol className="flex max-w-full gap-x-5 gap-y-2 overflow-x-auto pb-2 lg:flex-col lg:gap-y-1 lg:overflow-visible lg:pb-0">
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                onClick={() => scrollTo(`[data-frame="${item.id}"]`, -88)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "label group flex items-center gap-3 py-3 whitespace-nowrap transition-colors lg:py-1.5",
                  isActive ? "text-fg" : "text-fg/50 hover:text-fg",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "bg-fg/30 hidden h-px transition-[width,background-color] duration-400 ease-[var(--ease-out-expo)] lg:block",
                    isActive ? "bg-accent w-6" : "w-3 group-hover:w-5",
                  )}
                />
                <span className="tnum text-fg/40">{pad(i)}</span>
                {item.label}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
