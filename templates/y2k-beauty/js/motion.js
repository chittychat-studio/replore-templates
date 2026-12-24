/*
  motion.js: the motion layer over pages that already work without it (skipped from file://).

  One tool per job:
    - Motion 14.6.0 (window.Motion) runs the UI motion and the signature: the liquid chrome blob,
      whose drops drift on slow loops so the goo filter keeps merging and splitting them, the tubes
      bobbing in front of it, the twinkling sparkles, entrances, and the shop grid settling; and the
      scroll story (Motion scroll, js/scroll-motion.js): the hero copy lifts as the hero leaves, each
      best-seller floats in its card, the shade tube tips upright, the formula photo drifts in its
      blob, the club card rises and straightens, the review bubbles float up, the drop panel swells to
      size, the chrome footer word slides in; the shop photo drifts in its frame; the 404 code lifts.
    - anime.js 4.5.0 runs the sequences: the shade finder, where the tube drains and refills in the
      picked colour (cap lifts, fill drops, colour swaps, fill rises, cap settles), and the
      holographic card's slow tilt.
  Transform and opacity only. Wall-clock timing. Reduced motion: no drift, bob or tilt; the shade
  swaps colour at once.
*/
import { createTimeline } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { rise, linked } from "./scroll-motion.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
window.__glossMotion = true;

initThemeToggle(document.querySelector("[data-theme-toggle]"));

/* Shade finder (anime.js). Works under reduced motion too, without the travel. */
let busy = null;
document.addEventListener("glosslab:shade", (e) => {
  const prod = document.querySelector("[data-shade-tube] .prod");
  if (!prod) return;
  const fill = prod.querySelector(".prod__fill");
  const cap = prod.querySelector(".prod__cap");
  if (reduced) { prod.style.setProperty("--shade", e.detail.hex); return; }
  if (busy) busy.pause();
  busy = createTimeline({ defaults: { ease: "out(3)" } })
    .add(cap, { translateY: [0, -14], duration: 160 })
    .add(fill, { scaleY: [1, 0], duration: 220, ease: "in(2)" }, "<<")
    .call(() => prod.style.setProperty("--shade", e.detail.hex))
    .add(fill, { scaleY: [0, 1], duration: 360 })
    .add(cap, { translateY: [-14, 0], duration: 220 }, "-=120");
});

if (!reduced && M) {
  /* The liquid chrome blob (signature, Motion). */
  const paths = [
    { x: [-30, 40], y: [-20, 30], scale: [1, 1.15], d: 7 },
    { x: [50, -40], y: [30, -30], scale: [0.9, 1.1], d: 9 },
    { x: [-60, 20], y: [40, -10], scale: [1.1, 0.85], d: 8 },
    { x: [30, -50], y: [-40, 20], scale: [0.85, 1.05], d: 11 },
    { x: [0, 30], y: [-50, 40], scale: [1, 1.2], d: 10 },
  ];
  document.querySelectorAll(".blob").forEach((b) => {
    b.querySelectorAll(".drop").forEach((d, i) => {
      const p = paths[i % paths.length];
      M.animate(d, { x: p.x, y: p.y, scale: p.scale }, { duration: p.d, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" });
    });
  });
  document.querySelectorAll(".hero__tube").forEach((t, i) => {
    M.animate(t, { y: [0, -14] }, { duration: 2.6 + i * 0.4, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: i * 0.3 });
  });
  document.querySelectorAll(".sparkle").forEach((s, i) => {
    M.animate(s, { scale: [0.6, 1.1], rotate: [0, 90], opacity: [0.5, 1] }, { duration: 1.6 + (i % 3) * 0.5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: i * 0.25 });
  });

  const globe = document.querySelector(".globe");
  if (globe) M.animate(globe, { rotate: [0, 360] }, { duration: 90, repeat: Infinity, ease: "linear" });

  /* Entrances */
  M.animate(document.querySelectorAll(".hero__line, .hero__intro, .hero .actions, .shop-hero > div > *, .lost__copy > *"), { opacity: [0, 1], y: [24, 0] }, { duration: 0.5, ease: EASE, delay: M.stagger(0.07) });
  const art = document.querySelector(".hero__art, .shop-hero__media, .lost__art");
  if (art) M.animate(art, { opacity: [0, 1], scale: [0.94, 1] }, { duration: 0.7, ease: EASE, delay: 0.15 });
  document.querySelectorAll(".best__grid, .shades__inner, .formula, .club, .reviews__grid, .letterbox__inner").forEach((g) => {
    if (g.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    const items = g.querySelectorAll(":scope > .card, :scope > .bubble");
    const targets = items.length ? items : [g];
    targets.forEach((t) => { t.style.opacity = "0"; });
    M.inView(g, () => M.animate(targets, { opacity: [0, 1], y: [28, 0], scale: [0.97, 1] }, { duration: 0.3, ease: EASE, delay: M.stagger(0.06) }), { margin: "0px 0px -10% 0px" });
  });

  /* Holographic card: a slow tilt (anime.js loop), and a press pop on add-to-bag (Motion). */
  const holo = document.querySelector(".holo__card");
  if (holo) createTimeline({ loop: true, alternate: true }).add(holo, { rotate: [-4, 3], translateY: [0, -10], duration: 3200, ease: "inOutSine" });
  document.addEventListener("glosslab:bag", () => {
    const pill = document.querySelector("[data-bag-pill]");
    if (pill) M.animate(pill, { scale: [1, 1.12, 1] }, { duration: 0.32, ease: EASE });
  });
  document.addEventListener("glosslab:filtered", () => {
    M.animate(document.querySelectorAll(".shop__grid > .card:not([hidden])"), { opacity: [0, 1], y: [12, 0] }, { duration: 0.24, ease: EASE, delay: M.stagger(0.03) });
  });
}

/* Scroll story (Motion scroll). One behaviour per section, on children or wrappers only: the grids,
   panels, cards, bubbles and art already have their entrances, the blob drops, tubes, sparkles and globe
   loop, and anime.js tilts the club card and runs the shade tube. */
function scrollStory() {
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  const arrive = (t) => ({ target: t, offset: ["start end", "center center"] });
  rise(".best .head, .reviews .head", { children: true, y: 20, stagger: 0.07 });
  if (document.querySelector(".hero")) linked(".hero__copy", { y: [0, -60] }, leave(".hero"));
  linked(".best__grid .card__stage", { y: [24, -24] }, { each: true });
  linked(".shades__tube", { rotate: [-12, 0] }, arrive("#shades"));
  linked(".formula__media img", { scale: [1.14, 1.14], y: ["-5%", "5%"] }, { target: ".formula__media" });
  linked(".holo", { rotate: [6, 0], y: [60, 0] }, arrive("#club"));
  linked(".reviews__grid", { y: [50, 0] }, arrive(".reviews"));
  linked(".letterbox", { scale: [0.94, 1] }, arrive(".letterbox"));
  linked(".footer__word", { x: [-80, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  linked(".shop-hero__media img", { scale: [1.12, 1.12], y: ["-4%", "4%"] }, { target: ".shop-hero" });
  if (document.querySelector(".lost")) linked(".lost__code", { y: [0, -40] }, leave(".lost"));
}
scrollStory();
