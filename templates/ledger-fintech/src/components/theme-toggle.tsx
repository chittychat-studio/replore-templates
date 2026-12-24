"use client";
/*
  ThemeToggle: light and dark, opening as a circle from the press point (engine
  view-transitions.js). The engine keeps aria-pressed in sync (pressed = dark) and remembers the
  choice; the boot script in the layout applies it before first paint.
*/
import { useEffect, useRef } from "react";
import { initThemeToggle } from "@/engine/motion/view-transitions.js";
import { MoonIcon, SunIcon } from "@/components/icons";

export function ThemeToggle({ className }: { className?: string }) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => initThemeToggle(button.current), []);
  return (
    <button ref={button} type="button" className={`icon-btn theme-toggle ${className ?? ""}`} aria-label="Dark theme">
      <SunIcon className="theme-toggle__sun" />
      <MoonIcon className="theme-toggle__moon" />
    </button>
  );
}
