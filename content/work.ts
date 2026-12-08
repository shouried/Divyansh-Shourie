/**
 * Case studies, as typed blocks. Every sentence here comes from the three
 * case-study documents in `reference/`; the editorial notes in those
 * documents ("image slot", "needs sourcing") are deliberately left out.
 */

/** The `-studio` demos are guided prototypes rather than looping demos. */
export type DemoId =
  "stride" | "stride-studio" | "stride-desktop" | "creatr" | "creatr-studio" | "bloq";

/** Line drawings for illustrated problem cards (components/work/pain-art.tsx). */
export type PainArtId = "stack" | "clock" | "mismatch" | "repaint" | "calendar";

/** A screen or photo in `public/`. */
export type Shot = { src: string; alt: string };

/** One placement tried for a control, or (`won`) the one that held. */
export type Attempt = {
  label: string;
  /** Set large: the short verdict. */
  verdict: string;
  title: string;
  line: string;
  /** Where on the flow (0–100) it sat; the answer has none. */
  at?: number;
  won?: boolean;
};

export type Region = { code: string; name: string };

/** The rollout map: countries by grid code (see components/work/europe-grid.ts). */
export type Regions = {
  label: string;
  /** Live before the change, already lit when the map arrives. */
  before: Region[];
  /** Opened after it, one at a time, in this order. */
  opened: Region[];
  /** Committed but not live yet. */
  pipeline: Region[];
  statement?: string;
  caption?: string;
};

/** A screen recording in `public/`, with a still for before it plays. */
export type Video = Shot & { poster: string; width: number; height: number };

/**
 * A full-width image in a labelled frame, like a layer on the canvas.
 * `width`/`height` are the file's pixels.
 */
export type Figure = Shot & {
  width: number;
  height: number;
  /** The frame tab. */
  label: string;
  caption?: string;
};

/**
 * A casual photo pinned beside the copy. Until `src` exists in `public/`
 * the plate stays empty and names what it wants (`hint`).
 */
export type Snapshot = {
  src: string;
  hint: string;
  caption?: string;
  /** Overrides the plate's shape from the scatter; `wide` is 2:1, for screen grabs. */
  shape?: "landscape" | "portrait" | "square" | "wide";
};

export type Block =
  | {
      type: "text";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      paragraphs: string[];
      bullets?: string[];
      /** Bullets as small numbered, illustrated cards; rendered in place of `bullets`. */
      cards?: { art: PainArtId; title: string; text: string }[];
      after?: string[];
      statement?: string;
      figure?: Figure;
      /** The "round and round" loop diagram (problem-loop.tsx), before the statement. */
      loop?: { label: string; caption?: string };
    }
  | {
      type: "reframe";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      paragraphs: string[];
      quote: { text: string; cite?: string };
      after: string[];
      /** Closes the section, after the copy. */
      figure?: Figure;
    }
  | {
      type: "constraints";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      intro: string;
      items: { flag: string; title: string; body: string; ruledOut: boolean }[];
      outro?: string;
    }
  | {
      /** One screen, before and after, split by a divider the reader drags. */
      type: "compare";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      intro?: string;
      before: Shot;
      after: Shot;
      /** Both files' proportions. */
      width: number;
      height: number;
      caption?: string;
    }
  | {
      type: "features";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      intro?: string;
      /**
       * `label` replaces the frame's "Demo · rebuilt, interactive" tab. A
       * `video` (a recorded walkthrough) plays in the frame instead of `id`.
       */
      demo: { id: DemoId; caption: string; label?: string; video?: Video };
      /**
       * `steps`: the items scroll past a pinned screen showing their `images`
       * in turn: an item with two images holds its copy while the screen
       * moves on. `shape` is the screen's proportions: a plugin window, a
       * desktop app, or a phone.
       */
      layout?: "list" | "steps";
      shape?: "portrait" | "landscape" | "phone";
      items: {
        title: string;
        body: string;
        aside?: string;
        tag?: string;
        images?: Shot[];
      }[];
    }
  | {
      type: "killed";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      intro?: string;
      items: {
        stamp: "dead" | "open";
        label: string;
        title: string;
        body: string;
        verdictLabel: string;
        verdict: string;
      }[];
    }
  | {
      /** Failed attempts and the answer, drawn against the flow they sat in. */
      type: "attempts";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      intro: string;
      items: Attempt[];
      takeaway: string;
    }
  | {
      type: "hardcall";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      paragraphs?: string[];
      items?: { stamp: string; title: string; body: string[] }[];
      outro?: string;
      /** Photos from the room, pinned under the copy. */
      photos?: Snapshot[];
    }
  | {
      type: "impact";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      intro?: string;
      stats: { value: string; label: string }[];
      outcomes?: { title: string; body: string }[];
      link?: { label: string; href: string };
    }
  | {
      /**
       * Success measured against the brief: the regions the company operates
       * in, why they are the measure, a note, then smaller outcomes "along
       * the way".
       */
      type: "markets";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      lead: string;
      regions: Regions;
      why: { title: string; body: string }[];
      note?: string;
      outcomes?: { title: string; body: string }[];
    }
  | {
      /** Where the product shipped: a launch card with the official badge. */
      type: "launch";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      body: string;
      /** The placing, drawn as a medal: `value` in the middle, `label` round the rim. */
      rank: { value: number; label: string };
      href: string;
      cta: string;
      badge: Shot & { width: number; height: number };
    }
  | {
      type: "reflection";
      id: string;
      nav: string;
      eyebrow?: string;
      heading: string;
      items: { title: string; body: string }[];
    };

export type Project = {
  slug: string;
  title: string;
  /** Short, for cards and nav. */
  kicker: string;
  /** The one-line thesis on the card. */
  summary: string;
  /** The case-study headline. `kill` is the part set in the signal colour. */
  headline: { kill?: string; rest: string };
  dek: string;
  year: string;
  role: string;
  /** The pill at the top-right of the card: the one credential that lands. */
  badge: string;
  /** The card pitch. Objects are set in the display face: the numbers. */
  pitch: (string | { b: string })[];
  /** Three numbers, ruled apart, on the card. */
  stats: { value: string; label: string }[];
  /** The sentence that turned the project, and where it came from. */
  quote: { text: string; cite: string };
  /** Discipline chips along the bottom of the card. */
  chips: string[];
  outcome: { value: string; label: string };
  tags: string[];
  meta: { k: string; v: string; sub: string }[];
  tint: string;
  demo: DemoId;
  tldr: string[];
  links?: { label: string; href: string }[];
  blocks: Block[];
};

export const projects: Project[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "creatr",
    title: "Creatr",
    kicker: "Idea to product",
    summary:
      "Prompt to editable product screens in minutes. Founding designer in a team of four; 10K users in the first month and the product that anchored a $1.2M seed.",
    headline: {
      kill: "From prompt to product in minutes:",
      rest: "how Creatr hit 10K users in its first month and anchored a $1.2M seed raise",
    },
    dek: "Creatr turns plain-language prompts into editable product designs. I joined as the founding designer in a team of four and owned product, design, and customer success from first concept to funded company.",
    year: "2023 – 2025",
    role: "Founding Designer → Head of Product",
    badge: "Accel-backed",
    pitch: [
      "Type a sentence, get editable product screens. Launched in five months with a team of four. ",
      { b: "10K users" },
      " in the first month, and the working product anchored a ",
      { b: "$1.2M seed" },
      " six weeks later.",
    ],
    stats: [
      { value: "10K+", label: "users, month one" },
      { value: "$1.2M", label: "seed raised" },
      { value: "15K+", label: "users today" },
    ],
    quote: {
      text: "Never build a design tool for designers.",
      cite: "the interview that repositioned the product",
    },
    chips: ["AI", "0 → 1", "Product strategy", "Research", "Customer success"],
    outcome: { value: "$1.2M", label: "seed raised six weeks after launch" },
    tags: ["AI", "0 → 1", "Founding designer"],
    meta: [
      { k: "Role", v: "Founding Designer", sub: "Product · Design · CS" },
      { k: "Team", v: "4 people", sub: "2 eng · 2 non-tech" },
      { k: "Timeline", v: "~5 months", sub: "concept → launch" },
      { k: "Outcome", v: "10K+ users", sub: "$1.2M seed" },
    ],
    tint: "#EADBC2",
    demo: "creatr",
    tldr: [
      "We launched Creatr in under five months with a team of four: 2–3K sign-ups on launch day, 10K+ users in the first month, and the working product anchored the $1.2M seed round that closed six weeks later.",
    ],
    links: [{ label: "getcreatr.com", href: "https://getcreatr.com/" }],
    blocks: [
      {
        type: "text",
        id: "why",
        nav: "Why it mattered",
        eyebrow: "why did this project matter to the business",
        heading: "Why this mattered",
        paragraphs: [
          "This was late 2023. There was no Claude Artifacts, no GPT design mode; \"type a sentence, get an editable UI\" did not exist as a product category yet. Design wasn't supporting the business; it was the business: Creatr was the first tool able to generate actual mobile UI from a prompt, not just wireframes. Uizard (later acquired by Miro) and Google's Stitch both topped out at wireframe-level output at the time. That gap was the entire demo.",
        ],
      },
      {
        type: "text",
        id: "problem",
        nav: "Problem",
        eyebrow: "what problem were we solving",
        heading: "The problem",
        paragraphs: [
          "Early-stage teams and product managers don't struggle with ideas; they struggle with the distance between an idea and something visual enough to test, pitch, or hand to engineering. In two months of interviews with 80+ founders, product leads, and indie hackers, the same pattern repeated: ideas lived in docs, whiteboard photos, and Slack threads. Turning them into screens meant either waiting on a designer or fighting a tool built for one.",
        ],
        loop: {
          label: "How products got built · round and round",
          caption:
            "Idea to docs, feedback, docs again, wireframes, then designer, PM and dev, and back to docs. Every round is another week before anything can be tested, pitched or built.",
        },
        statement:
          "The bet: collapse idea-to-interface from weeks to minutes, and you change who gets to build products.",
      },
      {
        type: "reframe",
        id: "reframe",
        nav: "Reframe",
        eyebrow: "the moment everything flipped",
        heading: "The reframe",
        paragraphs: [
          "We started out chasing the obvious ambition: a canvas-based tool in Figma's direction, powered by AI. Every user conversation made it worse: each designer wanted a different missing feature, a different workflow, a different reason we weren't Figma yet. We were accumulating a wishlist, not converging on a product.",
        ],
        quote: {
          text: "Never build a design tool for designers.",
          cite: "senior designer, Airtel, during a user interview",
        },
        after: [
          "Designers already had their tool, and infinite patience for its complexity. The people drowning were upstream of design: product managers writing PRDs and describing screens in words, hating every minute of it. We already had the tech to parse a PRD and generate wireframes, and that was literally a PM's job, automated.",
          "So we repositioned: Creatr became a prototyping tool for product managers. Type what you need, get design-quality screens, hand them to your designer as a reference or your engineer as a spec. In later versions, teams could upload their own design system and Creatr would generate screens in it: output that dropped into their real workflow instead of a lookalike mockup.",
        ],
        figure: {
          src: "/work/creatr/reframe-pipeline.png",
          alt: "The generation pipeline as a flow: a text prompt becomes user flows, a validator splits them into screens with jobs to be done, each screen goes through IA, sequence correction, RAG-based component selection and a screen JSON, and a rating agent checks components and the finished screen before it is final.",
          width: 2000,
          height: 892,
          label: "Flow · prompt → flows → screens → components",
        },
      },
      {
        type: "features",
        id: "built",
        nav: "Built",
        eyebrow: "what we shipped",
        heading: "What we built",
        intro:
          "One input, minutes to output: describe the product you need, get editable screens on canvas, grouped, structured and ready to refine or export.",
        demo: {
          id: "creatr-studio",
          label: "Prototype · follow the pointer",
          caption:
            "Creatr as a clickable prototype: one thread that carries an idea through the brief, the PRD, the feature pick, wireframes and designs. Only the next step is live; the pointer marks it.",
        },
        layout: "steps",
        shape: "landscape",
        items: [
          {
            title: "Generate on demand, not everything at once",
            body: "Creatr generates 2 to 3 screens at a time, with one-click generation for what comes next, so users steer the product's growth instead of getting dumped 25 screens of assumptions.",
            aside:
              "Traced to a customer call with an ex-Disney/ESPN PM who wanted control back from AI.",
            images: [
              {
                src: "/work/creatr/built-01-new-build.png",
                alt: "Creatr's new build screen: one prompt, “Build me a fitness app”, ready to start",
              },
            ],
          },
          {
            title: "A brief that asks before it assumes",
            body: "A one-line idea becomes a real starting point through a few targeted questions: who it's for, how deep the document should go, and what context to pull from. Answer in your own words or pick a suggestion, and the PRD drafts from there.",
            images: [
              {
                src: "/work/creatr/built-02-brief.png",
                alt: "The brief: three questions Creatr asks before it drafts the PRD",
              },
            ],
          },
          {
            title: "Every flow, broken into screens",
            body: "A feature like Activity tracking splits into its real user flows: starting a GPS-tracked activity, tracking indoors, logging manually, syncing with a wearable. Each flow maps out its own screens automatically, ready to generate full designs from.",
            images: [
              {
                src: "/work/creatr/built-03-flow-map.png",
                alt: "The flow map: the activity-tracking feature split into four user flows, each a row of wireframe screens",
              },
            ],
          },
          {
            title: "Screens you can actually edit",
            body: "A real design editor, not just a preview: select any screen, layer, or section and ask for changes directly. Request layout options, adjust type or spacing, or apply an edit across every instance at once, all without leaving the canvas.",
            images: [
              {
                src: "/work/creatr/built-04-design-editor.png",
                alt: "The design editor: three generated screens on the canvas, one selected, with the Ask panel open to change it in plain language",
              },
            ],
          },
        ],
      },
      {
        type: "killed",
        id: "killed",
        nav: "Killed",
        eyebrow: "what didn't survive",
        heading: "What we killed",
        intro:
          "The product above is the survivor. Two earlier versions of Creatr had to die first.",
        items: [
          {
            stamp: "dead",
            label: "Concept A",
            title: "The full pipeline: PRD → wireframes → design",
            body: "Start with a PRD, generate wireframes from it, generate designs from those. In supervised sessions with internal company teams, it worked: a full cycle in ~30 minutes with active input.",
            verdictLabel: "Why it died",
            verdict:
              "It only worked because we were in the room. The moment users ran it without us educating and hand-holding at every step, the journey collapsed. A product that needs its founders present isn't a product.",
          },
          {
            stamp: "dead",
            label: "Concept B",
            title: "Whole flows at once: 20–25 screens per generation",
            body: "Generate a complete user flow in one shot. Impressive in a demo, wrong everywhere else.",
            verdictLabel: "Why it died",
            verdict:
              "Slow to generate, expensive in tokens, and dumped an unnavigable wall of screens onto the canvas. The product was assuming the user's product instead of asking. We cut generation to 2–3 screens with on-demand expansion, and everything improved at once: speed, cost, and comprehension.",
          },
        ],
      },
      {
        type: "hardcall",
        id: "hardcall",
        nav: "Hard call",
        eyebrow: "the hardest call",
        heading: "Killing Concept A took three weeks, not a whiteboard.",
        paragraphs: [
          "Killing Concept A wasn't a whiteboard decision; it took two to three weeks to make the case internally. I was running every user conversation, so I saw the failure pattern before anyone else did, and the pipeline was wired deep into how the product was built: walking away meant real engineering cost at a moment we had no time to waste.",
          "I kept bringing the evidence, session after session of users getting lost without us, until the accumulated user pain made the decision undeniable. We refocused on prompt-to-design, and in later versions I found ways to restore the pipeline's structure through design alone, without forcing the journey on anyone.",
        ],
        // From the designer's Drive; the two screen grabs are 2:1.
        photos: [
          {
            src: "/work/creatr/room-01.jpg",
            hint: "the first flows, on the whiteboard",
          },
          {
            src: "/work/creatr/room-02.jpg",
            hint: "a call with a client",
            shape: "wide",
          },
          { src: "/work/creatr/room-03.jpg", hint: "the pipeline, sketched" },
          {
            src: "/work/creatr/room-04.jpg",
            hint: "the team, deciding",
            shape: "wide",
          },
        ],
      },
      {
        type: "impact",
        id: "impact",
        nav: "Impact",
        eyebrow: "what happened",
        heading: "Impact",
        stats: [
          { value: "~5 mo", label: "Concept to public launch, team of four" },
          { value: "10K+", label: "Users in the first month · 2–3K on launch day" },
          {
            value: "$1.2M",
            label: "Seed raised six weeks after launch, product as centrepiece",
          },
        ],
        link: { label: "Creatr is still live today", href: "https://getcreatr.com/" },
      },
      {
        type: "reflection",
        id: "reflection",
        nav: "Reflection",
        eyebrow: "what I'd tell myself now",
        heading: "Reflection",
        items: [
          {
            title: "Your users will name your product's real category before you do",
            body: "We spent months trying to out-Figma Figma. One sentence from one user (someone we were listening to, not pitching) was worth more than our entire roadmap. Research isn't a phase; it's where direction comes from.",
          },
          {
            title: "A product that only works with you in the room doesn't work",
            body: "Our pipeline demoed beautifully and failed silently. Ever since, my test for any flow is: does this survive the user being alone, confused, and impatient? If it needs a guide, it's not done.",
          },
          {
            title: "Doing customer success myself changed what I designed",
            body: "The insight that reshaped Creatr didn't come from a research report; it came from a support conversation. An ex-PM from Disney and ESPN told me, almost in these words, that he didn't want AI making decisions for him; he wanted control back. Taking that conversation directly, not through a research layer, meant it reached me raw and became the lens for every decision after. Owning CS wasn't a distraction from design. It was my highest-signal research channel.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "stride",
    title: "Stride",
    kicker: "Self-serve onboarding",
    summary:
      "Onboarding for 3,000+ businesses and 10M+ visitors a year, rebuilt for self-service on a live product, with no previews, no rebuild, and three languages at once.",
    headline: {
      kill: "No previews. No rebuild.",
      rest: "Onboarding for 3,000+ businesses and 10M+ visitors a year.",
    },
    dek: "Stride (formerly CentralApp) was moving from sales-led onboarding (a human on every call) to self-service. I led product design on the rebuild: sole designer with three engineers and the founder, on a live product where nothing could be thrown away and most of the engagement patterns I'd normally reach for were off the table.",
    year: "2025 – 2026",
    role: "Lead UX/UI Designer",
    badge: "Live product",
    pitch: [
      "Moving ",
      { b: "3,000+" },
      " European small businesses from sales-led onboarding to self-serve: no live previews, no rebuild, three languages at once. Sole designer with three engineers and the founder, on a product serving ",
      { b: "10M+ visitors" },
      " a year.",
    ],
    stats: [
      { value: "3K+", label: "businesses onboarded" },
      { value: "10M+", label: "visitors a year" },
      { value: "3", label: "languages, one layout" },
    ],
    quote: {
      text: "When you can’t make a flow feel short, make it make sense.",
      cite: "the reframe that replaced gamification",
    },
    chips: ["SaaS", "Onboarding", "Design system", "Mobile-first", "EN · FR · DE"],
    outcome: { value: "1 gate", label: "at exactly one moment: publishing" },
    tags: ["SaaS", "Live product", "Self-serve pivot"],
    meta: [
      { k: "Role", v: "Design Lead", sub: "Sole designer" },
      { k: "Team", v: "4 people", sub: "2 FE · 1 BE · founder" },
      { k: "Timeline", v: "Dec – May", sub: "onboarding → rollout" },
      { k: "Scope", v: "Onboarding", sub: "design system · flows · screens" },
    ],
    tint: "#D7E1EC",
    demo: "stride",
    links: [{ label: "stride-site.com", href: "https://stride-site.com/" }],
    tldr: [
      "Stride's onboarding worked because a salesperson walked every business through it. That doesn't scale, and the company was pivoting to self-service, so the interface had to absorb everything the human used to do.",
      "I couldn't rebuild from scratch, and I lost the two patterns I wanted most. What was left was structure.",
    ],
    blocks: [
      {
        type: "compare",
        id: "before-after",
        nav: "Before · after",
        eyebrow: "before · after",
        heading: "The same onboarding, rebuilt",
        before: {
          src: "/work/stride/before-mobile.png",
          alt: "Before: the old CentralApp onboarding on a phone, a log-in form, a create-your-website form of required fields, and a long list of information to fill in",
        },
        after: {
          src: "/work/stride/after-mobile.png",
          alt: "After: Stride's welcome screen, one question on the next, and a single detail card with the publish button locked until the last one is saved",
        },
        width: 1600,
        height: 1000,
      },
      {
        type: "text",
        id: "situation",
        nav: "Situation",
        eyebrow: "01 · the situation",
        heading: "A human on every call",
        paragraphs: [
          "Stride serves small European businesses (restaurants, shops, salons) with websites and online marketing. Every new business was onboarded by a person: a sales or customer executive walked them through setup on a call, or gathered their information and filled it in internally. That works until you want to grow.",
          "The company moved to self-service to free the sales team and serve businesses too small to justify a call. I was brought in after that decision was made. I didn't choose the direction, I owned carrying it out.",
          "To understand what the interface would have to absorb, I worked through more than fifteen competitor sign-up flows and spent significant time with the founder, also the technical lead, pulling apart what our own flow quietly assumed a human would be present for.",
        ],
        statement:
          "This wasn't a blank page. Thousands of businesses were already using it.",
      },
      {
        type: "text",
        id: "problem",
        nav: "Problem",
        eyebrow: "02 · the problem",
        heading: "Nothing happened if you skipped it",
        paragraphs: [
          "The obvious problem was that onboarding needed a human. The more interesting one showed up underneath it.",
          "Onboarding ran in three sub-flows: company creation, onboarding proper, and publish. After the sales call ended, users still had to complete a checklist of required inputs: roughly a dozen fields covering legal information, verifications, social links, branding assets. Almost nobody did.",
          "The reason wasn't laziness or bad copy. You could bypass the entire checklist and publish anyway. So incomplete websites went live, and the cleanup came back as support back-and-forth with the team, the exact human cost self-service was supposed to remove.",
        ],
        statement:
          "The checklist had no consequence attached to it. That was the actual design problem.",
      },
      {
        type: "constraints",
        id: "constraints",
        nav: "Constraints",
        eyebrow: "03 · constraints",
        heading: "What I was designing against",
        intro:
          "Before any solution, here's what was ruled out. The constraints shaped this design far more than any best practice did.",
        items: [
          {
            flag: "Ruled out",
            title: "Live previews",
            body: "I pushed hard for showing the website update as users picked a theme: industry standard, and the clearest way to make setup feel worthwhile. Rejected: previews aren't practical on mobile, and scarce engineering bandwidth wasn't going to a pattern most users would never see. I argued that users of competing platforms still get it on desktop and it sets expectations. I lost.",
            ruledOut: true,
          },
          {
            flag: "Ruled out",
            title: "Gamification",
            body: "Progress bars, streaks, animation: the playbook for making a long flow feel light. Cut for engineering bandwidth and the cost of reworking existing code.",
            ruledOut: true,
          },
          {
            flag: "Ruled out",
            title: "Rebuilding from scratch",
            body: "Live product, live users, ship-in-parts. Every change had to be an upgrade to something that already existed.",
            ruledOut: true,
          },
          {
            flag: "Constraint",
            title: "Three languages at once",
            body: "English, French, German simultaneously. A label that fits in one overflows in another, which quietly constrained every element I could use.",
            ruledOut: false,
          },
        ],
      },
      {
        type: "reframe",
        id: "reframe",
        nav: "Reframe",
        eyebrow: "04 · the reframe",
        heading: "What everyone gets wrong about onboarding",
        paragraphs: [
          "Every article, every best-practice doc, every competitor flow I studied (more than fifteen) points the same direction: fewer steps, less friction, get the user through as fast as possible.",
        ],
        quote: { text: "That advice was wrong for my users." },
        after: [
          "Business owners setting up their own website weren't looking for the fastest possible exit. They were doing something that mattered to their business, and they were willing to spend real time on it, as long as the time felt like it was going somewhere. What made them quit wasn't length. It was a screen with five required fields and no sense of what any of them were for.",
          "So I stopped optimising for fewer steps and started optimising for momentum. A longer flow that feels like a sequence of small wins beats a short one that feels like a form.",
        ],
      },
      {
        type: "attempts",
        id: "attempts",
        nav: "What failed",
        eyebrow: "05 · what didn't work",
        heading: "Three attempts at one button",
        intro:
          "We kept the option to talk to a human; taking it away would have punished exactly the users who needed the most help. The question was where to put that choice. It seemed trivial. It took three attempts.",
        items: [
          {
            label: "Attempt 01",
            verdict: "Too early",
            title: "Right after company creation",
            line: "Setup still looked easy, so users said no, then got stuck alone later.",
            at: 24,
          },
          {
            label: "Attempt 02",
            verdict: "Too late",
            title: "Near the end of the second sub-flow",
            line: "The users who needed help had already dropped off.",
            at: 63,
          },
          {
            label: "What worked",
            verdict: "Always in reach",
            title: "Not a single screen at all",
            line: "Help within reach on every step, most of all at the hard part.",
            won: true,
          },
        ],
        takeaway: "Timing mattered more than the button.",
      },
      {
        type: "features",
        id: "built",
        nav: "Built",
        eyebrow: "06 · the redesign",
        heading: "What I built",
        demo: {
          id: "stride-desktop",
          label: "Prototype · follow the pointer",
          caption:
            "Stride's onboarding on desktop as a clickable prototype, walked the way a restaurant owner would: one decision per screen, then the four details a page can't go live without. Each one leaves the queue as it is saved, and publishing stays locked until the last is in.",
        },
        layout: "steps",
        shape: "phone",
        items: [
          {
            title: "Onboarding that feels like it's already working",
            body: "A choice upfront: build a site from scratch by answering a few questions, or import an existing business profile from Google to pull details in automatically.",
            images: [
              {
                src: "/work/stride/built-01-account-type.png",
                alt: "Choose an account type: build from scratch, or import the business profile from Google",
              },
            ],
          },
          {
            title: "Purpose first, direction after",
            body: "Selecting what the website is for, like Restaurants, shapes everything that follows. Recommended categories are surfaced by default, with a free-text option for anything that doesn't fit, so the rest of setup can tailor itself automatically.",
            images: [
              {
                src: "/work/stride/built-02-purpose.png",
                alt: "What is the primary purpose of your website: Restaurants picked from the recommended categories",
              },
            ],
          },
          {
            title: "Features suggested, not searched for",
            body: "Based on the purpose selected, relevant tools are recommended automatically: table booking, food ordering, menu management, messenger and chat for a restaurant. All four are added by default, with room to explore more or skip entirely.",
            images: [
              {
                src: "/work/stride/built-03-features.png",
                alt: "Add features: four tools recommended for restaurants, already added",
              },
            ],
          },
          {
            title: "A dashboard built around what needs attention",
            body: "Quick actions for the most common updates sit right at the top, alongside a section that surfaces what actually needs a response today, like pending reservations, so the owner knows exactly what to do next.",
            images: [
              {
                src: "/work/stride/built-04-dashboard.png",
                alt: "The dashboard on a phone: quick actions, then reservations awaiting a reply today",
              },
            ],
          },
        ],
      },
      {
        type: "hardcall",
        id: "hardcall",
        nav: "Hard call",
        eyebrow: "07 · the hard call",
        heading: "What I didn't get to build",
        items: [
          {
            stamp: "Pushed for it · Lost",
            title: "Live previews",
            body: [
              "I made the case more than once: it's what every comparable platform does, it's the clearest way to show a user their effort is producing something real, and users of those platforms encounter it on desktop even if they mostly work on mobile. The counter-argument was practical and, on its own terms, fair: with ~90% of users on phones and a three-person engineering team, building a pattern most people would never see wasn't a defensible use of bandwidth.",
              "What it cost: the preview wasn't a feature, it was the structural premise for how onboarding screens would be laid out. Losing it meant solving the entire engagement problem through UX alone (sequencing, hierarchy, copy) with no visual payoff to lean on. Much of the redesign above exists because that option was gone.",
            ],
          },
          {
            stamp: "Cut for bandwidth",
            title: "Gamification",
            body: [
              "Progress mechanics, streaks, animated feedback. Cut for engineering bandwidth and the cost of touching legacy code. Same consequence: no shortcuts to making a long flow feel light.",
            ],
          },
        ],
      },
      {
        type: "compare",
        id: "desktop",
        nav: "Desktop",
        eyebrow: "08 · on desktop",
        heading: "The dashboard, before and after",
        before: {
          src: "/work/stride/before-desktop.png",
          alt: "Before: the old CentralApp dashboard, a grid of equal panels for the website, onboarding assistant, inbox, quick actions and internal onboarding requests",
        },
        after: {
          src: "/work/stride/after-desktop.png",
          alt: "After: the Stride dashboard, the live website up top with its visits, quick actions, then reservations and messages that need a reply today",
        },
        width: 1600,
        height: 1000,
      },
      {
        type: "reflection",
        id: "reflection",
        nav: "Reflection",
        eyebrow: "09 · what I'd tell myself now",
        heading: "Reflection",
        items: [
          {
            title: "Best practice is a starting point, not an answer",
            body: "Fifteen competitor flows and every article said the same thing: shorten it. My users wanted the opposite: length was fine, opacity wasn't. Design advice is written for an average user who doesn't exist.",
          },
          {
            title:
              "When the tool you want gets taken away, check whether you needed it",
            body: "Losing previews felt like losing the project's spine. It forced me to solve engagement through sequencing and hierarchy instead of visual feedback, and the result is more durable for it, because it doesn't depend on a device capability or an animation budget I was never going to get.",
          },
          {
            title: "Placement problems are often existence problems",
            body: "Moving the help option early failed, moving it late failed, and the two failures had opposite causes, which is the tell. When two opposite fixes break the same way, the assumption they share is the thing that's wrong.",
          },
          {
            title: "Show the work, not the intent",
            body: "The fastest change I made wasn't to the product; it was to how I proposed things. Finished-looking output instead of described ideas turned a slow rejection loop into quick decisions. Ambiguity is expensive when the reviewer is thinking about implementation cost.",
          },
        ],
      },
      {
        type: "markets",
        id: "outcome",
        nav: "Outcome",
        eyebrow: "10 · how success is measured",
        heading: "Success, measured against the brief",
        lead: "Completion rate, time to finish and drop-off would say whether the screens got better. The company didn't go self-service because onboarding felt clunky: it went self-service to free the sales team and open new countries. So that is what this work is measured against.",
        // Which countries, and in what order, is unconfirmed: the case study
        // gives only the counts (2 → 6, three in the pipeline).
        regions: {
          label: "Regions the company operates in",
          before: [
            { code: "B", name: "Belgium" },
            { code: "F", name: "France" },
          ],
          opened: [
            { code: "N", name: "Netherlands" },
            { code: "G", name: "Germany" },
            { code: "S", name: "Spain" },
            { code: "I", name: "Italy" },
          ],
          pipeline: [
            { code: "C", name: "Switzerland" },
            { code: "A", name: "Austria" },
            { code: "P", name: "Portugal" },
          ],
        },
        why: [
          {
            title: "Onboarding was the wall",
            body: "Sales-led onboarding wasn't just expensive, it was a hard dependency. Opening a country meant hiring people who spoke its language to walk every customer through setup, so market entry moved at hiring speed. Self-service doesn't make onboarding cheaper; it makes it language-scalable. The product does the explaining, in-language, with no one from the company on the call.",
          },
          {
            title: "Why the layout had to survive three languages",
            body: "The English, French and German constraint and this outcome are the same fact from opposite ends: the flow had to work unattended, in markets where nobody from the company would be on the call. The expansion roadmap sat behind one workflow, and that is the workflow I rebuilt.",
          },
          {
            title: "A trajectory, not a sprint",
            body: "Two regions when I joined, six now, three more lined up. Not a one-off lift from a single release, but what the company became able to do across my time there.",
          },
        ],
        note: "Specific performance metrics are covered by confidentiality.",
        outcomes: [
          {
            title: "Reused",
            body: "The one-decision-per-screen structure became the model for other flows, including an internal branding flow reworked to match.",
          },
          {
            title: "Gated",
            body: "Incomplete websites stopped going live, removing a recurring category of support back-and-forth.",
          },
          {
            title: "Freed",
            body: "Onboarding stopped requiring a human by default while keeping one available for anyone who wanted it.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bloq",
    title: "Bloq",
    kicker: "A tool, not a fix",
    summary:
      "A Figma plugin that generates and repairs entire design systems, built on the side in four weeks to fix my own team's file. #7 Product of the Day; 25K+ designers.",
    headline: {
      kill: "The Figma plugin I built to fix my own team's design system,",
      rest: "now used by 25K+ designers",
    },
    dek: "While working at Creatr as founding designer, I kept hitting the same wall on our own product: an untokenized, inconsistent design system that was slow to fix by hand. So I built Bloq, a Figma plugin that generates and repairs entire design systems automatically, as a self-directed side initiative, outside my core role. It shipped publicly, reaching #7 Product of the Day on Product Hunt.",
    year: "2024",
    role: "Design + product ownership",
    badge: "#7 Product Hunt",
    pitch: [
      "A Figma plugin that generates (or repairs) an entire design system: tokens, typography, spacing, fully variablised components, synced to GitHub. Built in ",
      { b: "four weeks" },
      ", on the side, because our own system was broken.",
    ],
    stats: [
      { value: "25K+", label: "designers using it" },
      { value: "#7", label: "Product of the Day" },
      { value: "4", label: "weeks, concept → shipped" },
    ],
    quote: {
      text: "Make it not need me.",
      cite: "the bar every decision was built against",
    },
    chips: ["Figma plugin", "Design systems", "Tokens → GitHub", "Documentation"],
    outcome: { value: "25K+", label: "designers using Bloq" },
    tags: ["Figma plugin", "Design systems", "Side initiative"],
    meta: [
      {
        k: "Role",
        v: "Independent side initiative",
        sub: "Design + product ownership",
      },
      { k: "Team", v: "Self-initiated", sub: "Shipped with Creatr's founders" },
      { k: "Timeline", v: "4 weeks", sub: "concept → shipped plugin" },
      { k: "Outcome", v: "25K+ users", sub: "#7 Product Hunt" },
    ],
    tint: "#CFE4D6",
    demo: "bloq",
    tldr: [
      "In four weeks, working independently on the side while at Creatr, I built Bloq, a Figma plugin that auto-generates a complete design system: color tokens, typography, spacing, and fully variablized components, plus a synced pipeline to GitHub and documentation. It shipped publicly, reached #7 Product of the Day on Product Hunt, and is now used by 25K+ designers.",
    ],
    links: [
      {
        label: "Bloq on Product Hunt",
        href: "https://www.producthunt.com/products/bloq-by-creatr",
      },
    ],
    blocks: [
      {
        type: "text",
        id: "problem",
        nav: "Problem",
        eyebrow: "what problem were we solving",
        heading: "The problem",
        paragraphs: [
          "This wasn't a hypothetical exercise; it was blocking real product work. Creatr's own colors weren't tokenized, there was no dark theme, spacing was a mix of 4pt and 8pt with inconsistent naming, and the standard fix (rebuild it by hand) was weeks of work with no payoff until it was fully done. Nobody assigned me this. I noticed it, and built the fix on my own time alongside my actual role.",
          "My first step was understanding how people were actually organizing and implementing design systems, not just at Creatr. I ran 1:1s with designers and developers to see what they used day to day, and the same pain kept surfacing:",
        ],
        cards: [
          {
            art: "stack",
            title: "Fragile to maintain",
            text: "Every fix risks another break.",
          },
          {
            art: "clock",
            title: "Variables take hours",
            text: "Every token set up by hand.",
          },
          {
            art: "mismatch",
            title: "Consistency is manual",
            text: "Checked file by file.",
          },
          {
            art: "repaint",
            title: "Rebrands mean rework",
            text: "Everything repainted by hand.",
          },
          {
            art: "calendar",
            title: "Libraries take weeks",
            text: "Components built from scratch.",
          },
        ],
        after: [
          'Since I was the only one on it, whatever I built had to be systemized well enough to survive without me maintaining it by hand forever. That\'s what pushed the project from "redo our design system" to "build the tool that redoes any design system."',
        ],
      },
      {
        type: "reframe",
        id: "reframe",
        nav: "Reframe",
        eyebrow: "the moment everything flipped",
        heading: "The reframe",
        paragraphs: [
          'Every tutorial I found showed how to build a component library in Figma and call it a "design system"; none showed the real thing: an end-to-end path from Figma to code and documentation. So I went to the source. I read the biggest documentation systems in the industry (Atlassian, Material Design, Adobe Spectrum) hoping to use them as a template.',
        ],
        quote: {
          text: "They were too large to be a yardstick for something I was building alone.",
        },
        after: [
          "What actually taught me something were the small ones: Ariane by Maze, Pie.design, Burrito by Userlane. Concise, functional, clearly built by small teams instead of enterprise design orgs. That was the reframe: I didn't need to build a system as comprehensive as Atlassian's. I needed to build the tool that gets a solo designer or small team to a good enough system, without needing Atlassian's headcount to get there.",
        ],
      },
      {
        type: "features",
        id: "built",
        nav: "Built",
        eyebrow: "what I built",
        heading: "What I built",
        intro:
          "Bloq automates what used to take weeks: pick a Figma file, and it generates or repairs the design system inside it (tokens, typography, spacing, and fully variablized components), synced straight to code.",
        demo: {
          id: "bloq",
          label: "Walkthrough · Bloq in Figma",
          caption:
            "Bloq in Figma, start to finish: set up a new design system, choose what it includes, walk the generated colours, naming, spacing and button variants, then publish the library.",
          video: {
            src: "/work/bloq/walkthrough.mp4",
            poster: "/work/bloq/walkthrough-poster.jpg",
            width: 1080,
            height: 608,
            alt: "A screen recording of the Bloq plugin: a new design system is set up, its colour swatches, naming structure, spacing scale and button variants are reviewed, and the library is published.",
          },
        },
        layout: "steps",
        shape: "portrait",
        items: [
          {
            title: "A full token system, generated or repaired",
            body: "A full shade scale for every color, gradients tokenized for the first time, and a dark theme generated from the same structured palette. Spacing standardized on 8pt, with 4px and 12px as deliberate exceptions.",
            images: [
              {
                src: "/work/bloq/new-design-system.png",
                alt: "Bloq's new design system screen: a full shade scale for the primary, secondary, accent and info swatches",
              },
            ],
          },
          {
            title: "Every inconsistency, found and named",
            body: "A full audit of the page's styles: 100 issues across 202 components, sorted by category from colors to layout. Each undocumented value gets matched to a suggested token, ready to apply in one click or fix all at once.",
            images: [
              {
                src: "/work/bloq/fix-a-page.png",
                alt: "Bloq's fix-a-page screen: 100 issues across 202 components, and a missing grey matched to a suggested token",
              },
            ],
          },
          {
            title: "A customizable component kit, not a static library",
            body: "Buttons, inputs, tabs and badges come with real, editable rules (size, hierarchy, icon treatment, corner radius, text style), all tied back to tokens instead of hardcoded values.",
            images: [
              {
                src: "/work/bloq/fix-a-component.png",
                alt: "Bloq's fix-a-component screen: a label's missing variants, each property linked to a token",
              },
            ],
          },
          {
            title: "A naming structure that actually holds",
            body: "A consistent pattern across every token: role first, then the swatch it resolves to, so a token is never named after its hex. Text and background tokens are grouped by purpose, making the whole system easy to scan, extend, and hand off to a team.",
            images: [
              {
                src: "/work/bloq/nomenclature.png",
                alt: "Bloq's naming structure: the color.group.value pattern, with text and background tokens grouped by purpose",
              },
            ],
          },
        ],
      },
      {
        type: "killed",
        id: "killed",
        nav: "Didn't make it",
        eyebrow: "what didn't make it",
        heading: "What didn't make it",
        items: [
          {
            stamp: "dead",
            label: "Concept A",
            title: "Enterprise documentation as the template",
            body: "My first instinct was to model Bloq's documentation on the biggest, most respected systems in the industry: Atlassian, Material Design, Adobe Spectrum.",
            verdictLabel: "Why it died",
            verdict:
              "They're built and maintained by entire teams. Using them as a yardstick for something one person was building on the side set an impossible bar. I was optimizing for comprehensiveness when I needed to optimize for something a solo builder could actually finish and maintain.",
          },
          {
            stamp: "open",
            label: "Concept B",
            title: "Code Connect, fully wired",
            body: "The original pipeline plan was Design Tokens → Supernova → Bloq → Code Connect, with code and design components staying in sync automatically end to end.",
            verdictLabel: "Still open, not dead",
            verdict:
              "As a side project with a real 4-week build window, full Code Connect integration didn't make the cut. I shipped the token-to-GitHub sync, which covers most of the value, and left full component-level code sync as the clear next step.",
          },
        ],
      },
      {
        type: "launch",
        id: "launch",
        nav: "Launch",
        eyebrow: "where it shipped",
        heading: "Launched on Product Hunt",
        body: "Shipped publicly, reached #7 Product of the Day, and is now used by 25K+ designers.",
        rank: { value: 7, label: "Product of the Day" },
        href: "https://www.producthunt.com/products/bloq-by-creatr",
        cta: "See the launch",
        // Product Hunt's own embed: the live upvote count, served by them.
        badge: {
          src: "https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=bloq-by-creatr&theme=light",
          alt: "Bloq by Creatr, featured on Product Hunt",
          width: 250,
          height: 54,
        },
      },
      {
        type: "impact",
        id: "impact",
        nav: "Impact",
        eyebrow: "what happened",
        heading: "Impact",
        stats: [
          { value: "4 weeks", label: "Concept to shipped, alongside a full-time role" },
          { value: "25K+", label: "Designers using Bloq today" },
          { value: "#7", label: "Product of the Day · 201 upvotes, Product Hunt" },
        ],
      },
      {
        type: "reflection",
        id: "reflection",
        nav: "Reflection",
        eyebrow: "what I'd tell myself now",
        heading: "Reflection",
        items: [
          {
            title: "Small, finishable references beat prestigious, unfinishable ones",
            body: "Chasing Atlassian's documentation standard nearly stalled the project before it started. The tools that actually taught me something were built by teams my size. Scale your reference points to your actual resources, not your ambition.",
          },
          {
            title: "A side project still needs to survive without you",
            body: 'Every decision (the token system, the GitHub sync, even the chatbot) was built so the system could hold up without me manually maintaining it by hand. That\'s a different bar than "make it good"; it\'s "make it not need me."',
          },
          {
            title: "Not everything was broken, and saying so mattered",
            body: "The typography system didn't need fixing, so I left it alone. It would have been easy to touch everything to make the redesign look more thorough; resisting that is its own kind of judgment.",
          },
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
