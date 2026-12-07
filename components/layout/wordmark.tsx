import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * The name as a selected text layer: two lines inside a 1px box with eight
 * handles and a pointer parked on the top-left corner. It is the identity
 * mark *and* the thesis of the site — the name is a thing on a canvas, so
 * the hero doesn't have to say it a second time.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("wm group/wm relative inline-block", className)}>
      <span
        aria-hidden="true"
        className="wm__cursor text-fg absolute -top-[7px] -left-[7px] z-10"
      >
        <svg width="11" height="13" viewBox="0 0 11 13" fill="currentColor">
          <path d="M0 0 L0 12.4 L3.1 9.3 L5.2 13 L7.1 12 L5 8.3 L9.4 8.3 Z" />
        </svg>
      </span>

      <span className="wm__box relative block px-[0.34rem] py-[0.16rem]">
        {(["tl", "tr", "bl", "br", "tc", "bc", "ml", "mr"] as const).map((h) => (
          <span key={h} aria-hidden="true" className={`wm__h wm__h--${h}`} />
        ))}
        <span className="display-tight text-fg block text-[0.94rem] leading-[1.06] tracking-[-0.03em]">
          {site.firstName}
        </span>
        <span className="display-tight text-fg block text-[0.94rem] leading-[1.06] tracking-[-0.03em]">
          {site.lastName}
        </span>
      </span>
    </span>
  );
}
