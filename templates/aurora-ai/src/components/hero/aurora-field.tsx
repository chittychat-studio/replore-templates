"use client";

import { useEffect, useId, useRef } from "react";
import type { SceneHandle } from "@/engine/three/runner.js";
import { MARK_ARCH, MARK_BAR, MARK_DOT, MARK_VIEWBOX } from "@/lib/mark";
import { MarkFallback } from "./mark-fallback";

/*
  The signature moment: the aurora-mark scene (src/engine/three/scenes/aurora-mark.js). About
  four thousand points, like passages from many documents, sweep in from a loose cloud and settle
  into the Aurora mark as an even halftone; they loosen a little as the hero scrolls away and
  settle again on the way back up. At rest, only a very small drift.

  The engine runner does the careful parts: it loads three.js only when the figure is near the
  viewport, caps the pixel ratio at 2, pauses off screen and in hidden tabs, draws one still frame
  under reduced motion, and keeps the SVG fallback on any WebGL failure.
*/

const ASSEMBLE_MS = 1200; // wall clock; the engine rule is intros within about 1.2s
const ASSEMBLE_FROM = 0.3; // start part-formed so the first live frame already reads as the mark
const LOOSEN = 0.35; // how far the mark comes apart when the hero has scrolled away

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function AuroraField({ label }: { label: string }) {
  const ref = useRef<HTMLElement>(null);
  const patternId = `mark-dots-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gone = false;
    let handle: SceneHandle | undefined;
    let scrollRaf = 0;
    let tweenRaf = 0;
    let assembled = 0;
    let loosen = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const push = () => handle?.setProgress(assembled * (1 - loosen));

    const measure = () => {
      scrollRaf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (r.bottom < -vh * 0.25 || r.top > vh) return; // far off screen: the runner has paused it
      const centre = r.top + r.height / 2;
      loosen = LOOSEN * Math.min(1, Math.max(0, (vh * 0.5 - centre) / (vh * 0.7)));
      push();
    };
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(measure);
    };

    import("@/engine/three/runner.js").then(({ mountScene }) => {
      if (gone) return;
      handle = mountScene(el, {
        scene: "aurora-mark",
        options: { paths: [MARK_ARCH, MARK_BAR], dotPath: MARK_DOT, viewBox: MARK_VIEWBOX, mode: "scroll", progress: reduced ? 1 : ASSEMBLE_FROM },
      });
      handle.ready.then((instance) => {
        if (gone || !instance) return;
        if (reduced) {
          // Reduced motion: the finished mark, still, and no scroll link.
          assembled = 1;
          push();
          return;
        }
        const start = performance.now();
        const step = (now: number) => {
          if (gone) return;
          const t = Math.min(1, (now - start) / ASSEMBLE_MS);
          assembled = ASSEMBLE_FROM + (1 - ASSEMBLE_FROM) * easeInOutCubic(t);
          push();
          if (t < 1) tweenRaf = requestAnimationFrame(step);
        };
        tweenRaf = requestAnimationFrame(step);
        window.addEventListener("scroll", onScroll, { passive: true });
        measure();
      });
    });

    return () => {
      gone = true;
      cancelAnimationFrame(scrollRaf);
      cancelAnimationFrame(tweenRaf);
      window.removeEventListener("scroll", onScroll);
      handle?.destroy();
    };
  }, []);

  return (
    <figure ref={ref} className="scene hero-scene" role="img" aria-label={label}>
      <MarkFallback patternId={patternId} />
    </figure>
  );
}
