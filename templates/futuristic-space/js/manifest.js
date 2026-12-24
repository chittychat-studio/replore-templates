/*
  manifest.js: the full manifest page. Renders every ride from content.js as an open-able row, filters by
  orbit family and open ports, shows an empty state. Period and laps are computed (js/orbit-math.js).
  Scroll (Motion, js/scroll-motion.js): each ride's number slides in from the margin as its row comes up,
  and the page heading lifts away as you read down.
  Original work for Cardzo. MIT licence.
*/
import "../engine/vendor/motion/motion.js";
import { period, perDay, fmt } from "./orbit-math.js";
import { linked } from "./scroll-motion.js";

const M = globalThis.Motion;
const PG = window.PG;
const list = document.querySelector("[data-rides-list]");
const empty = document.querySelector("[data-empty]");
const openOnly = document.querySelector("[data-open-only]");
const motionOk = document.documentElement.classList.contains("motion-ok");
const label = { open: "Open", filling: "Filling", closed: "Closed" };

function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function deadline(iso) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() - 90);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function render() {
  const fam = document.querySelector('input[name="mf"]:checked').value;
  const rides = PG.rides.filter((r) => (fam === "all" || r.orbit === fam) && (!openOnly.checked || r.open > 0));
  list.replaceChildren();
  rides.forEach((r) => {
    const det = el("details", "ride panel" + (r.id === PG.nextRide ? " is-next" : ""));
    const sum = el("summary", "ride__sum");
    sum.append(el("span", "ride__id", r.id));
    const mid = el("span", "ride__mid");
    mid.append(el("span", "ride__orbit", `${r.name}, ${r.alt} km`), el("span", "ride__win mono", r.windowLabel));
    sum.append(mid);
    const pill = el("span", `pill pill--${r.status}`);
    const dot = el("b", "dot"); dot.setAttribute("aria-hidden", "true");
    pill.append(dot, label[r.status]);
    sum.append(el("span", "ride__ports mono", `${r.open} of ${r.ports} ports open`), pill);
    det.append(sum);
    const body = el("div", "ride__body");
    const dl = el("dl", "spec mono");
    [["Launch site", r.site], ["Tilt", `${r.inc.toFixed(1)} deg`], ["Period", `${fmt(period(r.alt) / 60, 1)} min`], ["Laps a day", fmt(perDay(r.alt), 1)],
      ["Paperwork due (L-90)", r.window.length > 7 && r.status !== "closed" ? deadline(r.window) : r.status === "closed" ? "Closed" : "With the date"]].forEach(([k, v]) => {
      const d = el("div"); d.append(el("dt", null, k), el("dd", null, v)); dl.append(d);
    });
    const map = el("div", "portmap");
    map.setAttribute("role", "img");
    map.setAttribute("aria-label", `${r.open} of ${r.ports} ports open`);
    for (let i = 0; i < r.ports; i++) map.append(el("i", i < r.ports - r.open ? "taken" : "free"));
    const side = el("div", "ride__side");
    side.append(el("p", "label mono", "Port map, taken and free"), map);
    if (r.open) { const a = el("a", "btn btn--gold", "Hold a port on this ride"); a.href = "index.html#reserve"; side.append(a); }
    body.append(dl, side);
    det.append(body);
    list.append(det);
  });
  empty.hidden = rides.length > 0;
  if (motionOk) M.animate(list.children, { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0)"] }, { duration: 0.24, delay: M.stagger ? M.stagger(0.04) : 0 });
}

document.querySelectorAll('input[name="mf"]').forEach((r) => r.addEventListener("change", render));
openOnly.addEventListener("change", render);
document.querySelector("[data-clear]").addEventListener("click", () => {
  document.querySelector('input[name="mf"][value="all"]').checked = true;
  openOnly.checked = false;
  render();
});
render();
const first = list.querySelector(".is-next");
if (first) first.open = true;

/* Scroll story (Motion): the ride numbers slide in as their rows arrive; the heading lifts away. */
linked(".ride__id", { x: [-18, 0], opacity: [0.4, 1] }, { each: true, offset: ["start end", "start 80%"] });
linked(".mpage .sec__head", { y: [0, -30] }, { target: ".mpage", offset: ["start start", "end start"] });
