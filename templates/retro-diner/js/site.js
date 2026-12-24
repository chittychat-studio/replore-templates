/*
  site.js: The Lucky Spoon template behaviour.
    - anime.js 4.5.0 runs the signature: the roof sign switches on letter by letter with a flicker, then the
      marquee bulbs chase round the panel; the pie case turns.
    - Motion 14.6.0 (window.Motion) runs UI motion: menu tabs, stool spins, entrances.
    - Scroll (Motion inView + scroll, js/scroll-motion.js): section heads rise once and each ticket stub
      straightens as it passes; the roof sign lifts away and the stools roll by as the hero leaves; the
      menu card settles onto the counter; the pie case floats up; the three photos drift at different
      speeds; the hour facts slide in; the Route 9 shield tips like a sign seen from a passing car.
      404: the plate drifts up.
  Transform and opacity only, wall-clock timing. Under reduced motion the sign is simply on and nothing loops.
  Original work for Cardzo. MIT licence.
*/
import { animate as aAnimate, createTimeline, stagger as aStagger } from "../engine/vendor/anime/anime.esm.min.js";
import { MENU, PIES, HOURS, KITCHEN_CLOSES_BEFORE } from "./content.js";
import { mountCheck, addItem } from "./check.js";
import "./shell.js";
import { rise, linked } from "./scroll-motion.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const money = (n) => "$" + n.toFixed(2);
const SVGNS = "http://www.w3.org/2000/svg";

/* ---------- hours: what the clock says right now ---------- */
const fmtH = (h) => { const hh = Math.floor(h) % 24, mm = Math.round((h % 1) * 60); return `${hh}:${String(mm).padStart(2, "0")}`; };
function openState(now = new Date()) {
  const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  const today = HOURS[d], yesterday = HOURS[(d + 6) % 7];
  /* still open from last night's late shift? */
  if (yesterday.close > 24 && h < yesterday.close - 24) return { open: true, until: yesterday.close, grill: yesterday.close - KITCHEN_CLOSES_BEFORE, late: true };
  if (h >= today.open && h < today.close) return { open: true, until: today.close, grill: today.close - KITCHEN_CLOSES_BEFORE };
  const opensAt = h < today.open ? today.open : HOURS[(d + 1) % 7].open;
  return { open: false, opensAt };
}
const st = openState();
const tagText = $("[data-open-text]");
if (tagText) {
  tagText.textContent = st.open ? `OPEN NOW UNTIL ${fmtH(st.until)}` : `CLOSED, OPENS ${fmtH(st.opensAt)}`;
  $("[data-open-tag]").classList.toggle("is-closed", !st.open);
}
const nowLine = $("[data-open-now]");
if (nowLine) nowLine.innerHTML = st.open
  ? `<b>Open now.</b> The grill takes orders until ${fmtH(st.grill)}, the doors close at ${fmtH(st.until)}.`
  : `<b>Closed right now.</b> Doors open at ${fmtH(st.opensAt)}. Coffee is on before the lights.`;
const rows = $("[data-hours-rows]");
if (rows) {
  const today = new Date().getDay();
  rows.innerHTML = HOURS.map((r, i) => `<tr${i === today ? ' class="is-today" aria-current="date"' : ""}><th scope="row">${r.day}${i === today ? " <small>today</small>" : ""}</th><td>${fmtH(r.open)} to ${fmtH(r.close)}</td><td>${fmtH(r.close - KITCHEN_CLOSES_BEFORE)}</td></tr>`).join("");
}

/* ---------- the sign: letters switch on, then the bulbs chase ---------- */
const sign = $("[data-sign]");
if (sign) {
  const track = $("[data-bulb-track]", sign), g = $("[data-bulbs]", sign);
  const len = track.getTotalLength(), n = Math.round(len / 34);
  const on = [];
  for (let i = 0; i < n; i++) {
    const p = track.getPointAtLength((i / n) * len);
    const off = document.createElementNS(SVGNS, "circle");
    off.setAttribute("cx", p.x.toFixed(1)); off.setAttribute("cy", p.y.toFixed(1)); off.setAttribute("r", "7.5"); off.setAttribute("class", "dn-bulb");
    const lit = document.createElementNS(SVGNS, "circle");
    lit.setAttribute("cx", p.x.toFixed(1)); lit.setAttribute("cy", p.y.toFixed(1)); lit.setAttribute("r", "7.5"); lit.setAttribute("class", "dn-bulb dn-bulb--on");
    g.append(off, lit); on.push(lit);
  }
  /* split the name into letters so each can switch on */
  const name = $("[data-sign-name]", sign);
  const word = name.textContent;
  name.textContent = "";
  const letters = [...word].map((ch) => { const t = document.createElementNS(SVGNS, "tspan"); t.textContent = ch; name.appendChild(t); return t; });

  if (reduced) { on.forEach((b, i) => (b.style.opacity = i % 2 ? "1" : "0.35")); }
  else {
    letters.forEach((t) => (t.style.opacity = "0.18"));
    on.forEach((b) => (b.style.opacity = "0"));
    const tl = createTimeline({ delay: 250 });
    tl.add(letters, { opacity: [0.18, 1, 0.3, 1], duration: 420, ease: "linear", delay: aStagger(70) })
      .add(on, { opacity: [0, 1], duration: 140, delay: aStagger(18) }, "-=200")
      .call(() => {
        /* the chase: a bright wave runs round the panel, forever, at a calm pace */
        aAnimate(on, { opacity: [1, 0.25, 1], duration: 1400, ease: "inOutSine", loop: true, delay: aStagger(60, { from: "first" }) });
      });
    /* pause the chase while the sign is off screen */
    new IntersectionObserver((e) => { const vis = e[0].isIntersecting; on.forEach((b) => (b.style.visibility = vis ? "" : "hidden")); }).observe(sign);
  }
}

/* ---------- stools: each seat spins when touched ---------- */
$$(".dn-stool").forEach((s) => {
  const seat = $(".dn-stool__seat", s);
  const spin = () => { if (reduced || !M() || s.dataset.spinning) return; s.dataset.spinning = "1";
    M().animate(seat, { transform: ["scaleX(1)", "scaleX(0.2)", "scaleX(1)", "scaleX(0.2)", "scaleX(1)"] }, { duration: 0.9, ease: "easeInOut" }).then(() => delete s.dataset.spinning); };
  s.addEventListener("pointerenter", spin);
  s.addEventListener("click", spin);
});

/* ---------- menu tabs and the guest check ---------- */
const checkEl = $("[data-check]");
if (checkEl) mountCheck(checkEl);
const panel = $("[data-menu-panel]");
function itemHTML(i) {
  return `<li class="dn-item"><button type="button" data-add="${i.id}" aria-label="Add ${i.name}, ${money(i.price)}">
    <span class="dn-item__name">${i.name}${i.tag ? ` <em>${i.tag}</em>` : ""}${i.veg ? ' <abbr title="Vegetarian">V</abbr>' : ""}</span>
    <span class="dn-item__dots" aria-hidden="true"></span><span class="dn-item__price">${i.price.toFixed(2)}</span>
    <span class="dn-item__desc">${i.desc}</span><span class="dn-item__plus" aria-hidden="true">+</span></button></li>`;
}
if (panel) {
  const tabs = $$("[data-menu-tabs] [role=tab]");
  const show = (cat, focus) => {
    tabs.forEach((t) => { const on = t.dataset.cat === cat; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    const c = MENU[cat];
    panel.innerHTML = `<p class="dn-card__note">${c.note}</p><ul class="dn-items" role="list">${c.items.map(itemHTML).join("")}</ul>`;
    if (!reduced && M()) M().animate($$(".dn-item", panel), { opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 0.22, delay: M().stagger(0.035) });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(t.dataset.cat));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      show(tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length].dataset.cat, true);
    });
  });
  show("breakfast");
}
document.addEventListener("click", (e) => { const b = e.target.closest("[data-add]"); if (b) addItem(b.dataset.add); });

/* ---------- the pie case ---------- */
const ring = $("[data-pie-ring]");
if (ring) {
  const N = PIES.length, step = 360 / N;
  const slice = (p) => `<svg viewBox="0 0 200 150" aria-hidden="true">
      <ellipse cx="100" cy="132" rx="92" ry="14" class="dn-plate"/>
      <path d="M22 112 L100 40 L178 112 Q100 126 22 112Z" fill="${p.fill}"/>
      <path d="M22 112 Q100 126 178 112 L178 124 Q100 138 22 124Z" class="dn-crust"/>
      <path d="M100 40 L178 112 L178 124 L100 52Z" fill="${p.fill}" opacity=".78"/>
      ${p.lattice ? `<path d="M48 104 L120 60 M74 112 L144 70 M100 116 L162 92 M60 92 L150 108 M82 72 L138 98" stroke="${p.top}" stroke-width="7" stroke-linecap="round" fill="none"/>` : ""}
      ${p.meringue ? `<path d="M30 108 Q42 70 56 98 Q66 58 82 88 Q94 44 108 80 Q122 50 134 88 Q148 64 160 100 Q170 84 176 108Z" fill="${p.top}"/>` : ""}
      ${p.cream ? `<path d="M26 108 Q100 90 176 108 Q100 116 26 108Z" fill="${p.top}"/><circle cx="96" cy="70" r="9" fill="${p.top}"/>` : ""}
      ${!p.lattice && !p.meringue && !p.cream ? `<path d="M22 112 L100 40 L178 112" stroke="${p.top}" stroke-width="10" fill="none" stroke-linejoin="round"/>` : ""}
    </svg>`;
  ring.innerHTML = PIES.map((p, i) => `<div class="dn-slice" style="--a:${i * step}deg">${slice(p)}</div>`).join("");
  let idx = 0, rot = { r: 0 }, timer = 0;
  const slices = $$(".dn-slice", ring);
  /* slices facing away fade back, so the front slice reads clearly */
  const paint = () => {
    ring.style.transform = `rotateY(${rot.r}deg)`;
    slices.forEach((s, i) => { const rel = ((i * step + rot.r) * Math.PI) / 180; s.style.opacity = (0.08 + 0.92 * Math.max(0, Math.cos(rel)) ** 1.5).toFixed(3); });
  };
  const nameEl = $("[data-pie-name]"), noteEl = $("[data-pie-note]"), priceEl = $("[data-pie-price]");
  const go = (k) => {
    idx = (k + N) % N;
    const target = -k * step;
    const p = PIES[idx];
    nameEl.textContent = p.name; noteEl.textContent = p.note; priceEl.textContent = money(p.price);
    if (reduced) { rot.r = target; paint(); return; }
    aAnimate(rot, { r: target, duration: 900, ease: "outCubic", onUpdate: paint });
  };
  let k = 0;
  $("[data-pie-prev]").addEventListener("click", () => { k -= 1; go(k); restart(); });
  $("[data-pie-next]").addEventListener("click", () => { k += 1; go(k); restart(); });
  $("[data-pie-add]").addEventListener("click", () => {
    addItem(PIES[idx].id);
    $("#menu").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  });
  const restart = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => { k += 1; go(k); }, 4200); };
  const box = $(".dn-pies");
  box.addEventListener("pointerenter", () => clearInterval(timer));
  box.addEventListener("pointerleave", restart);
  box.addEventListener("focusin", () => clearInterval(timer));
  go(0); restart();
}

/* ---------- entrances ---------- */
if (!reduced && M()) {
  $$("[data-in]").forEach((el) => {
    el.style.opacity = "0";
    M().inView(el, () => { M().animate(el, { opacity: [0, 1], transform: ["translateY(18px)", "none"] }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] }); }, { amount: 0.15 });
  });
}

/* ---------- scroll story (Motion scroll): one behaviour per section, never on an element that anime.js,
   the stool spin, the pie ring or the entrances already move (the figure, not the sign's letters; the
   photo, not its revealed pill; the shield art, not the postcard) ---------- */
function scrollStory() {
  const leaving = { offset: ["start start", "end start"] };
  rise(".dn-h2, .dn-pies__copy > p, .dn-foot__grid", { y: 20 });
  linked(".dn-ticket", { rotate: [-5, 0] }, { each: true, offset: ["start end", "start 60%"] });
  linked(".dn-sign", { y: [0, -64] }, { target: ".dn-hero", ...leaving });
  linked(".dn-stools", { x: [0, -48] }, { target: ".dn-hero", ...leaving });
  linked(".dn-card", { y: [56, 0] }, { target: ".dn-menu-sec", offset: ["start end", "start 30%"] });
  linked(".dn-case", { y: [64, -16] }, { target: ".dn-pies" });
  [["a", 28], ["b", 64], ["c", 16]].forEach(([k, d]) => linked(`.dn-pill--${k} img`, { y: [d, -d] }, { target: `.dn-pill--${k}` }));
  linked(".dn-facts li", { x: [-36, 0] }, { each: true, offset: ["start end", "start 65%"] });
  linked(".dn-postcard__art svg", { rotate: [-8, 4] }, { target: ".dn-visit" });
  linked(".dn-404 svg", { y: [0, -40] }, { target: ".dn-404", ...leaving });
}
scrollStory();
