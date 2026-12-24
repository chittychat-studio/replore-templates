/*
  site.js: shared chrome for every page. Renders the header (with the basket pill) and footer from
  window.SITE (content.js), runs the theme toggle (engine/motion/view-transitions.js), the phone menu, the
  sample basket drawer (kept in this browser only) and the clay press: buttons and tiles squash a little
  when pressed (Motion 14.6.0, vendored UMD: window.Motion). Transform and opacity only; reduced motion
  keeps the colour changes and drops the travel.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { linked } from "./scroll-motion.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const price = (n) => (S.currency || "$") + Number(n).toFixed(0);
const here = document.body.dataset.page || "";
const KEY = "tumble-basket";

const sun = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></g></svg>';
const moon = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" fill="currentColor"/></svg>';
const logo = '<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="31" rx="15" ry="6" fill="var(--sun)"/><ellipse cx="20" cy="22" rx="12" ry="5.5" fill="var(--tomato)"/><ellipse cx="20" cy="14" rx="9" ry="4.5" fill="var(--pist)"/><circle cx="20" cy="7" r="4" fill="var(--sky)"/></svg>';

/* ---------- basket (sample, this browser only) ---------- */
export const basket = {
  read() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } },
  write(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} document.dispatchEvent(new CustomEvent("basket")); },
  add(id) { const l = basket.read(); const f = l.find((x) => x.id === id); if (f) f.q += 1; else l.push({ id, q: 1 }); basket.write(l); },
  remove(id) { basket.write(basket.read().filter((x) => x.id !== id)); },
  count() { return basket.read().reduce((a, x) => a + x.q, 0); }
};
const product = (id) => (S.products || []).find((p) => p.id === id);

function header() {
  const el = document.getElementById("masthead");
  if (!el) return;
  const links = (S.nav || []).map((n) => `<li><a href="${esc(n.href)}"${n.page && n.page === here ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`).join("");
  el.innerHTML = `
    <div class="mast container">
      <a class="mast__brand" href="index.html" aria-label="${esc(S.brand)} home">${logo}<span>${esc(S.brand)}</span></a>
      <nav class="mast__nav" aria-label="Main"><ul id="mast-links">${links}</ul></nav>
      <div class="mast__end">
        <button class="mast__theme" type="button" data-theme-toggle aria-label="Dark theme"><span class="i-sun">${sun}</span><span class="i-moon">${moon}</span></button>
        <button class="pill pill--basket" type="button" id="basket-open" aria-haspopup="dialog" aria-controls="basket"><span class="pill__word">Basket</span> <span class="pill__n" id="basket-n">0</span><span class="sr-only"> items</span></button>
        <button class="mast__menu" type="button" aria-expanded="false" aria-controls="mast-links" aria-label="Menu"><span></span><span></span></button>
      </div>
    </div>
    <dialog class="drawer" id="basket" aria-labelledby="basket-h">
      <div class="drawer__head"><h2 id="basket-h">Your basket</h2><button class="drawer__x" type="button" data-close aria-label="Close basket"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button></div>
      <div class="drawer__body" id="basket-body"></div>
    </dialog>`;
  initThemeToggle(el.querySelector("[data-theme-toggle]"));
  const menu = el.querySelector(".mast__menu");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    el.classList.toggle("is-open", open);
  });
  const shut = () => { menu.setAttribute("aria-expanded", "false"); el.classList.remove("is-open"); };
  el.querySelectorAll(".mast__nav a").forEach((a) => a.addEventListener("click", shut));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && el.classList.contains("is-open")) { shut(); menu.focus(); } });
  const dlg = el.querySelector("#basket");
  el.querySelector("#basket-open").addEventListener("click", () => { renderBasket(); dlg.showModal(); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });
  dlg.addEventListener("click", (e) => { const r = e.target.closest("[data-remove]"); if (r) { basket.remove(r.dataset.remove); renderBasket(); } });
  document.addEventListener("basket", () => { updateCount(true); if (dlg.open) renderBasket(); });
  updateCount(false);
  const onScroll = () => el.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function updateCount(bump) {
  const n = document.getElementById("basket-n");
  if (!n) return;
  n.textContent = String(basket.count());
  if (bump && !reduce && window.Motion) window.Motion.animate(n, { transform: ["scale(1.5)", "scale(1)"] }, { type: "spring", stiffness: 500, damping: 14 });
}

function renderBasket() {
  const body = document.getElementById("basket-body");
  const list = basket.read().filter((x) => product(x.id));
  if (!list.length) {
    body.innerHTML = `<div class="drawer__empty"><img src="assets/toys/deco-ring.webp" width="120" height="120" alt=""><p>Your basket is empty. The stacker is a good place to start.</p><a class="button" href="shop.html">Browse the toys</a></div>`;
    return;
  }
  const total = list.reduce((a, x) => a + product(x.id).price * x.q, 0);
  body.innerHTML = `<ul class="drawer__list" role="list">${list.map((x) => {
    const p = product(x.id);
    return `<li class="drawer__item"><span class="drawer__img tile--${esc(p.tone)}"><img src="${esc(p.img)}" width="72" height="72" alt=""></span><span><strong>${esc(p.name)}</strong><span class="small">${x.q} x ${price(p.price)}</span></span><button class="drawer__rm" type="button" data-remove="${esc(p.id)}">Remove<span class="sr-only"> ${esc(p.name)}</span></button></li>`;
  }).join("")}</ul>
  <p class="drawer__total"><span>Total</span><strong>${price(total)}</strong></p>
  <button class="button drawer__go" type="button" disabled aria-describedby="demo-note">Checkout</button>
  <p class="small muted" id="demo-note">Sample shop: checkout is switched off in this template. Connect your own payments to turn it on.</p>`;
}

function footer() {
  const el = document.getElementById("footer");
  if (!el || !S.footer) return;
  const cols = S.footer.columns.map((c) => `<div class="foot__col"><h2 class="foot__h">${esc(c.title)}</h2><ul>${c.links.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("")}</ul></div>`).join("");
  el.innerHTML = `
    <div class="foot container">
      <div class="foot__lead"><a class="mast__brand" href="index.html">${logo}<span>${esc(S.brand)}</span></a><p class="foot__line">${esc(S.footer.line)}</p></div>
      <div class="foot__cols">${cols}</div>
      <p class="foot__small small">${esc(S.footer.small)}</p>
    </div>`;
}

/* the clay press: anything with data-press squashes a little and springs back */
export function presses(root = document) {
  if (!window.Motion || reduce) return;
  root.querySelectorAll("[data-press]:not([data-pressed-wired])").forEach((b) => {
    b.dataset.pressedWired = "1";
    window.Motion.press(b, (el) => {
      window.Motion.animate(el, { transform: "scale(0.96, 0.92)" }, { duration: 0.12 });
      return () => window.Motion.animate(el, { transform: "scale(1, 1)" }, { type: "spring", stiffness: 520, damping: 12 });
    });
  });
}

export function wireAdds(root) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    basket.add(b.dataset.add);
    const label = b.innerHTML;
    b.textContent = "Added";
    b.classList.add("is-done");
    setTimeout(() => { b.innerHTML = label; b.classList.remove("is-done"); }, 1400);
  });
}

export function entrances(root = document) {
  const M = window.Motion;
  const items = root.querySelectorAll("[data-rise]");
  if (!M || reduce || !items.length) return;
  items.forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(36px) scale(0.96)"; });
  M.inView(items, (el) => {
    const i = Number(el.dataset.rise || 0);
    M.animate(el, { opacity: 1, transform: "translateY(0px) scale(1)" }, { type: "spring", stiffness: 260, damping: 20, delay: i * 0.07 });
  }, { margin: "0px 0px -8% 0px" });
}

header();
footer();
presses();
entrances();
// 404 (Motion scroll): the tumbled toys roll apart as you scroll on
linked(".lost__toys img:first-child", { x: [0, -24], rotate: [0, -14] }, { target: ".lost", offset: ["start start", "end start"] });
linked(".lost__toys img:last-child", { x: [0, 28], rotate: [0, 30] }, { target: ".lost", offset: ["start start", "end start"] });
