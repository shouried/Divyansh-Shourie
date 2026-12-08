"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";
import { useScrollTo } from "@/lib/scroll";
import { cn, pad } from "@/lib/utils";
import { Wordmark } from "@/components/layout/wordmark";

/** Reads the frame driver: "02 / Work". */
function FrameReadout() {
  const numRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const totalRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onChange = (e: Event) => {
      const { index, label, total } = (e as CustomEvent).detail;
      if (numRef.current) numRef.current.textContent = pad(index);
      if (totalRef.current) totalRef.current.textContent = pad(total - 1);
      if (labelRef.current && labelRef.current.textContent !== label) {
        const el = labelRef.current;
        if (motion.reduce) {
          el.textContent = label;
          return;
        }
        gsap.to(el, {
          yPercent: -100,
          opacity: 0,
          duration: 0.22,
          ease: "power2.in",
          onComplete: () => {
            el.textContent = label;
            gsap.fromTo(
              el,
              { yPercent: 100, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.35, ease: "power3.out" },
            );
          },
        });
      }
    };
    window.addEventListener("framechange", onChange);
    return () => window.removeEventListener("framechange", onChange);
  }, []);

  return (
    <div
      data-inspect-ignore
      className="label text-fg/70 hidden items-center gap-2 lg:flex"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="bg-accent inline-block h-2 w-2" aria-hidden="true" />
      <span ref={numRef} className="tnum text-fg">
        01
      </span>
      <span className="text-fg/30">/</span>
      <span ref={totalRef} className="tnum">
        06
      </span>
      <span className="text-fg/30">·</span>
      <span className="inline-block overflow-hidden">
        <span ref={labelRef} className="text-fg inline-block">
          Hero
        </span>
      </span>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrollTo = useScrollTo();
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Slide away on scroll down, return on scroll up.
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || motion.reduce) return;
      const slide = gsap.to(el, {
        yPercent: -100,
        paused: true,
        duration: 0.55,
        ease: "power3.inOut",
      });
      const trigger = ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          el.classList.toggle("is-scrolled", self.scroll() > 80);
          if (openRef.current) return;
          if (self.direction === -1 || self.scroll() < 120) slide.reverse();
          else slide.play();
        },
      });
      return () => trigger.kill();
    },
    { scope: ref },
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    if (!isHome) return;
    e.preventDefault();
    setOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header ref={ref} data-intro className="site-header fixed inset-x-0 top-0 z-50">
        <a
          href="#main"
          className="label bg-accent text-accent-ink fixed top-2 left-2 z-[100] -translate-y-24 rounded-full px-4 py-2.5 transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <nav
          className="gutter flex h-[var(--header-h)] items-center justify-between"
          aria-label="Primary"
        >
          <Link
            href="/"
            data-cursor="Top"
            aria-label={`${site.name}, home`}
            onClick={isHome ? go("#top") : undefined}
            className="text-fg -ml-1 inline-flex items-center pl-1"
          >
            <Wordmark />
          </Link>

          <FrameReadout />

          <div className="flex items-center gap-3">
            <ul className="hidden items-center gap-7 md:flex">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.external || isHome ? item.href : `/${item.href}`}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    data-cursor={item.external ? "PDF" : item.label}
                    onClick={item.external ? undefined : go(item.href)}
                    className="label text-fg/70 hover:text-fg after:bg-accent relative py-2 transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:transition-transform after:duration-500 after:ease-[var(--ease-out-expo)] hover:after:origin-left hover:after:scale-x-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={isHome ? site.cta.href : `/${site.cta.href}`}
              data-cursor="Contact"
              onClick={go(site.cta.href)}
              className="label bg-fg text-bg hover:bg-accent hover:text-accent-ink hidden items-center gap-2 rounded-full px-4 py-2.5 transition-colors md:inline-flex"
            >
              {site.cta.label}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="label border-line text-fg rounded-full border px-4 py-2.5 md:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </header>

      {/* Outside the header: the header is a transformed, z-indexed box, so a
          fixed overlay inside it would be trapped in its stacking context. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className={cn(
          "bg-bg/95 fixed inset-0 z-40 flex-col justify-end px-[var(--gutter)] pb-14 backdrop-blur-xl md:hidden",
          open ? "flex" : "hidden",
        )}
      >
        <ul className="space-y-2">
          {[...site.nav, { ...site.cta, external: false }].map((item, i) => (
            <li key={item.href}>
              <a
                href={item.external || isHome ? item.href : `/${item.href}`}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                onClick={item.external ? () => setOpen(false) : go(item.href)}
                className="display text-fg flex items-baseline gap-4 text-[2.6rem] leading-none"
              >
                <span className="label w-8">{pad(i)}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href={`mailto:${site.email}`} className="label text-accent">
            {site.email}
          </a>
        </div>
      </div>
    </>
  );
}
