import { site } from "@/content/site";

/**
 * Everything on the home page that is not a case study. Sourced from the
 * résumé and the case studies; nothing here was invented.
 */

export type Proof = {
  value: string;
  /** Numeric target for the count-up; null renders the value as-is. */
  target: number | null;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  source: string;
};

export const proof: Proof[] = [
  {
    value: "$1.2M",
    target: 1.2,
    prefix: "$",
    suffix: "M",
    decimals: 1,
    label: "seed round, closed six weeks after launch with the product as centrepiece",
    source: "Creatr",
  },
  {
    value: "15K+",
    target: 15,
    suffix: "K+",
    label: "users on an AI website builder designed from concept to launch",
    source: "Creatr",
  },
  {
    value: "25K+",
    target: 25,
    suffix: "K+",
    label: "designers using Bloq, a Figma plugin built on the side in four weeks",
    source: "Bloq",
  },
  {
    value: "#7",
    target: 7,
    prefix: "#",
    label: "Product of the Day on Product Hunt, 201 upvotes",
    source: "Bloq",
  },
  {
    value: "30%",
    target: 30,
    suffix: "%",
    label: "engagement lift through iterative design on product analytics",
    source: "Creatr",
  },
  {
    value: "Forbes",
    target: null,
    label: "India 30 Under 30, January 2021 edition, for Segura",
    source: "Segura",
  },
];

export type Stop = {
  years: string;
  org: string;
  role: string;
  note: string;
  href?: string;
  kind?: "work" | "education" | "achievement";
};

/** Oldest first: the route runs forward, the way it was walked. */
export const trail: Stop[] = [
  {
    years: "Jun 2019 – Dec 2020",
    org: "Segura",
    role: "Forbes India 30 Under 30 · January 2021",
    note: "A luggage-management platform for students. Named in the Forbes India 30 Under 30, January 2021 edition.",
    href: site.forbes,
    kind: "achievement",
  },
  {
    years: "Mar – Oct 2021",
    org: "Mentorr",
    role: "Created the community",
    note: "A community to get guidance from exam toppers. Grew to 10,000+ students on Discord.",
    kind: "achievement",
  },
  {
    years: "Mar – Sep 2022",
    org: "The Brand Fuzz",
    role: "Visual Designer",
    note: "Early experience in visual and brand design for startups; iterating on usability and engagement with user feedback.",
  },
  {
    years: "Nov 2022 – Jul 2023",
    org: "Freelance",
    role: "Product Designer",
    note: "Delivered 20+ product design projects across blockchain, rent management, education and e-commerce, end to end, from wireframes to high-fidelity interfaces.",
  },
  {
    years: "Jul – Sep 2023",
    org: "D.O.B.T.H.O.",
    role: "Product & Brand Designer",
    note: "Led design across product and brand for 10+ clients, driving a 30% increase in engagement. Cut average call time by 25% by finding UX friction through user research and redesigning key flows.",
  },
  {
    years: "Sep 2023 – May 2025",
    org: "Creatr",
    role: "Founding Designer → Head of Product",
    note: "Led product design for an AI website builder from concept to launch and iteration. Scaled to 15,000+ users with ~$15K revenue in the first month; designed and launched a Figma plugin ecosystem reaching 10,000+ users; improved engagement 30% through analytics-led iteration (PostHog).",
    href: "https://getcreatr.com/",
  },
  {
    years: "Jul 2025 – Oct 2026",
    org: "Stride (CentralApp)",
    role: "Lead UX/UI Designer · contract",
    note: "Led the end-to-end website redesign; owned the dashboard from wireframes to final UI; redesigned onboarding across web and mobile for the move to self-service; built and scaled the design system; worked with engineering to close the design-to-dev gap.",
    href: site.current.href,
  },
];

export const toolkit = {
  design: [
    "UX Design",
    "Interaction Design",
    "Design Systems",
    "User Research",
    "Prototyping",
  ],
  growth: ["PostHog", "Mixpanel", "Hotjar", "Apollo", "Hootsuite", "A/B Testing"],
  tools: [
    "Figma",
    "Framer",
    "Spline",
    "Miro",
    "Notion",
    "Linear",
    "Illustrator",
    "Photoshop",
    "Premiere Pro",
    "Lovable",
  ],
};

export type Corner = {
  /** File in `public/about/`. Missing files render as an empty plate. */
  src: string;
  /** What belongs in this slot, shown on the empty plate. */
  hint: string;
  /** Handwritten note under the photo. Optional. */
  caption?: string;
  /** Resting position on the canvas, in percent, and a little rotation. */
  x: number;
  y: number;
  rotate: number;
  /** Portrait plates are taller. */
  tall?: boolean;
};

/**
 * The drag-around canvas in the About frame. Drop files into `public/about/`
 * with these names and they appear; until then each slot shows what it wants.
 */
export const corners: Corner[] = [
  { src: "/about/trail.jpg", hint: "on the trail", x: 2, y: 6, rotate: -5, tall: true },
  {
    src: "/about/altitude.jpg",
    hint: "somewhere with altitude",
    x: 22,
    y: 40,
    rotate: 3,
  },
  { src: "/about/riding.jpg", hint: "on the bike", x: 42, y: 8, rotate: -2 },
  { src: "/about/desk.jpg", hint: "the desk on a good day", x: 44, y: 46, rotate: 4 },
  { src: "/about/camp.jpg", hint: "at camp", x: 78, y: 4, rotate: -3, tall: true },
  {
    src: "/about/ride-stop.jpg",
    hint: "a stop on a long ride",
    x: 66,
    y: 50,
    rotate: 6,
  },
];
