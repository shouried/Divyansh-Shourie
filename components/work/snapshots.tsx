"use client";

import { useState, type CSSProperties } from "react";
import type { Snapshot } from "@/content/work";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

/** The resting scatter, plate by plate: tilt, a nudge off the row, and shape. */
const SCATTER = [
  { tilt: -2.5, nudge: "sm:translate-y-3", shape: "aspect-[4/3]", tape: -4 },
  { tilt: 2, nudge: "sm:-translate-y-2", shape: "aspect-[3/4]", tape: 5 },
  { tilt: -1, nudge: "sm:translate-y-4", shape: "aspect-[4/3]", tape: -2 },
  { tilt: 2.5, nudge: "sm:translate-y-0", shape: "aspect-square", tape: 3 },
];

const SHAPES: Record<NonNullable<Snapshot["shape"]>, string> = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  wide: "aspect-[2/1]",
};

function Plate({ photo, index }: { photo: Snapshot; index: number }) {
  const s = SCATTER[index % SCATTER.length];
  const shape = photo.shape ? SHAPES[photo.shape] : s.shape;
  const [missing, setMissing] = useState(false);

  return (
    <li className={cn("group relative", s.nudge)}>
      <figure
        style={{ "--tilt": `${s.tilt}deg` } as CSSProperties}
        className="relative rotate-(--tilt) bg-[#fdfcf8] p-2 pb-2.5 shadow-[0_18px_40px_-22px_rgb(20_20_18/0.5)] transition-[rotate,translate,box-shadow] duration-500 ease-[var(--ease-out-expo)] sm:p-2.5 motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:rotate-0 motion-safe:group-hover:shadow-[0_28px_50px_-24px_rgb(20_20_18/0.55)]"
      >
        {/* A strip of masking tape holding it to the page. */}
        <span
          aria-hidden="true"
          style={{ rotate: `${s.tape}deg` }}
          className="absolute -top-3.5 left-1/2 z-10 h-7 w-20 -translate-x-1/2 bg-[rgb(233_224_194/0.8)] shadow-[0_1px_2px_rgb(20_20_18/0.12)]"
        />
        <div className={cn("bg-surface relative overflow-hidden", shape)}>
          {missing ? (
            <span className="border-line text-muted absolute inset-1.5 flex items-center justify-center border border-dashed p-3 text-center font-mono text-[0.58rem] tracking-[0.1em] uppercase">
              {photo.hint}
            </span>
          ) : (
            // Plain <img>: the files are user-dropped and may not exist yet.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo.src}
              alt={photo.caption ?? photo.hint}
              loading="lazy"
              draggable={false}
              // The 404 can land before hydration, when nothing is listening:
              // check the decoded size on mount as well.
              ref={(el) => {
                if (el?.complete && el.naturalWidth === 0) setMissing(true);
              }}
              onError={() => setMissing(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        {photo.caption && !missing && (
          <figcaption className="display-tight text-ink/60 mt-2 px-0.5 text-[0.8rem] italic">
            {photo.caption}
          </figcaption>
        )}
      </figure>
    </li>
  );
}

/**
 * Photos from the room — whiteboards, calls, notes — taped under the copy at
 * a slant, the way they would sit on a wall. Each straightens under the
 * pointer. Empty plates name the photo they are waiting for.
 */
export function Snapshots({ photos }: { photos: Snapshot[] }) {
  return (
    <Reveal
      as="ul"
      stagger={0.09}
      className="mt-14 grid grid-cols-1 items-start gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-14 lg:gap-x-12"
      data-inspect="box"
      data-inspect-name="snapshots"
    >
      {photos.map((photo, i) => (
        <Plate key={photo.src} photo={photo} index={i} />
      ))}
    </Reveal>
  );
}
