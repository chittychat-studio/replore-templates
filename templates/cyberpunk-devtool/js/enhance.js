/*
  enhance.js: the boot sequence and the arrivals, on top of a page that reads in full without them.

  Motion budget:
    - signature, the boot (anime.js timeline, about 3 s of wall clock): the red HUD brackets draw round the
      terminal, the replay command types itself out, the five requests stream in one by one, the failing
      payment request flashes with a short red and cyan split (two ghost copies that slide apart and fade, once),
      the waterfall bars grow to their timings and the prompt appears with a blinking cursor;
    - the headline gets one short split on load (same ghost technique), never a constant glitch;
    - panels, commands, plans and releases rise in once (Motion inView + CSS transition);
    - the status dot pulses and the cursor blinks (CSS, both off under reduced motion).
    - scroll (Motion inView + scroll, js/scroll-motion.js): section heads rise once; the terminal sinks
      as the hero leaves; a red trace line runs across the three workflow steps; the two diff runs slide
      together until they line up; the protocol rows stream in; each command slides into focus; the
      rain photo behind pricing drifts; the changelog line fills red as you read down; the outlined
      WIRELATCH rises into the footer. Docs: the rain header drifts and each step rises once. 404: the
      terminal drifts as you scroll. Never on an element anime.js or a [data-rise] arrival moves.
  One tool per job: anime.js for the boot sequence, Motion for scroll arrivals and scroll links.
  Transform and opacity only (and SVG stroke drawing). Wall-clock timing. Reduced motion: the finished session.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, svg } from "../engine/vendor/anime/anime.esm.min.js";
import { inView } from "./motion.js";
import { ok, rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Two coloured copies of an element's content, laid exactly over it, used once for a short split, then removed.
function ghosts(el) {
  const cs = getComputedStyle(el);
  if (cs.position === "static") el.style.position = "relative";
  const make = (color) => {
    const g = document.createElement("span");
    g.setAttribute("aria-hidden", "true");
    g.innerHTML = el.innerHTML;
    Object.assign(g.style, {
      position: "absolute", inset: "0", pointerEvents: "none", opacity: "0", color, mixBlendMode: "screen",
      display: cs.display, gridTemplateColumns: cs.gridTemplateColumns, alignItems: cs.alignItems, gap: cs.gap,
      padding: cs.padding, font: "inherit", letterSpacing: "inherit", lineHeight: "inherit", textTransform: "inherit",
    });
    g.querySelectorAll("*").forEach((n) => { Object.assign(n.style, { color, textShadow: "none", background: "transparent", borderColor: "transparent", boxShadow: "none" }); });
    el.append(g);
    return g;
  };
  return [make("#FF2E48"), make("#3CEBFF")];
}
function split(tl, el, at) {
  const [r, c] = ghosts(el);
  tl.add(r, { opacity: [0, 0.85, 0], translateX: [0, -6, 0], duration: 260, ease: "linear" }, at)
    .add(c, { opacity: [0, 0.85, 0], translateX: [0, 6, 0], duration: 260, ease: "linear", onComplete: () => { r.remove(); c.remove(); } }, at);
}

function boot() {
  const term = document.querySelector("[data-term]");
  if (!term) { root.classList.add("motion-done"); return; }
  const frame = term.querySelector("[data-frame]");
  const typed = term.querySelector("[data-typed]");
  const rows = [...term.querySelectorAll("[data-reqs] li")];
  const bad = term.querySelector("[data-glitch-row]");
  const bars = [...term.querySelectorAll(".fall__row i")];
  const fall = term.querySelector(".fall");
  const prompt = term.querySelector(".prompt");
  const title = document.querySelector("[data-glitch]");

  const full = typed.textContent;
  typed.textContent = "";
  const state = { n: 0 };
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => root.classList.add("motion-done") });
  if (frame) tl.add(svg.createDrawable(frame.querySelectorAll("path")), { draw: ["0 0", "0 1"], duration: 500, ease: "inOutQuad" }, 0);
  if (title) split(tl, title, 300);
  tl.add(state, { n: [0, full.length], duration: 900, ease: "linear", onUpdate: () => { typed.textContent = full.slice(0, Math.round(state.n)); } }, 350);
  rows.forEach((li, i) => tl.add(li, { opacity: [0, 1], translateX: [-14, 0], duration: 200 }, 1350 + i * 170));
  if (bad) split(tl, bad, 1350 + 2 * 170 + 220);
  tl.add(fall, { opacity: [0, 1], duration: 200 }, 2250);
  bars.forEach((b, i) => {
    b.style.setProperty("--grow", "0");
    const v = { g: 0 };
    tl.add(v, { g: [0, 1], duration: 420, ease: "outQuart", onUpdate: () => b.style.setProperty("--grow", String(v.g)) }, 2300 + i * 110);
  });
  tl.add(prompt, { opacity: [0, 1], duration: 220 }, 2850);
}

function rises() {
  const vh = innerHeight;
  document.querySelectorAll("[data-rise]").forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.9) return;
    el.setAttribute("data-rise-state", "pending");
    inView(el, () => el.setAttribute("data-rise-state", "in"), { margin: "0px 0px -8% 0px" });
  });
}

/* A thin red line laid along an edge of a container, drawn with scaleX or scaleY as it scrolls past. */
function fillLine(box, vertical) {
  if (!ok || !box) return;
  if (getComputedStyle(box).position === "static") box.style.position = "relative";
  const l = document.createElement("span");
  l.setAttribute("aria-hidden", "true");
  Object.assign(l.style, vertical
    ? { position: "absolute", left: "-1px", top: "0", bottom: "0", width: "1px", transformOrigin: "50% 0" }
    : { position: "absolute", left: "0", right: "0", top: "-0.75rem", height: "2px", transformOrigin: "0 50%" });
  l.style.background = "var(--red)";
  l.style.pointerEvents = "none";
  box.prepend(l);
  linked(l, vertical ? { scaleY: [0, 1] } : { scaleX: [0, 1] }, { target: box, offset: ["start 85%", "end 60%"] });
}

/* Scroll story: one purposeful scroll behaviour per section (Motion). */
function scrollStory() {
  const mid = ["start end", "center center"];
  rise(".head", { children: true, y: 20, stagger: 0.06 });
  rise(".matrix tbody", { children: true, y: 14, stagger: 0.05 });
  rise(".docs__body > h2, .docs__body > .codeblock, .docs__body > .callout", { y: 20 });
  const hero = document.querySelector(".hero");
  if (hero) linked("[data-term]", { y: [0, 64] }, { target: hero, offset: ["start start", "end start"] });
  fillLine(document.querySelector(".flow"), false);
  document.querySelectorAll(".diff__side").forEach((el, i) => linked(el, { x: [i % 2 ? 36 : -36, 0], opacity: [0.5, 1] }, { target: el.parentElement, offset: mid }));
  linked(".sheet li code", { x: [-18, 0], opacity: [0.4, 1] }, { each: true, offset: mid });
  linked(".block__bg", { y: [-50, 50], scale: [1.14, 1.14] }, { target: "#pricing" });
  fillLine(document.querySelector(".log"), true);
  linked(".docs__hero img", { y: [0, 60], scale: [1.1, 1.1] }, { target: ".docs__hero", offset: ["start start", "end start"] });
  const lost = document.querySelector(".lost");
  if (lost) linked(".lost .term", { y: [0, 36] }, { target: lost, offset: ["start start", "end start"] });
  linked(".foot__mark", { y: [60, 0] }, { target: ".foot", offset: ["start end", "end end"] });
}

if (!reduced) {
  try { boot(); rises(); scrollStory(); } catch (err) {
    root.classList.add("motion-done");
    document.querySelectorAll("[data-rise-state]").forEach((el) => el.removeAttribute("data-rise-state"));
    console.error(err);
  }
} else {
  root.classList.add("motion-done");
}
