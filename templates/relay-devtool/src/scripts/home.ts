/*
  home.ts: the home page's own motion. One library per job, and never two on one element:
    - Motion (motion.dev): the dashboard frame settling with scroll, and the quotes deck (the card
      shuffle). Both are UI motion on whole elements.
    - anime.js v4: sequences and SVG. The chart bars rise in a stagger, the latency line draws,
      and the flow diagram's connectors draw and then carry a packet on a loop.
  Everything is transform, opacity or SVG stroke drawing. Under reduced motion nothing travels:
  the frame sits flat, bars and lines show complete, connectors show without packets, and the
  deck becomes a stack whose Previous and Next swap cards at once.
  Without script the page shows every final state (the hidden states are only set from here).
*/
import { animate as motionAnimate, scroll, inView } from "motion";
import { createTimeline, stagger, svg, utils } from "animejs";
import { startShuffle } from "./shuffle";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Dashboard frame: settles from a slight tilt to flat as it scrolls into view (Motion). ------ */
const frame = document.querySelector<HTMLElement>("[data-dash-frame]");
if (frame && !reduced) {
  const settle = motionAnimate(
    frame,
    {
      transform: [
        "perspective(1600px) translate3d(0, 48px, 0) rotateX(10deg) scale(0.94)",
        "perspective(1600px) translate3d(0, 0, 0) rotateX(0deg) scale(1)",
      ],
    },
    { ease: "linear" },
  );
  scroll(settle, { target: frame, offset: ["start end", "start 0.45"] });
}

/* Dashboard chart and latency line (anime.js), once, when the frame is in view. ------------- */
const bars = Array.from(document.querySelectorAll<HTMLElement>("[data-bar]"));
const spark = document.querySelector<SVGPathElement>("[data-spark]");
if (frame && !reduced && (bars.length || spark)) {
  utils.set(bars, { scaleY: 0 });
  const drawable = spark ? svg.createDrawable(spark) : [];
  if (drawable.length) utils.set(drawable, { draw: "0 0" });
  const stop = inView(
    frame,
    () => {
      const tl = createTimeline({ defaults: { ease: "out(3)" } });
      if (bars.length) tl.add(bars, { scaleY: [0, 1], duration: 620, delay: stagger(28) }, 0);
      if (drawable.length) tl.add(drawable, { draw: ["0 0", "0 1"], duration: 1100, ease: "inOut(2)" }, 120);
      stop();
    },
    { amount: 0.35 },
  );
}

/* Flow diagram connectors (anime.js): draw once, then a packet crosses each wire in turn. ---- */
const flow = document.querySelector<HTMLElement>("[data-flow]");
if (flow) {
  const lines = Array.from(flow.querySelectorAll<SVGPathElement>(".wire__line"));
  const heads = Array.from(flow.querySelectorAll<SVGPathElement>(".wire__head"));
  const packets = Array.from(flow.querySelectorAll<SVGCircleElement>(".wire__packet"));
  if (reduced) {
    utils.set(packets, { opacity: 0 });
  } else {
    const lineDraw = svg.createDrawable(lines);
    const headDraw = svg.createDrawable(heads);
    utils.set([...lineDraw, ...headDraw], { draw: "0 0" });
    utils.set(packets, { opacity: 0 });

    // The packet loop: across the first wire, a beat inside the relay, across the second.
    const loop = createTimeline({ loop: true, autoplay: false, loopDelay: 900 });
    packets.forEach((p, i) => {
      loop.add(p, { translateX: [0, 42], duration: 900, ease: "inOut(2)" }, i * 1300);
      loop.add(p, { opacity: [{ to: 1, duration: 120 }, { to: 1, duration: 660 }, { to: 0, duration: 120 }] }, i * 1300);
    });

    let drawn = false;
    let visible = false;
    inView(
      flow,
      () => {
        visible = true;
        if (!drawn) {
          drawn = true;
          createTimeline({ onComplete: () => loop.play() })
            .add(lineDraw, { draw: ["0 0", "0 1"], duration: 600, ease: "out(3)", delay: stagger(220) }, 200)
            .add(headDraw, { draw: ["0 0", "0 1"], duration: 260, ease: "out(2)", delay: stagger(220) }, 640);
        } else {
          loop.play();
        }
        return () => {
          visible = false;
          loop.pause();
        };
      },
      { amount: 0.4 },
    );
    // Background tabs: stop the loop; carry on when the tab is back and the diagram is on screen.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) loop.pause();
      else if (visible && drawn) loop.play();
    });
  }
}

/* Quotes deck: the card shuffle (Motion). -------------------------------------------------- */
const shuffleRoot = document.querySelector<HTMLElement>("[data-shuffle]");
if (shuffleRoot) startShuffle(shuffleRoot, { reduced, ease: EASE_OUT });
