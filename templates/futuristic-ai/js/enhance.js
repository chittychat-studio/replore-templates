/*
  enhance.js: the 3D core and the motion, on top of a page that reads in full without them.

  Motion budget:
    - signature, the core (three.js, js/scene-core.js): a faceted core in two orbit rings; points of light stream
      in and fall into it (sources being read); it leans toward the pointer. Lazy loaded by the engine runner,
      pixel ratio capped at 2, paused off screen, one still frame under reduced motion, a still image otherwise;
    - the console (anime.js timeline): when it comes into view, each step lights up in turn, the answer fades
      in and the sources slide in one by one; "Run it again" replays it;
    - the hero answer card: a short fade and rise when you change question (Motion animate);
    - steps, sources, claims and plans arrive once as they reach the screen (Motion inView, CSS transitions).
    - scroll (Motion scroll, js/scroll-motion.js): the core turns away and sinks as the hero leaves, and the
      hero copy lifts off; the outline words behind each heading slide sideways as you pass; the step numbers
      climb; the console settles to full size; the shield turns a few degrees; the closing line rises in.
      Pricing: the plans part as you scroll; the 404 numerals drift.
  One tool per job: three.js for 3D, anime.js for the console sequence, Motion for UI moves and arrivals.
  Transform and opacity only. Wall-clock timing. Reduced motion: no travel; the console shows its end state.
  Original work for Cardzo. MIT licence.
*/
import { mountScene } from "../engine/three/runner.js";
import { createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { animate, inView, stagger as mStagger } from "./motion.js";
import { rise, linked, sceneProgress } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function core() {
  const fig = document.querySelector("[data-core]");
  if (!fig) return;
  const h = mountScene(fig, { scene: () => import("./scene-core.js"), options: { quality: "auto" }, rootMargin: "200px 0px" });
  sceneProgress((p) => h.setProgress(p), ".hero");
}

function consoleRun() {
  const box = document.querySelector("[data-console]");
  if (!box) return;
  const steps = [...box.querySelectorAll("[data-log] li")];
  const answer = box.querySelector("[data-conclusion]");
  const sources = [...box.querySelectorAll("[data-source]")];
  const reset = () => {
    steps.forEach((s) => { s.classList.remove("done"); s.style.opacity = "0.35"; });
    answer.style.opacity = "0"; sources.forEach((s) => { s.style.opacity = "0"; });
  };
  const finish = () => {
    steps.forEach((s) => { s.classList.add("done"); s.style.opacity = ""; });
    answer.style.opacity = ""; sources.forEach((s) => { s.style.opacity = ""; s.style.transform = ""; });
  };
  if (reduced) { finish(); return; }
  let tl = null;
  const run = () => {
    if (tl) tl.pause();
    reset();
    tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: finish });
    steps.forEach((s, i) => {
      tl.add(s, { opacity: [0.35, 1], duration: 240, onComplete: () => s.classList.add("done") }, 200 + i * 520);
    });
    const end = 200 + steps.length * 520;
    tl.add(sources, { opacity: [0, 1], translateX: [24, 0], duration: 380, delay: stagger(140) }, 500);
    tl.add(answer, { opacity: [0, 1], translateY: [10, 0], duration: 420 }, end);
  };
  reset();
  inView(box, () => { run(); }, { margin: "0px 0px -25% 0px" });
  box.querySelector("[data-replay]")?.addEventListener("click", run);
}

function answerCard() {
  const card = document.querySelector("[data-answers]");
  if (!card || reduced) return;
  card.addEventListener("answer:change", () => {
    animate(card.querySelectorAll(".answer__q, .answer__a, .chip"), { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0)"] }, { duration: 0.26, delay: mStagger(0.05), ease: [0.22, 1, 0.36, 1] });
  });
}

function arrivals() {
  if (reduced) return;
  root.classList.add("arrive-on");
  const vh = innerHeight;
  document.querySelectorAll("[data-arrive]").forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) { el.setAttribute("data-in", ""); return; }
    inView(el, () => { el.setAttribute("data-in", ""); }, { margin: "0px 0px -8% 0px" });
  });
}

/* Scroll story: one scroll behaviour per section (Motion). Never on what anime.js, the arrivals (CSS
   translate) or the answer card already move: the outline word, the number, the box or the svg moves. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__copy", { y: [0, -60], opacity: [1, 0.3] }, { target: hero, offset: ["start start", "end start"] });
  rise(".section__bar, .page-head .compare, .faq, .footer__top", { y: 18 });
  linked(".ghost__word", { x: [60, -40] }, { each: true });
  linked(".steps__n", { y: [30, -6] }, { each: true, offset: ["start end", "center center"] });
  linked("[data-console]", { scale: [0.95, 1], opacity: [0.6, 1] }, { target: "#console", offset: ["start end", "start start"] });
  linked(".shield svg", { rotate: [-18, 18] }, { target: ".secure" });
  linked(".final h2", { y: [50, 0] }, { target: ".final", offset: ["start end", "center center"] });
  const lead = document.querySelector(".page-head .plan--lead");
  if (lead) {
    linked(".page-head .plan--lead", { y: [0, -24] }, { target: ".page-head .plans" });
    linked(".page-head .plan:not(.plan--lead)", { y: [0, 24] }, { target: ".page-head .plans" });
  }
  linked(".lost__core .big", { y: [0, 40] }, { target: ".lost", offset: ["start start", "end start"] });
}

try { core(); } catch (e) { console.error(e); }
try { consoleRun(); answerCard(); arrivals(); scrollStory(); } catch (e) {
  document.querySelectorAll("[data-arrive]").forEach((el) => el.setAttribute("data-in", ""));
  console.error(e);
}
