import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  reverse?: boolean;
  duration?: string;
  className?: string;
  "aria-hidden"?: boolean;
};

/** Seamless loop: two copies of the row, the track translated by half. */
export function Marquee({
  children,
  reverse = false,
  duration,
  className,
  ...rest
}: MarqueeProps) {
  return (
    <div
      className={cn("marquee", reverse && "marquee--reverse", className)}
      style={
        duration
          ? ({ "--marquee-duration": duration } as React.CSSProperties)
          : undefined
      }
      {...rest}
    >
      <div className="marquee__track">{children}</div>
      <div className="marquee__track" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
