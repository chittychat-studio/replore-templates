/*
  try.js: the "make your first pebble" demo. Habits live in this browser only (localStorage);
  if storage is blocked the shelf still works for this visit. Pressing a pebble smooths it once a
  day (here: once per press, so you can try it) with a Motion squash.
  Scroll (Motion scroll, js/scroll-motion.js): the shelf card settles beside the form as you reach it.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { squash } from "./squash.js";
import { linked } from "./scroll-motion.js";

const KEY = "mochi-try-shelf";
const COLOURS = ["peach", "butter", "mint", "lilac"];
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let shelf = [];
try { shelf = JSON.parse(localStorage.getItem(KEY) || "null") || null; } catch { shelf = null; }
if (!Array.isArray(shelf)) shelf = [{ name: "Read 10 pages", when: "Evening", colour: "butter", days: 3 }];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(shelf)); } catch { /* fine: this visit only */ } };

const list = document.querySelector("[data-shelf]");
const empty = document.querySelector("[data-empty]");
const count = document.querySelector("[data-shelf-count]");
// the shape rounds off over the first ten presses
const radius = (d) => { const k = Math.min(1, d / 10); const a = Math.round(64 - 12 * k), b = Math.round(36 + 12 * k); return `${a}% ${b}% ${58 - 8 * k}% ${42 + 8 * k}% / ${44 + 12 * k}% ${64 - 10 * k}% ${36 + 10 * k}% ${56 - 12 * k}%`; };

function render() {
  list.innerHTML = shelf.map((h, i) => `
    <li class="shelf__item">
      <button class="pebble" type="button" data-i="${i}" aria-label="Smooth ${esc(h.name)} (pressed ${h.days} times)"><span class="pb pb--xl pb--${COLOURS.includes(h.colour) ? h.colour : "peach"}" style="border-radius:${radius(h.days)}"></span></button>
      <b>${esc(h.name)}</b>
      <small>${esc(h.when)}, ${h.days ? `smoothed ${h.days} ${h.days === 1 ? "time" : "times"}` : "not started"}</small>
      <button class="shelf__remove" type="button" data-remove="${i}">Remove</button>
    </li>`).join("");
  empty.hidden = shelf.length > 0;
  count.textContent = shelf.length ? `${shelf.length} ${shelf.length === 1 ? "pebble" : "pebbles"}` : "";
}

list.addEventListener("click", (e) => {
  const p = e.target.closest(".pebble");
  const r = e.target.closest("[data-remove]");
  if (p) {
    const i = Number(p.dataset.i);
    shelf[i].days += 1; save();
    const pb = p.querySelector(".pb");
    pb.style.borderRadius = radius(shelf[i].days);
    p.nextElementSibling.nextElementSibling.textContent = `${shelf[i].when}, smoothed ${shelf[i].days} ${shelf[i].days === 1 ? "time" : "times"}`;
    p.setAttribute("aria-label", `Smooth ${shelf[i].name} (pressed ${shelf[i].days} times)`);
    squash(pb);
  } else if (r) {
    shelf.splice(Number(r.dataset.remove), 1); save(); render();
    (list.querySelector(".pebble") || document.querySelector("[data-add] input"))?.focus();
  }
});

const form = document.querySelector("[data-add]");
const msg = document.querySelector("[data-add-msg]");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const name = String(fd.get("name") || "").trim();
  msg.classList.remove("is-done");
  if (!name) { msg.textContent = "Give the habit a short name first."; form.name.focus(); return; }
  if (shelf.length >= 8) { msg.textContent = "The sample shelf holds eight pebbles. Remove one to add another."; return; }
  shelf.push({ name, when: String(fd.get("when")), colour: String(fd.get("colour")), days: 0 });
  save(); render();
  msg.textContent = `${name} is on your shelf. Press it to smooth it.`;
  msg.classList.add("is-done");
  form.reset();
  const last = list.querySelector(".shelf__item:last-child .pb");
  squash(last);
});

render();

linked(".trygrid > .shelf", { y: [40, 0] }, { target: ".trygrid", offset: ["start end", "start center"] });
