"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type FrameProps = {
  label: string;
  className?: string;
  /** Show the measured size of the parent in the tab. */
  size?: boolean;
  /** Extra data attributes for choreography hooks. */
  "data-hero-frame"?: string;
};

/**
 * A selection frame drawn around its parent, the way a design tool draws one:
 * a 1px stroke, four handles, and a label tab carrying the name and the real
 * measured size. Purely decorative; the parent must be `position: relative`.
 */
export function Frame({ label, className, size = true, ...rest }: FrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    const out = sizeRef.current;
    if (!el || !parent || !out || !size) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      out.textContent = `${Math.round(width)} × ${Math.round(height)}`;
    });
    ro.observe(parent);
    return () => ro.disconnect();
  }, [size]);

  return (
    <div ref={ref} className={cn("sel-frame", className)} aria-hidden="true" {...rest}>
      <span className="handle handle-tl" />
      <span className="handle handle-tr" />
      <span className="handle handle-bl" />
      <span className="handle handle-br" />
      <span className="frame-tab">
        <span>{label}</span>
        {size && (
          <span ref={sizeRef} className="opacity-70">
            ·
          </span>
        )}
      </span>
    </div>
  );
}
