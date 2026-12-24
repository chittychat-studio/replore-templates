/*
  site.js: Pellow & Thorne's behaviour and motion, on top of the HTML and js/content.js.

  One tool per job:
    - anime.js 4.5.0 runs the sequences: the engravings drawing themselves, and the signature: press the
      atomiser's bulb and it squeezes, a stipple of mist leaves the nozzle and the house scent's notes arrive on
      the label one by one.
    - Motion 14.6.0 (window.Motion) runs UI motion and everything tied to scrolling: inView reveals per section and
      scroll() links (the hero parting, bottles rising off the shelf at different speeds, the pinned pyramid whose
      botanicals draw and whose dial turns with the scroll, the workroom plate pushing in, the ledger photograph
      drifting and the appointment card settling).
  Transform and opacity only (plus SVG stroke drawing), wall-clock timing. Reduced motion: everything is drawn and
  placed at once; pressing the bulb simply shows the notes.
*/
import { animate as aAnimate, createTimeline, createDrawable, stagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { HOUSE, SCENTS, PYRAMID, VIALS, CASE_PRICE, LEDGER, OPEN_DAYS, TIMES, TAKEN } from "./content.js";
import { atomiser, bottle, botanical, vial, corner, rule, dial } from "./engraving.js";

const M = window.Motion;
export const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const money = (n) => HOUSE.currency + n.toLocaleString("en-GB");
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

initThemeToggle($("[data-theme-toggle]"));

/* Header and menu. */
const mast = $("#masthead");
const onScroll = () => mast && mast.classList.toggle("is-solid", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
const menuBtn = $("[data-menu]");
if (menuBtn) {
  const nav = $(".nav");
  const set = (open) => { menuBtn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
  menuBtn.addEventListener("click", () => set(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

/* Ornaments. */
$$(".cf").forEach((el) => { el.innerHTML = corner(); });
$$("[data-rule-slot]").forEach((el) => { el.innerHTML = rule(); });

/* Draw a group of strokes in (anime.js line drawing). */
export function drawIn(root, { duration = 900, each = 12, start = 0 } = {}) {
  const lines = $$(".ln", root);
  $$(".bead, .dots, .etch", root).forEach((b) => {
    if (reduced) b.style.opacity = 1; else aAnimate(b, { opacity: [0, 1], duration: 500, delay: start + duration * 0.6 });
  });
  if (!lines.length) return;
  lines.forEach((l) => (l.style.opacity = 1));
  if (reduced) return;
  aAnimate(createDrawable(lines), { draw: ["0 0", "0 1"], duration, delay: stagger(each, { start }), ease: "inOut(2)" });
}

/* Toast. */
const toastEl = $("[data-toast]");
let tt = 0;
export function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  clearTimeout(tt);
  if (reduced || !M) toastEl.style.opacity = 1; else M.animate(toastEl, { opacity: [0, 1], y: [8, 0] }, { duration: 0.2 });
  tt = setTimeout(() => (reduced || !M ? (toastEl.style.opacity = 0) : M.animate(toastEl, { opacity: 0 }, { duration: 0.2 })), 2600);
}

/* The bag: kept in this browser only (a sample shop with no checkout). */
const BAG_KEY = "pt-bag";
const readBag = () => { try { const v = JSON.parse(localStorage.getItem(BAG_KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
let bag = readBag();
const saveBag = () => { try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch (e) { /* private window: the bag lasts this visit */ } };
function renderBag() {
  const n = bag.reduce((s, i) => s + i.qty, 0);
  $$("[data-bag-count]").forEach((el) => (el.textContent = n));
  const list = $("[data-bag-list]");
  if (!list) return;
  list.innerHTML = bag.map((i, k) => `<li class="bag__item"><span>${esc(i.name)}<small>${esc(i.detail)}${i.qty > 1 ? `, ${i.qty} of them` : ""}</small></span><span>${money(i.price * i.qty)}</span><button class="linkbtn" type="button" data-remove="${k}" aria-label="Remove ${esc(i.name)}">remove</button></li>`).join("");
  $("[data-bag-empty]").hidden = bag.length > 0;
  $("[data-bag-total]").textContent = money(bag.reduce((s, i) => s + i.price * i.qty, 0));
}
export function addToBag(item) {
  const same = bag.find((i) => i.key === item.key);
  if (same) same.qty += 1; else bag.push({ ...item, qty: 1 });
  saveBag(); renderBag();
  const pill = $(".bagbtn__n");
  if (pill && M && !reduced) M.animate(pill, { scale: [1.35, 1] }, { duration: 0.28, ease: EASE });
  toast(`${item.name} is in your bag.`);
}
const bagDlg = $("[data-bag]");
if (bagDlg) {
  $("[data-bag-open]").addEventListener("click", () => { renderBag(); bagDlg.showModal(); });
  $("[data-bag-close]").addEventListener("click", () => bagDlg.close());
  bagDlg.addEventListener("click", (e) => {
    if (e.target === bagDlg) bagDlg.close();
    const r = e.target.closest("[data-remove]");
    if (r) { bag.splice(Number(r.dataset.remove), 1); saveBag(); renderBag(); }
  });
}
renderBag();

/* Size choice markup, shared with the scent page. */
export function sizesHTML(s, name) {
  return `<fieldset class="sizes"><legend>Size for ${esc(s.name)}</legend>${Object.keys(s.prices).map((ml) => `<label><input type="radio" name="${name}" value="${ml}"${ml === "50" ? " checked" : ""}><span>${ml} ml</span></label>`).join("")}</fieldset>`;
}

/* Hero: lines rise, the flacon engraves itself, then the bulb is pressed once. */
const atom = $("[data-atomiser]");
let puff = () => {};
if (atom) {
  atom.innerHTML = atomiser();
  const rise = $$("[data-rise]");
  if (reduced || !M) rise.forEach((el) => (el.style.opacity = 1));
  else rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.3, delay: 0.08 + i * 0.07, ease: EASE }));
  $$(".hero .cf").forEach((c) => drawIn(c, { duration: 500, each: 40, start: 100 }));
  drawIn($(".labelcard__rule"), { duration: 600, each: 20, start: 400 });
  drawIn(atom, { duration: 1200, each: 5, start: 300 });

  const notes = $$("[data-note]");
  const mist = $("[data-mist]");
  const bulb = $("[data-bulb]");
  // forty stipple dots wait inside the nozzle
  mist.innerHTML = Array.from({ length: 64 }, () => `<circle cx="133" cy="173" r="${(1 + Math.random() * 2).toFixed(2)}" opacity="0"/>`).join("");
  const dots = $$("circle", mist);
  if (!reduced) notes.forEach((n) => (n.style.opacity = 0.3));
  let busy = false;
  puff = () => {
    if (reduced) { notes.forEach((n) => (n.style.opacity = 1)); return; }
    if (busy) return;
    busy = true;
    const tl = createTimeline({ onComplete: () => (busy = false) });
    tl.add(bulb, { scaleY: [1, 0.84], scaleX: [1, 1.1], duration: 160, ease: "out(3)" })
      .add(bulb, { scaleY: [0.84, 1], scaleX: [1.1, 1], duration: 420, ease: "outElastic(1, .6)" });
    dots.forEach((d, i) => {
      const a = (-150 - Math.random() * 55) * (Math.PI / 180); // a cone up and to the left of the nozzle
      const dist = 60 + Math.random() * 140;
      tl.add(d, {
        translateX: [0, Math.cos(a) * dist], translateY: [0, Math.sin(a) * dist - Math.random() * 40],
        opacity: [{ to: 0.95, duration: 120 }, { to: 0, duration: 900 + Math.random() * 500 }],
        scale: [0.6, 1.6], duration: 1100 + Math.random() * 500, ease: "out(3)",
      }, 120 + i * 7);
    });
    notes.forEach((n, i) => tl.add(n, { opacity: [0.3, 1], translateX: [-6, 0], duration: 260, ease: "out(3)" }, 500 + i * 420));
  };
  bulb.addEventListener("click", puff);
  $("[data-puff]").addEventListener("click", puff);
  setTimeout(puff, reduced ? 0 : 1900);
}

/* I. The shelf. */
const shelf = $("[data-shelf]");
if (shelf) {
  shelf.innerHTML = SCENTS.map((s) => `<article class="scent${s.house ? " scent--house" : ""}" data-scent="${s.id}" data-reveal>
    <div class="scent__bottle">${bottle(s.kind)}</div>
    <div class="scent__tag">
      ${s.house ? `<span class="scent__flag">The house scent</span>` : ""}
      <p class="scent__n">No. ${s.n}</p>
      <h3 class="scent__name">${esc(s.name)}</h3>
      <p class="scent__line">${esc(s.line)}</p>
      <p class="scent__notes">${s.notes.map(esc).join(" &middot; ")}</p>
      ${sizesHTML(s, "size-" + s.id)}
      <div class="scent__buy"><span class="scent__price" data-price>${money(s.prices[50])}</span>
        <button class="btn btn--solid btn--small" type="button" data-add>Add to bag</button></div>
      ${s.house ? `<a class="scent__more" href="scent.html">The formula and how to wear it</a>` : ""}
    </div></article>`).join("");
  $$(".scent", shelf).forEach((el) => {
    const s = SCENTS.find((x) => x.id === el.dataset.scent);
    const ml = () => ($("input:checked", el) || {}).value || "50";
    el.addEventListener("change", () => {
      const p = $("[data-price]", el);
      p.textContent = money(s.prices[ml()]);
      if (M && !reduced) M.animate(p, { opacity: [0.2, 1], y: [-4, 0] }, { duration: 0.22 });
    });
    $("[data-add]", el).addEventListener("click", () => addToBag({ key: `${s.id}-${ml()}`, name: s.name, detail: `Eau de parfum, ${ml()} ml`, price: s.prices[ml()] }));
  });
  // the shelf line sits under the bottles: measure once laid out
  const placeShelf = () => { const b = $(".scent__bottle", shelf); if (b) shelf.style.setProperty("--shelf-y", `${b.offsetTop + b.offsetHeight - 2}px`); };
  placeShelf(); window.addEventListener("resize", placeShelf);
}

/* II. The pyramid. */
const tiersEl = $("[data-tiers]");
if (tiersEl) {
  tiersEl.innerHTML = PYRAMID.map((t, i) => `<li class="tier${i === 0 ? " is-on" : ""}"><span class="tier__roman">${t.roman}</span>
    <p class="tier__tier">${t.tier} notes, ${esc(t.when.toLowerCase())}</p><h3 class="tier__title">${esc(t.title)}</h3><p class="tier__text">${esc(t.text)}</p>
    <div class="tier__art" aria-hidden="true">${botanical(t.art)}</div></li>`).join("");
  const art = $("[data-pyr-art]");
  art.innerHTML = PYRAMID.map((t, i) => `<div class="botan${i === 0 ? " is-on" : ""}">${botanical(t.art)}</div>`).join("");
  $("[data-dial]").innerHTML = dial();
  $$(".tier__art .ln, .tier__art .bead, .tier__art .dots").forEach((l) => (l.style.opacity = 1));
  const botans = $$(".botan", art), tiers = $$(".tier", tiersEl), hand = $(".dial__hand"), when = $("[data-when]");
  const strokes = botans.map((b) => $$(".ln", b).map((l) => { const len = l.getTotalLength ? l.getTotalLength() : 0; l.style.strokeDasharray = `${len} ${len}`; return [l, len]; }));
  const extras = botans.map((b) => $$(".bead, .dots, .etch", b));
  let cur = -1;
  const seen = [0, 0, 0]; // drawn once: a botanical never un-draws when you scroll back up
  const paint = (p) => {
    const seg = Math.min(2, Math.floor(p * 3));
    const local = Math.min(1, Math.max(0, (p * 3 - seg) / 0.6 + (seg === 0 ? 0.35 : 0))); // each botanical is drawn in the first 60% of its third
    strokes.forEach((list, i) => {
      seen[i] = Math.max(seen[i], i < seg ? 1 : i === seg ? local : 0);
      const k = seen[i];
      list.forEach(([l, len]) => (l.style.strokeDashoffset = String(len * (1 - k))));
      extras[i].forEach((e) => (e.style.opacity = String(k > 0.6 ? (k - 0.6) / 0.4 : 0)));
    });
    // the dial: 0h to 12h over the whole pin, a quarter turn per tier
    const hrs = Math.max(0.25, Math.min(12, p * 12));
    if (hand) hand.style.transform = `rotate(${(hrs / 12) * 360}deg)`;
    if (seg !== cur) {
      cur = seg;
      botans.forEach((b, i) => b.classList.toggle("is-on", i === seg));
      tiers.forEach((t, i) => t.classList.toggle("is-on", i === seg));
      when.textContent = PYRAMID[seg].when;
    }
  };
  if (reduced || !M || !M.scroll || !window.matchMedia("(min-width: 900px)").matches) {
    paint(0.999); botans.forEach((b, i) => b.classList.toggle("is-on", i === 0)); tiers.forEach((t) => t.classList.add("is-on"));
    $$(".ln", art).forEach((l) => (l.style.strokeDashoffset = "0"));
    $$(".bead, .dots, .etch", art).forEach((e) => (e.style.opacity = 1));
    when.textContent = "Bergamot first, sandalwood last";
  } else {
    paint(0);
    M.scroll((p) => paint(p), { target: $(".pyramid"), offset: ["start start", "end end"] });
  }
}

/* IV. The discovery case. */
const vialsEl = $("[data-vials]");
if (vialsEl) {
  const picked = [];
  vialsEl.innerHTML = VIALS.map((v) => `<button class="vialbtn" type="button" aria-pressed="false" data-vial="${v.id}" style="--vial:${v.ink}">
    ${vial(v.n)}<span class="vialbtn__name">${esc(v.name)}</span><span class="vialbtn__tick">choose</span></button>`).join("");
  $$(".vialbtn .ln, .vialbtn .etch").forEach((l) => (l.style.opacity = 1));
  const slots = $("[data-slots]");
  slots.innerHTML = [1, 2, 3].map((n) => `<div class="slot"><span class="slot__empty">${["I", "II", "III"][n - 1]}</span></div>`).join("");
  const sum = $("[data-case-sum]"), addBtn = $("[data-case-add]"), msg = $("[data-vial-msg]");
  const draw = (justAdded) => {
    $$(".slot", slots).forEach((slot, i) => {
      const v = VIALS.find((x) => x.id === picked[i]);
      slot.innerHTML = v ? `<div class="slot__in" style="--vial:${v.ink}">${vial(v.n)}<span class="slot__name">${esc(v.name)}</span></div>` : `<span class="slot__empty">${["I", "II", "III"][i]}</span>`;
      $$(".ln, .etch", slot).forEach((l) => (l.style.opacity = 1));
      if (v && v.id === justAdded && M && !reduced) M.animate($(".slot__in", slot), { y: [-140, 0], opacity: [0, 1] }, { type: "spring", stiffness: 260, damping: 22 });
    });
    $$(".vialbtn", vialsEl).forEach((b) => {
      const on = picked.includes(b.dataset.vial);
      b.setAttribute("aria-pressed", String(on));
      $(".vialbtn__tick", b).textContent = on ? "in the case" : picked.length >= 3 ? "case is full" : "choose";
    });
    sum.textContent = picked.length === 3 ? "Ready: " + picked.map((id) => VIALS.find((v) => v.id === id).name).join(", ") : `${picked.length} of 3 chosen`;
    addBtn.disabled = picked.length !== 3;
    msg.textContent = picked.length === 0 ? "None chosen yet." : picked.length < 3 ? `Choose ${3 - picked.length} more.` : "The case is full. Take one out to swap it.";
  };
  vialsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-vial]");
    if (!b) return;
    const id = b.dataset.vial, at = picked.indexOf(id);
    if (at >= 0) { picked.splice(at, 1); draw(); return; }
    if (picked.length >= 3) { msg.textContent = "The case holds three. Take one out first."; if (M && !reduced) M.animate(slots, { x: [0, -6, 6, -3, 0] }, { duration: 0.3 }); return; }
    picked.push(id); draw(id);
  });
  addBtn.addEventListener("click", () => {
    const names = picked.map((id) => VIALS.find((v) => v.id === id).name);
    addToBag({ key: "case-" + picked.slice().sort().join("-"), name: "Discovery case", detail: names.join(", "), price: CASE_PRICE });
  });
  draw();
}

/* V. Ledger. */
const ledgerEl = $("[data-ledger]");
if (ledgerEl) {
  const fmt = (iso) => { const d = new Date(iso + "T12:00:00"); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
  ledgerEl.innerHTML = LEDGER.map((e) => `<li class="entry" data-reveal><p class="entry__date"><time datetime="${e.date}">${fmt(e.date)}</time><small>${esc(e.tag)}</small></p>
    <div><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div></li>`).join("") + `<li class="ledger__foot caption" data-reveal>Sample entries.</li>`;
}

/* VI. Appointment card. */
const appt = $("[data-appt]");
if (appt) {
  $("[data-address]").textContent = `${HOUSE.address.join(", ")}. ${HOUSE.hours}.`;
  const days = [];
  const d = new Date(); d.setHours(12, 0, 0, 0);
  while (days.length < 6) { d.setDate(d.getDate() + 1); if (OPEN_DAYS.includes(d.getDay())) days.push(new Date(d)); }
  const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  const label = (x) => `${DAYS[x.getDay()]} ${x.getDate()} ${MONTHS[x.getMonth()].slice(0, 3)}`;
  $("[data-days]").innerHTML = days.map((x, i) => `<label><input type="radio" name="day" value="${iso(x)}"${i === 0 ? " checked" : ""}><span>${label(x)}</span></label>`).join("");
  const timesEl = $("[data-times]");
  const drawTimes = () => {
    const first = ($("input[name=day]:checked", appt) || {}).value === iso(days[0]);
    const was = ($("input[name=time]:checked", appt) || {}).value;
    timesEl.innerHTML = TIMES.map((t) => { const taken = first && TAKEN.includes(t); return `<label><input type="radio" name="time" value="${t}"${taken ? " disabled" : ""}${was === t && !taken ? " checked" : ""}><span>${t}${taken ? " (taken)" : ""}</span></label>`; }).join("");
  };
  drawTimes();
  $("[data-days]").addEventListener("change", drawTimes);
  const msg = $("[data-appt-msg]"), done = $("[data-appt-done]");
  appt.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(appt);
    const name = String(fd.get("name") || "").trim(), email = String(fd.get("email") || "").trim(), time = fd.get("time");
    const nameIn = $("input[name=name]", appt), emailIn = $("input[name=email]", appt);
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    nameIn.setAttribute("aria-invalid", String(!name)); emailIn.setAttribute("aria-invalid", String(!okEmail));
    if (!time) { msg.textContent = "Choose an hour, please."; $("input[name=time]:not(:disabled)", appt).focus(); return; }
    if (!name) { msg.textContent = "Your name, please, for the book."; nameIn.focus(); return; }
    if (!okEmail) { msg.textContent = "That email address does not look complete."; emailIn.focus(); return; }
    msg.textContent = "";
    const day = days.find((x) => iso(x) === fd.get("day"));
    $("[data-appt-summary]").textContent = `${name}, we have you down for ${DAYS[day.getDay()]} ${day.getDate()} ${MONTHS[day.getMonth()]} at ${time}, at ${HOUSE.address[0]}. A reminder goes to ${email} the day before.`;
    appt.hidden = true; done.hidden = false;
    if (M && !reduced) { M.animate($(".stamp", done), { scale: [1.6, 1], opacity: [0, 1], rotate: [-12, -4] }, { duration: 0.3, ease: EASE }); }
    $("[data-appt-again]", done).focus();
  });
  $("[data-appt-again]").addEventListener("click", () => { appt.hidden = false; done.hidden = true; $("input[name=name]", appt).focus(); });
}
const fa = $("[data-footer-addr]");
if (fa) fa.textContent = `${HOUSE.address.join(", ")}. ${HOUSE.hours}. ${HOUSE.phone} (sample number).`;

/* Scroll-driven motion (Motion): inView reveals each section once, children rising 20px with a 60ms stagger;
   rules and corner pieces draw themselves (anime.js) as they enter. */
function reveal(els) {
  if (reduced || !M) { els.forEach((el) => (el.style.opacity = 1)); return; }
  els.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.4, delay: i * 0.06, ease: EASE }));
}
export function watch(root = document) {
  const groups = new Map();
  $$("[data-reveal]", root).forEach((el) => {
    const host = el.closest("section, main") || document.body;
    if (!groups.has(host)) groups.set(host, []);
    groups.get(host).push(el);
  });
  groups.forEach((els, host) => {
    if (reduced || !M) return reveal(els);
    M.inView(host, () => reveal(els), { amount: 0.12 });
  });
  $$("[data-rule-slot], .cf", root).forEach((el) => {
    if (el.closest(".hero")) return;
    if (reduced || !M) return drawIn(el);
    $$(".ln", el).forEach((l) => (l.style.opacity = 0));
    M.inView(el, () => drawIn(el, { duration: 700, each: 30 }), { amount: 0.5 });
  });
  // shelf bottles draw themselves as the shelf arrives
  $$(".scent__bottle", root).forEach((b, i) => {
    if (reduced || !M) return drawIn(b);
    $$(".ln, .bead, .etch", b).forEach((l) => (l.style.opacity = 0));
    M.inView(b, () => drawIn(b, { duration: 900, each: 14, start: i * 160 }), { amount: 0.4 });
  });
}

/* Scroll-linked behaviours (Motion scroll), one per section, transform only; none under reduced motion. */
export function scrollLinks() {
  if (reduced || !M || !M.scroll) return;
  const through = ["start end", "end start"];
  const wide = window.matchMedia("(min-width: 1000px)").matches;
  const hero = $(".hero");
  if (hero && wide) {
    // the trade card parts as you leave: masthead and label slide outward, the flacon stays
    M.scroll(M.animate($(".hero__mast"), { x: [0, -40], opacity: [1, 0.3] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
    M.scroll(M.animate($(".labelcard"), { x: [0, 40], opacity: [1, 0.3] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
    M.scroll(M.animate($(".hero__bottle"), { y: [0, 40] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
  }
  // shelf: the three bottles rise off the shelf at different speeds as it passes
  if (window.matchMedia("(min-width: 900px)").matches) {
    $$(".scent__bottle").forEach((b, i) => M.scroll(M.animate(b, { y: [24 + i * 10, -(10 + (i === 1 ? 18 : 6))] }, { ease: "linear" }), { target: $(".shelf"), offset: through }));
  }
  // workroom: the plate pushes slowly in
  const plate = $(".plate__frame img");
  if (plate) M.scroll(M.animate(plate, { scale: [1.16, 1], y: ["-3%", "3%"] }, { ease: "linear" }), { target: $(".plate"), offset: through });
  const aside = $(".workroom__aside");
  if (aside) M.scroll(M.animate(aside, { y: [30, -30] }, { ease: "linear" }), { target: $(".workroom__text"), offset: through });
  // case: the box rises to meet the rack
  const box = $(".casebox");
  if (box && wide) M.scroll(M.animate(box, { y: [80, 0] }, { ease: "linear" }), { target: $(".case"), offset: ["start end", "start 25%"] });
  // ledger: the photograph drifts inside its oval
  const ov = $(".oval__mat img");
  if (ov) { ov.style.scale = "1.15"; M.scroll(M.animate(ov, { y: ["-6%", "6%"] }, { ease: "linear" }), { target: $(".ledger"), offset: through }); }
  // visit: the appointment card settles square as it arrives
  const card = $(".apptcard");
  if (card) M.scroll(M.animate(card, { rotate: [-1.2, 0], y: [40, 0] }, { ease: "linear" }), { target: card, offset: ["start end", "start 40%"] });
}

if (document.body.dataset.page === "home") { watch(); scrollLinks(); }
