/*
  home.js: the Waymark home page.
  - Hero (anime.js 4.5.0): the active route draws itself across the panorama, its two pins drop in and the
    train, bus or ferry rides the line; the ride repeats every few seconds while the hero is on screen.
    The Coast, Lakes and Islands tabs swap the route, the vehicle and the boarding pass details.
  - Planner: day tabs redraw the day's route on the drawn map (anime.js) and list its legs (Motion).
  - Packing: ticking an item drops its drawing into the suitcase (Motion spring); ticks stay in this browser.
  - Trips: luggage tags from content.js.
  Timing is wall clock. Under reduced motion everything is drawn in its final state and nothing travels.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, createTimeline, stagger, svg } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const NS = "http://www.w3.org/2000/svg";

/* ---------- hero: routes on the panorama ---------- */
function hero() {
  const scape = document.querySelector(".scape__svg");
  const tabs = [...document.querySelectorAll(".pass__tabs [role=tab]")];
  const panel = document.getElementById("pass-details");
  if (!scape || !tabs.length) return;
  let active = "coast", ride = null, loopTimer = 0, visible = true, intro = null;

  const vehicles = Object.fromEntries([...scape.querySelectorAll(".vehicle")].map((v) => [v.dataset.mode, v]));
  const routes = Object.fromEntries([...scape.querySelectorAll(".route")].map((r) => [r.dataset.route, r]));

  function place(mode, f) {
    const v = vehicles[mode], path = routes[mode].querySelector(".route__line");
    const L = path.getTotalLength();
    const p = path.getPointAtLength(f * L), q = path.getPointAtLength(Math.min(L, f * L + 2));
    let a = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
    let flip = "";
    if (mode === "islands") { a = 0; flip = " scale(-1 1)"; }   // the ferry sails right to left, level on the water
    v.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${a.toFixed(1)})${flip}`);
  }

  function rideOnce() {
    clearTimeout(loopTimer);
    if (reduce) { place(active, 1); return; }
    const state = { f: 0 };
    ride?.pause();
    ride = animate(state, {
      f: [0, 1], duration: 4200, ease: "inOutSine",
      onUpdate: () => place(active, state.f),
      onComplete: () => { loopTimer = setTimeout(() => visible && rideOnce(), 2600); }
    });
  }

  function show(key, first) {
    active = key;
    const R = S.routes?.[key];
    tabs.forEach((t) => {
      const on = t.dataset.route === key;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) panel.setAttribute("aria-labelledby", t.id);
    });
    if (R) document.querySelectorAll("[data-f]").forEach((el) => { if (R[el.dataset.f] != null) el.textContent = R[el.dataset.f]; });
    Object.entries(routes).forEach(([k, g]) => g.classList.toggle("is-on", k === key));
    Object.entries(vehicles).forEach(([k, v]) => v.classList.toggle("is-on", k === key));
    const g = routes[key];
    const line = g.querySelector(".route__line");
    const pins = g.querySelectorAll(".pop");
    intro?.pause();
    if (reduce) { place(key, 1); return; }
    place(key, 0);
    intro = createTimeline({ defaults: { ease: "outQuart" } })
      .add(svg.createDrawable(line), { draw: ["0 0", "0 1"], duration: first ? 1400 : 900 }, first ? 500 : 0)
      .add(pins, { opacity: [0, 1], translateY: [-18, 0], duration: 420, delay: stagger(110) }, first ? 700 : 150)
      .call(rideOnce, first ? 1500 : 650);
    if (!first && M()) M().animate(".pass__grid dd", { opacity: [0, 1], transform: ["translateY(6px)", "translateY(0px)"] }, { duration: 0.24, delay: M().stagger(0.03) });
  }

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(t.dataset.route, false));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus(); n.click();
    });
  });

  // pause the ride and the drifting clouds off screen
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (!visible) { clearTimeout(loopTimer); ride?.pause(); }
    else if (ride && !reduce) rideOnce();
  });
  io.observe(scape);

  if (!reduce && M()) {
    scape.querySelectorAll(".sz-cloud1, .sz-cloud2").forEach((c, i) => {
      M().animate(c, { transform: ["translateX(0px)", `translateX(${i ? -26 : 34}px)`] }, { duration: 9 + i * 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" });
    });
  }
  show("coast", true);
}

/* ---------- planner: day tabs, map route and legs ---------- */
function smooth(pts) {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x} ${p2.y}`;
  }
  return d;
}
const MODE_TONE = { Train: "coral", Walk: "palm", Ferry: "sea", Bus: "sun" };

function planner() {
  const tabsEl = document.getElementById("day-tabs");
  const route = document.getElementById("day-route"), stops = document.getElementById("day-stops");
  const legs = document.getElementById("day-legs"), sum = document.getElementById("day-sum"), cap = document.getElementById("map-cap");
  const panel = document.getElementById("day-panel");
  if (!tabsEl || !S.days) return;
  tabsEl.innerHTML = S.days.map((d, i) => `<button type="button" role="tab" id="day-${i}" aria-controls="day-panel" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ""} data-i="${i}" data-press><span class="planner__d">${esc(d.day)}</span><span class="planner__t">${esc(d.title)}</span></button>`).join("");
  const tabs = [...tabsEl.children];
  let anim = null;

  function show(i, first) {
    const d = S.days[i];
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    panel.setAttribute("aria-labelledby", `day-${i}`);
    route.setAttribute("d", smooth(d.stops));
    stops.innerHTML = d.stops.map((s) => {
      const w = s.name.length * 9.4 + 22;
      return `<g transform="translate(${s.x} ${s.y})"><g class="mstop"><rect x="${-w / 2}" y="-58" width="${w}" height="28" rx="7" class="f-paper ol"/><text y="-39" class="svg-tag" text-anchor="middle">${esc(s.name)}</text><circle r="17" class="f-sun o"/><text class="svg-num" y="6">${s.n}</text></g></g>`;
    }).join("");
    cap.textContent = `${d.day}: ${d.title}. Sample map, not to scale.`;
    sum.innerHTML = `<strong>${esc(d.day)}</strong> <span>${esc(d.sum)}</span>`;
    legs.innerHTML = d.legs.map((l) => `
      <li class="leg">
        <time class="leg__time">${esc(l.time)}</time>
        <span class="chip chip--${MODE_TONE[l.mode] || "sun"}">${esc(l.mode)}</span>
        <div class="leg__body"><p class="leg__what">${esc(l.what)} <span class="leg__dur">${esc(l.dur)}</span></p><p class="leg__note">${esc(l.note)}</p></div>
      </li>`).join("");
    if (reduce || first === "static") return;
    anim?.pause();
    anim = createTimeline({ defaults: { ease: "outQuart" } })
      .add(svg.createDrawable(route), { draw: ["0 0", "0 1"], duration: 900 })
      .add(stops.querySelectorAll(".mstop"), { opacity: [0, 1], scale: [0.6, 1], duration: 360, delay: stagger(140) }, 120);
    if (!first && M()) M().animate(legs.children, { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] }, { duration: 0.26, delay: M().stagger(0.05) });
  }

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(i, false));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click();
    });
  });
  // draw day one when the planner first comes into view
  let started = false;
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) { started = true; show(0, true); io.disconnect(); } }, { rootMargin: "0px 0px -20% 0px" });
  show(0, "static");
  if (!reduce) io.observe(panel);
}

/* ---------- packing: suitcase that fills ---------- */
const SHAPES = {
  coat: '<path class="f-sea o" d="M-26 30v-46l14-12h24l14 12v46Z"/><path class="o-thin" d="M0-28v58M-12-28l12 12 12-12"/>',
  socks: '<path class="f-coral o" d="M-24-28h14v34l12 8c6 4 2 14-6 12l-18-6c-4-2-2-6-2-10Z"/><path class="f-sun o" d="M2-24h14v34l12 8c6 4 2 14-6 12l-18-6c-4-2-2-6-2-10Z"/>',
  shoes: '<path class="f-palm o" d="M-32 18v-20c8 0 14 6 26 8 10 2 20 2 28 6 6 3 6 6 6 6Z"/><path class="o-thin" d="M-32 12h60"/>',
  tickets: '<rect x="-30" y="-18" width="58" height="30" rx="5" class="f-sun o" transform="rotate(-8)"/><rect x="-26" y="-12" width="58" height="30" rx="5" class="f-paper o" transform="rotate(4)"/>',
  card: '<rect x="-28" y="-18" width="56" height="36" rx="6" class="f-sky2 o"/><circle cx="-12" cy="-2" r="7" class="f-paper o-thin"/><path class="o-thin" d="M2-6h18M2 4h12"/>',
  charger: '<rect x="-14" y="-24" width="28" height="30" rx="6" class="f-paper o"/><path class="o-thin" d="M-6-24v-8M6-24v-8"/><path class="o" fill="none" d="M0 6c0 14-20 10-20 22"/>',
  bottle: '<rect x="-12" y="-22" width="24" height="52" rx="10" class="f-sky2 o"/><rect x="-7" y="-32" width="14" height="10" rx="3" class="f-coral o"/>',
  book: '<rect x="-24" y="-28" width="46" height="58" rx="4" class="f-coral o"/><path class="o-thin" d="M-16-28v58M-8-10h22M-8 0h16"/>'
};
function packing() {
  const form = document.getElementById("pack-list"), items = document.getElementById("case-items");
  const count = document.getElementById("pack-count"), meter = document.getElementById("pack-meter");
  if (!form || !S.packing) return;
  const KEY = "waymark-packed";
  let packed = new Set();
  // first visit: three things already packed, so the suitcase shows how it works
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { saved = null; }
  try { packed = new Set(saved ? JSON.parse(saved) : ["tickets", "socks", "book"]); } catch (e) { packed = new Set(); }
  const groups = [...new Set(S.packing.map((p) => p.group))];
  form.innerHTML = groups.map((g) => `<fieldset><legend>${esc(g)}</legend>${S.packing.filter((p) => p.group === g).map((p) => `<label class="check"><input type="checkbox" name="${esc(p.id)}"${packed.has(p.id) ? " checked" : ""}><span class="check__box" aria-hidden="true"></span><span>${esc(p.label)}</span></label>`).join("")}</fieldset>`).join("");
  const slots = S.packing.map((_, i) => ({ x: 130 + (i % 4) * 87, y: 250 + Math.floor(i / 4) * 78 }));
  items.innerHTML = S.packing.map((p, i) => `<g class="item" data-id="${esc(p.id)}" transform="translate(${slots[i].x} ${slots[i].y})"><g class="item__in">${SHAPES[p.shape] || ""}</g></g>`).join("");

  function sync(changed) {
    const n = packed.size, all = S.packing.length;
    count.textContent = n === all ? `All ${all} packed. Close the lid.` : `${n} of ${all} packed`;
    meter.style.transform = `scaleX(${n / all})`;
    items.querySelectorAll(".item").forEach((g) => {
      const on = packed.has(g.dataset.id);
      const inner = g.firstElementChild;
      g.classList.toggle("is-in", on);
      if (g.dataset.id === changed && M() && !reduce) {
        if (on) M().animate(inner, { transform: ["translateY(-60px) scale(0.6)", "translateY(0px) scale(1)"], opacity: [0, 1] }, { type: "spring", stiffness: 380, damping: 18 });
        else M().animate(inner, { opacity: [1, 0], transform: ["scale(1)", "scale(0.7)"] }, { duration: 0.18 });
      }
    });
    try { localStorage.setItem(KEY, JSON.stringify([...packed])); } catch (e) { /* storage blocked: the list still works for this visit */ }
  }
  form.addEventListener("change", (e) => {
    const id = e.target.name;
    if (e.target.checked) packed.add(id); else packed.delete(id);
    sync(id);
  });
  document.getElementById("pack-reset")?.addEventListener("click", () => {
    packed.clear();
    form.querySelectorAll("input").forEach((i) => { i.checked = false; });
    sync(null);
  });
  sync(null);
}

/* ---------- trips: luggage tags ---------- */
function trips() {
  const ul = document.getElementById("trip-tags");
  if (!ul || !S.trips) return;
  ul.innerHTML = S.trips.map((t, i) => `
    <li class="tag tag--${esc(t.tone)}" data-rise="${i}">
      <a href="${esc(t.href)}" class="tag__in" data-press>
        <svg class="tag__shape" viewBox="0 0 220 300" preserveAspectRatio="none" aria-hidden="true"><path d="M50 2h120l48 40v256H2V42Z" vector-effect="non-scaling-stroke"/></svg>
        <span class="tag__hole" aria-hidden="true"></span>
        <span class="tag__nights">${esc(t.nights)}</span>
        <span class="tag__name">${esc(t.name)}</span>
        <span class="tag__legs">${esc(t.legs)}</span>
        <span class="tag__go">Open the plan</span>
      </a>
    </li>`).join("");
}

trips();
hero();
planner();
packing();
