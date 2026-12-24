/*
  site.js: Hollowmere Hall's behaviour and motion, on top of the HTML and js/content.js.

  One tool per job:
    - anime.js 4.5.0 runs the sequences: the glasshouse engraving drawing itself line by line, the rules and
      corner pieces drawing in, and the invitation being sealed (the card drops into the envelope, the flap
      folds over and the wax seal is pressed: the signature).
    - Motion 14.6.0 (window.Motion) runs UI motion: the hero lines rising, entrances, the toast, and the
      scroll story (scroll): hero depth, photographs drifting in their mats and arch, the invitation stage
      settling, the estimate sliding in, the glasshouse band push, the section heads rising, the visit
      address sliding in, the footer fern unfurling; the dates head lifting away; the 404 fern swaying.
  Transform and opacity only (plus SVG stroke drawing), wall-clock timing. Reduced motion: everything is drawn
  and placed at once, and sealing simply shows the sealed envelope.
*/
import { animate as aAnimate, createTimeline, createDrawable, stagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { VENUE, ROOMS, DAY, SEASONS, DAYS, TARIFF, PER_GUEST, WORDINGS, VIEWINGS } from "./content.js";
import { glasshouse, corner, rule, fern, seal } from "./engraving.js";
import { rise, linked } from "./scroll-motion.js";

const M = window.Motion;
export const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const money = (n) => "£" + n.toLocaleString("en-GB");
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const ORD = (d) => d + (d % 10 === 1 && d !== 11 ? "st" : d % 10 === 2 && d !== 12 ? "nd" : d % 10 === 3 && d !== 13 ? "rd" : "th");
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export function longDate(iso) {
  const d = new Date(iso + "T12:00:00");
  if (isNaN(d)) return "";
  return `${WEEKDAYS[d.getDay()]} the ${ORD(d.getDate())} of ${MONTHS[d.getMonth()]}, ${d.getFullYear()}`;
}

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

/* Ornaments placed in the markup. */
$$(".cf").forEach((el) => { el.innerHTML = corner(); });
$$("[data-rule-slot]").forEach((el) => { el.innerHTML = rule(); });
$$("[data-fern]").forEach((el) => { el.innerHTML = fern(); });

/* Draw a group of strokes in (anime.js line drawing). */
export function drawIn(root, { duration = 900, each = 12, start = 0 } = {}) {
  const lines = $$(".ln", root);
  if (!lines.length) return;
  if (reduced) { lines.forEach((l) => (l.style.opacity = 1)); return; }
  lines.forEach((l) => (l.style.opacity = 1));
  aAnimate(createDrawable(lines), { draw: ["0 0", "0 1"], duration, delay: stagger(each, { start }), ease: "inOut(2)" });
}

/* Scroll-driven motion (Motion): inView reveals each section once, children rising 20px with a 60ms stagger;
   ornaments draw themselves (anime.js) as they enter. */
function reveal(els) {
  if (reduced || !M) { els.forEach((el) => (el.style.opacity = 1)); return; }
  els.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.4, delay: i * 0.06, ease: EASE }));
}
export const watch = (root = document) => {
  const groups = new Map();
  $$("[data-reveal]", root).forEach((el) => {
    const host = el.closest("section, figure.band, main") || document.body;
    if (!groups.has(host)) groups.set(host, []);
    groups.get(host).push(el);
  });
  groups.forEach((els, host) => {
    if (reduced || !M) return reveal(els);
    M.inView(host, () => reveal(els), { amount: 0.15 });
  });
  $$("[data-rule-slot], .cf, [data-fern]", root).forEach((el) => {
    if (el.closest(".hero")) return;
    if (reduced || !M) return drawIn(el);
    $$(".ln", el).forEach((l) => (l.style.opacity = 0));
    M.inView(el, () => drawIn(el, { duration: 700, each: 30 }), { amount: 0.5 });
  });
};

/* Scroll-linked behaviours (Motion scroll), one per section, transform only; none under reduced motion. */
function scrollLinks() {
  if (reduced || !M || !M.scroll) return;
  const through = ["start end", "end start"];
  const hero = $(".hero");
  if (hero) {
    // the announcement lifts away faster than the engraving: a little depth as you leave the hero
    M.scroll(M.animate($(".hero__text"), { y: [0, -90], opacity: [1, 0.2] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
    M.scroll(M.animate($(".hero__art"), { y: [0, -30] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
  }
  // rooms: each photograph drifts inside its oval mat, like looking through a frame
  $$(".mat__oval img").forEach((img) => { img.style.scale = "1.14"; M.scroll(M.animate(img, { y: ["-6%", "6%"] }, { ease: "linear" }), { target: img.closest(".mat"), offset: through }); });
  // the day: the arched photograph rises against the programme
  const arch = $(".day__photo img");
  if (arch) M.scroll(M.animate(arch, { y: [50, -50] }, { ease: "linear" }), { target: $(".day"), offset: through });
  // invitation: the card stage settles into place as the section arrives
  const stage = $(".invite__stage");
  if (stage && window.matchMedia("(min-width: 960px)").matches) M.scroll(M.animate(stage, { y: [60, 0] }, { ease: "linear" }), { target: stage, offset: ["start end", "center center"] });
  // tariff: the estimate card slides in from the side as the table comes into view
  const est = $(".estimate");
  if (est && window.matchMedia("(min-width: 1000px)").matches) M.scroll(M.animate(est, { x: [40, 0] }, { ease: "linear" }), { target: $(".tariff"), offset: ["start end", "start 30%"] });
  // band: a slow push through the glasshouse aisle
  const band = $(".band img");
  if (band) M.scroll(M.animate(band, { scale: [1.18, 1.02], y: ["-4%", "4%"] }, { ease: "linear" }), { target: $(".band"), offset: through });
  // section heads and the visit chapter rise once (nothing else animates them)
  rise(".sec-head, .visit__grid", { children: true, y: 20, stagger: 0.06 });
  // visit: the address card slides in beside the hours
  if (window.matchMedia("(min-width: 960px)").matches) linked(".visit__addr", { x: [40, 0] }, { target: "#visit", offset: ["start end", "center center"] });
  // footer: the fern unfurls upright as the footer arrives
  linked(".footer__fern", { rotate: [-12, 0], y: [20, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  // dates: the page head lifts away as the calendar comes up
  const head = $(".page-head");
  if (head) linked(head, { y: [0, -40] }, { target: head, offset: ["start start", "end start"] });
  // 404: the fern sways as you scroll
  linked(".lost__fern", { rotate: [-8, 6] }, { target: ".lost" });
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

/* Hero: lines rise, then the glasshouse engraves itself. */
const art = $("[data-engraving]");
if (art) {
  art.insertAdjacentHTML("afterbegin", glasshouse());
  const rise = $$("[data-rise]");
  if (reduced || !M) rise.forEach((el) => (el.style.opacity = 1));
  else rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.3, delay: 0.08 + i * 0.07, ease: EASE }));
  drawIn($(".hero__rule"), { duration: 600, each: 20, start: 200 });
  drawIn(art, { duration: 1100, each: 6, start: 350 });
}

/* I. Rooms. */
const roomsEl = $("[data-rooms]");
if (roomsEl) {
  roomsEl.innerHTML = ROOMS.map((r, i) => `<article class="room ${i === 0 ? "room--tall" : "room--wide"}" data-reveal>
    <figure class="mat"><div class="mat__oval"><img src="${r.img}" width="${r.w}" height="${r.h}" alt="${esc(r.alt)}" loading="lazy"></div></figure>
    <div class="room__copy"><p class="room__num">No. ${r.n}</p><h3 class="room__name">${esc(r.name)}</h3><p class="room__note">${esc(r.note)}</p>
    <dl class="caps">${r.caps.map(([k, v]) => `<div><dt>${k}</dt><span class="dots" aria-hidden="true"></span><dd>${v}</dd></div>`).join("")}</dl>
    <p class="caption">Sample capacities and photograph.</p></div></article>`).join("");
}

/* II. The day. */
const dayEl = $("[data-day]");
if (dayEl) dayEl.innerHTML = DAY.map((d) => `<li><span class="programme__t">${d.t}</span><span><span class="programme__what">${esc(d.what)}</span> <span class="programme__where">${esc(d.where)}</span></span></li>`).join("");

/* III. The invitation and its envelope (the signature). */
const form = $("[data-invite-form]");
if (form) {
  const body = $("[data-card-body]"), card = $("[data-card]"), parts = $$(".env"), env = parts[0], sealEl = $("[data-seal]");
  const flap = $(".envelope__flap"), msg = $("[data-invite-msg]"), sealBtn = $("[data-seal-btn]"), unsealBtn = $("[data-unseal]");
  $("[data-room-choices]").innerHTML = ROOMS.map((r, i) => `<label><input type="radio" name="room" value="${r.id}"${i === 0 ? " checked" : ""}><span>${esc(r.name.replace("The ", ""))}</span></label>`).join("");
  $("[data-wording-choices]").innerHTML = WORDINGS.map((w, i) => `<label><input type="radio" name="wording" value="${w.id}"${i === 0 ? " checked" : ""}><span>${w.name}</span></label>`).join("");
  let sealed = false;
  const values = () => {
    const fd = new FormData(form);
    const a = String(fd.get("a") || "").trim(), b = String(fd.get("b") || "").trim();
    const room = ROOMS.find((r) => r.id === fd.get("room")) || ROOMS[0];
    const w = WORDINGS.find((x) => x.id === fd.get("wording")) || WORDINGS[0];
    return { a, b, iso: String(fd.get("date") || ""), room, w };
  };
  const render = () => {
    const v = values();
    const date = longDate(v.iso) || "a date to be chosen";
    const names = { "{a}": v.a || "Your name", "{b}": v.b || "Their name" };
    body.innerHTML = v.w.lines.map((ln) => {
      if (ln === "{a}" || ln === "{b}") return `<p class="inv-name">${esc(names[ln])}</p>`;
      if (ln === "and") return `<p class="inv-and">and</p>`;
      if (ln === "Hollowmere Hall") return `<div class="inv-rule">${rule()}</div><p class="inv-place">Hollowmere Hall</p>`;
      const txt = ln.replace("{date}", date).replace("{room}", v.room.name.replace("The ", "the ")).replace("{a}", names["{a}"]).replace("{b}", names["{b}"]);
      return `<p class="inv-line">${esc(txt)}</p>`;
    }).join("");
    $$(".inv-rule .ln", body).forEach((l) => (l.style.opacity = 1));
  };
  render();
  form.addEventListener("input", () => { if (!sealed) render(); });

  const initials = (s) => (s.match(/[A-Za-z]/) || ["?"])[0].toUpperCase();
  const resetEnvelope = () => {
    sealed = false;
    [card, ...parts, sealEl].forEach((el) => el.removeAttribute("style"));
    sealBtn.hidden = false; unsealBtn.hidden = true; msg.textContent = "";
    $$("input", form).forEach((i) => (i.disabled = false));
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = values();
    const bad = [["a", v.a], ["b", v.b]].filter(([, x]) => !x);
    $$("input[name=a], input[name=b]", form).forEach((i) => i.setAttribute("aria-invalid", String(!i.value.trim())));
    if (bad.length) { msg.textContent = "Both names, please: the seal needs two initials."; $(`input[name=${bad[0][0]}]`, form).focus(); return; }
    sealed = true;
    sealEl.innerHTML = seal(initials(v.a), initials(v.b));
    $$("input", form).forEach((i) => (i.disabled = true));
    sealBtn.hidden = true; unsealBtn.hidden = false;
    const done = () => {
      const when = longDate(v.iso);
      msg.innerHTML = `Sealed. <a href="dates.html${v.iso ? "?date=" + encodeURIComponent(v.iso) : ""}#enquire">Ask whether ${esc(when || "your date")} is free</a>.`;
    };
    const ch = card.offsetHeight, eh = env.offsetHeight, stage = card.parentElement.offsetHeight;
    const scale = Math.min(0.62, (eh * 0.9) / ch);
    const targetTop = stage - eh * 0.97 - (ch * (1 - scale)) * 0; // card scales from its bottom edge
    const dy = (stage * 0.97 - eh * 0.06) - (card.offsetTop + ch);
    const lift = Math.round(stage * 0.22); // the sealed envelope rises to the middle of the stage
    if (reduced) {
      parts.forEach((p) => { p.style.opacity = 1; p.style.transform = `translateY(${-lift}px)`; }); sealEl.style.transform = `translateY(${-lift}px)`; card.style.transform = `translateY(${dy - lift}px) scale(${scale})`;
      flap.style.transform = `translateY(${-lift}px) rotateX(0deg)`; flap.style.zIndex = 4; sealEl.style.opacity = 1; done(); return;
    }
    const tl = createTimeline({ onComplete: done });
    tl.add(flap, { rotateX: [180, 180], duration: 1 })
      .add(parts, { opacity: [0, 1], translateY: [40, 0], duration: 420, ease: "out(3)" }, 0)
      .add(card, { translateY: [0, dy], scale: [1, scale], duration: 820, ease: "inOut(3)" }, "-=120")
      .add(flap, { rotateX: [180, 90], duration: 260, ease: "in(2)", onComplete: () => (flap.style.zIndex = 4) })
      .add(flap, { rotateX: [90, 0], duration: 260, ease: "out(2)" })
      .add(sealEl, { opacity: [0, 1], scale: [1.7, 1], rotate: [-14, 0], duration: 360, ease: "out(4)" }, "+=60")
      .add([...parts, sealEl], { translateY: [0, -lift], duration: 600, ease: "inOut(3)" }, "+=120")
      .add(card, { translateY: [dy, dy - lift], duration: 600, ease: "inOut(3)" }, "<<");
    void targetTop;
  });
  unsealBtn.addEventListener("click", () => { resetEnvelope(); render(); $("input[name=a]", form).focus(); });
}

/* IV. Tariff table and estimate. */
const table = $("[data-tariff]");
if (table) {
  let season = "summer", day = "saturday";
  const guestsIn = $("[data-guests]");
  table.insertAdjacentHTML("beforeend", `<thead><tr><th scope="col"><span class="visually-hidden">Day</span></th>${SEASONS.map((s) => `<th scope="col">${s.name}<small>${s.months}</small></th>`).join("")}</tr></thead>
    <tbody>${DAYS.map((d) => `<tr><th scope="row">${d.name}</th>${SEASONS.map((s) => `<td><button type="button" data-s="${s.id}" data-d="${d.id}" aria-pressed="false" aria-label="${s.name}, ${d.name}: ${money(TARIFF[s.id][d.id])}">${money(TARIFF[s.id][d.id])}</button></td>`).join("")}</tr>`).join("")}</tbody>`);
  const update = () => {
    $$("button[data-s]", table).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.s === season && b.dataset.d === day)));
    const g = Number(guestsIn.value), hire = TARIFF[season][day], food = g * PER_GUEST;
    $("[data-guests-out]").textContent = g; $("[data-est-guests]").textContent = g;
    $("[data-est-when]").textContent = `${DAYS.find((d) => d.id === day).name}, ${SEASONS.find((s) => s.id === season).name.toLowerCase()}`;
    $("[data-est-hire]").textContent = money(hire);
    $("[data-est-food]").textContent = money(food);
    $("[data-est-total]").textContent = money(hire + food);
  };
  table.addEventListener("click", (e) => { const b = e.target.closest("button[data-s]"); if (b) { season = b.dataset.s; day = b.dataset.d; update(); } });
  guestsIn.addEventListener("input", update);
  update();
}

/* VI. Visit. */
const vEl = $("[data-viewings]");
if (vEl) vEl.innerHTML = VIEWINGS.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
const addr = $("[data-address]");
if (addr) {
  addr.innerHTML = VENUE.address.map(esc).join("<br>");
  const em = $("[data-email]"); em.href = "mailto:" + VENUE.email; em.textContent = VENUE.email;
  $("[data-phone]").textContent = VENUE.phone + " (sample number)";
}

watch();
scrollLinks();
