/*
  enhance.js: the motion layer, added on top of pages that already work (render.js).
  Served pages only (ES modules do not load from file://).

  Motion budget
    - Signature (anime.js timeline): the poster sets itself. The twelve columns of the grid rise,
      the headline lines slide up out of their slots column by column, the red date block wipes in
      from the left edge, the seat bar fills, then the columns step back. About 2.2 s, once.
    - Portraits (anime.js stagger): each speaker's shapes settle into place as the card arrives.
    - Portrait hover (Motion): the shapes slide a few units apart on pointer devices.
    - Statement band (Motion scroll): the outline line drifts sideways as the page scrolls.
    - Programme filter (Motion): rows that stay settle in with a short stagger.
    - Sections arrive once (engine reveal styles, Motion inView decides when).
    - Scroll (Motion scroll, js/scroll-motion.js): as the hero leaves, the headline sinks; each section number
      slides in to its column; the speaker portraits zoom to fit their squares; each day's slots rise in
      time order; the venue map zooms to fit its frame; each ticket's list ticks in; the footer name slides
      in. Programme: each session's day and time slides in beside it, the conduct note rises. 404: the
      portrait lifts as you scroll.
    - Press G (or the footer button) to lay the 12-column grid over any page.
  Transform and opacity only; reduced motion: no travel, everything in its final place.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { createTimeline, animate, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const M = window.Motion;

root.classList.add("motion-ok");

/* Signature: the poster sets itself ------------------------------------------------------- */
function heroSequence() {
  const hero = document.querySelector(".hero");
  if (!hero || reduced || !root.classList.contains("motion")) { root.classList.remove("motion"); return; }
  const guides = hero.querySelectorAll(".hero__guides span");
  const bar = hero.querySelector(".seats__bar span");
  const p = parseFloat(bar ? getComputedStyle(bar).getPropertyValue("--p") : "0") || 0;
  const tl = createTimeline({ defaults: { ease: "outExpo" } });
  tl.add(guides, { opacity: [0, 1], scaleY: [0, 1], duration: 650, delay: stagger(45) }, 0)
    .add(hero.querySelectorAll(".line__in"), { translateY: ["105%", "0%"], duration: 1000, delay: stagger(120) }, 220)
    .add(hero.querySelector(".datebox"), { scaleX: [0, 1], duration: 760, ease: "inOutQuart" }, 640)
    .add([...hero.querySelectorAll(".hero__top > *"), hero.querySelector(".hero__copy"), hero.querySelector(".seats")],
      { opacity: [0, 1], translateY: [14, 0], duration: 700, delay: stagger(70) }, 760)
    .add(bar, { scaleX: [0, p], duration: 1100, ease: "inOutQuart" }, 1150)
    .add(guides, { opacity: [1, 0], duration: 700, ease: "outQuad", delay: stagger(40, { from: "last" }) }, 1650);
  tl.then(() => root.classList.remove("motion"));
}

/* Portraits settle in as each card arrives ------------------------------------------------- */
function portraits() {
  const arts = document.querySelectorAll(".spk__art .portrait");
  if (!arts.length) return;
  if (!reduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        animate(e.target.querySelectorAll(".pt"), {
          scale: [0, 1], opacity: [0, 1], duration: 820, ease: "outExpo", delay: stagger(110, { start: 120 }),
        });
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    arts.forEach((a) => {
      const r = a.getBoundingClientRect();
      if (r.top < innerHeight) return; // already on screen: leave it
      a.querySelectorAll(".pt").forEach((s) => { s.style.opacity = "0"; });
      io.observe(a);
    });
  }
  if (!fine || reduced || !M) return;
  // Hover: shapes slide apart along a fixed pattern, then return.
  const offsets = [[-7, -5], [6, 7], [8, -6], [-6, 8]];
  document.querySelectorAll(".spk").forEach((card) => {
    const shapes = card.querySelectorAll(".pt");
    card.addEventListener("pointerenter", () => {
      shapes.forEach((s, i) => {
        const [x, y] = offsets[i % offsets.length];
        M.animate(s, { x, y }, { type: "spring", stiffness: 260, damping: 22 });
      });
    });
    card.addEventListener("pointerleave", () => {
      shapes.forEach((s) => M.animate(s, { x: 0, y: 0 }, { type: "spring", stiffness: 260, damping: 26 }));
    });
  });
}

/* Statement band drifts sideways with scroll (Motion scroll, transform only) ------------- */
function band() {
  const el = document.querySelector(".band__in");
  if (!el || reduced || !M || !M.scroll) return;
  M.scroll(M.animate(el, { x: ["0%", "-22%"] }, { ease: "linear" }), { target: el.closest(".statement"), offset: ["start end", "end start"] });
}

/* Scroll story (Motion scroll): one behaviour per section, never on an element anime.js (hero lines, date
   block, seats, portrait shapes), Motion (band, filtered rows, shape hover) or the reveals already move. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__title", { y: [0, 60] }, { target: hero, offset: ["start start", "end start"] });
  linked(".shead__n", { x: [-32, 0] }, { each: true, offset: ["start end", "center center"] });
  linked(".spk__art .portrait", { scale: [0.88, 1] }, { each: true, offset: ["start end", "center center"] });
  rise(".slots", { children: true, y: 14, stagger: 0.05 });
  linked(".venue__map svg", { scale: [0.92, 1] }, { target: ".venue__map", offset: ["start end", "center center"] });
  rise(".tier__items", { children: true, y: 10, stagger: 0.05 });
  linked(".foot__mark", { x: [-60, 0] }, { target: "#footer", offset: ["start end", "end end"] });
  linked(".prow__when", { x: [-24, 0] }, { each: true, offset: ["start end", "center center"] });
  rise(".conduct", { children: true, y: 18 });
  linked(".nf__art", { y: [0, -40] }, { target: ".nf", offset: ["start start", "end start"] });
}

/* Programme filter ------------------------------------------------------------------------ */
function programmeRows() {
  document.addEventListener("grid:filtered", () => {
    if (reduced || !M) return;
    const rows = [...document.querySelectorAll(".prow:not([hidden])")];
    rows.forEach((r, i) => {
      M.animate(r, { opacity: [0, 1], y: [10, 0] }, { duration: 0.32, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] });
    });
  });
}

/* Grid overlay ---------------------------------------------------------------------------- */
function gridOverlay() {
  let el = null;
  const toggle = () => {
    if (el) { el.remove(); el = null; return; }
    el = document.createElement("div");
    el.className = "grid-overlay";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = "<span></span>".repeat(12);
    document.body.appendChild(el);
    if (!reduced && M) M.animate(el.children, { opacity: [0, 1], scaleY: [0.2, 1] }, { duration: 0.35, delay: M.stagger(0.025), ease: [0.22, 1, 0.36, 1] });
  };
  document.addEventListener("keydown", (e) => {
    if ((e.key === "g" || e.key === "G") && !e.metaKey && !e.ctrlKey && !e.altKey &&
        !/input|textarea|select/i.test(document.activeElement?.tagName || "")) toggle();
  });
  const legal = document.querySelector(".foot__legal");
  if (legal) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "gridbtn mono"; b.textContent = "Show the grid (G)";
    b.addEventListener("click", toggle);
    legal.append(" ", b);
  }
}

heroSequence();
portraits();
band();
programmeRows();
gridOverlay();
initThemeToggle(document.querySelector("[data-theme-toggle]"));
reveals();
scrollStory();
