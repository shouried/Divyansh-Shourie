"use client";

import { useEffect, useRef } from "react";
import type { Video } from "@/content/work";
import { motion } from "@/lib/motion";

/**
 * A recorded walkthrough in place of a rebuilt demo. Loops silently while it
 * is on screen and pauses when it is not. Under reduced motion it waits on
 * its poster with the native controls instead of playing by itself.
 */
export function DemoVideo({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Controls only when it will not (or cannot) play by itself.
    const still = () => {
      el.controls = true;
    };
    if (motion.reduce) return still();
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(still);
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      width={video.width}
      height={video.height}
      aria-label={video.alt}
      muted
      loop
      playsInline
      preload="metadata"
      className="block h-auto w-full rounded-lg bg-[#eceef1]"
    />
  );
}
