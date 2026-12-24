/*
  enhance.js: the 3D line and the motion, added on top of pages that already work.
  An ES module: browsers skip it when the site is opened from disk (file://), and every page
  still reads in full there, with the drawn still in place of the live line.

  Motion budget (one authored moment, the rest quiet):
    - the line: the product's name filling from the left as far as the first wave is taken,
      and the visitor's own point flying in when they join (signature);
    - the hero line rising once on load; section headings once as they arrive;
    - sections arriving once as they scroll in; the figures counting up once;
    - cross-document fades between pages where the browser supports them;
    - the features deck: the card shuffle, on Motion (js/deck.js);
    - the links between the "how it works" steps, drawn once by anime.js as the steps arrive;
    - the photo beside the quote, panning a little with the scroll (Motion's scroll());
    - scroll (Motion inView + scroll, js/scroll-motion.js): the engine's [data-reveal] parts arrive with
      Motion's inView; the 3D word tips back and the hero copy lifts away as the hero leaves; the day's
      plan rises inside the trip card; the figures slide into line; the deck rises onto the table; the
      wave notes slide in beside the heading; the build notes, the questions and the closing form rise
      into place. Inner pages: titles lift away, each note's date slides into the margin, the share
      tools rise; 404: the still drifts down.
  One tool per job: the engine helpers for split text and count-up; Motion for the reveals, the
  deck and the scroll-linked motion; anime.js for the SVG line drawing. No element is animated by two.
  Reduced motion: no travel, short fades only, the line drawn once and still, the step links and the
  photo static, the deck still and stepped by its buttons.
  Original work for Cardzo's Kite template. MIT licence.
*/
import { reveals, linked, sceneProgress, stopScroll } from "./scroll-motion.js";
import { revealText, cleanup as cleanupText } from "../engine/motion/split-text.js";
import { countUp, cleanup as cleanupCount } from "../engine/motion/count-up.js";
import { enableCrossDocument } from "../engine/motion/view-transitions.js";
import { mountScene } from "../engine/three/runner.js";
import { animate, scroll } from "./motion.js";
import { animate as animeAnimate, svg as animeSvg, stagger as animeStagger } from "../vendor/animejs/anime.esm.min.js";
import { mountDeck } from "./deck.js";

const loadScene = () => import("./scene-line.js");
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let handles = [];
let stops = [];

function mountLines() {
  for (const h of handles) h.destroy();
  handles = [];
  document.querySelectorAll("[data-kite-scene]:not([data-still])").forEach((fig) => {
    const options = {
      quality: "auto",
      text: fig.dataset.word || "Kite",
      fill: Number(fig.dataset.fill) || 0.84,
    };
    const handle = mountScene(fig, {
      scene: loadScene,
      options,
      rootMargin: "200px 0px",
      onState(state, h) {
        // The runner reports states before the scene exists; only act once it does.
        if (state === "live" && fig.hasAttribute("data-you")) h?.instance?.join?.();
      },
    });
    handles.push(handle);
  });
}

// The steps: the links between the step numbers draw one after another, once, on arrival.
function drawRails() {
  if (reduced() || !("IntersectionObserver" in window)) return;
  document.querySelectorAll(".how .steps").forEach((list) => {
    const lines = list.querySelectorAll(".steps__link line");
    if (!lines.length) return;
    const drawables = animeSvg.createDrawable(lines);
    animeAnimate(drawables, { draw: "0 0", duration: 0 });
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      animeAnimate(drawables, { draw: ["0 0", "0 1"], duration: 700, delay: animeStagger(260, { start: 280 }), ease: "outCubic" });
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(list);
    stops.push(() => { io.disconnect(); animeAnimate(drawables, { draw: "0 1", duration: 0 }); });
  });
}

// The quote photo pans a few percent inside its frame as it crosses the screen.
function panPhotos() {
  if (reduced()) return;
  document.querySelectorAll("[data-parallax]").forEach((pan) => {
    const frame = pan.parentElement;
    const anim = animate(pan, { transform: ["translateY(-5%) scale(1.12)", "translateY(5%) scale(1.12)"] }, { ease: "linear" });
    const stop = scroll(anim, { target: frame, offset: ["start end", "end start"] });
    stops.push(() => { stop(); pan.style.transform = ""; });
  });
}

// Scroll story: one behaviour per section, never on a [data-reveal] element, a deck card, a split
// heading or the meter; their lists, columns and inner parts move instead.
function scrollStory() {
  const settle = { offset: ["start end", "center center"] };
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  const hero = document.querySelector(".hero");
  if (hero) {
    linked(".hero__copy", { y: [0, -50] }, leave(hero));
    if (hero.classList.contains("hero--plain")) linked(".hero__visual", { y: [0, 40] }, leave(hero));
    handles.forEach((h) => sceneProgress((p) => h?.instance?.setTilt?.(p), hero));
  }
  linked(".trip__list", { y: [40, 0] }, { target: ".how", ...settle });
  linked(".proof__list", { x: [48, 0] }, { target: ".proof", ...settle });
  linked("[data-deck]", { y: [48, 0] }, { target: ".feats", ...settle });
  linked(".band__aside", { x: [44, 0] }, { target: ".band__head", ...settle });
  linked(".notes__list", { y: [40, 0] }, { target: ".notes", ...settle });
  linked(".faq__list", { y: [32, 0] }, { target: ".faq", ...settle });
  linked(".closing__form", { y: [48, 0] }, { target: ".closing", ...settle });
  linked(".share__tools", { y: [40, 0] }, { target: ".share", ...settle });
  const head = document.querySelector(".page-head .container");
  if (head) linked(head, { y: [0, -40] }, leave(head));
  linked(".log__meta", { x: [-32, 0] }, { each: true, ...settle });
  linked(".terms__item dt", { x: [-24, 0] }, { each: true, ...settle });
}

function mountDecks() {
  document.querySelectorAll(".feats").forEach((section) => stops.push(mountDeck(section)));
}

function cleanupOwn() {
  for (const stop of stops) { try { stop(); } catch (e) { /* already gone */ } }
  stops = [];
}

// Someone joined on this page: their point flies into the word, and the fill moves on.
document.addEventListener("kite:joined", (e) => {
  for (const h of handles) {
    h.container.setAttribute("data-you", "");
    const inst = h?.instance;
    if (!inst) continue;
    inst.join?.();
    inst.setProgress?.(e.detail.fill);
  }
});

function enhance(first) {
  if (!first) { cleanupText(); stopScroll(); cleanupCount(); cleanupOwn(); }
  revealText(".hero__title, .page-head__title", { on: "load", duration: 1000 });
  revealText("[data-split]:not(.hero__title):not(.page-head__title)");
  reveals();
  countUp("[data-count]", { duration: 1400 });
  mountLines();
  mountDecks();
  drawRails();
  panPhotos();
  scrollStory();
  // For capturing the still image of the live scene (see IMAGES.md).
  if (new URLSearchParams(location.search).has("capture")) window.kiteScenes = handles;
}

enableCrossDocument();
// site.js (a classic deferred script) renders before this module runs; it renders again on
// the "your place" page after someone joins there.
if (document.documentElement.hasAttribute("data-rendered")) enhance(true);
let firstDone = document.documentElement.hasAttribute("data-rendered");
document.addEventListener("kite:rendered", () => { enhance(!firstDone); firstDone = true; });
