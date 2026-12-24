/*
  motion.js: the motion layer over pages that already work without it (skipped from file://).

  One tool per job:
    - anime.js 4.5.0 runs the sequences: the three 70s stripes drawing themselves round the hero
      arch (SVG line drawing), and the signature letter board, where each letter of today's menu
      drops into its slot one after another, like a felt board being set up in the morning.
    - Motion 14.6.0 (window.Motion) runs the UI motion: the hero's first rise, the badge's slow
      turn, once-only entrances, and the menu tab panels.
    - Scroll (Motion scroll, js/scroll-motion.js): the arch stripes sink and the badge lifts and turns
      away as the hero leaves; the letter board settles onto its hook; each bean bag's fold stretches
      across as it passes; the story photo drifts inside its arch; the map pin drops onto the shop; the
      newsletter line slides in; the footer stripes run out to the edge. Menu: the photo drifts in its
      circle. 404: the 404 sinks into its arch.
  Transform and opacity only (plus the SVG stroke draw, which is anime's job). Wall-clock timing.
  Reduced motion: everything is shown at rest, nothing travels or spins, the video stays paused.
*/
import { animate, createTimeline, stagger, svg } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { linked, progressBar } from "./scroll-motion.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];

initThemeToggle(document.querySelector("[data-theme-toggle]"));

/* Video: only while visible, never under reduced motion. */
document.querySelectorAll("video[data-autoplay]").forEach((v) => {
  if (reduced) { v.removeAttribute("autoplay"); v.pause(); return; }
  new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause())).observe(v);
});

if (!reduced) {
  /* 1. Stripes draw round the arch (anime.js SVG drawing), the hero copy rises (Motion). */
  const arch = document.querySelector(".hero .stripes--arch, .lost .stripes--arch");
  if (arch) {
    const paths = svg.createDrawable(arch.querySelectorAll(".stripe"));
    animate(paths, { draw: ["0 0", "0 1"], duration: 1400, delay: stagger(140), ease: "out(3)" });
  }
  const rise = document.querySelectorAll(".hero__hours, .hero__line, .hero__intro, .hero .actions, .lost__copy > *, .menu-hero__grid > div > *");
  if (rise.length && M) M.animate(rise, { opacity: [0, 1], y: [22, 0] }, { duration: 0.55, ease: EASE, delay: M.stagger(0.06) });
  const archBox = document.querySelector(".arch, .menu-hero__media");
  if (archBox && M) M.animate(archBox, { opacity: [0, 1], y: [30, 0] }, { duration: 0.7, ease: EASE, delay: 0.15 });

  /* 2. The badge turns slowly, like a record (Motion). */
  const ring = document.querySelector(".badge__ring");
  if (ring && M) M.animate(ring, { rotate: [0, 360] }, { duration: 40, repeat: Infinity, ease: "linear" });

  /* 3. The letter board (the signature, anime.js). Letters drop in row by row when it arrives. */
  const board = document.querySelector("[data-board]");
  if (board && M) {
    const letters = board.querySelectorAll(".lb__ch");
    letters.forEach((l) => { l.style.opacity = "0"; });
    M.inView(board, () => {
      const tl = createTimeline({ defaults: { ease: "out(4)" } });
      tl.add(letters, {
        opacity: [0, 1],
        translateY: ["-0.6em", "0em"],
        rotate: () => [Math.round(Math.random() * 16 - 8), 0],
        duration: 260,
        delay: stagger(9),
      });
    }, { amount: 0.3 });
  }

  /* 4. Entrances (Motion). */
  if (M) {
    document.querySelectorAll(".beans__grid, .story__grid, .visit, .letter__inner, .beans__head, .board-band__head").forEach((g) => {
      if (g.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      const items = g.querySelectorAll(":scope > [data-reveal-item]");
      const targets = items.length ? items : [g];
      targets.forEach((t) => { t.style.opacity = "0"; });
      M.inView(g, () => {
        M.animate(targets, { opacity: [0, 1], y: [24, 0] }, { duration: 0.3, ease: EASE, delay: M.stagger(0.07) });
      }, { margin: "0px 0px -10% 0px" });
    });

    /* Menu tabs: the new panel settles in. */
    document.addEventListener("marigold:tab", (e) => {
      const panel = document.getElementById(e.detail);
      if (panel) M.animate(panel.querySelectorAll(".menu-item, .menu-empty"), { opacity: [0, 1], y: [10, 0] }, { duration: 0.24, ease: EASE, delay: M.stagger(0.035) });
    });
  }
}

/* 5. Scroll story (Motion scroll): one behaviour per section, on elements nothing else moves (the svg, not
   its drawn stripes; the badge, not its turning ring; the photo inside the revealed grid). */
function scrollStory() {
  const leaving = { offset: ["start start", "end start"] };
  linked(".hero__art .stripes--arch", { y: [0, 48] }, { target: ".hero", ...leaving });
  linked(".hero .badge", { rotate: [-8, -26], y: [0, -64] }, { target: ".hero", ...leaving });
  linked("[data-board]", { y: [56, 0], rotate: [-1.2, 0] }, { target: ".board-band", offset: ["start end", "center center"] });
  linked(".bag__fold", { scaleX: [0.3, 1] }, { each: true, offset: ["start end", "start 55%"] });
  linked(".story__media img", { y: [-28, 28], scale: [1.12, 1.12] }, { target: ".story__media" });
  linked(".map__pin", { y: [-44, 0] }, { target: ".visit__map", offset: ["start end", "center center"] });
  linked(".letter h2", { x: [-44, 0] }, { target: ".letter", offset: ["start end", "center center"] });
  progressBar(".footer .stripes--band", ".footer", ["start end", "end end"]);
  linked(".menu-hero__media img", { y: [0, 40], scale: [1.12, 1.12] }, { target: ".menu-hero", ...leaving });
  linked(".lost__code", { y: [0, 36] }, { target: ".lost", ...leaving });
}
scrollStory();
