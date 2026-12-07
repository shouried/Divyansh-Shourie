"use client";

import { cn } from "@/lib/utils";
import { toggleInspect, useInspect } from "@/lib/motion";

/** Header control for inspect mode. `I` does the same thing. */
export function InspectToggle({ className }: { className?: string }) {
  const on = useInspect();
  return (
    <button
      type="button"
      onClick={toggleInspect}
      aria-pressed={on}
      data-cursor={on ? "Exit" : "Inspect"}
      className={cn(
        "label group inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 transition-colors duration-300",
        on
          ? "border-redline bg-redline text-white"
          : "border-line text-fg/80 hover:border-fg hover:text-fg",
        className,
      )}
    >
      <svg
        viewBox="0 0 12 12"
        width="11"
        height="11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="8" height="8" />
        <path d="M6 0v2M6 10v2M0 6h2M10 6h2" />
      </svg>
      <span>Inspect</span>
      <kbd
        className={cn(
          "rounded-[3px] border px-1 py-px font-mono text-[0.55rem] leading-none",
          on ? "border-white/50" : "border-line group-hover:border-fg/40",
        )}
      >
        I
      </kbd>
    </button>
  );
}
