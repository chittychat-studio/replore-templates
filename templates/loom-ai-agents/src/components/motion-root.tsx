"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { reveal } from "@/engine/motion/reveal.js";
import { countUp } from "@/engine/motion/count-up.js";
import { pinnedStory } from "@/engine/motion/pinned-story.js";

/**
 * Starts the engine's native motion helpers for whatever the current page rendered:
 * [data-reveal] entrances, [data-count] figures and the [data-pinned] story. They run again on
 * every client navigation and clean up after themselves. All content is visible without them.
 */
export function MotionRoot() {
  const pathname = usePathname();
  useEffect(() => {
    const stops = [reveal(), countUp("[data-count]", { duration: 1400 }), pinnedStory("[data-pinned]")];
    return () => stops.forEach((stop) => stop());
  }, [pathname]);
  return null;
}
