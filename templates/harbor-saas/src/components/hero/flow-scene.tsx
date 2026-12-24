"use client";

import { useEffect, useRef } from "react";
import type { SceneHandle } from "@/engine/three/runner.js";
import { lanes } from "@/config/site";
import { formatNumber } from "@/lib/format";
import { HeroCards } from "./hero-cards";

/*
  The signature moment: the engine's ribbon-flow scene. Five wide ribbons travel slowly across
  the frame like orders moving down lanes on a warehouse floor; one carries the signal orange,
  the rest are graphite and paper tones from the palette, flat and matte (no gloss, no glow).
  The live lane counts sit under them, and two pieces of the real app (HeroCards) sit over them.

  The engine runner does the careful parts: three.js loads only when the figure nears the
  viewport, pixel ratio is capped at 2, the scene pauses off screen and in hidden tabs, draws
  one still frame under reduced motion, and keeps the drawn fallback on any WebGL failure.
  Motion in the scene runs on the wall clock, so a slow renderer shows the same pace.
*/

const OPTIONS = { count: 5, speed: 0.7, width: 0.5 };

export function FlowScene({ label }: { label: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gone = false;
    let handle: SceneHandle | undefined;
    import("@/engine/three/runner.js").then(({ mountScene }) => {
      if (gone) return;
      handle = mountScene(el, { scene: "ribbon-flow", options: OPTIONS });
    });
    return () => {
      gone = true;
      handle?.destroy();
    };
  }, []);

  return (
    <div className="relative">
      <figure ref={ref} className="scene flow-scene" role="img" aria-label={label}>
        <FlowFallback />
      </figure>
      <HeroCards />
      <ol role="list" className="flow-lanes ui grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Orders by stage, sample">
        {lanes.map((l) => (
          <li key={l.stage} className="rounded-(--radius-m) bg-surface px-3 py-2.5 sm:px-4">
            <span className="block text-[0.8125rem] font-semibold text-muted">{l.label}</span>
            <span className="ui-num mt-0.5 block font-heading text-[1.5rem] font-semibold leading-none tracking-[-0.015em]">
              {formatNumber(l.count)}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/*
  The still under the canvas: the same five ribbons drawn flat in SVG from the palette, so it
  matches light and dark with no image files. Framed like the scene's first frame.
*/
function FlowFallback() {
  const bands = [
    { d: "M-40 150 C 120 60, 260 250, 420 140 S 600 120, 660 170", w: 46, c: "var(--accent)" },
    { d: "M-40 205 C 140 290, 300 110, 470 230 S 610 250, 660 210", w: 34, c: "var(--ink)" },
    { d: "M-40 260 C 110 210, 280 340, 430 260 S 590 240, 660 290", w: 40, c: "var(--surface-2)" },
    { d: "M-40 320 C 150 380, 320 250, 480 330 S 600 360, 660 320", w: 30, c: "var(--field)" },
    { d: "M-40 370 C 120 330, 260 420, 410 370 S 590 340, 660 385", w: 36, c: "var(--muted)" },
  ];
  return (
    <svg className="scene__fallback" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {bands.map((b, i) => (
        <path key={i} d={b.d} fill="none" strokeWidth={b.w} strokeLinecap="butt" style={{ stroke: b.c }} />
      ))}
    </svg>
  );
}
