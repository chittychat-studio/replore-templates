/*
  site.js: behaviour and motion for Popsicle (served pages only; every page reads in full without it).

  Motion budget
    - Signature (anime.js + CSS 3D flip): letter blocks that talk back. Tap a block: it squashes down,
      springs up, turns over to its picture side and a speech balloon pops out with its sound. In the hero
      the phone does the same on its own every few seconds, cycling B, S, A, T, P, I, N (paused off screen,
      in hidden tabs and under reduced motion).
    - Hero load (anime.js, once): the two headline lines bounce in, the trial sticker stamps on.
    - Pricing period switch and FAQ answers (Motion): the price rolls, answers settle.
    - Scroll (Motion inView and scroll, js/scroll-motion.js): section heads, bento cards, questions and parent
      cards pop up once as they arrive. As the hero leaves the phone lifts and the big lemon dot sinks; the
      letter blocks deal down onto the table at two speeds; the bento motifs drift in their cards; the tablet
      floats up past its copy; the family plan slides up beside the free one; the band title slides in; the
      footer bubble tips straight. Parents: the header lifts away, the order table slides in. 404: the
      blocks lift away.
  Transform and opacity only. Reduced motion: blocks turn over at once, the phone stays on B.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate, createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { rise, linked } from "./scroll-motion.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
const EASE = [0.22, 1, 0.36, 1];

/* Signature 1: the tap-to-flip blocks ------------------------------------------------------------ */
function tiles() {
  const list = document.querySelector("[data-tiles]");
  if (!list) return;
  const status = document.querySelector("[data-try-status]");
  const seen = new Set();
  list.querySelectorAll(".tile").forEach((t) => {
    t.addEventListener("click", () => {
      const on = t.getAttribute("aria-pressed") !== "true";
      if (!reduced) {
        animate(t, { scaleY: [1, 0.82, 1.06, 1], scaleX: [1, 1.1, 0.97, 1], duration: 420, ease: "outQuad" });
        if (on) animate(t.querySelector(".balloon"), { rotate: [-12, 4, 0], duration: 420, delay: 120, ease: "outBack" });
      }
      t.setAttribute("aria-pressed", String(on));
      if (on) seen.add(t.dataset.key);
      const left = 6 - seen.size;
      status.textContent = left ? `${seen.size} turned over, ${left} to go.` : "All six! That is the first set of sounds most schools teach.";
    });
  });
}

/* Signature 2: the phone talks on its own ----------------------------------------------------------- */
const CYCLE = [
  ["B", "#FF2E88", "Buh!", "ball", "ball"],
  ["S", "#00B3F0", "Sss!", "sun", "sun"],
  ["A", "#FF8A00", "Ah!", "apple", "apple"],
  ["T", "#FFE600", "Tuh!", "tree", "tree"],
  ["P", "#B6E33A", "Puh!", "pear", "pear"],
  ["I", "#FF2E88", "Ih!", "igloo", "igloo"],
  ["N", "#00B3F0", "Nnn!", "nest", "nest"],
];
function phone() {
  const block = document.querySelector("[data-pblock]");
  if (!block || reduced) return;
  const L = block.querySelector("[data-pl]"), B = block.querySelector("[data-pb]");
  const pic = document.querySelector("[data-ppic]"), word = document.querySelector("[data-pw]");
  const art = {};
  document.querySelectorAll(".tile").forEach((t) => { art[t.dataset.key] = t.querySelector(".tile__back svg")?.outerHTML; });
  art.ball = pic.innerHTML;
  let i = 0, timer = null, visible = true;
  const step = () => {
    i = (i + 1) % CYCLE.length;
    const [l, c, sound, w, key] = CYCLE[i];
    createTimeline({ defaults: { ease: "outQuad" } })
      .add(block, { scaleY: 0.78, scaleX: 1.12, duration: 160 }, 0)
      .add([B, pic], { opacity: 0, scale: 0.6, duration: 140 }, 0)
      .call(() => { L.textContent = l; block.style.setProperty("--c", c); B.textContent = sound; pic.innerHTML = art[key] || ""; word.textContent = w; }, 170)
      .add(block, { scaleY: [0.78, 1.08, 1], scaleX: [1.12, 0.96, 1], rotate: [0, -4, 0], duration: 520, ease: "outElastic(1, .55)" }, 180)
      .add([B, pic], { opacity: 1, scale: [0.6, 1], duration: 300, delay: stagger(80), ease: "outBack" }, 300);
  };
  const run = () => { if (!timer && visible && !document.hidden) timer = setInterval(step, 2600); };
  const stop = () => { clearInterval(timer); timer = null; };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? run() : stop(); }, { threshold: 0.3 }).observe(block);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : run()));
  run();
}

/* Hero load ------------------------------------------------------------------------------------ */
function intro() {
  const lines = document.querySelectorAll(".ht");
  if (!lines.length || reduced) return;
  const st = document.querySelector(".sticker--trial");
  createTimeline({ defaults: { ease: "outBack" } })
    .set(lines, { opacity: 0, scale: 0.6, translateY: 30 }, 0)
    .set(st, { opacity: 0, scale: 2 }, 0)
    .add(lines, { opacity: 1, scale: 1, translateY: 0, duration: 520, delay: stagger(160), ease: "outElastic(1, .6)" }, 100)
    .add(st, { opacity: 1, scale: 1, duration: 300 }, 650);
}

/* Pricing period ------------------------------------------------------------------------------- */
function period() {
  const g = document.querySelector("[data-period]");
  if (!g) return;
  const amt = document.querySelector("[data-amt]"), per = document.querySelector("[data-per]");
  g.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-p]");
    if (!b) return;
    g.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    amt.textContent = amt.dataset[b.dataset.p];
    per.textContent = b.dataset.p === "year" ? "a year" : "a month";
    if (M && !reduced) M.animate(amt, { y: [16, 0], opacity: [0, 1], rotate: [-6, 0] }, { duration: 0.28, ease: EASE });
  });
}

/* FAQ ------------------------------------------------------------------------------------------ */
function faq() {
  document.querySelectorAll("details.q").forEach((d) => d.addEventListener("toggle", () => {
    if (d.open && M && !reduced) M.animate(d.querySelector("p"), { opacity: [0, 1], y: [-6, 0] }, { duration: 0.24, ease: EASE });
  }));
}

/* Parents page: start form --------------------------------------------------------------------------- */
function start() {
  const f = document.querySelector("[data-start]");
  if (!f) return;
  const input = f.querySelector("input"), msg = f.querySelector("[data-start-msg]");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.textContent = v ? "That email looks unfinished. Check the part after the @." : "Pop a grown-up's email in first."; input.focus(); return; }
    msg.textContent = "Sent! The download links are on their way. (Sample form, nothing was sent.)";
    input.value = "";
    if (M && !reduced) M.animate(msg, { scale: [0.9, 1], opacity: [0, 1] }, { duration: 0.24, ease: EASE });
  });
}

/* Scroll story (Motion): one behaviour per section, never on an element anime.js (headline lines, sticker,
   tiles, phone block) or a press/hover transition moves. Elements with a CSS rotate property only move on y. */
function scrollStory() {
  rise(".sec-head, .bento, .qs, .pcards", { children: true, y: 22, stagger: 0.07 });
  rise(".pricing__note, .start", { y: 18 });
  const hero = document.querySelector(".hero");
  if (hero) {
    const leave = { target: hero, offset: ["start start", "end start"] };
    linked(".phone", { y: [0, -60] }, leave);
    linked(".hero__dot--a", { y: [0, 90] }, leave);
  }
  document.querySelectorAll(".tiles li").forEach((li, i) => linked(li, { y: [i % 2 ? 70 : 40, 0] }, { target: ".tiles", offset: ["start end", "center 60%"] }));
  linked(".motif--halves, .motif--rings", { y: [24, -24] }, { each: true });
  linked(".tablet", { y: [50, -30] }, { target: ".corner" });
  linked(".plan--family", { y: [60, 0] }, { target: ".plans", offset: ["start end", "center center"] });
  linked(".band__t", { x: [-60, 0] }, { target: ".band", offset: ["start end", "center center"] });
  linked(".foot .brand__bubble", { rotate: [-10, 0] }, { target: ".foot", offset: ["start end", "end end"] });
  linked(".phead__in", { y: [0, -40] }, { target: ".phead", offset: ["start start", "end start"] });
  linked(".order", { x: [-40, 0] }, { target: ".order", offset: ["start end", "center center"] });
  linked(".lost__blocks", { y: [0, -50] }, { target: ".lost", offset: ["start start", "end start"] });
}

initThemeToggle(document.querySelector("[data-theme-toggle]"));
intro();
scrollStory();
tiles();
phone();
period();
faq();
start();
