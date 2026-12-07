/**
 * Identity and links. Everything here is from the résumé.
 */
export const site = {
  name: "Divyansh Shourie",
  firstName: "Divyansh",
  lastName: "Shourie",
  role: "Product Designer",
  location: "Bengaluru, India",
  timeZone: "Asia/Kolkata",
  email: "shouriedivyansh@gmail.com",
  phone: "+91 96259 55508",
  url: "https://divyanshshourie.site",
  description:
    "Product designer with 4+ years taking digital products from 0 → growth. Founding Designer → Head of Product at Creatr (Accel-backed); then Lead UX/UI Designer at Stride (2025 – 2026).",
  tagline: "I design the decision, build the system, and ship the thing.",
  /** The hero headline. Four words of what, not who — the name is in the header. */
  headline: { lead: "I design AI-native products from", accent: "zero to growth." },
  /** Most recent role. Ended October 2026. */
  current: {
    company: "Stride",
    role: "Lead UX/UI Designer",
    years: "Jul 2025 – Oct 2026",
    href: "https://stride-site.com/",
  },
  previous: {
    company: "Creatr",
    role: "Founding Designer → Head of Product",
    href: "https://getcreatr.com/",
  },
  socials: [
    {
      label: "LinkedIn",
      handle: "divyansh-shourie",
      href: "https://www.linkedin.com/in/divyansh-shourie-253137174/",
    },
    {
      label: "Email",
      handle: "shouriedivyansh@gmail.com",
      href: "mailto:shouriedivyansh@gmail.com",
    },
    { label: "WhatsApp", handle: "wa.link/9ao7jo", href: "https://wa.link/9ao7jo" },
    { label: "Résumé", handle: "PDF", href: "/Divyansh-Shourie-Resume.pdf" },
  ],
  /**
   * Few links, deliberately: the header is chrome, not a table of contents.
   * The frame counter beside the wordmark says where you are.
   */
  nav: [
    { label: "Work", href: "#work", external: false },
    { label: "Résumé", href: "/Divyansh-Shourie-Resume.pdf", external: true },
  ],
  /** The fourth thing in the header, set as the pill. */
  cta: { label: "Say hello", href: "#contact" },
  /**
   * The article is long and names him once. The text fragment scrolls to that
   * paragraph and highlights it (Chrome, Edge, Safari 16.1+, Firefox 131+);
   * elsewhere it is simply the article.
   */
  forbes:
    "https://www.forbesindia.com/article/30-under-30-2021/surviving-2020-how-the-young-and-restless-dealt-with-the-covid19-standstill/66377/1#:~:text=Kartik%20Sharma%20and%20Divyansh%20Shourie,carry%20bags%20inside.",
} as const;
