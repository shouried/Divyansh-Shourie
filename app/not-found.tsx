import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section
      data-frame="lost"
      data-frame-label="404"
      className="gutter flex min-h-svh flex-col justify-end pb-[10vh]"
    >
      <div className="relative inline-block max-w-3xl py-4 pr-6">
        <span
          aria-hidden="true"
          className="border-redline absolute inset-0 border border-dashed"
        />
        <span className="frame-tab bg-redline text-white">Frame not found · 404</span>
        <p className="label text-redline">404 · off the canvas</p>
        <h1 className="display text-fg mt-6 text-[clamp(3rem,9vw,8.5rem)] leading-[0.9]">
          This frame doesn&rsquo;t exist.
        </h1>
      </div>
      <p className="text-muted mt-8 max-w-md text-lg">
        Nothing here but the dot grid. Head back to the top of the file, or straight to
        the work.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <Button href="/" arrow="right">
          Back to the top
        </Button>
        <Link
          href="/#work"
          className="label text-fg/70 hover:text-fg transition-colors"
        >
          Or go to the work
        </Link>
      </div>
    </section>
  );
}
