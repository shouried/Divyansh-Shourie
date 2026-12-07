import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "accent";

type Size = "md" | "lg";

const base =
  "group/btn inline-flex items-center gap-3 rounded-full font-mono uppercase transition-[background-color,color,border-color,transform] duration-500 ease-[var(--ease-out-expo)] border";

const sizes: Record<Size, string> = {
  md: "px-6 py-3.5 text-[0.75rem] tracking-[0.15em]",
  /** The ask at the end of a chapter: readable across a room. */
  lg: "px-7 py-4.5 text-[0.85rem] tracking-[0.12em] gap-4",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-bg border-fg hover:bg-accent hover:text-accent-ink hover:border-accent",
  ghost: "bg-transparent text-fg border-line hover:border-fg",
  accent:
    "bg-accent text-accent-ink border-accent hover:bg-fg hover:text-bg hover:border-fg",
};

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" />
    </svg>
  );
}

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: "right" | "down" | "up-right" | "none";
  className?: string;
} & Omit<ComponentProps<"a">, "children" | "className">;

/** Pill button rendered as a link. Internal hrefs get Next's Link. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  arrow = "right",
  className,
  href = "#",
  ...rest
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {arrow !== "none" && (
        <ArrowIcon
          className={cn(
            "transition-transform duration-500 ease-[var(--ease-out-expo)]",
            arrow === "down" && "rotate-90 group-hover/btn:translate-y-1",
            arrow === "right" && "group-hover/btn:translate-x-1",
            arrow === "up-right" &&
              "-rotate-45 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
          )}
        />
      )}
    </>
  );
  const classes = cn(base, sizes[size], variants[variant], className);
  const internal =
    href.startsWith("/") && !href.startsWith("//") && !href.endsWith(".pdf");

  if (internal) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  );
}
