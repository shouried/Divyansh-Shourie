"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";

/**
 * Wall clock for where replies come from. Written straight to the DOM once a
 * second; the server renders a placeholder so hydration never disagrees.
 */
export function LocalTime() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: site.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => {
      if (ref.current) ref.current.textContent = fmt.format(new Date());
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="tnum" ref={ref}>
      --:--:--
    </span>
  );
}
