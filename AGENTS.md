# Portfolio — project guide

Personal portfolio for Divyansh Shourie, product designer. Next.js 16 (App
Router) + TypeScript + Tailwind v4, GSAP + Lenis for motion. Read `DESIGN.md`
first: the site is a designer's working file, and every component assumes
that metaphor (frames, a frame counter, an inspect mode, a ghost cursor).

## Layout

```txt
app/
  layout.tsx            fonts, providers, header, cursors, inspect layer
  page.tsx              the six frames in order
  work/[slug]/page.tsx  case studies, rendered from content/work.ts blocks
  not-found.tsx         404
  opengraph-image.tsx   OG card
components/
  providers/            smooth-scroll (Lenis on the GSAP ticker), frame-driver
                        (which [data-frame] is active → header), inspect
  motion/               reveal, split-reveal (SplitText), magnetic, counter, marquee
  ui/                   cursor, ghost-cursor, button, frame (selection frame),
                        inspect-layer, dot-field,
                        contact-canvas, photo-canvas
  layout/               site-header, wordmark, section-head
  sections/             hero, proof, work-stack, trail, about, contact
  demos/                stride-onboarding, creatr-prompt, bloq-tokens, fit,
                        creatr-studio and stride-studio (guided prototypes;
                        stride-studio draws a phone and a desktop frame),
                        proto (what the guided prototypes share)
  work/                 case-study renderer, case-rail, read-progress, blocks,
                        scroll-steps (pinned screen that crossfades per step),
                        pain-art (animated line drawings for problem cards),
                        problem-loop (Creatr's "round and round" diagram),
                        compare (before/after slider), attempts-timeline,
                        regions-map (Stride's rollout: 2 → 6 counter beside a
                        dot-grid map of Western Europe, europe-grid.ts from
                        scripts/europe-grid.mjs),
                        launch-card (Product Hunt medal + official badge),
                        snapshots (taped photo plates),
                        demo-video (a recorded walkthrough in the demo frame)
content/
  site.ts               identity, links, nav (three items), hero headline
  work.ts               case studies as typed blocks + the work-card IA
                        (badge, pitch, stats, quote, chips)
  profile.ts            proof, trail, tools, about-canvas corners
lib/
  gsap.ts               registers ScrollTrigger + SplitText; import gsap from here
  motion.ts             shared mutable state (reduce-motion, intro, inspect, frame)
  scroll.ts             useScrollTo (Lenis-aware)
  utils.ts              cn()
app/globals.css         tokens, utilities (label, display, gutter), cursor,
                        inspect overlay, marquee, intro safety valve
```

## Conventions

- The custom cursor's dot and ring are white on `mix-blend-mode: difference`,
  set on the fixed `.cursor` itself (a fixed, z-indexed box is its own
  stacking context, so a blend on its children mixes with nothing). The label
  pill is a separate `.cursor-tag` so it keeps its accent colours.

- Import `gsap` from `@/lib/gsap`, never from `gsap` directly.
- Entrances degrade without JS. `Reveal`/`SplitReveal` hide from inside
  `useGSAP`; hero intro elements use `[data-intro]`, hidden only once
  `html.js` is set (inline script in `layout.tsx`) with a CSS safety valve.
- Respect `prefers-reduced-motion` via `motion.reduce`; Lenis steps aside
  with its `prevent` option; reveals render final state; demos still work.
- One smooth-scroll engine only (Lenis on the GSAP ticker).
- `motion` in `lib/motion.ts` is mutable module state on purpose; do not turn
  it into React state.
- Copy comes from the résumé and the three case studies in `reference/`.
  Do not add metrics or claims that are not in `content/`.
- No em dashes in anything a visitor reads (the review asked twice): use a
  colon, comma, full stop or parentheses. Ranges take an en dash (`2023 –
  2025`), eyebrows and label pairs a middle dot (`01 · the situation`).
  Comments are exempt. The product is "Creatr", never "Creatr Chat Studio".
- The hero is the dot field and the statement, nothing else: the keycaps and
  drifting shapes were removed, and so was the left layers rail (the header's
  frame counter is the only frame navigation). The contact canvas keeps only
  its column guides and crop marks.
- The work cards stick under the header, unless a card is taller than the
  room left: then `--card-h` (measured) pins it by its bottom instead, so the
  "Read the case study" CTA is always on screen before the next card covers it.
- `site.forbes` carries a text fragment (`#:~:text=`) that scrolls the Forbes
  article to the paragraph naming him and highlights it; the Segura trail stop
  and the About list both use it. Stride links go to https://stride-site.com/.
- Inspect mode outlines a broad automatic set (headings, paragraphs, controls,
  figures, frames) as well as anything carrying `data-inspect`. Use
  `data-inspect-name` to override the derived label, `data-inspect="type"` to
  force a type spec, and `data-inspect-ignore` on chrome that should not be
  measured. Sections are `[data-frame]` with a `data-frame-label`; the frame
  list is read from the DOM, not from a constant. Inspect mode has no button:
  the header's toggle was removed, and the I key (frame-driver) is the way in.
- The home page has no Principles frame — it was removed. The trail
  (`components/sections/trail.tsx`) is one pinned viewport, after
  arpitadhir.com: a sine wider than the page, every stop on a crest or a
  trough, slides left under a lit node held at the centre while the active
  stop's copy crossfades in place. The stage is `position: sticky` inside a
  track whose height is the scroll budget (`TRACK` stage heights); a scrubbed
  ScrollTrigger on the track gives the progress. Base CSS is the no-JS and
  reduced-motion layout (a plain list); the pinned layout only applies under
  `html.js` and `prefers-reduced-motion: no-preference`. Off-stops are
  `visibility: hidden`, which the inspect layer respects.
- Case studies have one section rail, `CaseRail`. Body copy, pull quotes and
  the reframe quote run the full width of the content column, like the
  images; only display headings keep a `ch` measure. A `features` block with `layout: "steps"` renders
  `ScrollSteps`: the screen sticks beside the copy and crossfades to each
  item's `images` as that item crosses 55% of the viewport. An item with more
  than one image holds its copy (sticky) while spacer "beats" below it move
  the screen on. `shape` is `portrait` (Bloq, 5:7) or `landscape` (Creatr,
  36:25) or `phone` (Stride, 375:812 screens drawn inside a CSS iPhone,
  `.iphone*` in globals.css, sized in `cqw` so it scales as one piece);
  portrait and landscape screens are `object-contain`, never cropped, phone
  screens fill the phone from the top, and the live one opens full size.
  Same pattern as the trail: base CSS is the list, the pinned layout only
  applies under `html.js` and `prefers-reduced-motion: no-preference`, from
  `md` (48rem); landscape gets the wider screen column from `xl`. A `text`
  block's `cards` render its points as small numbered cards with a title and
  a drawing (`components/work/pain-art.tsx`: ink strokes, white fills, one
  accent; each moves a little while on screen through the `pa-*` keyframes)
  instead of `bullets`, laid out by container queries on the column. Its
  `figure` is a labelled frame that opens the file full size, and its `loop`
  is Creatr's problem diagram (`problem-loop.tsx`), both before the
  statement.
- Other blocks: `compare` is a before/after slider (`compare.tsx`, the
  divider follows the pointer, a hidden range input keeps it keyboard
  reachable); `attempts` draws each failed placement against the flow it sat
  in (`attempts-timeline.tsx`); `markets` is Stride's outcome, the regions
  the company operates in (`regions-map.tsx`: on arrival the selection hops
  from country to country as each opens and the counter ticks with it; the
  markup is the final state) with why they are the measure. The countries
  and their order are an assumption awaiting confirmation; the case study
  only gives the counts. A `hardcall` heading runs to `30ch`.
- Bloq's `launch` block is the Product Hunt call to action: a medal drawn in
  the pain-art style (the rank ticks down to #7 on arrival) beside Product
  Hunt's own featured badge, an `<img>` served by them with the live upvote
  count — no iframe, so none of their analytics. A `hardcall` block's
  `photos` are taped plates (`components/work/snapshots.tsx`); like the About
  canvas, each renders an empty plate naming what it wants if its file is
  missing from `public/work/creatr/` (all four are in, from the designer's
  Drive). A photo's `shape` overrides the scatter's plate shape; the two
  screen grabs are `wide` (2:1) so the faces on the call are not cropped.
- The Creatr case study's "What we built" demo is `creatr-studio`: the
  `Creatr Chat Studio.dc.html` design file ported to React (`model.ts` is its state,
  one file per surface), walked as a guided prototype. `STEPS` in
  `index.tsx` is the path; each step leaves one element live, which a screen
  marks with `{...hot("id")}` — everything else is inert. A step's `load`
  is the wait before it is ready, taken from the zip's `Creatr
  Prototype.dc.html` (`loading.tsx`): the thread "thinks" in place before the
  brief, PRD and features; wireframes and designs generate under an overlay
  on the step before. Nothing is live during a wait, and Back/Restart cancel
  it. The ring and the "Click" pointer are drawn over the scaled app at page
  scale, so they stay legible on a phone; a click that misses pulses the ring. The app is
  1440×992 scaled to the column, with a full-screen mode (portal, Lenis
  stopped). Inner scroll areas are `overflow: hidden` so the page scroll is
  never trapped; the thread glides to its end in code. The home work card
  still uses `creatr-prompt`. A `features` block's `demo.label` replaces
  the frame tab, and a `demo.video` (Bloq's walkthrough, `public/work/bloq/`)
  plays in the frame instead of the rebuilt demo: muted, looping while on
  screen, poster plus native controls under reduced motion. The home card
  keeps the rebuilt demo.
- The Stride case study's "What I built" demo is `stride-desktop`: the
  desktop frame (1440×1024) of the zip's `Stride Prototype v2.dc.html`,
  ported like the phone (`desktop-model.ts` the moving styles, `desktop.tsx`
  the markup) and opening on a sign-up screen whose quotes rotate every 6s.
  `stride-studio` is the mobile frame of the same file, ported to React
  the same way (`model.ts` is the state and view, `phone.tsx` the 375×812
  phone); `index.tsx` drives either device along one set of steps. The path
  runs from the welcome sheet through one decision per screen to
  the finish-setup queue, where publishing stays locked until the fourth
  detail is saved, and on to the dashboard (a 2x capture of `Stride
  Dashboard.dc.html` behind the file's own splash). Screen changes and the
  queue's card shuffle use the file's timings (170ms / 300ms); nothing is
  live while they run. Its fonts are Outfit and Inter (next/font, not
  preloaded) and a self-hosted Material Symbols subset (`Stride Symbols` in
  globals.css) holding only the glyphs the phone draws; its keyframes are the
  file's, prefixed `sp-`. The home card keeps `stride-onboarding`.
  `components/demos/proto.tsx` holds what both guided prototypes share: the
  fit-to-frame scale, the pointer, the step bar and full screen.
- Creatr's "What we built" steps are four screens, one per item, in the order
  of the designer's Figma feedback: new build, brief, flow map, design editor
  with the Ask panel. The last two are 2x captures of `creatr-studio` itself.
- `public/about/*.jpg` backs the About drag canvas (six photos from the
  designer's Drive, resized to ~960px); each slot renders an empty plate
  naming what it wants if its file goes missing (`corners` in profile.ts).

## Verifying visually

A Playwright harness is not part of the repo; the build was checked with
headless Chrome at 1440×900 and 390×844 (hero intro mid-state and settled,
every frame, inspect mode, the ghost-cursor moments, the case studies, 404).
`window.scrollTo` in small steps keeps Lenis and ScrollTrigger honest when
scripting a scroll.

## Checks

```bash
npm run dev
npm run build    # also typechecks
npm run lint
```

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
