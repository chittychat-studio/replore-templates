/*
  enhance.js: the motion, added on top of pages that read in full without it.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget:
    - signature, part one (anime.js timeline, on load): the lamp's arm draws itself from the base up, the head
      settles, the LED strip switches on, the cone of light opens down over the headline and the pool spreads
      on the desk, in the colour of the visitor's own hour;
    - signature, part two (Motion scroll, the day section): the section pins while you scroll and the hour runs
      07:00 to 23:00; kelvin, brightness, mode, the lamp colour and the light fields behind the whole page all follow
      it (the slider can be dragged too, and the keyboard works on it);
    - scroll (Motion inView + scroll, js/scroll-motion.js), one behaviour per section: the hero copy lifts away as
      you leave; the slim launch bar slides in after the hero; each idea's photo drifts inside its frame and its text
      rises; spec rows arrive one after another; the plan's lit line fills to today's step; the reservation panel
      rises; the footer name lifts into its glow. Specs page: the chart rises and the box list deals in.
  The light fields drift on their own with CSS (transform only). One tool per job: anime.js for the load sequence and
  line drawing, Motion for scroll and UI. Reduced motion: no travel, no pinning; the page starts finished.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, createDrawable } from "../engine/vendor/anime/anime.esm.min.js";
import { scroll } from "./motion.js";
import { ok, rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const S = window.SUNDIAL;

function switchOn() {
  const lamp = $("[data-hero-lamp]");
  if (!lamp || reduced) { root.classList.add("motion-done"); return; }
  const arm = $("[data-lamp-arm]", lamp), head = $("[data-lamp-head]", lamp), glow = $("[data-lamp-glow]", lamp);
  const cone = $("[data-lamp-cone]", lamp), pool = $("[data-lamp-pool]", lamp);
  [cone, pool, head].forEach((el) => { el.style.transformBox = "fill-box"; });
  cone.style.transformOrigin = "50% 0%";
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => root.classList.add("motion-done") });
  const title = $("[data-hero-title]");
  if (title) tl.add(title, { opacity: [0, 1], translateY: [24, 0], duration: 700, ease: "outQuart" }, 0);
  const [d] = createDrawable(arm);
  tl.add(d, { draw: ["0 0", "0 1"], duration: 1100, ease: "inOutSine" }, 150);
  tl.add(head, { opacity: [0, 1], translateY: [-10, 0], duration: 300 }, 1150);
  tl.add(glow, { opacity: [0, 1, 0.4, 1], duration: 420, ease: "linear" }, 1450);
  tl.add(cone, { opacity: [0, 1], scaleY: [0.2, 1], duration: 800, ease: "outQuart" }, 1650);
  tl.add(pool, { opacity: [0, 1], scaleX: [0.3, 1], duration: 700 }, 1900);
}

function dayScroll() {
  const sec = $("[data-day]");
  if (!sec || !S) return;
  scroll((p) => {
    if (p <= 0) { if (!S.userDragged) S.setHour(S.startHour); return; }
    S.setHour(7 + Math.min(1, p) * 16);
  }, { target: sec, offset: ["start start", "end end"] });
}

function launchbar() {
  const bar = $("[data-launchbar]"), hero = $(".hero");
  if (!bar || !hero) return;
  scroll((p) => {
    const on = p >= 0.85;
    bar.classList.toggle("is-on", on);
    bar.setAttribute("aria-hidden", on ? "false" : "true");
    const a = $("a", bar); if (a) a.tabIndex = on ? 0 : -1;
  }, { target: hero, offset: ["start start", "end start"] });
}

function sections() {
  linked(".hero__copy", { y: [0, -60], opacity: [1, 0.2] }, { target: ".hero", offset: ["start start", "end start"] });
  rise(".sec-head", { y: 22, children: true, stagger: 0.07 });
  $$("[data-idea-img]").forEach((img) => linked(img, { y: ["-8%", "0%"] }, { target: img.closest(".idea") }));
  rise(".idea__text", { y: 24, children: true, stagger: 0.07 });
  rise(".specs > div", { y: 16 });
  rise(".plan li", { y: 18 });
  const plan = $("[data-plan]");
  const line = plan && $(".plan__line", plan);
  if (line) {
    const to = parseFloat(getComputedStyle(plan).getPropertyValue("--plan-p")) || 0;
    line.style.transform = "scaleX(0)";
    scroll((p) => { line.style.transform = `scaleX(${Math.min(1, p) * to})`; }, { target: plan, offset: ["start 90%", "start 40%"] });
  }
  rise(".panel", { y: 26 });
  rise(".faq details", { y: 14 });
  linked("[data-foot-name]", { y: [80, 0], opacity: [0.2, 1] }, { target: ".foot", offset: ["start end", "end end"] });
  // specs page
  rise(".chart", { y: 24 });
  rise(".box li", { y: 16 });
}

function lightsOut() {
  const room = $("[data-dark-room]");
  if (!room) return;
  const btn = $("[data-switch]", room);
  btn.addEventListener("click", () => {
    const off = room.classList.toggle("switch-off");
    btn.setAttribute("aria-pressed", off ? "false" : "true");
    btn.textContent = off ? "Switch the lamp on" : "Switch it off again";
  });
}

function start() {
  lightsOut();
  switchOn();
  if (!ok) return;
  dayScroll();
  launchbar();
  sections();
}

if (root.hasAttribute("data-rendered")) start();
else document.addEventListener("sundial:rendered", start, { once: true });
