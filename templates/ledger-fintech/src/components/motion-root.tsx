"use client";
/*
  MotionRoot: starts the engine's page-wide motion helpers once per page and stops them when the
  route changes: once-only entrances ([data-reveal]), figures that count up ([data-count]) and
  in-page links that glide and move focus. All of them leave content visible if script fails,
  and drop travel under reduced motion.
*/
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { reveal } from "@/engine/motion/reveal.js";
import { countUp } from "@/engine/motion/count-up.js";
import { smoothAnchors } from "@/engine/motion/smooth-anchor.js";

export function MotionRoot() {
  const pathname = usePathname();
  useEffect(() => {
    let stops: (() => void)[] = [];
    // Wait a frame so the new route's markup is in the document.
    const raf = requestAnimationFrame(() => {
      stops = [reveal(), countUp(), smoothAnchors({ offset: 16 })];
    });
    return () => {
      cancelAnimationFrame(raf);
      stops.forEach((s) => s());
    };
  }, [pathname]);
  return null;
}
