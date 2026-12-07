import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { FrameDriver } from "@/components/providers/frame-driver";
import { SiteHeader } from "@/components/layout/site-header";
import { Cursor } from "@/components/ui/cursor";
import { GhostCursor } from "@/components/ui/ghost-cursor";
import { InspectLayer } from "@/components/ui/inspect-layer";

const sans = Geist({ variable: "--font-sans-stack", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono-stack", subsets: ["latin"] });

// Headline face. Bricolage carries the site's character: quirky at billboard
// sizes, a plain grotesk at reading sizes, with width and optical-size axes.
const display = Bricolage_Grotesque({
  variable: "--font-display-stack",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(site.url),
  openGraph: {
    title: `${site.name} · ${site.role}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#141412",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks the document as scripted before first paint so intro elements
            can start hidden. Without JS the class never lands and everything
            renders visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="bg-bg text-fg flex min-h-svh flex-col">
        {/* Mounted first so its layout effect runs before the hero's. */}
        <GhostCursor />
        <SmoothScroll>
          <FrameDriver />
          <SiteHeader />
          <main id="top" className="relative z-10 flex-1">
            <span id="main" className="sr-only" />
            {children}
          </main>
        </SmoothScroll>
        <div className="grain" aria-hidden="true" />
        <InspectLayer />
        <Cursor />
      </body>
    </html>
  );
}
