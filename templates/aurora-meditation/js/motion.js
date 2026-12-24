/*
  motion.js: the motion layer, added on top of pages that already work without it.
  An ES module, so browsers skip it when the site is opened from disk; every page still reads
  in full there.

  One tool per job:
    - anime.js 4.5.0 runs the breath (the signature): a timeline of inhale, hold and exhale that
      swells the ring's disc, carries a dot round the ring and lifts the aurora with each breath.
    - Motion 14.6.0 (window.Motion, vendor/motion/motion.js) runs the UI motion: the aurora's slow
      drift, the hero's first rise, and once-only entrances as sections arrive (inView).
    - Scroll (Motion scroll, js/scroll-motion.js): the hero video sinks and its ring floats up as the
      hero leaves; the practice ring grows to full size as it reaches the middle; each mode photo
      drifts in its frame; the evening log rows slide in day by day; the quote drifts up through
      its section; plan features settle; the big footer word slides home. Sessions: the hero photo drifts.
      404: the ring floats up as you scroll on.
  Transform and opacity only. Timing is wall clock (anime and Motion both run on real time).
  Reduced motion: no drift, no travel, the rings sit still with their label; the breath button
  still steps through the words so the practice works.
*/
import { createTimeline } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { linked } from "./scroll-motion.js";

const M = window.Motion;
const C = window.STILLWATER;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];

initThemeToggle(document.querySelector("[data-theme-toggle]"));

/* 1. The aurora drifts: each band on its own slow loop (Motion). ----------------------------- */
function drift() {
  if (reduced || !M) return;
  const paths = [
    { x: ["-4%", "6%"], y: ["0%", "5%"], rotate: [-8, 4], scale: [1, 1.12], duration: 26 },
    { x: ["5%", "-6%"], y: ["2%", "-4%"], rotate: [6, -5], scale: [1.08, 0.96], duration: 31 },
    { x: ["-3%", "4%"], y: ["-3%", "4%"], rotate: [-4, 7], scale: [0.95, 1.1], duration: 37 },
    { x: ["4%", "-3%"], y: ["3%", "-2%"], rotate: [3, -6], scale: [1.05, 0.94], duration: 29 },
    { x: ["-5%", "5%"], y: ["-2%", "3%"], rotate: [8, -4], scale: [1, 1.1], duration: 34 },
    { x: ["3%", "-5%"], y: ["2%", "-3%"], rotate: [-10, 2], scale: [1.06, 0.95], duration: 40 },
  ];
  document.querySelectorAll(".aurora__band").forEach((band, i) => {
    const p = paths[i % paths.length];
    M.animate(band, { x: p.x, y: p.y, rotate: p.rotate, scale: p.scale },
      { duration: p.duration, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" });
  });
}

/* 2. The breath (anime.js timeline). ---------------------------------------------------------- */
const B = C.breath;
const WORDS = { inhale: "Breathe in", hold: "Hold", exhale: "Breathe out" };
const CYCLE = (B.inhale + B.hold + B.exhale) * 1000;
const swell = document.querySelector(".aurora__swell");

function phaseAt(ms) {
  const t = ms % CYCLE;
  if (t < B.inhale * 1000) return ["inhale", B.inhale - Math.floor(t / 1000)];
  if (t < (B.inhale + B.hold) * 1000) return ["hold", B.inhale + B.hold - Math.floor(t / 1000)];
  return ["exhale", B.inhale + B.hold + B.exhale - Math.floor(t / 1000)];
}

function breathe(ringEl, { rounds = Infinity, lift = false, onPhase, onDone } = {}) {
  const disc = ringEl.querySelector(".ring__disc");
  const halo = ringEl.querySelector(".ring__halo");
  const orbit = ringEl.querySelector(".ring__orbit");
  const word = ringEl.querySelector("[data-ring-word]");
  const count = ringEl.querySelector("[data-ring-count]");
  let last = "";
  const tl = createTimeline({
    autoplay: false,
    loop: rounds === Infinity ? true : rounds - 1,
    onUpdate: (self) => {
      const [phase, secs] = phaseAt(self.currentTime);
      if (phase !== last) { last = phase; word.textContent = WORDS[phase]; ringEl.dataset.phase = phase; onPhase && onPhase(phase, self); }
      count.textContent = String(secs);
    },
    onComplete: () => { onDone && onDone(); },
  });
  const inMs = B.inhale * 1000, holdMs = B.hold * 1000, outMs = B.exhale * 1000;
  tl.add(disc, { scale: [0.58, 1], duration: inMs, ease: "inOutSine" }, 0)
    .add(disc, { scale: [1, 0.58], duration: outMs, ease: "inOutSine" }, inMs + holdMs)
    .add(halo, { opacity: [0.25, 0.9], scale: [0.9, 1.08], duration: inMs, ease: "inOutSine" }, 0)
    .add(halo, { opacity: [0.9, 0.25], scale: [1.08, 0.9], duration: outMs, ease: "inOutSine" }, inMs + holdMs)
    .add(orbit, { rotate: [0, 360], duration: CYCLE, ease: "linear" }, 0);
  if (lift && swell) {
    tl.add(swell, { opacity: [0.7, 1], scale: [1, 1.06], duration: inMs, ease: "inOutSine" }, 0)
      .add(swell, { opacity: [1, 0.7], scale: [1.06, 1], duration: outMs, ease: "inOutSine" }, inMs + holdMs);
  }
  return tl;
}

/* Reduced motion: a stepped, still version (words and seconds change; nothing moves). */
function steppedBreath(ringEl, { rounds = 1, onPhase, onDone } = {}) {
  const word = ringEl.querySelector("[data-ring-word]");
  const count = ringEl.querySelector("[data-ring-count]");
  const start = performance.now();
  let raf = 0, last = "";
  const tick = (now) => {
    const t = now - start;
    if (t >= rounds * CYCLE) { onDone && onDone(); return; }
    const [phase, secs] = phaseAt(t);
    if (phase !== last) { last = phase; word.textContent = WORDS[phase]; ringEl.dataset.phase = phase; onPhase && onPhase(phase); }
    count.textContent = String(secs);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return { pause: () => cancelAnimationFrame(raf) };
}

/* Ambient rings (hero phone, 404): breathe while on screen, rest while off. */
function ambient(ringEl, lift) {
  if (!ringEl) return;
  if (reduced) { ringEl.querySelector("[data-ring-word]").textContent = WORDS.inhale; ringEl.querySelector("[data-ring-count]").textContent = String(B.inhale); return; }
  const tl = breathe(ringEl, { lift });
  const io = new IntersectionObserver(([e]) => { e.isIntersecting ? tl.play() : tl.pause(); });
  io.observe(ringEl);
  document.addEventListener("visibilitychange", () => { if (document.hidden) tl.pause(); });
}

/* The practice ring: started and stopped by the visitor. */
function practice() {
  const stage = document.getElementById("practice-ring");
  if (!stage) return;
  const ringEl = stage.querySelector("[data-ring]");
  const toggle = document.querySelector("[data-breathe-toggle]");
  const status = document.querySelector("[data-breathe-status]");
  const steps = document.querySelectorAll(".step");
  const rounds = C.practice.rounds;
  let run = null;
  const mark = (phase, self) => {
    steps.forEach((s) => s.classList.toggle("is-active", s.dataset.step === phase));
    const round = self ? Math.min(rounds, Math.floor(self.currentTime / CYCLE) + 1) : 1;
    status.textContent = "Round " + round + " of " + rounds;
  };
  const reset = () => {
    run = null;
    toggle.textContent = C.practice.start;
    steps.forEach((s) => s.classList.remove("is-active"));
    status.textContent = "";
    ringEl.querySelector("[data-ring-word]").textContent = C.practice.idle;
    ringEl.querySelector("[data-ring-count]").textContent = "";
    delete ringEl.dataset.phase;
  };
  const start = () => {
    toggle.textContent = C.practice.stop;
    run = reduced
      ? steppedBreath(ringEl, { rounds, onPhase: (p) => mark(p), onDone: reset })
      : breathe(ringEl, { rounds, onPhase: mark, onDone: reset });
    if (run.play) run.play();
  };
  const stop = () => {
    if (!run) return;
    run.pause();
    if (run.revert) run.revert();
    reset();
  };
  toggle.addEventListener("click", () => (run ? stop() : start()));
  document.querySelectorAll("[data-breathe-target]:not([data-breathe-toggle])").forEach((b) => {
    b.addEventListener("click", () => {
      stage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      if (!run) start();
      toggle.focus({ preventScroll: true });
    });
  });
  reset();
}

/* 3. Entrances (Motion). ---------------------------------------------------------------------- */
function entrances() {
  if (reduced || !M) return;
  const lines = document.querySelectorAll(".hero > .kicker, .hero__line, .hero__intro, .hero__actions, .lib-hero__copy > *, .lost__copy > *");
  if (lines.length) M.animate(lines, { opacity: [0, 1], y: [18, 0] }, { duration: 0.6, ease: EASE, delay: M.stagger(0.07) });
  const device = document.querySelector(".hero__media, .lib-hero__media, .lost__ring");
  if (device) M.animate(device, { opacity: [0, 1], y: [28, 0], scale: [0.98, 1] }, { duration: 0.8, ease: EASE, delay: 0.2 });

  const groups = document.querySelectorAll(".section-head, .practice__stage, .steps, .mode, .rhythm__copy, .phone--log, .quote figure, .faq__list, .plans__grid, .sessions");
  groups.forEach((g) => {
    const items = g.querySelectorAll(":scope > .plan, :scope > .session, :scope > .step, :scope > .faq__item, :scope > .mode__media, :scope > .mode__body");
    const targets = items.length ? items : [g];
    const below = g.getBoundingClientRect().top > window.innerHeight * 0.9;
    if (!below) return;
    targets.forEach((t) => { t.style.opacity = "0"; });
    M.inView(g, () => {
      M.animate(targets, { opacity: [0, 1], y: [16, 0] }, { duration: 0.28, ease: EASE, delay: M.stagger(0.05) });
    }, { margin: "0px 0px -10% 0px" });
  });
}

/* 4. Video loops: play only while visible, never under reduced motion. ------------------------ */
function videos() {
  document.querySelectorAll("video[data-autoplay]").forEach((v) => {
    if (reduced) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
    }, { rootMargin: "100px" });
    io.observe(v);
  });
}

/* 5. Sessions page: rows settle in after a filter (Motion). ----------------------------------- */
function library() {
  if (reduced || !M) return;
  document.addEventListener("stillwater:filtered", () => {
    const shown = document.querySelectorAll(".session:not([hidden])");
    M.animate(shown, { opacity: [0, 1], y: [8, 0] }, { duration: 0.24, ease: EASE, delay: M.stagger(0.03) });
  });
  document.addEventListener("stillwater:play", () => {
    const p = document.querySelector("[data-player] .player__inner");
    M.animate(p, { opacity: [0, 1], y: [20, 0] }, { duration: 0.28, ease: EASE });
  });
}

/* 6. Scroll story (Motion scroll): one behaviour per section, on children the entrances and the
   breath never touch (the video, not its frame; the ring, not its disc or halo). ------------------- */
function scrollStory() {
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  linked(".hero__video", { scale: [1, 1.12], y: [0, 40] }, leave(".hero__media"));
  linked(".hero__ring", { y: [0, -36] }, leave(".hero__media"));
  linked(".practice__stage .ring", { scale: [0.86, 1] }, { target: ".practice__stage", offset: ["start end", "center center"] });
  linked(".mode__media img", { scale: [1.14, 1.04], y: [-24, 24] }, { each: true });
  linked(".log__row", { x: [28, 0], opacity: [0.35, 1] }, { each: true, offset: ["start end", "center center"] });
  linked(".quote__text", { y: [40, -20] }, { target: ".quote" });
  linked(".plan__features", { y: [28, 0] }, { each: true, offset: ["start end", "center center"] });
  linked(".footer__word", { x: [-64, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  linked(".lib-hero__media img", { scale: [1.04, 1.14], y: [0, 36] }, leave(".lib-hero__media"));
  linked(".lost__ring .ring", { y: [0, -44] }, leave(".lost__ring"));
}

drift();
scrollStory();
ambient(document.querySelector(".ring--hero"), true);
ambient(document.querySelector("#lost-ring [data-ring]"), true);
practice();
entrances();
videos();
library();
