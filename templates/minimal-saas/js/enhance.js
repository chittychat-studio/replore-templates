/*
  enhance.js: the motion layer on top of the rendered pages (served pages only).

  Motion budget (calm, few moments)
    - Signature (anime.js timeline, loops while on screen): four notes lean toward the changelog and
      fade as they merge, one dated entry rises with its "4 sources" count, then the notes wake for the
      next round. It shows the product's one job. About 7 s per loop, wall-clock timed, paused off
      screen and in hidden tabs.
    - Headline words rise once on load (engine split-text).
    - Scroll (Motion inView + scroll, js/scroll-motion.js): sections arrive once as they enter; the
      product preview lifts as the hero leaves; step numbers drift past their steps; reviewers check
      in one by one on the draft panel; the quote drifts in its band; the featured plan column rises
      above the others; the FAQ list and the sign-up form settle into place. Changelog: month heads
      rise once and each date steps in beside its entry. 404: the big code drifts up.
    - Price figures roll to the new value when billing changes (Motion).
    - FAQ answers and filtered changelog rows settle in (Motion).
  Transform and opacity only. Reduced motion: no travel, everything in its final state.
  Original work for Cardzo. MIT licence.
*/
import { reveals, rise, linked, parallax } from "./scroll-motion.js";
import { revealText } from "../engine/motion/split-text.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
const EASE = [0.22, 1, 0.36, 1];

function signature() {
  const demo = document.querySelector(".demo");
  if (!demo || reduced) return;
  const notes = demo.querySelectorAll(".note");
  const entry = demo.querySelector(".entry");
  const src = demo.querySelector(".entry__src");
  const wide = matchMedia("(min-width: 761px)").matches;
  const dx = wide ? 28 : 0, dy = wide ? 0 : 10;

  const tl = createTimeline({ loop: true, autoplay: false, defaults: { ease: "outExpo" } });
  tl.set(entry, { opacity: 0, translateY: 14 }, 0)
    .set(src, { opacity: 0 }, 0)
    .add(notes, { translateX: [0, dx], translateY: [0, dy], scale: [1, 0.97], opacity: [1, 0.3], duration: 900, ease: "inOutCubic", delay: stagger(140) }, 700)
    .add(entry, { opacity: [0, 1], translateY: [14, 0], duration: 800 }, 1500)
    .add(src, { opacity: [0, 1], duration: 400, ease: "outQuad" }, 2100)
    .add(notes, { translateX: 0, translateY: 0, scale: 1, opacity: 1, duration: 700, delay: stagger(110) }, 4300)
    .add({ duration: 1 }, 6400);

  let visible = false;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !document.hidden) tl.play(); else tl.pause();
  }, { threshold: 0.25 });
  io.observe(demo);
  document.addEventListener("visibilitychange", () => (document.hidden || !visible ? tl.pause() : tl.play()));
}

function billing() {
  document.addEventListener("quill:billing", () => {
    if (reduced || !M) return;
    document.querySelectorAll(".plan__amt").forEach((el) => {
      M.animate(el, { opacity: [0, 1], y: [10, 0] }, { duration: 0.28, ease: EASE });
    });
  });
}

function faq() {
  document.querySelectorAll(".qa").forEach((d) => {
    d.addEventListener("toggle", () => {
      if (!d.open || reduced || !M) return;
      M.animate(d.querySelector(".qa__a"), { opacity: [0, 1], y: [-6, 0] }, { duration: 0.24, ease: EASE });
    });
  });
}

function filtered() {
  document.addEventListener("quill:filtered", () => {
    if (reduced || !M) return;
    document.querySelectorAll(".log__item:not([hidden])").forEach((el, i) => {
      M.animate(el, { opacity: [0, 1], y: [8, 0] }, { duration: 0.28, delay: i * 0.04, ease: EASE });
    });
  });
}

/* Scroll story: one scroll behaviour per section (Motion). Never on an element anime.js, the engine
   reveal, a filter or price animation or a press transition already moves: wrappers and children move. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__demo", { y: [0, -60] }, { target: hero, offset: ["start start", "end start"] });
  parallax(".steps__n", { y: [20, -20] });
  linked(".reviewers li", { x: [28, 0], opacity: [0.3, 1] }, { each: true, offset: ["start end", "center center"] });
  parallax(".quote blockquote", { y: [30, -30] });
  linked(".pcol.is-featured", { y: [28, 0] }, { target: ".ptable", offset: ["start end", "center center"] });
  linked(".faq__list", { y: [40, 0] }, { target: ".faq", offset: ["start end", "center center"] });
  linked(".signup", { y: [30, 0] }, { target: ".start", offset: ["start end", "center center"] });
  /* Changelog and 404 */
  rise(".month__h", { y: 18 });
  linked(".log__item .row__date", { x: [24, 0], opacity: [0.35, 1] }, { each: true, offset: ["start end", "center center"] });
  linked(".nf__code", { y: [0, -36] }, { target: ".nf", offset: ["start start", "end start"] });
}

revealText(".hero__title, .page__title", { on: "load", duration: 900 });
reveals();
scrollStory();
signature();
billing();
faq();
filtered();
initThemeToggle(document.querySelector("[data-theme-toggle]"));
