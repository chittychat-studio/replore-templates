/*
  site.js: Signal Candy's behaviour and motion, on top of the content in index.html and js/content.js.

  One tool per job:
    - anime.js 4.5.0 runs the strap: it sways from its lug like a real charm, and in the studio every bead
      you thread on makes it swing again, harder as it gets heavier (the signature).
    - Motion 14.6.0 (window.Motion) runs UI motion: the phone's float, the drifting bubbles, the ticker,
      entrances (inView), the jelly colour change, the toast, and the scroll story (scroll,
      js/scroll-motion.js): the phone stage lifts as the hero leaves, the studio phone tilts upright, the
      best-seller charms swing as they pass, the bead strip slides in, the sea-glass photo opens to size,
      the info bar slides along, the pool photo drifts behind the sign-up, the footer mark slides in;
      the shop head lifts away; the 404 phone lifts.
  Transform and opacity only, wall-clock timing. Reduced motion: the strap hangs still, nothing floats.
*/
import { animate as aAnimate } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { CASES, BEADS, STRAP, CASE_PRICE, PRODUCTS, CURRENCY } from "./content.js";
import { phoneBack, strap, bead, productArt } from "./beads.js";
import { rise, linked } from "./scroll-motion.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const money = (n) => CURRENCY + (Number.isInteger(n) ? n : n.toFixed(2));
const beadById = (id) => BEADS.find((b) => b.id === id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

initThemeToggle($("[data-theme-toggle]"));

/* Header and menu. --------------------------------------------------------------------------------------- */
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

/* Entrances (Motion). ------------------------------------------------------------------------------------- */
function show(el, delay = 0) {
  el.style.animation = "none";
  if (reduced || !M) { el.style.opacity = 1; return; }
  M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.45, delay, ease: EASE });
}
// Each [data-reveal] shows once when Motion's inView sees it; without Motion or with reduced motion it just shows.
const watch = (root = document) => $$("[data-reveal]", root).forEach((el) => {
  if (reduced || !M || !M.inView) return show(el);
  M.inView(el, () => { show(el); }, { margin: "0px 0px -8% 0px" });
});
watch();
$$("[data-rise]").forEach((el, i) => show(el, 0.08 + i * 0.07));

/* Bag (sample): a count shared by every page in this tab. ----------------------------------------------- */
const bag = { items: [] };
try { bag.items = JSON.parse(sessionStorage.getItem("signal-bag") || "[]"); } catch (e) { bag.items = []; }
const toastEl = $("[data-toast]");
let toastT;
function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg; toastEl.classList.add("is-on");
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), 2600);
}
const bagListeners = [];
function paintBag() { $$("[data-bag-count]").forEach((c) => (c.textContent = bag.items.length)); bagListeners.forEach((f) => f()); }
function saveBag() { try { sessionStorage.setItem("signal-bag", JSON.stringify(bag.items)); } catch (e) { /* storage off */ } paintBag(); }
function addToBag(item) { bag.items.push(item); saveBag(); toast(`${item.name} is in your bag (sample checkout)`); }
paintBag();

/* The phone with its strap. ------------------------------------------------------------------------------- */
function drawPhone(svg, tone, beads, { buddy = null, scale = 1.45 } = {}) {
  const s = strap(beads);
  const back = buddy ? `<g transform="translate(150 70) rotate(13 180 300) scale(.82)" opacity=".95">${phoneBack(buddy)}</g>` : "";
  svg.innerHTML = `${back}<g class="float"><g transform="rotate(-6 180 320)">${phoneBack(tone)}<g transform="translate(64 586) scale(${scale})"><g class="swing" style="transform-origin:0 0">${s.svg}</g></g></g></g>`;
  return $(".swing", svg);
}
function swing(g, beadsCount, push = 1) {
  if (reduced || !g) return null;
  const amp = (8 + beadsCount * 0.9) * push;
  return aAnimate(g, { rotate: [amp, -amp * 0.7, amp * 0.45, -amp * 0.25, amp * 0.1, 0], duration: 2200 + beadsCount * 90, ease: "outSine" });
}
function idleSway(g) {
  if (reduced || !g) return null;
  return aAnimate(g, { rotate: [-3.5, 3.5], duration: 2600, ease: "inOutSine", alternate: true, loop: true });
}

const heroSvg = $('[data-phone="hero"]');
if (heroSvg) {
  const g = drawPhone(heroSvg, CASES[0], STRAP.start.map(beadById), { buddy: CASES[1] });
  const intro = swing(g, STRAP.start.length, 1.3);
  if (intro) intro.then(() => idleSway(g));
  if (!reduced && M) M.animate($(".float", heroSvg), { y: [0, -14, 0] }, { duration: 6, repeat: Infinity, ease: "easeInOut" });
}
const lostSvg = $('[data-phone="lost"]');
if (lostSvg) {
  const g = drawPhone(lostSvg, CASES[5], ["round-aqua", "pearl", "round-aqua"].map(beadById));
  idleSway(g);
}

/* Bubbles and ticker (Motion). ---------------------------------------------------------------------------- */
if (!reduced && M) {
  $$("[data-bubbles] span").forEach((b, i) => M.animate(b, { y: [0, -30 - (i % 3) * 14, 0], x: [0, i % 2 ? 10 : -10, 0] }, { duration: 7 + i * 1.3, repeat: Infinity, ease: "easeInOut", delay: -i }));
  const track = $("[data-ticker]");
  if (track) {
    const anim = M.animate(track, { x: ["0%", "-50%"] }, { duration: 26, repeat: Infinity, ease: "linear" });
    new IntersectionObserver(([e]) => (e.isIntersecting ? anim.play() : anim.pause())).observe(track);
  }
}

/* 01 The strap studio (signature). ------------------------------------------------------------------------ */
const studioSvg = $('[data-phone="studio"]');
if (studioSvg) {
  const state = { tone: CASES[0], beads: ["round-aqua", "cube-s", "cube-k", "cube-y", "round-aqua"].map(beadById) };
  const orbs = $("[data-orbs]"), tray = $("[data-tray]"), countEl = $("[data-bead-count]"), msg = $("[data-studio-msg]");
  orbs.insertAdjacentHTML("beforeend", CASES.map((c, i) => `<label class="orb" style="--c:${c.fill}" title="${c.name}"><input type="radio" name="jelly" value="${c.id}" ${i === 0 ? "checked" : ""} aria-label="${c.name}"></label>`).join(""));
  tray.innerHTML = BEADS.map((b) => `<button class="bead-btn" type="button" data-bead="${b.id}" aria-label="Add ${b.name}, ${money(b.price)}"><svg viewBox="-17 -17 34 34" aria-hidden="true">${bead(b)}</svg><span>${b.name}</span></button>`).join("");
  let g = null, sway = null;
  const paint = (kick = 0) => {
    if (sway) sway.pause();
    g = drawPhone(studioSvg, state.tone, state.beads);
    const n = state.beads.length;
    countEl.textContent = `${n} / ${STRAP.maxBeads} beads`;
    $$("[data-bead]", tray).forEach((b) => (b.disabled = n >= STRAP.maxBeads));
    const strapPrice = STRAP.cord + state.beads.reduce((s, b) => s + b.price, 0);
    $("[data-p-case]").textContent = money(CASE_PRICE);
    $("[data-p-strap]").textContent = money(strapPrice);
    $("[data-p-total]").textContent = money(CASE_PRICE + strapPrice);
    $("[data-case-name]").textContent = state.tone.name;
    if (kick) { sway = swing(g, n, kick); if (sway) sway.then(() => { sway = idleSway(g); }); }
    else sway = idleSway(g);
  };
  paint();
  tray.addEventListener("click", (e) => {
    const b = e.target.closest("[data-bead]");
    if (!b || state.beads.length >= STRAP.maxBeads) return;
    state.beads.push(beadById(b.dataset.bead));
    msg.textContent = state.beads.length === STRAP.maxBeads ? "Twelve beads: that is a full strap." : "";
    paint(1);
    if (!reduced && M) { const last = $$(".bead", studioSvg).at(-1); if (last) M.animate(last, { opacity: [0, 1] }, { duration: 0.25 }); }
  });
  $("[data-undo]").addEventListener("click", () => { if (state.beads.pop()) { msg.textContent = ""; paint(0.6); } });
  $("[data-clear]").addEventListener("click", () => { state.beads = []; msg.textContent = "Empty cord. Tap a bead to start."; paint(0.4); });
  orbs.addEventListener("change", (e) => {
    state.tone = CASES.find((c) => c.id === e.target.value);
    paint();
    if (!reduced && M) M.animate($("[data-case]", studioSvg), { opacity: [0.2, 1], scale: [0.98, 1] }, { duration: 0.3, ease: EASE });
  });
  $("[data-add-build]").addEventListener("click", () => {
    const total = CASE_PRICE + STRAP.cord + state.beads.reduce((s, b) => s + b.price, 0);
    addToBag({ name: `${state.tone.name} jelly with a ${state.beads.length}-bead strap`, price: total });
  });
}

/* Product tiles (best sellers on the home page, every product on the shop page). ------------------------- */
function tile(p) {
  const t = CASES.find((c) => c.id === p.tone) || CASES[0];
  return `<li class="product" data-reveal data-type="${p.type}" style="--c:${t.fill}">
    <p class="window__bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="mono">${p.type.toLowerCase()}</span></p>
    <div class="product__art"><svg viewBox="0 0 200 200" role="img" aria-label="${p.name}">${productArt(p, CASES, BEADS)}</svg></div>
    <div class="product__body"><h3>${p.name}</h3><p>${p.note}</p>
      <div class="product__row"><span class="price">${money(p.price)}</span><button class="gloss gloss--silver gloss--small" type="button" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add</button></div></div>
  </li>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const p = PRODUCTS.find((x) => x.id === b.dataset.add);
  addToBag({ name: p.name, price: p.price });
  if (!reduced && M) M.animate(b, { scale: [0.92, 1] }, { duration: 0.25, ease: EASE });
});
const best = $("[data-best]");
if (best) { best.classList.add("products--best"); best.innerHTML = PRODUCTS.filter((p) => p.best).map(tile).join(""); watch(best); }

/* 03 Bead library. ----------------------------------------------------------------------------------------- */
const lib = $("[data-library]");
if (lib) {
  lib.innerHTML = BEADS.map((b) => `<li class="libbead" data-reveal><svg viewBox="-17 -17 34 34" aria-hidden="true">${bead(b)}</svg><b>${b.name}</b><span class="mono">${money(b.price)} each</span></li>`).join("");
  watch(lib);
}

/* Shop page: filter, sort and the bag box. ------------------------------------------------------------------ */
const grid = $("[data-shop]");
if (grid) {
  let type = "All", sort = "featured";
  const render = () => {
    let list = PRODUCTS.filter((p) => type === "All" || p.type === type);
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    grid.innerHTML = list.map(tile).join("");
    $$(".product", grid).forEach((el, i) => { el.style.animation = "none"; el.style.opacity = 1; if (!reduced && M) M.animate(el, { opacity: [0, 1], y: [10, 0] }, { duration: 0.28, delay: i * 0.03, ease: EASE }); });
    $("[data-shop-count]").textContent = `${list.length} ${list.length === 1 ? "thing" : "things"}`;
  };
  $("[data-types]").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    type = b.dataset.type;
    $$("[data-types] button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render();
  });
  $("[data-sort]").addEventListener("change", (e) => { sort = e.target.value; render(); });
  render();
  const listEl = $("[data-bag-list]"), emptyEl = $("[data-bag-empty]"), totalEl = $("[data-bag-total]");
  const paintBox = () => {
    listEl.innerHTML = bag.items.map((it, i) => `<li><span>${esc(it.name)}</span><span class="mono">${money(Number(it.price) || 0)} <button type="button" data-remove="${i}" aria-label="Remove ${esc(it.name)}">Remove</button></span></li>`).join("");
    emptyEl.hidden = bag.items.length > 0;
    totalEl.textContent = money(bag.items.reduce((s, it) => s + it.price, 0));
  };
  bagListeners.push(paintBox);
  paintBox();
  listEl.addEventListener("click", (e) => { const r = e.target.closest("[data-remove]"); if (r) { bag.items.splice(Number(r.dataset.remove), 1); saveBag(); } });
  $("[data-checkout]").addEventListener("click", () => toast(bag.items.length ? "This is a sample shop: connect your own checkout here." : "Your bag is empty."));
}

/* Newsletter. ------------------------------------------------------------------------------------------------- */
const join = $("[data-join]");
if (join) {
  const input = $("input", join), msg = $("[data-join-msg]");
  join.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value.trim() || !input.checkValidity()) { input.setAttribute("aria-invalid", "true"); msg.textContent = "Check the email address and try again."; input.focus(); return; }
    input.removeAttribute("aria-invalid");
    msg.textContent = "You are on the list. (Sample form, nothing was sent.)";
    join.reset();
  });
}

/* Scroll story (Motion scroll). One behaviour per section, never on an element anime.js, the entrances,
   the float, the bubbles, the ticker or a CSS transform already moves. */
function scrollStory() {
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  const arrive = (t) => ({ target: t, offset: ["start end", "center center"] });
  rise(".info__bar, .join__inner", { children: true, y: 20, stagger: 0.07 });
  if ($(".hero")) linked(".hero__stage", { y: [0, -60] }, leave(".hero"));
  linked(".phone-svg--studio", { rotate: [-5, 0], y: [40, 0] }, arrive("#studio"));
  linked(".products--best .product__art svg", { rotate: [-8, 6] }, { each: true });
  linked(".library__strip", { x: [90, 0] }, arrive("#library"));
  linked(".batch__photo img", { scale: [0.93, 1] }, arrive(".batch__photo"));
  linked(".info__bar", { x: [-40, 0] }, { target: ".info", offset: ["start end", "end end"] });
  linked(".join__bg", { scale: [1.15, 1.15], y: ["-5%", "5%"] }, { target: ".join__panel" });
  linked(".footer__mark", { x: [-60, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  if ($(".page-head")) linked(".page-head .shell", { y: [0, -36] }, leave(".page-head"));
  if ($(".lost")) linked('.lost .phone-svg', { y: [0, -40] }, leave(".lost"));
}
scrollStory();
