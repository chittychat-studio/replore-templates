/*
  enhance.js: the motion layer on top of the rendered pages (served pages only).

  Motion budget
    - Signature (Motion scroll): the pull quote reads along with you. Each word darkens from a pale
      proof grey to full ink as the quote passes through the middle of the screen, the way an eye moves
      across a printed line.
    - The nameplate is set letter by letter on first load (anime.js stagger), and the cover photo
      settles in (Motion).
    - The full-bleed photo story drifts a little slower than the page (Motion scroll, transform only).
    - Article page: a reading progress line along the top (Motion scroll, scaleX).
    - Sections arrive once as they scroll in (engine reveal styles, Motion inView decides when); the
      article title rises word by word.
    - Scroll story (Motion inView + scroll, js/scroll-motion.js): row heads rise once; the cover photo sinks
      as the cover leaves; the two side stories drift against the tall one; the essay head drifts beside
      its columns; the contents numbers slide in as each line reaches the middle; the subscribe forms rise;
      the short nameplate rises into the footer. Article: the in-text pull quotes slide in and the next
      story link rises. 404: the big 404 sinks as you scroll.
  Reduced motion: no travel, the quote is fully inked, everything in its final state.
  Original work for Cardzo. MIT licence.
*/
import { reveals, rise, linked } from "./scroll-motion.js";
import { revealText } from "../engine/motion/split-text.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate, stagger } from "../engine/vendor/anime/anime.esm.min.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
root.classList.add("motion-ok");

function nameplate() {
  const a = document.querySelector(".nameplate a");
  if (!a) return;
  if (reduced || !root.classList.contains("motion")) { root.classList.remove("motion"); return; }
  const text = a.textContent;
  a.setAttribute("aria-label", a.getAttribute("aria-label") || text);
  a.innerHTML = [...text].map((c) => `<span class="ch" aria-hidden="true">${c === " " ? "&nbsp;" : c.replace(/[<>&]/g, "")}</span>`).join("");
  animate(a.querySelectorAll(".ch"), { opacity: [0, 1], translateY: ["0.25em", "0em"], duration: 700, ease: "outExpo", delay: stagger(28, { start: 80 }) });
  const img = document.querySelector(".cover__img img");
  if (img && M) M.animate(img, { opacity: [0, 1], scale: [1.08, 1] }, { duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] });
  setTimeout(() => root.classList.remove("motion"), 1800);
}

function readAlong() {
  const q = document.querySelector(".pull__q");
  if (!q || reduced || !M || !M.scroll) return;
  const words = [...q.querySelectorAll(".rw")];
  root.classList.add("readalong");
  let last = -1;
  M.scroll((p) => {
    const n = Math.round(Math.min(1, Math.max(0, (p - 0.2) / 0.45)) * words.length);
    if (n === last) return;
    words.forEach((w, i) => { w.style.opacity = i < n ? "1" : "0.22"; });
    last = n;
  }, { target: q, offset: ["start end", "end start"] });
}

function parallax() {
  const el = document.querySelector("[data-parallax] img");
  if (!el || reduced || !M || !M.scroll) return;
  M.scroll(M.animate(el, { y: ["-12%", "0%"] }, { ease: "linear" }), { target: el.parentElement, offset: ["start end", "end start"] });
}

function progress() {
  const bar = document.querySelector(".progress span");
  if (!bar || !M || !M.scroll) return;
  const prose = document.querySelector(".art");
  M.scroll(M.animate(bar, { scaleX: [0, 1] }, { ease: "linear" }), { target: prose, offset: ["start start", "end end"] });
}

/* One purposeful scroll behaviour per section. Never on an element the reveal, the load or a hover moves:
   the figure round the cover image, the column round the side stories, the number inside a contents line. */
function scrollStory() {
  const mid = ["start end", "center center"];
  rise(".rowhead, .essay__head, .art__next", { children: true, y: 20, stagger: 0.06 });
  const cover = document.querySelector(".cover");
  if (cover) linked(".cover__fig", { y: [0, 60] }, { target: cover, offset: ["start start", "end start"] });
  linked(".latest__side", { y: [48, -48] }, { target: ".latest" });
  linked(".essay__head", { y: [28, -28] }, { target: ".essay" });
  linked(".toc__n", { x: [-18, 0], opacity: [0.35, 1] }, { each: true, offset: mid });
  linked(".subscribe__forms", { y: [44, 0] }, { target: ".subscribe", offset: mid });
  linked(".inpull", { x: [-32, 0], opacity: [0.4, 1] }, { each: true, offset: mid });
  const nf = document.querySelector(".nf");
  if (nf) linked(".nf__code", { y: [0, 48] }, { target: nf, offset: ["start start", "end start"] });
  linked(".foot__plate", { y: [60, 0] }, { target: ".foot", offset: ["start end", "end end"] });
}

nameplate();
revealText(".art__title", { on: "load", duration: 900 });
scrollStory();
reveals();
readAlong();
parallax();
progress();
initThemeToggle(document.querySelector("[data-theme-toggle]"));
