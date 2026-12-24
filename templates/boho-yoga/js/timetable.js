/*
  timetable.js: the week as a real table, with filters and a sample booking toggle (nothing is sent).
  Rows that stay fade in briefly when a filter changes (Motion, opacity only).
  Scroll (Motion scroll, js/scroll-motion.js): each class name slides into its row as the row arrives.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { linked } from "./scroll-motion.js";
const S = window.SITE || {};
const M = window.Motion;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const DAYS = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
const body = document.querySelector("[data-tt]");
const status = document.querySelector("[data-tt-status]");
const empty = document.querySelector("[data-tt-empty]");

if (body && S.week) {
  const seen = new Set();
  body.innerHTML = S.week.flatMap((d) => d.items.map((i) => {
    const c = S.classes[i.k];
    const id = seen.has(d.day) ? "" : ` id="${esc(d.day.toLowerCase())}"`;
    seen.add(d.day);
    return `<tr data-k="${esc(i.k)}"${id}><td>${esc(DAYS[d.day])}</td><td>${esc(i.t)}</td><td class="tt__n">${esc(c.name)}</td><td>${esc(i.who)}</td><td>${esc(c.length)}</td><td><button class="tt__book" type="button" aria-pressed="false" aria-label="Book ${esc(c.name)}, ${esc(DAYS[d.day])} ${esc(i.t)}">Book</button></td></tr>`;
  })).join("");
  body.addEventListener("click", (e) => {
    const b = e.target.closest(".tt__book");
    if (!b) return;
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? "Booked" : "Book";
    status.textContent = on ? "Place held (sample: nothing was sent). See you on the mat." : "Booking cancelled.";
  });
}

document.querySelector("[data-filters]")?.addEventListener("click", (e) => {
  const f = e.target.closest(".filter");
  if (!f || !body) return;
  document.querySelectorAll(".filter").forEach((x) => x.setAttribute("aria-pressed", String(x === f)));
  const k = f.dataset.f;
  let shown = 0;
  body.querySelectorAll("tr").forEach((r) => {
    const show = k === "all" || r.dataset.k === k;
    r.hidden = !show;
    if (show) { shown++; if (M && !reduce) M.animate(r, { opacity: [0, 1] }, { duration: 0.24 }); }
  });
  empty.hidden = shown > 0;
});

linked(".tt .tt__n", { x: [-20, 0] }, { each: true, offset: ["start end", "center center"] });
