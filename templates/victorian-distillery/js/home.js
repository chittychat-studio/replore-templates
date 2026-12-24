/*
  home.js: the Kell & Daughters home page.
  - Hero: the playbill lines rise and Fig. 1, the still, engraves itself line by line (anime.js).
  - The run (the signature, Motion scroll): pinned while you scroll, the still in section is lit: the fire grows,
    the wash bubbles, the thermometer climbs from 20 to 96 degrees, copper vapour travels up the swan neck and down
    the worm, and the spirit safe sends the heads, the hearts and the tails into three receivers as the cuts are
    made; the stage list and the line under it follow along.
  - Cabinet, gins, tours, band, ledger: one scroll-linked behaviour each, plus working drawers, an order, a
    timetable worked out from today and a batch lookup.
  Transform and opacity only (plus SVG stroke drawing); reduced motion and small screens show the finished run.
*/
import { $, $$, M, reduced, EASE, esc, money, drawIn, toast, addToCart, watch, sessions } from "./site.js";
import { HOUSE, RUN, BOTANICALS, BOTTLES, TOUR, LEDGER } from "./content.js";
import { still, botanical, bottle, thermo } from "./engraving.js";

/* ---------- hero ---------- */
const plate = $("[data-still]");
plate.innerHTML = still();
(function hero() {
  const rise = $$(".hero [data-rise]");
  if (reduced || !M) rise.forEach((el) => (el.style.opacity = 1));
  else rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.32, delay: 0.05 + i * 0.07, ease: EASE }));
  $$(".hero .cf").forEach((c) => drawIn(c, { duration: 500, each: 40, start: 100 }));
  drawIn($(".bill__rule"), { duration: 600, each: 30, start: 500 });
  drawIn(plate, { duration: 1300, each: 7, start: 300 });
  if (!reduced && M && M.scroll && window.matchMedia("(min-width: 1000px)").matches) {
    M.scroll(M.animate($(".bill"), { y: [0, -60] }, { ease: "linear" }), { target: $(".hero"), offset: ["start start", "end start"] });
    M.scroll(M.animate($(".hero__plate"), { y: [0, 30], rotate: [0, 1.5] }, { ease: "linear" }), { target: $(".hero"), offset: ["start start", "end start"] });
  }
})();

/* ---------- the run ---------- */
(function run() {
  const art = $("[data-run-art]");
  art.innerHTML = still({ section: true });
  $("[data-thermo]").innerHTML = thermo();
  $$(".ln, .bead, .etch", art).forEach((l) => (l.style.opacity = 1));
  $$(".ln, .bead, .etch", $("[data-thermo]")).forEach((l) => (l.style.opacity = 1));
  $("[data-cuts]").innerHTML = RUN.map((r, i) => `<li class="cut" data-cut="${i}"><span class="cut__n">${["I", "II", "III"][i]}</span><h3>${esc(r.title)}</h3>
    <span class="cut__keep cut__keep--${r.keep ? "yes" : "no"}">${r.keep ? "kept" : "set aside"}</span><span class="cut__t">${esc(r.t)}</span><p>${esc(r.text)}</p></li>`).join("");
  const flame = $(".flame", art), needle = $(".thermo__needle"), tempEl = $("[data-temp]"), now = $("[data-run-now]");
  const vg = $("[data-vapour]", art), vpath = $(".vapour-path", art);
  const N = 16;
  vg.innerHTML = Array.from({ length: N }, () => `<circle r="3.2" opacity="0"/>`).join("");
  const dots = $$("circle", vg);
  const len = vpath.getTotalLength();
  const rcv = $$(".rcv__fill", art), cuts = $$(".cut"), bubbles = $$(".bubble", art), drop = $(".drip__drop", art);
  const fill = [0, 0, 0];
  const BOUNDS = [[0.12, 0.3], [0.3, 0.85], [0.85, 1]];
  const LINES = ["The fire is lit. The wash warms.", "The heads are coming off: into receiver I.", "The hearts are running clear: into receiver II.", "The tails: into receiver III, to run again."];
  let stage = -2;
  const paint = (p) => {
    const heat = Math.min(1, p / 0.12);
    flame.style.transform = `scale(${0.35 + heat * 0.65}, ${0.3 + heat * 0.7})`;
    const temp = p < 0.12 ? 20 + heat * 58 : 78 + ((p - 0.12) / 0.88) * 18;
    tempEl.textContent = Math.round(temp);
    needle.style.transform = `rotate(${-120 + (Math.max(70, temp) - 70) * 8}deg)`;
    bubbles.forEach((b, i) => { const o = heat > 0.4 ? 1 : 0; b.style.opacity = o; b.style.transform = `translateY(${-((p * 900 + i * 13) % 34)}px)`; });
    const flow = Math.max(0, (p - 0.12) / 0.88);
    dots.forEach((d, i) => {
      if (flow <= 0) { d.setAttribute("opacity", "0"); return; }
      const f = ((flow * 6 + i / N) % 1);
      const pt = vpath.getPointAtLength(f * len);
      d.setAttribute("cx", pt.x.toFixed(1)); d.setAttribute("cy", pt.y.toFixed(1));
      d.setAttribute("opacity", f > 0.55 ? (0.9 - (f - 0.55)).toFixed(2) : "0.55"); // vapour turns to spirit in the worm
    });
    let s = p < 0.12 ? -1 : p < 0.3 ? 0 : p < 0.85 ? 1 : 2;
    BOUNDS.forEach(([a, b], i) => { const k = Math.min(1, Math.max(0, (p - a) / (b - a))); fill[i] = Math.max(fill[i], k); rcv[i].style.transform = `scaleY(${fill[i]})`; });
    drop.style.transform = flow > 0 ? `translateY(${((p * 1400) % 14).toFixed(1)}px)` : "translateY(0)";
    drop.style.opacity = flow > 0 ? 1 : 0;
    if (s !== stage) {
      stage = s;
      cuts.forEach((c, i) => c.classList.toggle("is-on", i === s));
      now.textContent = LINES[s + 1];
      $$(".rcv", art).forEach((r, i) => r.classList.toggle("is-on", i === s));
    }
  };
  if (reduced || !M || !M.scroll || !window.matchMedia("(min-width: 900px)").matches) {
    paint(0.6); fill.fill(1); rcv.forEach((r) => (r.style.transform = "scaleY(1)"));
    cuts.forEach((c) => c.classList.add("is-on"));
    now.textContent = "Only the hearts are bottled.";
    return;
  }
  paint(0);
  M.scroll((p) => paint(p), { target: $(".run"), offset: ["start start", "end end"] });
})();

/* ---------- the cabinet ---------- */
(function cabinet() {
  const box = $("[data-drawers]"), card = $("[data-specimen]");
  const max = Math.max(...BOTANICALS.map((b) => b.parts));
  box.innerHTML = BOTANICALS.map((b, i) => `<button class="drawer" type="button" role="tab" id="dr-${b.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" aria-controls="specimen" data-id="${b.id}">
    <span class="drawer__name">${esc(b.name)}</span><span class="drawer__label">No. ${i + 1}</span></button>`).join("");
  card.id = "specimen";
  const show = (id, anim) => {
    const b = BOTANICALS.find((x) => x.id === id);
    $$(".drawer", box).forEach((d) => { const on = d.dataset.id === id; d.setAttribute("aria-selected", String(on)); d.tabIndex = on ? 0 : -1; });
    card.setAttribute("aria-labelledby", "dr-" + id);
    card.innerHTML = `<span class="cf cf--tl"></span><span class="cf cf--br"></span>${botanical(b.art)}<div><p class="label specimen__k">Drawer ${BOTANICALS.indexOf(b) + 1}</p><h3>${esc(b.name)}</h3><p class="specimen__from">from ${esc(b.from)}</p></div>
      <p class="specimen__note">${esc(b.note)}</p>
      <div class="parts"><div class="parts__bar" aria-hidden="true"><span class="parts__fill" style="transform:scaleX(${b.parts / max})"></span></div><p class="parts__k">${b.parts} parts in every hundred of the recipe (sample)</p></div>`;
    $$(".cf", card).forEach((c) => (c.innerHTML = '<svg viewBox="0 0 60 60" aria-hidden="true"><path class="ln" d="M2 58V2H58"/><path class="ln ln--fine" d="M8 58V8H58"/></svg>'));
    drawIn(card, { duration: anim ? 700 : 0, each: 18 });
    if (anim && M && !reduced) M.animate($(".parts__fill", card), { scaleX: [0, b.parts / max] }, { duration: 0.5, ease: EASE });
  };
  box.addEventListener("click", (e) => { const d = e.target.closest(".drawer"); if (d) show(d.dataset.id, true); });
  box.addEventListener("keydown", (e) => {
    const all = $$(".drawer", box), i = all.indexOf(document.activeElement);
    const k = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 4, ArrowUp: -4 }[e.key];
    if (i < 0 || !k) return;
    e.preventDefault(); const n = (i + k + all.length) % all.length; all[n].focus(); show(all[n].dataset.id, true);
  });
  show(BOTANICALS[0].id, false);
  if (M && M.scroll && !reduced) M.scroll(M.animate(card, { y: [50, 0] }, { ease: "linear" }), { target: $(".cabinet"), offset: ["start end", "start 30%"] });
})();

/* ---------- the gins ---------- */
(function gins() {
  const row = $("[data-bottles]");
  row.innerHTML = BOTTLES.map((b) => `<article class="gin" data-reveal>${bottle(b)}<span class="gin__shelf" aria-hidden="true"></span><h3>${esc(b.name)}</h3><p class="gin__style">${esc(b.style)}</p>
    <p class="gin__facts"><span>${b.abv}% vol</span><span>${b.cl} cl</span></p>
    <div class="gin__buy"><span class="gin__price">${money(b.price)}</span><button class="btn btn--solid btn--small" type="button" data-buy="${b.id}">Add to order</button></div></article>`).join("");
  $$(".gin .ln").forEach((l) => (l.style.opacity = 0));
  $$(".gin").forEach((g, i) => { if (reduced || !M) drawIn(g); else M.inView(g, () => drawIn(g, { duration: 800, each: 12, start: i * 150 }), { amount: 0.3 }); });
  row.addEventListener("click", (e) => { const b = e.target.closest("[data-buy]"); if (!b) return; const g = BOTTLES.find((x) => x.id === b.dataset.buy); addToCart({ key: g.id, name: g.name, price: g.price }); });
  if (M && M.scroll && !reduced && window.matchMedia("(min-width: 900px)").matches) $$(".gin .art--bottle").forEach((a, i) => M.scroll(M.animate(a, { y: [0, -(14 + i * 10)] }, { ease: "linear" }), { target: row, offset: ["start end", "end start"] }));
})();

/* ---------- tours timetable (from today) ---------- */
const tt = $("[data-timetable]");
if (tt) {
  const list = sessions(6);
  tt.innerHTML = `<thead><tr><th scope="col">Time</th><th scope="col">Day</th><th scope="col">Places</th></tr></thead><tbody>${list.map((s) => `<tr><td>${s.t}</td><td>${s.day.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</td><td>${s.left === 0 ? '<span class="soldout">sold out</span>' : `<span class="left">${s.left} of ${TOUR.cap} left</span>`}</td></tr>`).join("")}</tbody>`;
  if (M && M.scroll && !reduced) { const img = $(".photo--tall img"); img.style.scale = "1.15"; M.scroll(M.animate(img, { y: ["-6%", "6%"] }, { ease: "linear" }), { target: $(".tours"), offset: ["start end", "end start"] }); }
}

/* ---------- band ---------- */
if (M && M.scroll && !reduced) M.scroll(M.animate($(".band__img img"), { scale: [1.2, 1.02], y: ["-5%", "4%"] }, { ease: "linear" }), { target: $(".band"), offset: ["start end", "end start"] });

/* ---------- the ledger ---------- */
(function ledger() {
  const t = $("[data-ledger]");
  const fmt = (s) => new Date(s + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  t.innerHTML = `<caption class="visually-hidden">Recent batches</caption><thead><tr><th scope="col">Batch</th><th scope="col">Distilled</th><th scope="col">Gin</th><th scope="col">Bottles</th><th scope="col">Strength</th></tr></thead>
    <tbody>${LEDGER.map((r) => `<tr data-batch="${r.batch}"><td>${r.batch}</td><td>${fmt(r.date)}</td><td>${esc(r.gin)}</td><td>${r.bottles || "in cask"}</td><td>${r.abv}%</td></tr>`).join("")}</tbody>`;
  const input = $("[data-lookup]"), msg = $("[data-lookup-msg]");
  input.addEventListener("input", () => {
    const v = input.value.replace(/\D/g, "");
    input.value = v;
    $$("tr", t).forEach((r) => r.classList.remove("is-found"));
    if (!v) { msg.textContent = ""; return; }
    const row = LEDGER.find((r) => String(r.batch) === v);
    if (!row) { msg.textContent = v.length >= 3 ? "Not in this page of the ledger: older batches are in the shop's book." : ""; return; }
    const tr = $(`tr[data-batch="${v}"]`, t); tr.classList.add("is-found");
    msg.textContent = row.bottles ? `Batch ${v}: ${row.gin}, one of ${row.bottles} bottles.` : `Batch ${v} is still resting in the cask.`;
    if (M && !reduced) M.animate(tr, { x: [-6, 0] }, { duration: 0.24 });
  });
  if (M && M.scroll && !reduced) M.scroll(M.animate(t, { y: [40, 0] }, { ease: "linear" }), { target: $(".ledger"), offset: ["start end", "start 35%"] });
})();

void HOUSE; void toast;
watch();
