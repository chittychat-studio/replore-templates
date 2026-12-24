/*
  motion.js: the motion layer over pages that already work without it (skipped from file://).

  One tool per job:
    - anime.js 4.5.0 draws the engravings (the signature): the hero frame's corner flourishes, the
      tea branches and the teapot are cut line by line like an engraver's plate, and each fleuron divider draws
      itself as it comes into view.
    - Motion 14.6.0 (window.Motion) runs the UI motion: steam curling up from the spout and the cup,
      the hero text settling under the engraving, entrances, and the basket count nudge; and the scroll
      story (Motion scroll, js/scroll-motion.js): the teapot lifts and the sprigs sway apart as the hero
      leaves, the tea-table photograph drifts in its oval, each tin's leaf turns as it passes, the pull
      quote slides in, the hours card settles straight, the epigraph cup tips upright, the footer
      monogram opens; on the teas page the oval lifts as the head leaves; on the 404 the cup lifts.
  Transform and opacity only, apart from anime's SVG line drawing. Wall-clock timing. Reduced
  motion: every engraving is shown finished, the steam stands still, nothing travels.
*/
import { animate, stagger, svg } from "../vendor/anime/anime.esm.min.js";
import { linked } from "./scroll-motion.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];

function draw(root, opts = {}) {
  const lines = root.querySelectorAll(".eng");
  if (!lines.length) return;
  const d = svg.createDrawable(lines);
  animate(d, { draw: ["0 0", "0 1"], duration: opts.duration || 1400, delay: stagger(opts.stagger || 60, { start: opts.start || 0 }), ease: "inOut(2)" });
}

if (!reduced) {
  /* 1. The engraving (signature). */
  const plate = document.querySelector(".frame--hero");
  if (plate) {
    plate.querySelectorAll(".orn--corner").forEach((c, i) => draw(c, { duration: 1300, stagger: 90, start: i * 120 }));
    plate.querySelectorAll(".orn--sprig").forEach((sp, i) => draw(sp, { duration: 1600, stagger: 45, start: 500 + i * 150 }));
    const pot = plate.querySelector(".orn--teapot, .orn--cup");
    if (pot) draw(pot, { duration: 1500, stagger: 110, start: 300 });
  }
  if (M) {
    const text = document.querySelectorAll(".frame--hero > .smallcaps, .hero__title, .hero__line, .hero__intro, .frame--hero .actions, .hero__foot, .page-head__grid > div > *");
    M.animate(text, { opacity: [0, 1], y: [12, 0] }, { duration: 0.6, ease: EASE, delay: M.stagger(0.08, { startDelay: 0.7 }) });

    /* 2. Steam from the spout and the cup. */
    document.querySelectorAll(".steam").forEach((s, i) => {
      M.animate(s, { opacity: [0, 0.9, 0], y: [6, -10] }, { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1.6 + i * 0.7 });
    });

    /* 3. Fleurons draw in as they arrive. */
    document.querySelectorAll(".divider").forEach((dv) => {
      if (dv.getBoundingClientRect().top < window.innerHeight) return;
      const lines = dv.querySelectorAll(".eng");
      lines.forEach((l) => { l.style.opacity = "0"; });
      M.inView(dv, () => { lines.forEach((l) => { l.style.opacity = ""; }); draw(dv, { duration: 900, stagger: 80 }); }, { margin: "0px 0px -10% 0px" });
    });

    /* 4. Entrances */
    document.querySelectorAll(".sec-head, .fare__grid, .tins, .room__grid, .visit__grid, .epigraph figure").forEach((g) => {
      if (g.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      const items = g.querySelectorAll(":scope > .tin");
      const targets = items.length ? items : [g];
      targets.forEach((t) => { t.style.opacity = "0"; });
      M.inView(g, () => M.animate(targets, { opacity: [0, 1], y: [18, 0] }, { duration: 0.3, ease: EASE, delay: M.stagger(0.07) }), { margin: "0px 0px -10% 0px" });
    });
    document.addEventListener("kettle:basket", () => {
      const b = document.querySelector(".basket-link");
      if (b) M.animate(b, { scale: [1, 1.08, 1] }, { duration: 0.3, ease: EASE });
    });
    document.addEventListener("kettle:filtered", () => {
      M.animate(document.querySelectorAll("[data-tins] .tin:not([hidden])"), { opacity: [0, 1], y: [10, 0] }, { duration: 0.24, ease: EASE, delay: M.stagger(0.04) });
    });
  }
}

/* 5. Scroll story (Motion scroll). One behaviour per section, never on an element anime.js draws inside
   of as a whole, the entrances (the grids, the tins) or the steam already move. */
function scrollStory() {
  const leave = (sel) => ({ target: sel, offset: ["start start", "end start"] });
  const arrive = (sel) => ({ target: sel, offset: ["start end", "center center"] });
  if (document.querySelector(".hero")) {
    linked(".hero__teapot", { y: [0, -40] }, leave(".hero"));
    linked(".sprig--l", { rotate: [-8, -16], y: [0, 24] }, leave(".hero"));
    linked(".sprig--r", { scaleX: [-1, -1], rotate: [-8, -16], y: [0, 24] }, leave(".hero"));
  }
  linked(".fare .oval img", { y: [30, -30] }, { target: "#fare" });
  linked(".tin__leaf", { rotate: [-30, 12] }, { each: true });
  linked(".room .pull", { x: [60, 0] }, arrive(".room .pull"));
  linked(".hours-card", { rotate: [-2.5, 0], y: [40, 0] }, arrive("#visit"));
  linked(".epigraph__cup", { rotate: [-10, 0], y: [30, 0] }, arrive(".epigraph"));
  linked(".footer .orn--mono", { scale: [0.7, 1], rotate: [-20, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  if (document.querySelector(".page-head")) linked(".page-head .oval--wide", { y: [0, -40] }, leave(".page-head"));
  if (document.querySelector(".lost")) linked(".lost__cup", { y: [0, -40] }, leave(".lost"));
}
scrollStory();
