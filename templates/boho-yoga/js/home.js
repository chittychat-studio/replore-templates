/*
  home.js: the home page.
  - Signature (anime.js): the cut-paper hero assembles. The rainbow arcs draw on, the half sun rises
    from behind the arch, the leaf and pebble are laid down with a small turn, then every shape
    breathes very slowly (scale 1 to 1.025) on its own period.
  - Motion: the cut shapes drift a little with scroll (parallax), sections rise in.
  - Scroll (Motion inView + scroll, js/scroll-motion.js): section heads rise once; the hero art sinks
    slowly as the hero leaves; the week's days arrive one after another; the two room photos drift in
    their arches in opposite directions; each teacher photo settles in its arch; the map tilts flat.
  - The week strip and the prices are built from content.js.
  Reduced motion: shapes are placed at once and stay still.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, createTimeline, stagger, svg } from "../vendor/anime/anime.esm.min.js";
import { rise, linked } from "./scroll-motion.js";

const S = window.SITE || {};
const M = window.Motion;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// the week strip
const wk = document.querySelector("[data-week]");
if (wk && S.week) {
  wk.innerHTML = S.week.map((d) => `
    <div class="wday"><p class="wday__name label">${esc(d.day)}</p><div class="wday__list">${d.items.map((i) => `
      <a class="wclass" data-k="${esc(i.k)}" href="timetable.html#${esc(d.day.toLowerCase())}" style="text-decoration:none;color:inherit">
        <span class="wclass__t">${esc(i.t)}</span><span class="wclass__n">${esc(S.classes[i.k].name)}</span><span class="wclass__w">${esc(i.who)}</span>
      </a>`).join("")}</div></div>`).join("");
}

// prices
const pr = document.querySelector("[data-prices]");
if (pr && S.prices) {
  pr.innerHTML = S.prices.map((p, i) => `<div class="price" data-rise="${i}"><p class="price__name">${esc(p.name)}</p><p class="price__amt">${esc(p.price)}</p><p class="price__note">${esc(p.note)}</p></div>`).join("");
}

// the hero assembles
const art = document.querySelector(".hero__art");
if (art && !reduce) {
  const arcs = svg.createDrawable(art.querySelectorAll(".rb"));
  const tl = createTimeline({ defaults: { ease: "out(3)" } });
  tl.add(".arch--hero", { opacity: [0, 1], translateY: [30, 0], duration: 700 }, 0)
    .add(arcs, { draw: ["0 0", "0 1"], duration: 1100, delay: stagger(140), ease: "inOut(2)" }, 150)
    .add(".cut--sun", { translateY: [90, 0], opacity: [0, 1], duration: 900 }, 450)
    .add(".cut--leaf", { opacity: [0, 1], rotate: [-40, -8], scale: [0.6, 1], duration: 800, ease: "outBack(1.4)" }, 700)
    .add(".cut--pebble", { opacity: [0, 1], scale: [0.4, 1], duration: 700, ease: "outBack(1.6)" }, 850);
  // breathing, once the shapes have landed
  setTimeout(() => {
    [[".cut--sun", 5200], [".cut--leaf", 6100], [".cut--pebble", 4700]].forEach(([s, d]) => {
      animate(s, { scale: [1, 1.025], duration: d, ease: "inOutSine", loop: true, alternate: true });
    });
  }, 1900);
}

// gentle parallax on the cut shapes (Motion scroll, transform only)
if (M && !reduce) {
  document.querySelectorAll(".cut--room, .way__cut").forEach((el, i) => {
    M.scroll(M.animate(el, { transform: [`translateY(${18 + i * 4}px)`, `translateY(-${18 + i * 4}px)`] }, { ease: "linear" }), { target: el, offset: ["start end", "end start"] });
  });
}

// scroll story: one behaviour per section, never on what anime.js or the [data-rise] entrances move
function scrollStory() {
  rise(".ways .head, .week .head, .room__grid > div, .teachers .head, .prices .head, .visit .container > div:first-child", { children: true, y: 20, stagger: 0.07 });
  linked(".hero__art", { y: [0, 60] }, { target: ".hero", offset: ["start start", "end start"] });
  rise(".weekgrid", { children: true, y: 24, stagger: 0.06 });
  linked(".arch--a img", { scale: [1.12, 1.12], y: [-28, 28] }, { target: ".room" });
  linked(".arch--b img", { scale: [1.12, 1.12], y: [28, -28] }, { target: ".room" });
  linked(".teacher .arch img", { scale: [1.14, 1] }, { each: true, offset: ["start end", "center center"] });
  linked(".map", { y: [36, 0], rotate: [-2, 0] }, { target: ".visit", offset: ["start end", "center center"] });
}
scrollStory();
