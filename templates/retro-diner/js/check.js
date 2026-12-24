/*
  check.js: the guest check (order pad) shared by index.html and menu.html.
  Remembers the order on this device only (localStorage, wrapped so a private window still works).
  Motion (window.Motion) writes each new line in and bumps the total; transform and opacity only.
  Original work for Cardzo. MIT licence.
*/
import { MENU, TAX_RATE } from "./content.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const money = (n) => "$" + n.toFixed(2);
const ITEMS = {};
Object.values(MENU).forEach((c) => c.items.forEach((i) => (ITEMS[i.id] = i)));

let lines = [];
try { lines = JSON.parse(localStorage.getItem("dn-check") || "[]").filter((l) => ITEMS[l.id]); } catch (e) { lines = []; }
const save = () => { try { localStorage.setItem("dn-check", JSON.stringify(lines)); } catch (e) {} };
let el = null, sent = false, ticketNo = 40 + Math.floor((Date.now() / 60000) % 50);

export function mountCheck(target) {
  el = target;
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.inc) change(b.dataset.inc, 1);
    if (b.dataset.dec) change(b.dataset.dec, -1);
    if (b.hasAttribute("data-send")) send();
    if (b.hasAttribute("data-clear")) { lines = []; sent = false; save(); render(); }
  });
  render();
}

export function addItem(id) {
  const l = lines.find((x) => x.id === id);
  if (l) l.q += 1; else lines.push({ id, q: 1 });
  sent = false; save(); render(id);
}

function change(id, d) {
  const l = lines.find((x) => x.id === id);
  if (!l) return;
  l.q += d;
  if (l.q <= 0) lines = lines.filter((x) => x !== l);
  sent = false; save(); render();
}

function send() {
  if (!lines.length) return;
  sent = true; render();
}

function render(fresh) {
  if (!el) return;
  const sub = lines.reduce((s, l) => s + ITEMS[l.id].price * l.q, 0);
  const tax = sub * TAX_RATE;
  const count = lines.reduce((s, l) => s + l.q, 0);
  el.innerHTML = `
    <div class="dn-check__head"><span>Guest check</span><span class="dn-check__no">No. ${String(ticketNo).padStart(3, "0")}</span></div>
    <div class="dn-check__meta"><span>Counter</span><span>${count} ${count === 1 ? "item" : "items"}</span></div>
    ${lines.length ? `<ol class="dn-check__lines" role="list">${lines.map((l) => `
      <li data-line="${l.id}"><span class="dn-check__q">${l.q}</span><span class="dn-check__n">${ITEMS[l.id].name}</span><span class="dn-check__p">${money(ITEMS[l.id].price * l.q)}</span>
        <span class="dn-check__ctl"><button type="button" data-dec="${l.id}" aria-label="One less ${ITEMS[l.id].name}">-</button><button type="button" data-inc="${l.id}" aria-label="One more ${ITEMS[l.id].name}">+</button></span></li>`).join("")}</ol>`
      : `<p class="dn-check__empty">Nothing on the check yet. Tap anything on the menu and it lands here.</p>`}
    <dl class="dn-check__sum">
      <div><dt>Subtotal</dt><dd>${money(sub)}</dd></div>
      <div><dt>Tax (sample ${Math.round(TAX_RATE * 100)}%)</dt><dd>${money(tax)}</dd></div>
      <div class="dn-check__total"><dt>Total</dt><dd data-total>${money(sub + tax)}</dd></div>
    </dl>
    <div class="dn-check__act">
      <button class="dn-btn" type="button" data-send ${lines.length ? "" : "disabled"}>${sent ? "On the rail" : "Send to the kitchen"}</button>
      ${lines.length ? `<button class="dn-check__clear" type="button" data-clear>Clear</button>` : ""}
    </div>
    <p class="dn-check__msg" role="status">${sent ? "Sample order: nothing was sent. In your copy, connect this button to your ordering system." : "Pick up at the register. Sample prices."}</p>`;
  if (sent) el.classList.add("is-sent"); else el.classList.remove("is-sent");
  if (reduced || !M()) return;
  if (fresh) {
    const li = el.querySelector(`[data-line="${fresh}"]`);
    if (li) M().animate(li, { opacity: [0, 1], transform: ["translateX(-10px)", "none"] }, { duration: 0.24, ease: [0.22, 1, 0.36, 1] });
    M().animate(el.querySelector("[data-total]"), { transform: ["scale(1.12)", "scale(1)"] }, { duration: 0.24, ease: [0.22, 1, 0.36, 1] });
  }
  if (sent) M().animate(el, { transform: ["rotate(0deg)", "rotate(-1.2deg)", "rotate(0deg)"] }, { duration: 0.3 });
}
