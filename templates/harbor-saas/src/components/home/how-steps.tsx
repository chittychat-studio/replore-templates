"use client";

import { useEffect, useRef } from "react";
import { animate, stagger, svg, utils } from "animejs";
import { how } from "@/config/site";

/*
  How it works: three steps joined by a route, like a van run between stops. anime.js draws the
  route segments one after another when the steps come into view (createDrawable, so only the
  stroke's dash moves). The lines are complete in the HTML, so they show without script and under
  reduced motion; the script only hides them just before drawing. The step blocks themselves keep
  the engine's [data-reveal] entrance; anime.js touches only the lines, so no element has two
  animation libraries on it.
*/

export function HowSteps() {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lines = el.querySelectorAll<SVGLineElement>(".how-route line");
    if (!lines.length) return;
    const drawables = svg.createDrawable(lines);
    utils.set(drawables, { draw: "0 0" });
    let run: ReturnType<typeof animate> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        run = animate(drawables, { draw: ["0 0", "0 1"], duration: 900, delay: stagger(450, { start: 300 }), ease: "out(3)" });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      run?.pause();
      utils.set(drawables, { draw: "0 1" });
    };
  }, []);

  return (
    <ol ref={ref} role="list" className="mt-(--space-xl) grid gap-x-10 gap-y-12 md:grid-cols-3" data-reveal-group>
      {how.steps.map((s, i) => (
        <li key={s.title} className="relative" data-reveal>
          <span className="relative z-[1] grid size-12 place-items-center rounded-(--radius-m) bg-ink font-heading text-[1.375rem] font-bold text-bg" aria-hidden="true">
            {i + 1}
          </span>
          {i < how.steps.length - 1 ? (
            <svg className="how-route" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <line x1="0" y1="2" x2="100" y2="2" vectorEffect="non-scaling-stroke" />
            </svg>
          ) : null}
          <h3 className="mt-6 font-heading text-[1.5rem] font-semibold tracking-[-0.015em]">
            <span className="sr-only">Step {i + 1}: </span>
            {s.title}
          </h3>
          <p className="mt-3 text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
