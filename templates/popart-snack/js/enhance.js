/*
  enhance.js: the motion layer on top of the rendered pages (served pages only).

  Motion budget
    - Signature (anime.js timeline): POW. The starburst punches in with a spin, the can jumps and
      shakes in its panel, the speech balloon pops, and bubbles keep fizzing up out of the can (looping
      only while the panel is on screen). About 1.4 s for the hit, wall-clock timed.
    - Flavour picker: the can squashes and springs back in its new colours (Motion), the panel recolours.
    - "Add to basket": the basket count jumps (Motion spring).
    - Panels and cards arrive once as they scroll in (engine reveal styles, Motion inView decides when).
    - Scroll (Motion scroll, js/scroll-motion.js): as the hero leaves, the can lifts out of its panel and the title
      sinks; the motif stickers turn and the Fizz! word slides; each flavour can tips upright as its card comes up;
      the comic strip's photo settles in its frame and its drawings float up; the three quote balloons drift at
      their own speeds; each pack's flag burst spins on like a sticker; the footer title slides in. Flavour page:
      the can lifts away and the other cans tip upright. 404: the burst turns as the page scrolls.
  Transform and opacity only. Reduced motion: no travel, no fizz, everything in its final state.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { createTimeline, animate, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
root.classList.add("motion-ok");

function pow() {
  const hero = document.querySelector(".hero__can, .pdp__art");
  if (!hero) return;
  if (reduced) { root.classList.remove("motion"); return; }
  const burst = hero.querySelector(".burst");
  const can = () => hero.querySelector(".can");
  const balloon = hero.querySelector(".hero__balloon");
  if (root.classList.contains("motion")) {
    const tl = createTimeline({ defaults: { ease: "outBack(2)" } });
    tl.add(burst, { opacity: [0, 1], scale: [0.2, 1], rotate: ["-40deg", "0deg"], duration: 520 }, 80)
      .add(can(), { translateY: [40, 0], rotate: ["0deg", "8deg"], duration: 600 }, 200)
      .add(can(), { rotate: ["8deg", "3deg", "11deg", "8deg"], duration: 420, ease: "inOutSine" }, 800);
    if (balloon) tl.add(balloon, { opacity: [0, 1], scale: [0.4, 1], duration: 420 }, 700);
    tl.then(() => root.classList.remove("motion"));
  }
  // Fizz: bubbles rise from the can on a loop, only while the panel is visible.
  const fizz = hero.querySelectorAll(".fizz");
  const loop = animate(fizz, {
    translateY: [0, -160], opacity: [0, 1, 0], scale: [0.6, 1],
    duration: 1800, delay: stagger(220), loop: true, ease: "outQuad", autoplay: false,
  });
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? loop.play() : loop.pause()), { threshold: 0.2 }).observe(hero);
}

function picks() {
  document.addEventListener("pop:pick", (e) => {
    if (reduced || !M) return;
    M.animate(e.detail, { scaleX: [0.6, 1], scaleY: [1.25, 1], rotate: [0, 8] }, { type: "spring", stiffness: 420, damping: 14 });
  });
}

function basket() {
  document.addEventListener("pop:added", () => {
    const n = document.querySelector(".basket__n");
    if (!n || reduced || !M) return;
    M.animate(n, { scale: [1.6, 1], rotate: [-20, 0] }, { type: "spring", stiffness: 500, damping: 12 });
  });
}

/* Scroll story (Motion): one behaviour per section, never on an element anime.js (burst, can, balloon, fizz),
   the reveal ([data-reveal] cards) or a hover transition already moves; wrappers and children instead. */
function scrollStory() {
  rise(".sec__t, .shop__head .caption-box, .facts, .pdp__ing", { y: 20 });
  const hero = document.querySelector(".hero");
  if (hero) {
    const leave = { target: hero, offset: ["start start", "end start"] };
    linked(".hero .hero__canwrap", { y: [0, -60] }, leave);
    linked(".hero__title", { y: [0, 40] }, leave);
  }
  linked(".mo svg", { rotate: [-24, 24] }, { target: ".motifs" });
  linked(".mo__word", { x: [-30, 30], rotate: [-4, -4] }, { target: ".motifs" });
  linked(".flcard .can", { rotate: [-16, -6], y: [30, 0] }, { each: true, offset: ["start end", "center center"] });
  linked(".strip__p--1 img", { scale: [1.16, 1] }, { target: ".strip", offset: ["start end", "center center"] });
  linked(".strip__art", { y: [40, -20] }, { each: true });
  linked(".can--strip", { y: [40, -20], rotate: [-16, -6] }, { each: true });
  [[".qitem--1 blockquote", 30], [".qitem--2 blockquote", 70], [".qitem--3 blockquote", 45]]
    .forEach(([sel, d]) => linked(sel, { y: [d, -d] }, { target: ".qgrid" }));
  linked(".burst--flag", { rotate: [-50, 0], scale: [0.7, 1] }, { each: true, offset: ["start end", "center center"] });
  linked(".foot__t", { x: [-60, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  const pdp = document.querySelector(".pdp");
  if (pdp) linked(".pdp .hero__canwrap", { y: [0, -50] }, { target: pdp, offset: ["start start", "end start"] });
  linked(".burst--nf", { rotate: [0, 30] }, { target: ".nf", offset: ["start start", "end start"] });
}

pow();
picks();
basket();
reveals();
scrollStory();
initThemeToggle(document.querySelector("[data-theme-toggle]"));
