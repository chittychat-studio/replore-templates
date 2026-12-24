"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { reveal } from "@/engine/motion/reveal.js";
import { countUp } from "@/engine/motion/count-up.js";
import { smoothAnchors } from "@/engine/motion/smooth-anchor.js";

/**
 * Starts the engine's native motion helpers for whatever the current page rendered:
 * [data-reveal] entrances, [data-count] figures and in-page anchor glides. They run again on every
 * client navigation and clean up after themselves. All content is visible without them.
 *
 * It sits at the end of each page, not in the layout: loading.tsx makes the page its own hydration
 * boundary, and helpers started from the layout could rewrite a figure before React had read it.
 */
const headerOffset = () => (document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 72) + 16;

/** The counters rewrite text, so they wait until React has taken over the page; otherwise hydration sees changed text. */
function whenReady(start: () => () => void) {
  let stop: (() => void) | undefined;
  const run = () => { stop = start(); };
  const idle = "requestIdleCallback" in window;
  const id = idle ? window.requestIdleCallback(run, { timeout: 1500 }) : setTimeout(run, 300);
  return () => {
    if (idle) window.cancelIdleCallback(id as number);
    else clearTimeout(id);
    stop?.();
  };
}

export function MotionRoot() {
  const pathname = usePathname();
  useEffect(() => {
    const stops = [reveal(), whenReady(() => countUp("[data-count]", { duration: 1200 })), smoothAnchors({ offset: headerOffset })];
    return () => stops.forEach((stop) => stop());
  }, [pathname]);
  return null;
}
