/*
  enhance.js: the motion, added on top of pages that already read in full without it.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget:
    - signature, the paste-up (anime.js timeline): on load the hero scraps are laid down one by one,
      each dropping from a little above with extra tilt and settling at its own angle; then the tape
      presses on from one end, the label goes down last and the highlighter swipes under "other";
    - the process line: a pencil line drawn once between the four steps (anime.js svg draw);
    - pinned pieces (Motion inView, CSS transition): works, the ticket, the frame and the envelope
      arrive once, rising and fading in as they reach the screen;
    - hover and press states are CSS (works straighten and lift, tags swing, buttons press to 0.97).
    - scroll (Motion inView + scroll, js/scroll-motion.js): section heads rise once; the hero board
      sinks behind the headline as the hero leaves; the scraps inside each work drift in their frames;
      the process cards settle from a looser tilt as they reach the middle; the ticket stub slides onto
      the pass; the commission tags swing on their strings; the about offcuts drift apart at different
      rates; the stamp presses onto the envelope. Archive: pieces rise once and their scraps drift.
      404: the torn board sinks as you scroll.
  One tool per job: anime.js for the sequence and the line, Motion for the scroll arrivals and links.
  Transform and opacity only (plus the CSS translate property, a transform). Wall-clock timing.
  Reduced motion: none of this runs; the CSS shows every scrap in place.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, animate as animeAnimate, svg } from "../engine/vendor/anime/anime.esm.min.js";
import { inView } from "./motion.js";
import { rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const deg = (el) => parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0;

function pasteUp() {
  const board = document.querySelector("[data-board]");
  if (!board) { root.classList.add("motion-done"); return; }
  const scraps = [...board.querySelectorAll(".scrap[data-paste]")];
  const tapes = [...board.querySelectorAll(".tape[data-paste]")];
  const labels = [...board.querySelectorAll(".tag-label[data-paste]")];
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => root.classList.add("motion-done") });
  scraps.forEach((el, i) => {
    const r = deg(el);
    tl.add(el, {
      opacity: [0, 1],
      translateY: [-46, 0],
      rotate: [r + (i % 2 ? -9 : 9), r],
      scale: [1.06, 1],
      duration: 520,
      ease: "outBack(1.15)",
    }, i * 150);
  });
  const after = scraps.length * 150 + 260;
  tapes.forEach((el, i) => {
    const r = deg(el);
    tl.add(el, { opacity: [0, 1], scaleX: [0.2, 1], rotate: [r, r], duration: 260 }, after + i * 110);
  });
  labels.forEach((el) => {
    const r = deg(el);
    tl.add(el, { opacity: [0, 1], translateY: [10, 0], rotate: [r - 4, r], duration: 320 }, after + tapes.length * 110);
  });
  // The swipe under "other" is a CSS transition keyed to motion-done (theme.css / collage.css).
}

function drawLine() {
  const path = document.querySelector("[data-draw]");
  if (!path) return;
  const [d] = svg.createDrawable(path);
  animeAnimate(d, { draw: "0 0", duration: 0 });
  inView(path.closest("section") || path, () => {
    animeAnimate(d, { draw: ["0 0", "0 1"], duration: 1400, ease: "inOutSine", delay: 150 });
  }, { margin: "0px 0px -20% 0px" });
}

function pins() {
  // Motion's inView decides when; the arrival itself is a CSS transition on transform and opacity
  // (collage.css, [data-pin-state]), so a piece can never be left hidden by an interrupted animation.
  const vh = innerHeight;
  document.querySelectorAll("[data-pin]").forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.9) return; // already on screen: leave it alone
    el.setAttribute("data-pin-state", "pending");
    inView(el, () => { el.setAttribute("data-pin-state", "in"); }, { margin: "0px 0px -10% 0px" });
  });
}

/* Scroll story: one purposeful scroll behaviour per section (Motion). Never on an element anime.js,
   the pin arrival or a CSS hover transition already moves: the hero board moves, not its scraps; the
   scraps inside a work, not the work or its mat; the tag li, not the swinging card. Static CSS tilts
   (--r) are carried in the keyframes so the inline transform keeps them. */
function scrollStory() {
  const tilt = (el) => parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0;
  const tilted = (sel, frames, opts) => document.querySelectorAll(sel).forEach((el, i) => linked(el, frames(tilt(el), i), { each: true, ...opts }));
  rise(".section__head, .index-head, .about__text, .footer__cols", { children: true, y: 20, stagger: 0.06 });
  rise(".archive .work", { y: 24 });
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__board", { y: [0, 64] }, { target: hero, offset: ["start start", "end start"] });
  const lost = document.querySelector(".lost");
  if (lost) linked(".lost__art", { y: [0, 48] }, { target: lost, offset: ["start start", "end start"] });
  tilted(".work__art > .scrap", (r, i) => ({ y: i % 2 ? [-14, 14] : [16, -16], rotate: [r, r] }));
  tilted(".step", (r) => ({ y: [28, 0], rotate: [r * 3, r] }), { offset: ["start end", "center center"] });
  linked(".ticket__stub", { x: [36, 0], opacity: [0.4, 1] }, { target: ".ticket", offset: ["start end", "center center"] });
  document.querySelectorAll(".tags .tag").forEach((el, i) => {
    el.style.transformOrigin = "50% 0";
    linked(el, { rotate: i % 2 ? [-3, 2] : [3, -2] }, { each: true });
  });
  tilted(".about__frame > .scrap", (r, i) => ({ y: [12 + i * 10, -(12 + i * 10)], rotate: [r, r] }));
  linked(".envelope__stamp", { scale: [1.25, 1], rotate: [-10, 4] }, { target: ".envelope", offset: ["start end", "center center"] });
}

if (!reduced) {
  try {
    pasteUp();
    drawLine();
    pins();
    scrollStory();
  } catch (err) {
    root.classList.add("motion-done");
    document.querySelectorAll("[data-pin]").forEach((el) => el.removeAttribute("data-pin-state"));
    console.error(err);
  }
}
