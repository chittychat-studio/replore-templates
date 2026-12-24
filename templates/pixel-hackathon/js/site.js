/*
  site.js: Shipyard 48's behaviour and motion, on top of index.html and js/content.js.

  One tool per job:
    - anime.js 4.5.0 runs the stepped sequences: the title blocks dropping in, the 48-hour clock ticking hour by
      hour to the row you reach (the signature), the console screen booting when a cartridge goes in, and the
      crew ticket printing line by line.
    - Motion 14.6.0 (window.Motion) runs UI motion: entrances (inView, once), the inventory slot press and the
      toast, and scroll: the hero harbour's sky runs on towards dusk (night towards dawn in the dark theme) as
      the hero leaves; then one move per stage in whole 4px steps: the fact boxes rise, the cartridges slide
      toward the console, the inventory slots rise into the bag, the crew form slides up, the questions settle,
      the footer crane rolls in. Schedule: the page head lifts away. 404: the empty berth lifts away.
    - js/harbour.js draws the pixel harbour on canvas at 10 frames a second.
  Transform and opacity only, wall-clock timing. Reduced motion: still harbour, no drops, the clock jumps.
*/
import { animate as aAnimate, stagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { EVENT, SCHEDULE, TRACKS, KIT, FAQ } from "./content.js";
import { sprite } from "./pixels.js";
import { createHarbour } from "./harbour.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const pad = (n) => String(n).padStart(2, "0");
const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";

/* Shared helpers for the schedule page. */
export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export function clockAt(h) {
  const d = new Date(new Date(EVENT.start).getTime() + h * 3600 * 1000);
  return { day: DAYS[d.getDay()], time: pad(d.getHours()) + ":" + pad(d.getMinutes()), hourOfDay: d.getHours() + d.getMinutes() / 60 };
}
export const KIND = { meal: "Meal", talk: "Talk", deadline: "Deadline", hack: "Hack" };

initThemeToggle($("[data-theme-toggle]"));

/* Header and menu. */
const mast = $("#masthead");
const onScroll = () => mast && mast.classList.toggle("is-solid", window.scrollY > 24);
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

/* Sprites placed in the markup. */
$$("[data-sprite]").forEach((el) => { el.innerHTML = sprite(el.dataset.sprite); });

/* Entrances (Motion). */
function show(el, delay = 0) {
  if (reduced || !M) { el.style.opacity = 1; return; }
  M.animate(el, { opacity: [0, 1], y: [16, 0] }, { duration: 0.28, delay, ease: EASE });
}
const io = new IntersectionObserver((entries) => {
  let i = 0;
  entries.forEach((e) => { if (e.isIntersecting) { show(e.target, (i++) * 0.05); io.unobserve(e.target); } });
}, { rootMargin: "0px 0px -8% 0px" });
// Motion inView decides when; blocks that arrive in the same frame stagger 50ms, like before.
let batch = 0, batchRaf = 0;
const queue = (el) => {
  show(el, (batch++) * 0.05);
  if (!batchRaf) batchRaf = requestAnimationFrame(() => { batch = 0; batchRaf = 0; });
};
export const watch = (root = document) => $$("[data-reveal]", root).forEach((el) => {
  if (M && M.inView) M.inView(el, () => { queue(el); }, { margin: "0px 0px -8% 0px" });
  else io.observe(el);
});

/* Scroll (Motion scroll): one move per stage in whole 4px steps. place(p) gives a transform for progress 0..1.
   Never on a [data-reveal] block, a cartridge button, the boat or the sticky clock: parents and children only.
   Reduced motion or no Motion: nothing is set, everything sits in its CSS place. */
const snap = (v, s = 4) => Math.round(v / s) * s;
function pixelScroll(sel, place, { target, offset = ["start end", "start 35%"] } = {}) {
  const el = $(sel);
  if (reduced || !M || !M.scroll || !el) return;
  M.scroll((p) => { el.style.transform = place(p); }, { target: (target && $(target)) || el, offset });
}

/* Toast. */
const toastEl = $("[data-toast]");
let toastTimer = 0;
export function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  clearTimeout(toastTimer);
  if (reduced || !M) toastEl.style.opacity = 1; else M.animate(toastEl, { opacity: [0, 1], y: [10, 0] }, { duration: 0.2, ease: EASE });
  toastTimer = setTimeout(() => { if (reduced || !M) toastEl.style.opacity = 0; else M.animate(toastEl, { opacity: 0 }, { duration: 0.2 }); }, 2600);
}

/* Hero: the harbour, the title drop and the countdown. ------------------------------------------------- */
const heroCanvas = $('[data-harbour="hero"]');
if (heroCanvas) {
  const heroHour = () => (isDark() ? 23 : 14);
  const harbour = createHarbour(heroCanvas, { hour: heroHour(), celestial: { x: 0.93, y: 16 }, flatSky: true, clearLeft: window.innerWidth > 900 ? 0.66 : 0 });
  // scroll: the sky runs on as the hero leaves (day towards dusk, night towards dawn)
  let heroP = 0;
  const skyHour = () => (heroHour() + heroP * (isDark() ? 6 : 4)) % 24;
  new MutationObserver(() => harbour.setHour(skyHour())).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (!reduced && M && M.scroll) M.scroll((p) => { heroP = p; harbour.setHour(skyHour()); }, { target: $(".hero"), offset: ["start start", "end start"] });
  if (!reduced) {
    aAnimate("[data-drop]", { translateY: ["-110%", "0%"], opacity: [0, 1], duration: 560, delay: stagger(220, { start: 120 }), ease: "steps(7)" });
  }
}

const cd = $("[data-countdown]");
if (cd) {
  const target = new Date(EVENT.start).getTime();
  const cells = { d: $('[data-cd="d"]', cd), h: $('[data-cd="h"]', cd), m: $('[data-cd="m"]', cd), s: $('[data-cd="s"]', cd) };
  const label = $(".countdown__label", cd);
  const tick = () => {
    let ms = target - Date.now();
    if (ms <= 0) {
      const end = target + EVENT.hours * 3600 * 1000;
      label.textContent = Date.now() < end ? "Live now: hacking until Sunday 18:00" : "That was Shipyard 48. See you next spring.";
      ms = Math.max(0, end - Date.now());
    }
    const s = Math.floor(ms / 1000);
    cells.d.textContent = pad(Math.floor(s / 86400));
    cells.h.textContent = pad(Math.floor((s % 86400) / 3600));
    cells.m.textContent = pad(Math.floor((s % 3600) / 60));
    cells.s.textContent = pad(s % 60);
  };
  tick();
  setInterval(tick, 1000);
}

/* Stage 02: the 48-hour clock (the signature). ---------------------------------------------------------- */
const tl = $("[data-timeline]");
if (tl) {
  tl.innerHTML = SCHEDULE.map((ev, i) => {
    const c = clockAt(ev.h);
    return `<li class="tl" data-i="${i}"><button type="button" aria-label="${c.day} ${c.time}, ${esc(ev.title)}">
      <span class="tl__time">${c.day}<br>${c.time}</span>
      <span class="tl__title">${esc(ev.title)}<span class="tl__kind tl__kind--${ev.kind}">${KIND[ev.kind]}</span></span>
      <span class="tl__where">${esc(ev.where)}</span></button></li>`;
  }).join("");
  const bar = $("[data-clock-bar]");
  bar.innerHTML = Array.from({ length: EVENT.hours }, (_, h) => {
    const hd = clockAt(h).hourOfDay;
    return `<i class="${hd >= 19 || hd < 7 ? "night" : ""}"></i>`;
  }).join("");
  const segs = $$("i", bar);
  const timeEl = $("[data-clock-time]"), hourEl = $("[data-clock-hour]"), nowEl = $("[data-clock-now]");
  const clock = createHarbour($('[data-harbour="clock"]'), { hour: 18, scale: (w) => (w >= 520 ? 4 : 3) });
  const cur = { h: 0 };
  let anim = null, active = -1;

  const paint = (h) => {
    const c = clockAt(h);
    timeEl.textContent = `${c.day} ${c.time}`;
    hourEl.textContent = `Hour ${pad(Math.min(48, Math.floor(h)))} of 48`;
    clock.setHour(c.hourOfDay);
    segs.forEach((s, k) => s.classList.toggle("on", k < Math.floor(h)));
  };
  const goTo = (i) => {
    if (i === active) return;
    active = i;
    $$(".tl", tl).forEach((li, k) => li.classList.toggle("is-on", k === i));
    nowEl.textContent = SCHEDULE[i].title;
    const target = SCHEDULE[i].h;
    if (anim) anim.pause();
    if (reduced) { cur.h = target; paint(target); return; }
    const span = Math.abs(target - cur.h);
    // one step per hour: the clock ticks like a game clock rather than gliding
    anim = aAnimate(cur, { h: target, duration: Math.min(1400, 120 + span * 70), ease: `steps(${Math.max(1, Math.round(span))})`, onUpdate: () => paint(cur.h) });
  };
  goTo(0);
  paint(0);
  tl.addEventListener("click", (e) => { const li = e.target.closest(".tl"); if (li) goTo(Number(li.dataset.i)); });
  const tio = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) goTo(Number(e.target.dataset.i)); });
  }, { rootMargin: "-48% 0px -48% 0px" });
  $$(".tl", tl).forEach((li) => tio.observe(li));
}

/* Stage 03: cartridges and the console screen. ------------------------------------------------------- */
const carts = $("[data-carts]"), screen = $("[data-screen]");
if (carts && screen) {
  carts.innerHTML = TRACKS.map((t) => `<li class="cart" style="--c:${t.color}" data-id="${t.id}">
    <button type="button" aria-pressed="false" aria-label="Track ${t.n}, ${esc(t.name)}">
      <span class="cart__label">${sprite(t.sprite)}<span><span class="cart__n">Track ${t.n}</span><span class="cart__name">${esc(t.name)}</span></span></span>
      <span class="cart__grip" aria-hidden="true"><i></i><i></i><i></i></span>
    </button></li>`).join("");
  const insert = (id, first = false) => {
    const t = TRACKS.find((x) => x.id === id);
    $$(".cart", carts).forEach((li) => { const on = li.dataset.id === id; li.classList.toggle("is-in", on); $("button", li).setAttribute("aria-pressed", String(on)); });
    screen.style.setProperty("--screen", t.color);
    screen.innerHTML = `<p class="screen__n">Track ${t.n} of 04 / inserted</p>
      <h3 class="screen__name">${esc(t.name)}</h3>${sprite(t.sprite, { cls: "screen__sprite sprite" })}
      <p class="screen__challenge">${esc(t.challenge)}</p>
      <p class="screen__detail">${esc(t.detail)}</p>
      <p class="screen__prize">${esc(t.prize)}</p><span class="scan" aria-hidden="true"></span>`;
    const scan = $(".scan", screen);
    if (reduced || first) { scan.remove(); return; }
    aAnimate(scan, { scaleY: [1, 0], duration: 420, ease: "steps(8)", onComplete: () => scan.remove() });
    aAnimate($$(".screen__name, .screen__challenge, .screen__detail, .screen__prize", screen), { opacity: [0, 1], duration: 160, delay: stagger(90, { start: 300 }), ease: "steps(2)" });
  };
  insert(TRACKS[0].id, true);
  carts.addEventListener("click", (e) => { const li = e.target.closest(".cart"); if (li) insert(li.dataset.id); });
}

/* Stage 04: the inventory. -------------------------------------------------------------------------- */
const slots = $("[data-slots]");
if (slots) {
  const KEY = "shipyard48-kit";
  let packed = new Set();
  try { packed = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch (e) { /* storage blocked: start empty */ }
  const info = $("[data-iteminfo]"), count = $("[data-packed]");
  let sel = KIT[0].id;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...packed])); } catch (e) { /* fine without */ } };
  const render = () => {
    slots.innerHTML = KIT.map((k) => `<li class="slot${packed.has(k.id) ? " is-packed" : ""}"><button type="button" data-k="${k.id}" aria-pressed="${k.id === sel}" aria-label="${esc(k.name)}${packed.has(k.id) ? ", packed" : ""}">${sprite(k.sprite)}</button></li>`).join("");
    const k = KIT.find((x) => x.id === sel);
    const isP = packed.has(k.id);
    info.innerHTML = `<h3>${esc(k.name)}</h3><p>${esc(k.note)}</p><button class="btn btn--small ${isP ? "btn--cream" : "btn--sun"}" type="button" data-pack>${isP ? "Unpack" : "Pack it"}</button>`;
    count.textContent = `${packed.size} / ${KIT.length} packed`;
  };
  render();
  slots.addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]");
    if (!b) return;
    sel = b.dataset.k;
    render();
    const nb = $(`[data-k="${sel}"]`, slots);
    nb.focus();
    if (!reduced && M) M.animate(nb, { scale: [0.9, 1] }, { duration: 0.18, ease: EASE });
  });
  info.addEventListener("click", (e) => {
    if (!e.target.closest("[data-pack]")) return;
    packed.has(sel) ? packed.delete(sel) : packed.add(sel);
    save(); render();
    if (packed.size === KIT.length) toast("Bag packed. See you on the quay.");
  });
}

/* Stage 05: the crew form. ------------------------------------------------------------------------- */
const form = $("[data-form]");
if (form) {
  const players = $("[data-players]"), pick = $("[data-trackpick]"), ticket = $("[data-ticket]"), status = $("[data-status]");
  pick.innerHTML = TRACKS.map((t, i) => `<label><input type="radio" name="track" value="${t.id}"${i === 0 ? " checked" : ""}><span><i style="--c:${t.color}"></i>${esc(t.name)}</span></label>`).join("")
    + `<label><input type="radio" name="track" value="any"><span>Not sure yet</span></label>`;
  const keep = {};
  const drawPlayers = () => {
    $$("input", players).forEach((inp) => { keep[inp.name] = inp.value; });
    const n = Number(new FormData(form).get("size") || 2);
    players.innerHTML = Array.from({ length: n }, (_, i) => `<div class="player">
      <span class="player__n" aria-hidden="true">P${i + 1}</span>
      <input type="text" name="name${i}" placeholder="Player ${i + 1} name" aria-label="Player ${i + 1} name" autocomplete="${i ? "off" : "name"}" value="${esc(keep["name" + i] || "")}">
      <input type="email" name="mail${i}" placeholder="Email" aria-label="Player ${i + 1} email" autocomplete="${i ? "off" : "email"}" value="${esc(keep["mail" + i] || "")}">
      <p class="err" data-err="p${i}" hidden></p></div>`).join("");
  };
  drawPlayers();
  $("[data-size]").addEventListener("change", drawPlayers);
  const setErr = (key, msg, inputs = []) => {
    const el = $(`[data-err="${key}"]`, form);
    if (el) { el.hidden = !msg; if (msg) el.textContent = msg; }
    inputs.forEach((i) => i && i.setAttribute("aria-invalid", msg ? "true" : "false"));
    return !!msg;
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    let bad = false, first = null;
    const teamIn = $("#team");
    if (setErr("team", fd.get("team").trim() ? "" : "Give your team a name, even a silly one.", [teamIn])) { bad = true; first = first || teamIn; }
    const n = Number(fd.get("size") || 2);
    for (let i = 0; i < n; i++) {
      const ni = $(`[name="name${i}"]`, form), mi = $(`[name="mail${i}"]`, form);
      const nm = ni.value.trim(), ml = mi.value.trim();
      let msg = "";
      if (!nm) msg = `Player ${i + 1} needs a name.`;
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ml)) msg = `Player ${i + 1} needs an email we can write to.`;
      setErr("p" + i, msg, msg.includes("name") ? [ni] : msg ? [mi] : [ni, mi]);
      if (msg) { bad = true; first = first || (msg.includes("name") ? ni : mi); }
    }
    if (setErr("code", fd.get("code") ? "" : "Tick the code of conduct to sign on.")) bad = true;
    if (bad) { status.textContent = "Check the red fields."; (first || $('[name="code"]', form)).focus(); return; }
    status.textContent = "";
    const track = TRACKS.find((t) => t.id === fd.get("track"));
    const names = Array.from({ length: n }, (_, i) => fd.get("name" + i).trim());
    ticket.innerHTML = `<p class="mono">Crew ticket / sample</p><h3>Crew saved</h3>
      <dl><dt>Team</dt><dd>${esc(fd.get("team").trim())}</dd><dt>Crew</dt><dd>${names.map(esc).join(", ")}</dd>
      <dt>Track</dt><dd>${track ? esc(track.name) : "Not sure yet"}</dd><dt>Doors</dt><dd>Fri 12 March 2027, 18:00, Shed 4</dd></dl>
      <p>This is a sample: nothing was sent. On the real site, a confirmation email goes to every player.</p>
      <button class="btn btn--cream btn--small" type="button" data-again>Edit the form</button>`;
    form.hidden = true; ticket.hidden = false; ticket.focus();
    if (!reduced) aAnimate($$(":scope > *", ticket), { opacity: [0, 1], translateY: [8, 0], duration: 200, delay: stagger(110), ease: "steps(3)" });
  });
  ticket.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { ticket.hidden = true; form.hidden = false; $("#team").focus(); } });
}

/* Stage 06: questions. */
const faq = $("[data-faq]");
if (faq) faq.innerHTML = FAQ.map((f) => `<details class="qa" data-reveal><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");

watch();
pixelScroll(".facts", (p) => `translateY(${snap((1 - p) * 48)}px)`, { target: "#brief" });
pixelScroll("[data-carts]", (p) => `translateX(${snap((1 - p) * 48)}px)`, { target: "#tracks" });
pixelScroll("[data-slots]", (p) => `translateY(${snap((1 - p) * 32)}px)`, { target: "#kit" });
pixelScroll("[data-form]", (p) => `translateY(${snap((1 - p) * 40)}px)`, { target: "#register" });
pixelScroll("[data-faq]", (p) => `translateY(${snap((1 - p) * 24)}px)`, { target: "#faq" });
pixelScroll(".footer__name", (p) => `translateX(${snap((1 - p) * -64)}px)`, { target: ".footer", offset: ["start end", "end end"] });
pixelScroll(".page-head .shell", (p) => `translateY(${snap(p * -40)}px)`, { target: ".page-head", offset: ["start start", "end start"] });
pixelScroll(".lost__inner h1", (p) => `translateY(${snap(p * -40)}px)`, { target: ".lost", offset: ["start start", "end start"] });
