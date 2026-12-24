/*
  home.js: the home page's motion and the orbit picker (ES module).
  - three.js globe (js/scene-orbit.js) through the engine runner: lazy, capped DPR, paused off screen.
  - The picker works out real period, speed, laps a day and the sun-synchronous tilt (js/orbit-math.js),
    eases the globe's orbit to match and redraws the ground track over the night map.
  - anime.js: the hero intro sequence, the dispenser drawing (line draw, then ports stagger in).
  - Motion: the timeline rail fills with scroll; section arrivals via inView.
  - Scroll (Motion scroll, js/scroll-motion.js): the hero copy lifts off as the picture leaves; manifest rows
    light up as they come into view; the globe tilts from above its orbit to below it as you pass; the
    ground-track caption rises over the map; the dispenser ring turns a few degrees; the reserve heading
    slides in from the margin.
  Reduced motion: no intro, the drawing shows complete, the globe draws one still frame.
  Original work for Cardzo. MIT licence.
*/
import { mountScene } from "../engine/three/runner.js";
import { createTimeline, animate as aAnimate, svg, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import "../engine/vendor/motion/motion.js";
import { linked, sceneProgress } from "./scroll-motion.js";
import { period, speed, perDay, ssoInclination, groundTrack, fmt } from "./orbit-math.js";

const M = globalThis.Motion;
const root = document.documentElement;
const motionOk = root.classList.contains("motion-ok");
const PG = window.PG;

/* hero intro: lines rise, then the mission panel and the lede (about 1.1 s, wall clock) */
function intro() {
  if (!motionOk) { root.classList.add("motion-done"); return; }
  const lines = document.querySelectorAll(".hero__title .ln");
  const tl = createTimeline({ defaults: { ease: "outExpo" }, onComplete: () => root.classList.add("motion-done") });
  tl.add(lines, { opacity: [0, 1], translateY: ["0.5em", "0em"], duration: 700, delay: stagger(110) }, 120)
    .add(".mission", { opacity: [0, 1], translateX: [24, 0], duration: 600 }, 420)
    .add(".hero__cell--lede > *", { opacity: [0, 1], translateY: [16, 0], duration: 500, delay: stagger(90) }, 620);
  aAnimate(".hero__img", { scale: [1.06, 1], duration: 2400, ease: "outCubic" });
}

/* the orbit picker and globe */
function picker() {
  const fig = document.querySelector("[data-globe]");
  const alt = document.querySelector("[data-alt]"), mass = document.querySelector("[data-mass]");
  if (!fig || !alt) return;
  const handle = mountScene(fig, {
    scene: () => import("./scene-orbit.js"),
    options: { quality: "auto", alt: 550, inc: 97.6 },
    rootMargin: "300px 0px",
  });
  // the globe reads the same scroll progress as the page (offset: the section passing the screen)
  if (handle) sceneProgress((p) => handle.setProgress(p), "#orbit", ["start end", "end start"]);
  const out = (k) => document.querySelector(`[data-r="${k}"]`);
  const famNote = document.querySelector("[data-fam-note]"), cap = document.querySelector("[data-cap-orbit]");
  const altOut = document.querySelector("[data-alt-out]"), massOut = document.querySelector("[data-mass-out]");
  const carry = document.querySelector("[data-carry]");
  const fixedInc = { mid: 53, low: 10 };

  function update() {
    const fam = document.querySelector('input[name="fam"]:checked').value;
    const a = +alt.value, kg = +mass.value;
    const inc = fam === "sso" ? ssoInclination(a) : fixedInc[fam];
    altOut.textContent = fmt(a) + " km";
    massOut.textContent = fmt(kg) + " kg";
    out("period").textContent = fmt(period(a) / 60, 1) + " min";
    out("speed").textContent = fmt(speed(a), 2) + " km/s";
    out("laps").textContent = fmt(perDay(a), 1);
    out("tilt").textContent = fmt(inc, 1) + " deg";
    const rate = PG.rates[fam], min = PG.minimum[fam];
    const price = Math.max(rate * kg, min);
    out("price").textContent = fmt(price);
    out("how").textContent = rate * kg < min ? `Minimum booking for ${PG.orbits[fam].label.toLowerCase()} (${fmt(kg)} kg at ${fmt(rate)} EUR per kg is below it)` : `${fmt(kg)} kg at ${fmt(rate)} EUR per kg`;
    famNote.textContent = PG.orbits[fam].note;
    cap.textContent = `${PG.orbits[fam].short}, ${fmt(a)} km`;
    handle?.instance?.setOrbit?.({ alt: a, inc });
    drawTrack(a, inc);
    if (carry) carry.dataset.orbit = fam;
  }
  alt.addEventListener("input", update);
  mass.addEventListener("input", update);
  document.querySelectorAll('input[name="fam"]').forEach((r) => r.addEventListener("change", update));
  update();
  // the scene may load after the first update: hand it the current orbit once it is live
  handle?.ready?.then?.((inst) => { if (inst) update(); });
}

/* ground track over the night map, three laps, split where it wraps at the date line */
let trackDrawn = false;
function drawTrack(alt, inc) {
  const g = document.querySelector("[data-track]");
  if (!g) return;
  const pts = groundTrack(alt, inc, 3, -38, 240);
  const laps = [[], [], []];
  const perLap = pts.length / 3;
  let segs = [];
  let cur = [];
  pts.forEach(([lon, lat], i) => {
    const x = lon + 180, y = 90 - lat;
    if (cur.length && Math.abs(x - cur[cur.length - 1][0]) > 180) { segs.push({ lap: Math.min(2, Math.floor(i / perLap)), p: cur }); cur = []; }
    cur.push([x, y]);
  });
  if (cur.length) segs.push({ lap: 2, p: cur });
  g.innerHTML = segs.map((s) => `<polyline class="l${s.lap + 1}" points="${s.p.map((q) => q[0].toFixed(2) + "," + q[1].toFixed(2)).join(" ")}"/>`).join("");
  if (!trackDrawn && motionOk) {
    trackDrawn = true;
    M.inView(g.closest(".track"), () => {
      aAnimate(svg.createDrawable(g.querySelectorAll("polyline")), { draw: ["0 0", "0 1"], duration: 1600, delay: stagger(60), ease: "inOutQuad" });
    }, { amount: 0.4 });
  }
}

/* the dispenser: sixteen ports round the ring, then the drawing plays once in view */
function dispenser() {
  const g = document.querySelector("[data-ports]");
  if (!g) return;
  const ns = "http://www.w3.org/2000/svg";
  const rect = (x, y, w, h, rot, cls) => {
    const wrap = document.createElementNS(ns, "g");
    if (rot) wrap.setAttribute("transform", `rotate(${rot} 300 300)`);
    const r = document.createElementNS(ns, "rect");
    r.setAttribute("x", String(x - w / 2)); r.setAttribute("y", String(y - h / 2));
    r.setAttribute("width", String(w)); r.setAttribute("height", String(h));
    if (cls) r.setAttribute("class", cls);
    wrap.appendChild(r);
    g.appendChild(wrap);
  };
  // sixteen 6U ports on the outer ring; port 03 is the one called out
  for (let i = 0; i < 16; i++) rect(300, 300 - 213, 40, 26, (i / 16) * 360 + 11.25, i === 2 ? "is-hl" : "");
  // two microsat positions inside the ring
  rect(300, 300 - 158, 96, 56, 90, "is-micro");
  rect(300, 300 - 158, 96, 56, 270, "is-micro");
  if (!motionOk) return;
  const fig = document.querySelector("[data-disp]");
  const drawables = svg.createDrawable(fig.querySelectorAll(".d-line circle, .d-line path, .d-call path"));
  drawables.forEach((d) => d.setAttribute("draw", "0 0"));
  const ports = fig.querySelectorAll(".d-ports rect");
  ports.forEach((p) => { p.style.opacity = "0"; });
  const text = fig.querySelectorAll(".d-text text, .d-call circle");
  text.forEach((t) => { t.style.opacity = "0"; });
  let played = false;
  const play = () => {
    if (played) return; played = true; lateDraw.delete(check);
    createTimeline({ defaults: { ease: "outCubic" } })
      .add(drawables, { draw: ["0 0", "0 1"], duration: 1100, delay: stagger(80) }, 0)
      .add(ports, { opacity: [0, 1], duration: 240, delay: stagger(45) }, 700)
      .add(text, { opacity: [0, 1], duration: 300, delay: stagger(80) }, 1300);
  };
  const check = () => { if (fig.getBoundingClientRect().top < innerHeight * 0.7) play(); };
  lateDraw.add(check);
  M.inView(fig, play, { amount: 0.35 });
}

/* timeline rail fills as the section scrolls through */
function timeline() {
  const fill = document.querySelector("[data-tl-fill]");
  if (!fill || !motionOk) return;
  M.scroll(M.animate(fill, { transform: ["scaleX(0)", "scaleX(1)"] }, { ease: "linear" }), { target: document.querySelector("#timeline"), offset: ["start 75%", "end 70%"] });
}

/* section arrivals */
const pending = new Set();
function arrive(el) {
  if (!pending.has(el)) return;
  pending.delete(el);
  M.animate(el, { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0)"] }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] });
}
function arrivals() {
  if (!motionOk) return;
  document.querySelectorAll("[data-reveal], .sec__head, .tl__item, .spec div").forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return; // already on screen: leave it alone
    el.style.opacity = "0";
    pending.add(el);
    M.inView(el, () => arrive(el), { amount: 0.2 });
  });
  // a fast scroll can carry an element past the observer between two checks: catch those too
  let queued = false;
  addEventListener("scroll", () => {
    if (queued || (!pending.size && !lateDraw.size)) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      pending.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.9) arrive(el); });
      lateDraw.forEach((fn) => fn());
    });
  }, { passive: true });
}
const lateDraw = new Set();

/* Scroll story: one scroll behaviour per section (Motion). Never on what anime.js (intro, track, drawing)
   or the arrivals move: the hero grid, table rows, the caption block, the svg box, the heading. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__grid", { y: [0, -70], opacity: [1, 0.35] }, { target: hero, offset: ["center start", "end start"] });
  linked("#manifest tbody tr", { opacity: [0.3, 1] }, { each: true, offset: ["start end", "start 75%"] });
  linked(".track__text", { y: [50, -20] }, { target: ".track" });
  linked(".disp__svg", { rotate: [-12, 12] }, { target: "#dispenser" });
  linked("#reserve .h2", { x: [-50, 0] }, { target: "#reserve", offset: ["start end", "center center"] });
}

intro();
picker();
dispenser();
timeline();
arrivals();
scrollStory();
