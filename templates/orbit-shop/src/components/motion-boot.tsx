"use client";
/*
  Starts the engine's scroll reveals on every page. Elements opt in with data-reveal (and
  data-reveal-group for a stagger). Content is visible if this never runs.
*/
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { reveal } from "@/engine/motion/reveal";

export function MotionBoot() {
  const pathname = usePathname();
  useEffect(() => {
    let stop: (() => void) | undefined;
    const raf = requestAnimationFrame(() => {
      stop = reveal();
    });
    return () => {
      cancelAnimationFrame(raf);
      stop?.();
    };
  }, [pathname]);
  return null;
}
