# Design direction — "Working File"

The portfolio of a designer who builds. The site is not a brochure about
Divyansh: it is a working file he is still in. You are looking over his
shoulder at a canvas, and the canvas can be inspected like a real design
file.

## Visual thesis

- **Paper, ink, one signal.** Warm paper surfaces (`#F4F1EA`) framed by a
  near-black shell. One cobalt selection colour (`#2440FF`) carries every
  active state: frames, handles, links, the cursor. A second colour
  (`#FF3B5C`) exists only inside Inspect mode, where it draws redlines.
- **Frames, not sections.** Every chapter of the home page is a frame on the
  canvas with a mono label (`01 / Hero`). The header shows which frame you
  are in. There is no layers rail: it was removed as distracting.
- **Decisions, not deliverables.** Case studies are structured as the
  decisions that were made: the problem, the reframe, what was built, what was
  killed, the hard call, the impact, what he'd tell himself now. No
  screenshots; the product moments are rebuilt as small living interfaces
  (Stride's one-decision-per-screen onboarding, Creatr's prompt → screens,
  Bloq's fix-a-page token generation) that the visitor can operate. Creatr's
  case study goes further: its Chat Studio file as a guided prototype, one
  live element per step, marked by a cobalt pointer.
- **He is in the file.** A second cursor labelled "Divyansh" appears at three
  scripted moments — it drags out the hero frame, points at a result, leaves
  a comment pin at the end — then gets out of the way.
- **Inspect mode** (`I`, or the toggle in the header) turns the site into its
  own design spec: live bounding boxes with real measured sizes, type specs
  read from computed styles, a 12-column grid, the token palette. A
  portfolio by someone who built Bloq should survive being inspected.

## Type

- Display: **Bricolage Grotesque** (variable; `opsz`, `wdth`) — set narrow-ish
  and tight at billboard sizes, with its quirks intact.
- Text: **Geist**. Labels and specs: **Geist Mono**, uppercase, tracked.

## Colour

| Token      | Value     | Role                                   |
| ---------- | --------- | -------------------------------------- |
| `--paper`  | `#F4F1EA` | page                                   |
| `--paper-2`| `#EAE6DC` | panels, cards                          |
| `--ink`    | `#141412` | text, the outer shell, the Killed chapters |
| `--muted`  | `#6E6A62` | secondary text                         |
| `--line`   | `#D6D0C2` | hairlines                              |
| `--accent` | `#2440FF` | selection, links, the Contact chapter  |
| `--redline`| `#FF3B5C` | inspect-mode measurements only         |

Each case study has a tint used for its colour field on the work stack and
its hero: Stride steel `#D7E1EC`, Creatr sand `#EADBC2`, Bloq mint `#CFE4D6`.

## Motion stack

- GSAP + ScrollTrigger for every choreography; Lenis driven by the GSAP
  ticker as the single smooth-scroll engine. SplitText (free in GSAP ≥ 3.13)
  for masked line/word/char reveals with the accessible name preserved.
- Hero intro: the ghost cursor drags a selection rectangle over the headline
  block → the rectangle snaps into a labelled frame → the name rises through
  line masks → supporting copy and CTAs → chrome. ≈2.6s total, skipped on
  return visits and under reduced motion.
- Work: a sticky stack of three frames that scale and recede as the next one
  arrives. Principles: oversized rows that open on hover/focus/tap. Trail: one
  pinned viewport; a sine route slides under a lit node while each stop's
  copy crossfades in place. Contact: a hard cut to cobalt.
- Hover language: magnetic CTAs (translate only), arrows that travel,
  underline wipes, a cursor that becomes a label pill. Nothing bounces.
- Header: transparent over the hero, then a translucent paper surface once
  you have scrolled past it so it stays legible over tinted and cobalt frames;
  hides on scroll down, returns on scroll up. The readout in the middle is the
  active frame (`03 / 07 · Work`), animated on change.
- Canvas 2D dot field behind the hero: dots displaced by the pointer,
  selected dots turn cobalt while the frame is drawn. No Three.js — nothing
  in the concept needs depth or displacement.

## Degradation

- No JS: everything is visible and readable; intro elements are only hidden
  once `html.js` is set, with a 3.2s CSS safety valve.
- `prefers-reduced-motion`: no smooth scroll, no scrubbed timelines, no ghost
  cursor, no dot field; reveals render their final state.
- Coarse pointers: no custom cursor, no magnetic motion, no ghost cursor; the
  work stack still stacks; demos are tappable.

## Provenance

No third-party imagery. The interface demos are authored in this repo and
depict the products as described in the case studies; the Creatr prototype is
ported from Divyansh's own Chat Studio design file, sample content included. Every number and claim
is from the résumé or the case studies; nothing was added.
