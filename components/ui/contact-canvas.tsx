/**
 * The background of the last frame: an artboard under construction, reduced
 * to its guides. Column guides and corner crop marks, drawn in the paper
 * colour at very low opacity so the cobalt stays the loudest thing.
 */
export function ContactCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Twelve column guides, at the real gutter, drawn as hairlines rather
          than filled columns so they stay guides and not stripes. */}
      <div
        className="absolute inset-y-0 right-[var(--gutter)] left-[var(--gutter)] hidden grid-cols-12 gap-5 opacity-[0.16] md:grid"
        style={{ color: "var(--fg)" }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="border-l border-current last:border-r" />
        ))}
      </div>

      <svg
        className="absolute inset-0 h-full w-full text-[var(--fg)]"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        {/* Crop marks in every corner. */}
        {(
          [
            [28, 28, 1, 1],
            [28, 28, -1, 1],
            [28, 28, 1, -1],
            [28, 28, -1, -1],
          ] as const
        ).map(([x, y, sx, sy], i) => (
          <g
            key={i}
            opacity="0.3"
            transform={`translate(${sx > 0 ? x : 0} ${sy > 0 ? y : 0}) scale(${sx} ${sy})`}
            style={{
              transformOrigin: `${sx > 0 ? 0 : 100}% ${sy > 0 ? 0 : 100}%`,
              transformBox: "view-box",
            }}
          >
            <path d="M0 0 h22 M0 0 v22" strokeWidth="1" />
          </g>
        ))}
      </svg>

    </div>
  );
}
