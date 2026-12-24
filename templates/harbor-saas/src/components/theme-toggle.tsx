"use client";

import { useEffect, useRef } from "react";
import { initThemeToggle } from "@/engine/motion/view-transitions.js";
import { Moon, Sun } from "./ui/icons";
import { cn } from "@/lib/cn";

/**
 * Light and dark switch from the engine: the new theme opens as a circle from the press point
 * (View Transitions), or changes at once under reduced motion. aria-pressed means dark is on.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => initThemeToggle(ref.current), []);
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed="false"
      aria-label="Dark theme"
      className={cn(
        "group grid size-10 shrink-0 place-items-center rounded-(--radius-m) text-muted transition-colors duration-200 hover:bg-surface hover:text-ink",
        className,
      )}
    >
      <Sun size={19} className="hidden group-aria-pressed:block" />
      <Moon size={19} className="block group-aria-pressed:hidden" />
    </button>
  );
}
