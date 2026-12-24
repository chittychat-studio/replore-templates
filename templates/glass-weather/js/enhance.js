/*
  enhance.js: the rain on the window and the motion, on top of a page that reads in full without them.

  Motion budget:
    - signature, rain on the window (canvas 2D, js/rain.js): the hero is seen through a wet pane. Small beads
      sit on the glass, larger drops gather and run down, leaving a clear trail. Intensity follows the
      minute forecast. "Play the next hour" time-lapses the 60 minutes in about 6 s (anime.js timeline): the
      minute bars light in turn, the rain thins and stops at 15:40 and the pane dries;
    - the next-hour bars grow from the baseline once as the panel arrives (anime.js stagger);
    - widgets and plans rise in once (Motion inView + CSS transition); the sky crossfades on theme change (CSS).
    - scroll (Motion scroll, js/scroll-motion.js): the sky behind the glass slowly comes closer as you read
      down (every page); in the hero the copy lifts away faster than the conditions card; panel heads rise in;
      each day's temperature range opens out as its row arrives; the hour window settles to full size; the
      radar heading slides in; the photo above the clouds drifts behind the last panel.
  One tool per job: canvas for the rain, anime.js for sequences, Motion for arrivals.
  Transform and opacity only in the DOM. Wall-clock timing. Paused off screen and in hidden tabs.
  Reduced motion: one still frame of beads, bars in place, the time-lapse jumps straight to dry.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, animate as aAnimate, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { inView } from "./motion.js";
import { ok as scrollOk, rise, linked } from "./scroll-motion.js";
import { mountRain } from "./rain.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const F = window.FORECAST || { minutes: [] };

function hero() {
  const canvas = document.querySelector("[data-rain]");
  const rain = canvas ? mountRain(canvas, { reduced, intensity: Math.min(1, (F.minutes[0] || 0.5) / 0.8) * 0.7 }) : null;
  const btn = document.querySelector("[data-play-hour]");
  const bars = [...document.querySelectorAll("[data-minutes] .minutes__bars i")];
  const head = document.querySelector("[data-minutes] .minutes__head span:first-child");
  if (!btn) return;
  let tl = null;
  btn.addEventListener("click", () => {
    if (tl) tl.pause();
    bars.forEach((b) => b.classList.remove("is-past"));
    if (reduced) { bars.forEach((b) => b.classList.add("is-past")); rain?.setIntensity(0); head.textContent = "Dry from 15:40"; return; }
    rain?.setIntensity(0.7);
    const state = { m: 0 };
    btn.disabled = true;
    tl = createTimeline({ onComplete: () => { btn.disabled = false; btn.textContent = "Play it again"; } });
    tl.add(state, {
      m: [0, 59], duration: 6000, ease: "linear",
      onUpdate: () => {
        const m = Math.round(state.m);
        bars.forEach((b, i) => b.classList.toggle("is-past", i <= m));
        const v = F.minutes[m] || 0;
        rain?.setIntensity(Math.min(1, v / 0.8) * 0.7);
        const hh = 14 + Math.floor((52 + m) / 60), mm = (52 + m) % 60;
        head.textContent = (v > 0 ? "Raining, " : "Dry, ") + hh + ":" + String(mm).padStart(2, "0");
      },
    });
  });
}

function growBars() {
  const box = document.querySelector("[data-bigbars]");
  if (!box || reduced) return;
  const bars = [...box.children];
  bars.forEach((b) => { b.style.transform = "scaleY(0.02)"; });
  inView(box, () => {
    aAnimate(bars, { scaleY: (el) => [0.02, el.hasAttribute("data-dry") ? 0.05 : +getComputedStyle(el).getPropertyValue("--v")], duration: 600, delay: stagger(14), ease: "outCubic" });
  }, { margin: "0px 0px -20% 0px" });
}

function rises() {
  const vh = innerHeight;
  document.querySelectorAll("[data-rise]").forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.9) return;
    el.setAttribute("data-rise-state", "pending");
    inView(el, () => el.setAttribute("data-rise-state", "in"), { margin: "0px 0px -8% 0px" });
  });
}

/* Scroll story: one scroll behaviour per section (Motion). Never on what anime.js (bars), the rain canvas,
   the radar cells or the arrivals (CSS translate on [data-rise]) move. */
function scrollStory() {
  const sky = document.querySelector(".sky");
  if (scrollOk && sky) globalThis.Motion.scroll(globalThis.Motion.animate(sky, { scale: [1, 1.1] }, { ease: "linear" }));
  const hero = document.querySelector(".hero");
  if (hero) {
    linked(".hero__copy", { y: [0, -70], opacity: [1, 0.3] }, { target: hero, offset: ["start start", "end start"] });
    linked(".hero .now", { y: [0, -24] }, { target: hero, offset: ["start start", "end start"] });
  }
  rise(".panel__head, .block__head, .scrub__body", { y: 20 });
  linked(".day .range i", { scaleX: [0.15, 1] }, { each: true, offset: ["start end", "start 75%"] });
  linked(".scrub__window", { scale: [0.92, 1] }, { target: "#hours", offset: ["start end", "center center"] });
  linked("#radar .panel__title", { x: [-40, 0] }, { target: "#radar", offset: ["start end", "center center"] });
  linked(".get__bg", { y: [-50, 50], scale: [1.16, 1.16] }, { target: ".get" });
}

try { hero(); growBars(); if (!reduced) rises(); scrollStory(); } catch (err) {
  document.querySelectorAll("[data-rise-state]").forEach((el) => el.removeAttribute("data-rise-state"));
  console.error(err);
}
