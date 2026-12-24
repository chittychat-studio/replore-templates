"use client";
/* Light and dark switch from the engine: the new theme opens as a circle from the press point. */
import { useEffect, useRef } from "react";
import { initThemeToggle } from "@/engine/motion/view-transitions";
import { MoonIcon, SunIcon } from "@/components/icons";

export function ThemeToggle() {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => initThemeToggle(ref.current), []);
  return (
    <button ref={ref} type="button" className="icon-button theme-toggle" aria-label="Dark theme" aria-pressed="false">
      <span className="when-light"><MoonIcon /></span>
      <span className="when-dark"><SunIcon /></span>
    </button>
  );
}
