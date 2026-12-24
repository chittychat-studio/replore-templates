"use client";

import { useEffect, useRef } from "react";
import { createTimeline, stagger, svg, utils } from "animejs";

/*
  The closing picture: the mark's idea at full size. Six warp threads are drawn down the panel,
  then one weft thread in the accent passes over and under them, drawn with anime.js
  (svg.createDrawable). It plays once, when the panel comes into view.

  The finished weave is in the HTML, so it shows without script and under reduced motion; the
  lines are only reset to undrawn when the animation is about to run, below the fold.
*/
const WARPS = [40, 100, 160, 220, 280, 340];
// The weft: a gentle wave that rises over odd warps and dips under even ones.
const WEFT = "M8 214 C 40 190, 70 190, 100 214 S 160 238, 190 214 S 250 190, 280 214 S 340 238, 372 214";

export function WeaveDraw({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const warps = svg.createDrawable(Array.from(el.querySelectorAll<SVGLineElement>(".weave-warp")));
    const weft = svg.createDrawable(Array.from(el.querySelectorAll<SVGPathElement>(".weave-weft")));
    const gaps = Array.from(el.querySelectorAll<SVGLineElement>(".weave-gap"));
    let tl: ReturnType<typeof createTimeline> | undefined;

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        tl = createTimeline({ defaults: { ease: "outExpo" } })
          .add(warps, { draw: ["0 0", "0 1"], duration: 1100, delay: stagger(90) })
          .add(weft, { draw: ["0 0", "0 1"], duration: 1400, ease: "inOutQuad" }, "-=500")
          .add(gaps, { opacity: [0, 1], duration: 300 }, "-=900");
      },
      { threshold: 0.35 },
    );
    // Undraw only now, just before the panel can be seen.
    utils.set([...warps, ...weft], { draw: "0 0" });
    utils.set(gaps, { opacity: 0 });
    io.observe(el);
    return () => {
      io.disconnect();
      tl?.pause();
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 380 400" aria-hidden="true" focusable="false" className={className} fill="none">
      {WARPS.map((x) => (
        <line key={x} className="weave-warp" x1={x} y1="12" x2={x} y2="388" stroke="currentColor" strokeWidth="22" strokeLinecap="round" />
      ))}
      <path className="weave-weft" d={WEFT} stroke="var(--accent)" strokeWidth="22" strokeLinecap="round" />
      {/* Where the weft passes under a warp, the warp is drawn back over it. */}
      {WARPS.filter((_, i) => i % 2 === 1).map((x) => (
        <line key={`gap-${x}`} className="weave-gap" x1={x} y1="196" x2={x} y2="232" stroke="currentColor" strokeWidth="22" />
      ))}
    </svg>
  );
}
