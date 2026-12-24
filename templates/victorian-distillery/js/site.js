/*
  site.js: shared behaviour for every Kell & Daughters page: theme toggle, header, phone menu, the age strip, the
  order (cart), ornaments, line drawing (anime.js) and per-section reveals (Motion inView: rise 20px and fade, about
  400ms, 60ms apart). Transform and opacity only, plus SVG stroke drawing; reduced motion shows everything drawn.
*/
import { animate as aAnimate, createDrawable, stagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { HOUSE, TOUR_TIMES, TOUR_LEFT } from "./content.js";
import { corner, rule } from "./engraving.js";

export const M = window.Motion;
export const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const EASE = [0.22, 1, 0.36, 1];
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const money = (n) => HOUSE.currency + n.toLocaleString("en-GB");
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private window */ } } };

initThemeToggle($("[data-theme-toggle]"));
const mast = $("#masthead");
const onScroll = () => mast && mast.classList.toggle("is-solid", window.scrollY > 10);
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

$$(".cf").forEach((el) => (el.innerHTML = corner()));
$$("[data-rule-slot]").forEach((el) => (el.innerHTML = rule()));
const fa = $("[data-footer-addr]");
if (fa) fa.textContent = `${HOUSE.address.join(", ")}. ${HOUSE.hours}. ${HOUSE.email}`;

/* Age strip: shown above the header until confirmed on this device. Buying is blocked until then. */
const agebar = $("[data-agebar]");
export const ageOk = () => store.get("kd-age", false) === true;
if (agebar) {
  document.body.prepend(agebar);
  agebar.hidden = ageOk();
  $("[data-age-ok]").addEventListener("click", () => { store.set("kd-age", true); agebar.hidden = true; toast("Thank you. Please drink responsibly."); });
}

/* Line drawing. */
export function drawIn(root, { duration = 900, each = 10, start = 0 } = {}) {
  if (!root) return;
  const lines = $$(".ln", root);
  $$(".bead, .etch", root).forEach((b) => { if (reduced) b.style.opacity = 1; else aAnimate(b, { opacity: [0, 1], duration: 400, delay: start + duration * 0.6 }); });
  lines.forEach((l) => (l.style.opacity = 1));
  if (reduced || !lines.length) return;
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

/* The order (a sample shop). */
let cart = store.get("kd-cart", []);
if (!Array.isArray(cart)) cart = [];
function renderCart() {
  $$("[data-cart-count]").forEach((el) => (el.textContent = cart.reduce((s, i) => s + i.qty, 0)));
  const list = $("[data-cart-list]");
  if (!list) return;
  list.innerHTML = cart.map((i, k) => `<li><span>${esc(i.name)}${i.qty > 1 ? ` x ${i.qty}` : ""}</span><span>${money(i.price * i.qty)}</span><button type="button" data-rm="${k}">remove</button></li>`).join("");
  $("[data-cart-empty]").hidden = cart.length > 0;
  $("[data-cart-total]").textContent = money(cart.reduce((s, i) => s + i.price * i.qty, 0));
}
export function addToCart(item) {
  if (!ageOk()) { toast("Please confirm you are 18 or over first (the strip at the top)."); if (agebar) { agebar.hidden = false; window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); } return false; }
  const same = cart.find((i) => i.key === item.key);
  if (same) same.qty += 1; else cart.push({ ...item, qty: 1 });
  store.set("kd-cart", cart); renderCart();
  toast(`${item.name} added to your order.`);
  return true;
}
const dlg = $("[data-cart]");
if (dlg) {
  $("[data-cart-open]").addEventListener("click", () => { renderCart(); dlg.showModal(); });
  $("[data-cart-close]").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
    const r = e.target.closest("[data-rm]");
    if (r) { cart.splice(Number(r.dataset.rm), 1); store.set("kd-cart", cart); renderCart(); }
  });
}
renderCart();

/* Reveals. */
export function watch(root = document) {
  const groups = new Map();
  $$("[data-reveal]", root).forEach((el) => {
    const host = el.closest("section, figure.band") || document.body;
    if (!groups.has(host)) groups.set(host, []);
    groups.get(host).push(el);
  });
  groups.forEach((els, host) => {
    const go = () => { if (reduced || !M) els.forEach((el) => (el.style.opacity = 1)); else els.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.4, delay: i * 0.06, ease: EASE })); };
    if (reduced || !M) go(); else M.inView(host, go, { amount: 0.12 });
  });
  $$("[data-rule-slot]", root).forEach((el) => {
    if (el.closest(".hero")) return;
    if (reduced || !M) return drawIn(el);
    $$(".ln", el).forEach((l) => (l.style.opacity = 0));
    M.inView(el, () => drawIn(el, { duration: 600, each: 30 }), { amount: 0.5 });
  });
}

/* Tour sessions from today: Friday and Saturday times, places left cycled from the sample list. */
export function sessions(n) {
  const out = [];
  const d = new Date(); d.setHours(12, 0, 0, 0);
  for (let i = 0, k = 0; i < 60 && out.length < n; i++) {
    const day = new Date(d); day.setDate(d.getDate() + i);
    (TOUR_TIMES[day.getDay()] || []).forEach((t) => { if (out.length < n) out.push({ day, t, left: TOUR_LEFT[k++ % TOUR_LEFT.length] }); });
  }
  return out;
}
