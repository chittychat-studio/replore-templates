/*
  site.js: shared chrome for every Fern and Clay page, including the basket (kept in memory and, where allowed, in localStorage). Renders the header and footer from window.SITE (content.js),
  fills [data-text] slots, wires the theme toggle (engine/motion/view-transitions.js) and the phone menu, and runs
  the shared scroll motion with Motion 14.6.0 (vendored UMD, window.Motion):
    - inView: [data-rise] blocks rise 20px and fade in once, children staggered 60ms;
    - scroll(): [data-parallax] photographs drift inside their frame; a thin reading line under the header
      tracks the whole page.
  Transform and opacity only; with reduced motion everything is shown in its final state.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";

export const S = window.SITE || {};
export const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const here = document.body.dataset.page || "";

const sun = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5"/><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>';
const moon = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

function get(path) { return path.split(".").reduce((o, k) => (o == null ? o : o[k]), S); }

function fillText() {
  document.querySelectorAll("[data-text]").forEach((el) => {
    const v = get(el.dataset.text);
    if (typeof v === "string") el.textContent = v;
  });
}

function header() {
  const el = document.getElementById("masthead");
  if (!el || !S.nav) return;
  const links = S.nav.map((n) => `<li><a href="${esc(n.href)}"${n.page === here ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`).join("");
  el.innerHTML = `
    <div class="mast container">
      <a class="mast__brand" href="index.html" aria-label="${esc(S.brand)} home"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 13C12 8 9 5 5 4c0 4 3 8 7 9Zm0 0c0-4 2.5-7 6.5-8C18.5 9 16 12 12 13Z" fill="var(--olive)"/><path d="M6 13h12l-1.5 9h-9Z" fill="var(--accent)"/></svg><span>${esc(S.brand)}</span></a>
      <nav class="mast__nav" aria-label="Main"><ul id="mast-links">${links}</ul></nav>
      <div class="mast__end">
        <button class="mast__theme" type="button" data-theme-toggle aria-label="Dark theme"><span class="i-sun">${sun}</span><span class="i-moon">${moon}</span></button>
        <a class="mast__basket" href="shop.html#basket" data-basket-link aria-label="Basket, 0 items"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h16l-1.6 11H5.6Z M8.5 9 12 3.5 15.5 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg><span data-basket-count>0</span></a>
        <button class="mast__menu" type="button" aria-expanded="false" aria-controls="mast-links" aria-label="Menu"><span></span><span></span></button>
      </div>
    </div>`;
  initThemeToggle(el.querySelector("[data-theme-toggle]"));
  const menu = el.querySelector(".mast__menu");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    el.classList.toggle("is-open", open);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { menu.click(); menu.focus(); } });
  el.querySelectorAll(".mast__nav a").forEach((a) => a.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", "false");
    el.classList.remove("is-open");
  }));
  const onScroll = () => el.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function footer() {
  const el = document.getElementById("footer");
  if (!el || !S.footer) return;
  const cols = S.footer.columns.map((c) => `<div><h2 class="foot__h">${esc(c.title)}</h2><ul>${c.links.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("")}</ul></div>`).join("");
  el.innerHTML = `
    <div class="rattan" aria-hidden="true"></div>
    <div class="foot container">
      <div><a class="foot__brand" href="index.html">${esc(S.brand)}</a><p class="foot__line">${esc(S.footer.line)}</p></div>
      <div class="foot__cols">${cols}</div>
    </div>
    <div class="container"><p class="foot__small small">${esc(S.footer.small)}</p></div>`;
}

function faq() {
  const el = document.querySelector("[data-faq]");
  if (!el || !S.faq) return;
  el.innerHTML = S.faq.map((f) => `<details><summary>${esc(f.q)}</summary><div class="faq__a"><p>${esc(f.a)}</p></div></details>`).join("");
  el.querySelectorAll("details").forEach((d) => d.addEventListener("toggle", () => {
    if (!d.open || reduce || !window.Motion) return;
    window.Motion.animate(d.querySelector(".faq__a"), { opacity: [0, 1], transform: ["translateY(-6px)", "translateY(0px)"] }, { duration: 0.24, ease: [0.22, 1, 0.36, 1] });
  }));
}

function entrances() {
  const M = window.Motion;
  const groups = document.querySelectorAll("[data-rise]");
  if (!M || reduce || !groups.length) return;
  groups.forEach((g) => {
    const kids = g.dataset.rise === "kids" ? [...g.children] : [g];
    kids.forEach((k) => { k.style.opacity = "0"; k.style.transform = "translateY(20px)"; });
    M.inView(g, () => {
      kids.forEach((k, i) => M.animate(k, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.42, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }));
    }, { margin: "0px 0px -12% 0px" });
  });
}

function parallax() {
  const M = window.Motion;
  if (!M || reduce) return;
  document.querySelectorAll("[data-parallax]").forEach((fig) => {
    const img = fig.querySelector("img");
    M.scroll((p) => { img.style.setProperty("--py", `${(-14 + p * 12).toFixed(2)}%`); }, { target: fig, offset: ["start end", "end start"] });
  });
  const line = document.createElement("span");
  line.className = "readline";
  line.setAttribute("aria-hidden", "true");
  document.getElementById("masthead")?.appendChild(line);
  M.scroll((p) => { line.style.transform = `scaleX(${p.toFixed(4)})`; });
}

export function presses(root = document) {
  if (!window.Motion || reduce) return;
  root.querySelectorAll("[data-press]").forEach((b) => {
    window.Motion.press(b, (el) => {
      window.Motion.animate(el, { transform: "scale(0.97)" }, { duration: 0.12 });
      return () => window.Motion.animate(el, { transform: "scale(1)" }, { duration: 0.2 });
    });
  });
}

export function themeName() {
  const t = document.documentElement.getAttribute("data-theme");
  if (t === "light" || t === "dark") return t;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function onTheme(fn) {
  new MutationObserver(() => fn(themeName())).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => fn(themeName()));
}

/* Basket ------------------------------------------------------------------------------------- */
const KEY = "fernclay-basket";
let basket = [];
try { basket = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { basket = []; }
const listeners = new Set();
export const money = (n) => new Intl.NumberFormat("en-GB", { style: "currency", currency: S.currency || "GBP", maximumFractionDigits: 0 }).format(n);
export function getBasket() { return basket.slice(); }
export function onBasket(fn) { listeners.add(fn); fn(getBasket()); }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(basket)); } catch { /* private mode: memory only */ }
  const n = basket.reduce((a, b) => a + b.qty, 0);
  document.querySelectorAll("[data-basket-count]").forEach((el) => { el.textContent = String(n); });
  document.querySelectorAll("[data-basket-link]").forEach((el) => el.setAttribute("aria-label", `Basket, ${n} item${n === 1 ? "" : "s"}`));
  listeners.forEach((fn) => fn(getBasket()));
}
export function addToBasket(item) {
  const found = basket.find((b) => b.id === item.id);
  if (found) found.qty += 1; else basket.push({ ...item, qty: 1 });
  save();
  toast(`${item.name} is in your basket`);
  const b = document.querySelector(".mast__basket");
  if (b && window.Motion && !reduce) window.Motion.animate(b, { transform: ["scale(1)", "scale(1.12)", "scale(1)"] }, { duration: 0.32 });
}
export function setQty(id, qty) {
  basket = basket.map((b) => (b.id === id ? { ...b, qty } : b)).filter((b) => b.qty > 0);
  save();
}
let toastEl;
function toast(msg) {
  if (!toastEl) {
    toastEl = document.createElement("p");
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add("is-on");
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(() => toastEl.classList.remove("is-on"), 2200);
}

header();
footer();
fillText();
faq();
save();
// Page scripts render their lists first, then call ready() so entrances see every element.
export function ready() {
  entrances();
  parallax();
  presses();
}
if (!document.querySelector("script[src$='home.js'], script[src$='shop.js']")) ready();
