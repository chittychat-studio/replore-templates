/*
  enhance.js: the motion layer on top of the rendered pages (served pages only).

  Motion budget (loud, but every move is transform or opacity)
    - Signature (anime.js timeline): the poster slams together. HOT drops in from above and lands with a
      small overshoot, HOUSE slides in from the right, the italic strap stamps on at an angle, then the
      three star stickers punch in one after another. About 1.6 s, once, wall-clock timed.
    - Stickers lean toward the pointer on mouse devices (Motion springs).
    - Ticker and act band run as CSS marquees (paused on hover, still under reduced motion).
    - Lineup day tabs: the new poster pops in (Motion). Lineup page: filtered acts settle in (Motion).
    - Video loops play only while on screen, never under reduced motion.
    - Scroll (Motion inView and scroll, js/scroll-motion.js): stage cards, collage and stubs arrive once
      (inView); section heads rise once. As the hero leaves, the title lifts and the video drifts in its
      frame; the act band swings level; the day poster settles to full size; stage photos drift in their
      cards; collage caption tapes slap on; ticket star flags spin onto the stub; the newsletter title
      slides in; the footer name rolls across. Lineup page: the title lifts away. 404: the digits lift.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const M = window.Motion;
root.classList.add("motion-ok");

function slam() {
  const hero = document.querySelector(".hero");
  if (!hero || reduced || !root.classList.contains("motion")) { root.classList.remove("motion"); return; }
  const stickers = [...hero.querySelectorAll(".sticker")];
  const rot = stickers.map((s) => getComputedStyle(s).transform);
  const tl = createTimeline({ defaults: { ease: "outBack(1.6)" } });
  tl.add(hero.querySelector(".hw--1"), { opacity: [0, 1], translateY: ["-60%", "0%"], duration: 650 }, 0)
    .add(hero.querySelector(".hw--2"), { opacity: [0, 1], translateX: ["30%", "0%"], duration: 650 }, 220)
    .add(hero.querySelector(".hero__over"), { opacity: [0, 1], scale: [1.6, 1], rotate: ["-14deg", "-4deg"], duration: 520 }, 620)
    .add(stickers, { opacity: [0, 1], scale: [0, 1], duration: 520, delay: stagger(140) }, 900);
  tl.then(() => {
    root.classList.remove("motion");
    // anime leaves inline transforms; hand the stickers back to their CSS rotation
    stickers.forEach((s, i) => { s.style.transform = rot[i] === "none" ? "" : rot[i]; });
  });
}

function stickerLean() {
  if (!fine || reduced || !M) return;
  const grid = document.querySelector(".hero__grid");
  if (!grid) return;
  const stars = [...grid.querySelectorAll(".sticker__star")];
  grid.addEventListener("pointermove", (e) => {
    const r = grid.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    stars.forEach((s, i) => M.animate(s, { rotate: x * 40 * (i % 2 ? -1 : 1), x: x * 10, y: y * 10 }, { type: "spring", stiffness: 180, damping: 18 }));
  });
}

function videos() {
  const vids = document.querySelectorAll("video[data-autoplay]");
  if (reduced || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting && !document.hidden) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
    });
  }, { threshold: 0.2 });
  vids.forEach((v) => io.observe(v));
}

function dayTabs() {
  document.addEventListener("hh:day", (e) => {
    if (reduced || !M) return;
    const panel = document.getElementById(e.detail);
    M.animate(panel, { opacity: [0, 1], scale: [0.96, 1], rotate: [-1.5, 0] }, { type: "spring", stiffness: 320, damping: 22 });
    M.animate(panel.querySelectorAll(".poster > p"), { opacity: [0, 1], y: [18, 0] }, { delay: M.stagger(0.06), duration: 0.3, ease: [0.22, 1, 0.36, 1] });
  });
}

function filtered() {
  document.addEventListener("hh:filtered", () => {
    if (reduced || !M) return;
    document.querySelectorAll(".act:not([hidden])").forEach((a, i) => {
      M.animate(a, { opacity: [0, 1], y: [10, 0] }, { duration: 0.26, delay: Math.min(i, 20) * 0.02, ease: [0.22, 1, 0.36, 1] });
    });
  });
}

/* Scroll story (Motion): one behaviour per section, never on an element anime.js (hero words, strap,
   stickers), the day-tab pop (panel, poster lines), the engine reveal ([data-reveal]) or a press
   transition already moves. Static CSS rotations are kept in the keyframes. */
function scrollStory() {
  rise(".sechead", { children: true, y: 22, stagger: 0.07 });
  const hero = document.querySelector(".hero");
  if (hero) {
    const leave = { target: hero, offset: ["start start", "end start"] };
    linked(".hero__title", { y: [0, -70] }, leave);
    linked(".hero__vid video", { scale: [1.12, 1.12], y: [-18, 26] }, leave);
  }
  linked(".actband", { rotate: [-4, -1] }, { target: ".actband", offset: ["start end", "end start"] });
  linked(".poster", { scale: [0.94, 1] }, { target: "#lineup", offset: ["start end", "start start"] });
  linked(".stage__img img", { scale: [1.14, 1.14], y: [-22, 22] }, { each: true });
  linked(".cl figcaption", { x: [36, 0], rotate: [-8, 0] }, { each: true, offset: ["start end", "end 70%"] });
  linked(".stub__flag", { rotate: [40, 12] }, { each: true, offset: ["start end", "center center"] });
  linked(".drop__t", { x: [-60, 0] }, { target: ".drop", offset: ["start end", "center center"] });
  linked(".foot__big", { x: ["-12%", "0%"] }, { target: ".footer", offset: ["start end", "end end"] });
  linked(".lpage__t", { y: [0, 40] }, { target: ".lpage__t", offset: ["start start", "end start"] });
  linked(".nf__code", { y: [0, -40] }, { target: ".nf", offset: ["start start", "end start"] });
}

slam();
scrollStory();
stickerLean();
videos();
dayTabs();
filtered();
reveals();
initThemeToggle(document.querySelector("[data-theme-toggle]"));
