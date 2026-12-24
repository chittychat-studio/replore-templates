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
 *
 * It sits at the end of each page, not in the layout: loading.tsx makes the page its own hydration
 * boundary, and helpers started from the layout could rewrite a figure before React had read it.
 */
export function MotionRoot() {
  const pathname = usePathname();
  useEffect(() => {
    const stops = [reveal(), countUp("[data-count]", { duration: 1400 }), pinnedStory("[data-pinned]")];
    return () => stops.forEach((stop) => stop());
  }, [pathname]);
  return null;
}
