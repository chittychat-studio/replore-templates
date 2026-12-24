/*
  hero.js: the signature moment and the scroll reveals.
  Signature, "route and postmarks" (anime.js 4.5.0): the dotted red route draws itself across the torn map from
  the bottom left, through the three photo stamps in the order they were reached, and as it passes each stamp its
  postmark thumps down (town and date, rotated as stamped). Runs once, on wall-clock time, about 3 seconds.
  Reveals: the engine reveal styles for list rows and text, with Motion's inView deciding when; the
  scroll-linked behaviours of every section are in scroll-story.js.
  Reduced motion or file://: no hidden states are set (see the motion-ok class in the page head), so everything
  is simply shown finished.
  Original work for Cardzo. MIT licence.
*/
import { animate, createTimeline, svg } from "../engine/vendor/anime/anime.esm.min.js";
import { reveals } from "./scroll-motion.js";
import "./scroll-story.js";

const ok = document.documentElement.classList.contains("motion-ok");
reveals();

const collage = document.querySelector("[data-collage]");
if (collage && ok) {
  const routePath = collage.querySelector(".fm-route__reveal");
  const marks = [...collage.querySelectorAll("[data-mark]")].sort((a, b) => a.dataset.mark - b.dataset.mark);
  const [drawable] = svg.createDrawable(routePath);
  animate(drawable, { draw: "0 0", duration: 0 });
  // where along the route each stamp sits (0..1), so the thump lands as the line arrives
  const at = [0.3, 0.6, 0.86];
  const DRAW = 2600;
  const tl = createTimeline({ delay: 450, onComplete: () => collage.classList.add("is-played") });
  tl.add(drawable, { draw: ["0 0", "0 1"], duration: DRAW, ease: "inOutSine" }, 0);
  marks.forEach((m, i) => {
    tl.add(m, { opacity: [0, 0.88], scale: [1.7, 1], duration: 260, ease: "outQuad" }, Math.round(DRAW * at[i]));
  });
  const stamps = { 1: ".fm-stamp--a", 2: ".fm-stamp--c", 3: ".fm-stamp--b" };
  marks.forEach((m, i) => {
    const s = collage.querySelector(stamps[m.dataset.mark]);
    if (s) tl.add(s, { y: [0, 5, 0], duration: 260, ease: "outQuad" }, Math.round(DRAW * at[i]) + 120);
  });
}

/* the postcard slides up a touch as it arrives (Motion is the UI-motion library on this page) */
const card = document.querySelector("[data-postcard]");
if (card && ok && window.Motion && window.Motion.inView) {
  card.style.opacity = "0";
  window.Motion.inView(card, () => {
    window.Motion.animate(card, { opacity: [0, 1], y: [28, 0], rotate: [-2.5, 0] }, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
  }, { amount: 0.3 });
}
