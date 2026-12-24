/*
  schedule.js: the schedule page. Day tabs, kind filters, and a floor plan of Shed 4 that lights the room where
  the chosen row happens. Reads js/content.js. Motion (window.Motion) runs the row entrances; the plan is SVG.
*/
import { SCHEDULE } from "./content.js";
import { clockAt, KIND } from "./site.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* Rooms on a 100 x 64 grid. */
const ROOMS = [
  { id: "Hall A", x: 2, y: 2, w: 54, h: 34 },
  { id: "Main stage", x: 58, y: 2, w: 40, h: 20 },
  { id: "Mentor bench", x: 58, y: 24, w: 40, h: 12 },
  { id: "Galley", x: 2, y: 38, w: 30, h: 12 },
  { id: "Quiet loft", x: 34, y: 38, w: 64, h: 12, note: "upstairs" },
  { id: "Quayside", x: 0, y: 53, w: 100, h: 11, outside: true },
];
const plan = $("[data-plan]");
const desks = Array.from({ length: 12 }, (_, i) => `<rect x="${7 + (i % 4) * 12}" y="${12 + Math.floor(i / 4) * 8}" width="8" height="3" fill="#2F7FD8"/>`).join("");
plan.innerHTML = `<svg viewBox="0 0 100 64" shape-rendering="crispEdges" role="img" aria-label="Floor plan of Shed 4">
  ${ROOMS.map((r) => `<g class="zone" data-room="${r.id}">
    <rect class="z" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${r.outside ? "#8FD3FF" : "#FFF3D6"}" stroke="#1B1F3B" stroke-width="1"/>
    <text x="${r.x + 2}" y="${r.y + 5}">${r.id}${r.note ? ", " + r.note : ""}</text></g>`).join("")}
  ${desks}
  <rect x="66" y="12" width="24" height="3" fill="#FF5A3C"/>
  <rect x="62" y="30" width="6" height="3" fill="#46C25A"/><rect x="72" y="30" width="6" height="3" fill="#46C25A"/><rect x="82" y="30" width="6" height="3" fill="#46C25A"/>
</svg>`;

let day = "Fri", kind = "all", sel = null;
const list = $("[data-slist]");
const rows = SCHEDULE.map((ev, i) => ({ ...ev, i, c: clockAt(ev.h) }));

function lightRoom(room) {
  $$(".zone", plan).forEach((g) => g.classList.toggle("is-on", g.dataset.room === room));
}

function render() {
  const shown = rows.filter((r) => r.c.day === day && (kind === "all" || r.kind === kind));
  if (!shown.length) {
    list.innerHTML = `<li class="empty">Nothing of that kind on ${day}. Try another day or show all.</li>`;
    lightRoom(null);
    return;
  }
  if (!shown.some((r) => r.i === sel)) sel = shown[0].i;
  list.innerHTML = shown.map((r) => `<li class="srow${r.i === sel ? " is-on" : ""}" data-i="${r.i}"><button type="button" aria-pressed="${r.i === sel}">
    <span class="srow__time">${r.c.time}</span><span class="srow__title">${esc(r.title)}</span>
    <span class="tl__kind tl__kind--${r.kind}">${KIND[r.kind]}</span>
    <span class="srow__where">${esc(r.where)}</span><span class="srow__note">${esc(r.note)}</span></button></li>`).join("");
  lightRoom(rows[sel].where);
  if (!reduced && M) M.animate($$(".srow", list), { opacity: [0, 1], y: [10, 0] }, { duration: 0.24, delay: M.stagger(0.04) });
}

$("[data-days]").addEventListener("click", (e) => {
  const b = e.target.closest("[data-day]");
  if (!b) return;
  day = b.dataset.day; sel = null;
  $$("[data-day]").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
  render();
});
$("[data-days]").addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const tabs = $$("[data-day]"), i = tabs.findIndex((t) => t.dataset.day === day);
  const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
  n.focus(); n.click();
});
$("[data-kinds]").addEventListener("click", (e) => {
  const b = e.target.closest("[data-kind]");
  if (!b) return;
  kind = b.dataset.kind; sel = null;
  $$("[data-kind]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  render();
});
list.addEventListener("click", (e) => {
  const li = e.target.closest(".srow");
  if (!li) return;
  sel = Number(li.dataset.i);
  $$(".srow", list).forEach((x) => { const on = Number(x.dataset.i) === sel; x.classList.toggle("is-on", on); $("button", x).setAttribute("aria-pressed", String(on)); });
  lightRoom(rows[sel].where);
});
render();
