/*
  motion.js: the motion layer over pages that already work without it (skipped from file://).

  One tool per job:
    - anime.js 4.5.0 runs the signature sequence, "lighting the way home": Pip walks the path, each
      lantern lights as she reaches it, the cottage window lights at the end, then the night resets
      and she sets out again. Her two walk frames swap at 8 fps from the timeline's clock.
    - Motion 14.6.0 (window.Motion) runs the UI motion: the hero layers' parallax on scroll, firefly
      blinks, the character stage pop, and section entrances (in hard steps, like a game).
    - Scroll (Motion scroll), one move per section: the dialogue portraits slide in beside their lines, the
      resident picks rise past the stage, the screenshots zoom to size, the devlog shelf slides sideways,
      the release meter fills block by block, the footer studio name walks in. Devlog: each post's sprite
      floats as it passes. 404: Pip walks toward the lamp as you scroll.
  Transform and opacity only, wall-clock timing, paused when the hero is off screen. Reduced motion:
  the scene is shown finished (lanterns and window lit, Pip at the door) and nothing moves.
*/
import { createTimeline } from "../vendor/anime/anime.esm.min.js";

const M = window.Motion;
const STEP4 = (t) => Math.min(1, Math.ceil(t * 4) / 4);
const L = window.PIX && window.PIX.LAYOUT;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lamps = [...document.querySelectorAll("[data-lamp]")];
const win = document.querySelector("[data-window]");
const walker = document.querySelector("[data-walker]");
const frames = document.querySelectorAll(".pip__f");

function lit(all) {
  lamps.forEach((l) => { l.style.opacity = all ? "1" : "0"; });
  if (win) win.style.opacity = all ? "1" : "0";
}

if (walker && L) {
  const span = ((L.end - L.start) / L.W) * 100;
  if (reduced) {
    lit(true);
    walker.style.transform = `translateX(${span}%)`;
  } else {
    lit(false);
    const walkMs = 12000;
    const tl = createTimeline({
      loop: true,
      autoplay: false,
      onUpdate: (self) => {
        const t = self.currentTime % 18000;
        const step = t < walkMs ? Math.floor(t / 125) % 2 : 0;
        frames[0].style.opacity = step ? "0" : "1";
        frames[1].style.opacity = step ? "1" : "0";
      },
    });
    tl.add(walker, { translateX: ["0%", `${span}%`], duration: walkMs, ease: "linear" }, 0);
    lamps.forEach((lamp, i) => {
      const at = ((L.lanterns[i] - 6 - L.start) / (L.end - L.start)) * walkMs;
      tl.add(lamp, { opacity: [0, 1], duration: 120, ease: "steps(3)" }, at);
    });
    tl.add(win, { opacity: [0, 1], duration: 160, ease: "steps(4)" }, walkMs + 300)
      .add([...lamps, win], { opacity: [1, 0], duration: 600, ease: "steps(4)" }, 16600)
      .add(walker, { opacity: [1, 0], duration: 300, ease: "steps(3)" }, 16600)
      .add(walker, { translateX: [`${span}%`, "0%"], duration: 1, ease: "linear" }, 17200)
      .add(walker, { opacity: [0, 1], duration: 300, ease: "steps(3)" }, 17400);
    const scene = document.querySelector(".scene");
    new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause())).observe(scene);
    document.addEventListener("visibilitychange", () => { if (document.hidden) tl.pause(); });
  }
}

if (!reduced && M) {
  /* Parallax: far layers drift less than near ones as the hero scrolls away. */
  const hero = document.querySelector(".hero");
  if (hero && M.scroll) {
    document.querySelectorAll("[data-layer]").forEach((layer) => {
      const d = Number(layer.dataset.depth || 0);
      if (!d) return;
      M.scroll(M.animate(layer, { y: [0, d * 260] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
    });
    const copy = document.querySelector(".hero__copy");
    if (copy) M.scroll(M.animate(copy, { y: [0, 120], opacity: [1, 0.2] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
  }

  /* Fireflies blink at their own pace. */
  document.querySelectorAll(".fly").forEach((f, i) => {
    M.animate(f, { opacity: [0, 1, 0], x: [0, (i % 2 ? 6 : -6), 0], y: [0, -8, 0] }, { duration: 2.4 + i * 0.37, repeat: Infinity, ease: "linear", delay: i * 0.4 });
  });

  /* Character stage: the new sprite hops in. */
  document.addEventListener("hollow:pick", () => {
    const s = document.querySelector(".stage__sprite");
    if (s) M.animate(s, { y: [-24, 0], opacity: [0, 1] }, { duration: 0.24, ease: STEP4 });
  });

  /* Scroll story: never on an element the entrances, the bob animations or a press move; children only. */
  if (M.scroll) {
    const link = (sel, kf, opts = {}) => document.querySelectorAll(sel).forEach((el) => {
      const t = opts.target ? document.querySelector(opts.target) : el;
      if (t) M.scroll(M.animate(el, kf, { ease: "linear" }), { target: t, offset: opts.offset || ["start end", "end start"] });
    });
    const enter = ["start end", "center 60%"];
    link(".dialogue__portrait", { x: [-24, 0] }, { offset: enter });
    link(".picks", { y: [40, 0] }, { target: ".cast", offset: ["start end", "center center"] });
    link(".shot__img", { scale: [0.92, 1] }, { offset: enter });
    link(".posts", { x: [40, -40] }, { target: ".devlog" });
    link(".footer__studio", { x: [-48, 0] }, { target: ".footer", offset: ["start end", "end end"] });
    link(".entry__sprite", { y: [24, -24] });
    link(".lost__pip", { x: ["-120%", "-20%"] }, { target: ".lost", offset: ["start start", "end start"] });
    const meter = document.querySelector(".meter__blocks");
    const on = meter ? [...meter.querySelectorAll(".block--on")] : [];
    if (on.length) {
      on.forEach((b) => { b.style.opacity = "0.3"; });
      M.scroll((p) => on.forEach((b, i) => { b.style.opacity = p * on.length > i ? "1" : "0.3"; }), { target: meter, offset: ["start end", "center 55%"] });
    }
  }

  /* Entrances, in steps like a game menu. */
  document.querySelectorAll(".sec-head, .dialogues, .cast__grid, .shots__grid, .posts, .release__box, .entry").forEach((g) => {
    if (g.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    const items = g.querySelectorAll(":scope > .dialogue, :scope > .shot, :scope > .post");
    const targets = items.length ? items : [g];
    targets.forEach((t) => { t.style.opacity = "0"; });
    M.inView(g, () => M.animate(targets, { opacity: [0, 1], y: [16, 0] }, { duration: 0.28, ease: STEP4, delay: M.stagger(0.08) }), { margin: "0px 0px -10% 0px" });
  });
}
