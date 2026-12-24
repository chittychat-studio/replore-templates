/*
  home.js: the home page (ES module).
  - One day (signature): the hero pins and the page scroll runs the clock from 06:00 to 23:00 (Motion scroll).
    The three.js house (js/house.js) follows it: the sun crosses from east to west with real shadows, rooms light
    at the levels the schedule sets, blinds roll, windows glow after sunset. The log beside it walks to the event
    that just happened, and the header status shows the house time, outside temperature and mode. The time slider
    does the same by hand.
  - Rooms, heating curve, away sequence, devices, plans and questions are built from js/content.js.
  - Motion (house rule): rooms photos drift inside their frames, the heating line draws as it arrives and a marker
    follows the time of day, sections arrive with inView. anime.js runs the hero intro and the away sequence.
  Reduced motion: no pinning, the slider drives the house (starting at 19:00), every section shown in place.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, stagger, animate as aAnimate } from "../engine/vendor/anime/anime.esm.min.js";
import "../engine/vendor/motion/motion.js";

const M = globalThis.Motion;
const AU = window.AU, X = window.AUX;
const root = document.documentElement;
const motionOk = root.classList.contains("motion-ok");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const ease = [0.22, 1, 0.36, 1];

/* intro ---------------------------------------------------------------------------------- */
function intro() {
  if (!motionOk) { root.classList.add("motion-done"); return; }
  createTimeline({ defaults: { ease: "outExpo" }, onComplete: () => root.classList.add("motion-done") })
    .add("[data-in]", { opacity: [0, 1], translateY: [22, 0], duration: 900, delay: stagger(90) }, 100)
    .add(".stage", { opacity: [0, 1], duration: 900 }, 200);
}

/* the day --------------------------------------------------------------------------------- */
let house = null, minute = motionOk ? 360 : 1140, listeners = [];
function drawStill(st) {
  // a flat section drawing for before the scene is ready (or without WebGL): six rooms, lit ones filled
  const svg = $("[data-still]");
  const cell = (r) => { const [x, z, w] = r.box, y = r.floor ? 40 : 230; return `<rect class="${st.levels[r.id] > 0 ? "lit" : ""}" x="${60 + x * 40}" y="${y}" width="${w * 40}" height="150"/>`; };
  svg.innerHTML = AU.rooms.filter((r) => r.box[1] === 0).map(cell).join("") + '<path d="M40 380h520"/>';
}
function day() {
  const log = $("[data-log]");
  const run = el("ol", "log__run"); log.append(run);
  AU.day.forEach((ev) => { const li = el("li"); const t = el("time", null, ev.t); const d = el("div"); d.append(el("b", null, ev.title), el("span", null, ev.text)); li.append(t, d); run.append(li); });
  const items = $$("li", run);
  const slider = $("[data-time]");
  function show(m, fromSlider) {
    minute = m;
    const st = X.stateAt(m), hhmm = X.hhmm(m);
    $("[data-clock]").textContent = hhmm; $("[data-st-time]").textContent = hhmm;
    $("[data-sun]").textContent = X.sunText(m);
    $("[data-st-out]").textContent = `${X.outsideAt(m)} C`;
    $("[data-st-mode]").textContent = st.away ? "AWAY" : "HOME";
    if (!fromSlider) slider.value = String(Math.round(m / 5) * 5);
    slider.setAttribute("aria-valuetext", hhmm);
    items.forEach((li, i) => { li.classList.toggle("is-now", i === st.idx); li.classList.toggle("is-past", i < st.idx); });
    const k = Math.max(0, st.idx - 1);
    run.style.transform = `translateY(${-(items[k].offsetTop - items[0].offsetTop)}px)`;
    if (house) house.set(m / 60, st.levels, st.blinds); else drawStill(st);
    listeners.forEach((fn) => fn(m, st));
  }
  slider.addEventListener("input", () => show(+slider.value, true));
  show(minute);
  if (motionOk) M.scroll((p) => show(360 + Math.min(1, p * 1.05) * (1380 - 360)), { target: $(".hero"), offset: ["start start", "end end"] });

  import("./house.js").then(({ createHouse }) => {
    try {
      house = createHouse($("[data-canvas]"), { rooms: AU.rooms, instant: !motionOk });
      house.theme(X.isDark()); X.onTheme((d) => house.theme(d));
      $("[data-stage]").classList.add("is-live");
      show(minute);
    } catch { /* no WebGL: the drawn section stays */ }
  }).catch(() => {});
}

/* rooms ----------------------------------------------------------------------------------- */
function rooms() {
  $$("[data-room]").forEach((box) => {
    const r = AU.rooms.find((x) => x.id === box.dataset.room);
    const top = el("div", "room__top"); const t = el("div"); t.append(el("h3", "room__name", r.name), el("p", "room__aspect", r.aspect));
    const sw = el("label", "switch"); const inp = el("input"); inp.type = "checkbox"; const tr = el("span", "switch__t"); tr.setAttribute("aria-hidden", "true"); const lab = el("span", null, "OVERRIDE");
    sw.append(inp, tr, lab); top.append(t, sw);
    const dl = el("dl", "read");
    const cellT = el("dd", null, `${r.temp.toFixed(1)} C`), cellL = el("dd"), cellS = el("dd");
    const pair = (k, dd) => { const d = el("div"); d.append(el("dt", null, k), dd); return d; };
    dl.append(pair("TEMP", cellT), pair("LIGHT", cellL), pair("STATE", cellS));
    const why = el("p", "room__why");
    box.append(top, dl, why);
    let override = false;
    inp.addEventListener("change", () => { override = inp.checked; paint(minute, X.stateAt(minute)); });
    const paint = (m, st) => {
      const lv = override ? (st.levels[r.id] > 0 ? 0 : 0.8) : st.levels[r.id];
      cellL.textContent = lv > 0 ? `${Math.round(lv * 100)}%` : "Off"; cellL.classList.toggle("is-lit", lv > 0);
      cellS.textContent = override ? "Manual" : st.away ? "Away" : "Schedule";
      const ev = AU.day[st.idx];
      why.textContent = override ? "Overruled by hand until the next scheduled change." : ev ? `${ev.t}: ${ev.text}` : "Night setback.";
      lab.textContent = override ? "MANUAL" : "OVERRIDE";
    };
    listeners.push(paint); paint(minute, X.stateAt(minute));
  });
  if (motionOk) $$("[data-par]").forEach((img) => M.scroll((p) => { img.style.transform = `translateY(${(-6 + p * 12).toFixed(2)}%)`; }, { target: img.parentElement, offset: ["start end", "end start"] }));
}

/* heating chart --------------------------------------------------------------------------- */
function heating() {
  const svg = $("[data-chart]"), ns = "http://www.w3.org/2000/svg";
  const mk = (t, a, txt) => { const e = document.createElementNS(ns, t); for (const k in a) e.setAttribute(k, a[k]); if (txt) e.textContent = txt; return e; };
  const L = 46, R = 740, T = 20, B = 280, lo = 15, hi = 24;
  const x = (h) => L + (h / 24) * (R - L), y = (c) => B - ((c - lo) / (hi - lo)) * (B - T);
  let path, now, dots;
  function draw(kind) {
    svg.textContent = "";
    for (let c = 16; c <= 24; c += 2) { svg.append(mk("line", { class: "c-grid", x1: L, x2: R, y1: y(c), y2: y(c) }), mk("text", { class: "c-axis", x: 0, y: y(c) + 4 }, `${c} C`)); }
    for (let h = 0; h <= 24; h += 6) svg.append(mk("text", { class: "c-axis", x: x(h) - 14, y: B + 26 }, `${String(h).padStart(2, "0")}:00`));
    const [b0, b1] = AU.heating.band;
    svg.append(mk("rect", { class: "c-band", x: L, width: R - L, y: y(b1), height: y(b0) - y(b1) }), mk("path", { class: "c-band-edge", d: `M${L} ${y(b1)}H${R}M${L} ${y(b0)}H${R}` }));
    svg.append(mk("text", { class: "c-axis", x: R - 110, y: y(b1) - 8 }, "COMFORT BAND"));
    const pts = AU.heating[kind];
    let d = `M${x(pts[0][0])} ${y(pts[0][1])}`;
    for (let i = 1; i < pts.length; i++) d += ` H${x(pts[i][0])} V${y(pts[i][1])}`;
    path = mk("path", { class: "c-line", d }); svg.append(path);
    dots = mk("g");
    pts.slice(1, -1).forEach(([h, c]) => { dots.append(mk("circle", { class: "c-dot", cx: x(h), cy: y(c), r: 4 }), mk("text", { class: "c-label", x: x(h) + 6, y: y(c) - 8 }, `${c}`)); });
    svg.append(dots);
    now = mk("line", { class: "c-now", x1: 0, x2: 0, y1: T, y2: B }); svg.append(now);
    // hours inside the band versus set back
    let inBand = 0;
    for (let h = 0; h < 24; h += 0.25) { let c = pts[0][1]; pts.forEach(([ph, pc]) => { if (ph <= h) c = pc; }); if (c >= b0) inBand += 0.25; }
    $("[data-h-comfort]").textContent = `${inBand.toFixed(1).replace(".0", "")} h`;
    $("[data-h-back]").textContent = `${(24 - inBand).toFixed(1).replace(".0", "")} h`;
    place(minute);
    if (motionOk) { const len = path.getTotalLength(); path.style.strokeDasharray = `${len}`; aAnimate(path, { strokeDashoffset: [len, 0], duration: 1100, ease: "inOutQuad" }); }
  }
  const place = (m) => { if (now) now.setAttribute("transform", `translate(${x(m / 60).toFixed(1)} 0)`); };
  listeners.push((m) => place(m));
  $$("[data-daytype] input").forEach((i) => i.addEventListener("change", () => draw(i.value)));
  if (motionOk) { svg.style.opacity = "0"; M.inView(svg, () => { svg.style.opacity = "1"; draw("workday"); }, { amount: 0.4 }); } else draw("workday");
}

/* away ------------------------------------------------------------------------------------ */
function away() {
  const ol = $("[data-seq]"), sw = $("[data-away]"), lab = $("[data-away-l]");
  AU.away.forEach(([t, s]) => { const li = el("li"); li.append(el("span", null, t), el("span", null, s), el("i", null, "WAITING")); ol.append(li); });
  const lis = $$("li", ol);
  sw.addEventListener("change", () => {
    lab.textContent = sw.checked ? "Everyone has left" : "Everyone is home";
    lis.forEach((li) => { li.classList.remove("is-done"); li.querySelector("i").textContent = sw.checked ? "WAITING" : "IDLE"; });
    if (!sw.checked) return;
    lis.forEach((li, i) => {
      const done = () => { li.classList.add("is-done"); li.querySelector("i").textContent = i === lis.length - 1 ? "PLANNED" : "DONE"; };
      if (motionOk) setTimeout(() => { done(); aAnimate(li, { opacity: [0.4, 1], translateX: [-8, 0], duration: 360, ease: "outQuad" }); }, 300 + i * 380); else done();
    });
  });
  lis.forEach((li) => { li.querySelector("i").textContent = "IDLE"; });
}

/* devices, plans, questions --------------------------------------------------------------- */
function devices() {
  $("[data-standards]").textContent = AU.standards;
  const ul = $("[data-devices]");
  AU.devices.forEach(([n, s], i) => { const li = el("li"); li.append(el("span", "n", String(i + 1).padStart(2, "0")), el("b", null, n), el("span", null, s)); ul.append(li); });
}
function plans() {
  const box = $("[data-plans]");
  const draw = (per) => {
    box.textContent = "";
    AU.plans.forEach((p, i) => {
      const a = el("article", `plan${i ? " plan--plus" : ""}`);
      const n = el("h3", "plan__name", p.name); if (i) n.append(el("span", "plan__tag", "MOST HOUSES"));
      const price = el("p", "plan__price", p[per] === 0 ? "Free" : `${p[per]} EUR`);
      if (p[per]) price.append(el("small", null, per === "month" ? "a month" : `a year, ${p.month * 12 - p.year} EUR less than monthly`));
      const ul = el("ul"); p.items.forEach((t) => ul.append(el("li", null, t)));
      const b = el("a", `btn ${i ? "btn--ink" : "btn--line"}`, i ? "Try Plus for 30 days" : "Start free"); b.href = "#get";
      a.append(n, price, el("p", "plan__note", p.note), ul, b); box.append(a);
    });
  };
  $$("[data-billing] input").forEach((i) => i.addEventListener("change", () => draw(i.value)));
  draw("month");
}
function faq() {
  const box = $("[data-faq]");
  AU.faq.forEach(([q, a], i) => { const d = el("details"); if (i === 0) d.open = true; d.append(el("summary", null, q), el("p", null, a)); box.append(d); });
}

/* reveals --------------------------------------------------------------------------------- */
function reveals() {
  if (!motionOk) return;
  [["#rooms", ".head > *, .room"], ["#heating", ".head > *, .chart"], ["#away", ".away > div > *, .seq li"], ["#devices", ".head--split > *, .devices li"], ["#plans", ".head--split > *, .plan"], ["#faq", ".faqgrid > div:first-child > *, .faq details"], ["#get", ".get > *:not(.cross)"]].forEach(([sel, kids]) => {
    const box = $(sel); if (!box || box.getBoundingClientRect().top < innerHeight) return;
    const els = $$(kids, box); els.forEach((e) => { e.style.opacity = "0"; });
    M.inView(box, () => { M.animate(els, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] }, { duration: 0.42, ease, delay: M.stagger(0.05) }); }, { amount: 0.15 });
  });
}

intro();
rooms();
heating();
day();
away();
devices();
plans();
faq();
reveals();
