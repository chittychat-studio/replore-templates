/*
  work.js: the case study page. Reads ?p=<slug> and fills the page from content.js projects (unknown slugs show
  the first project). Scroll: the large photograph drifts inside its frame (site.js parallax), blocks rise in.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { S, esc, ready } from "./site.js";

const list = S.projects || [];
const slug = new URLSearchParams(location.search).get("p");
const i = Math.max(0, list.findIndex((p) => p.slug === slug));
const p = list[i];
const next = list[(i + 1) % list.length];
const set = (k, fn) => document.querySelectorAll(`[data-case="${k}"]`).forEach(fn);
if (p) {
  document.title = `${p.title}: Oblique`;
  set("plate", (el) => { el.textContent = `Plate ${p.plate}, ${p.discipline}, ${p.year}`; });
  set("title", (el) => { el.textContent = p.title; });
  set("lead", (el) => { el.textContent = p.lead; });
  set("image", (el) => { el.src = p.image; el.alt = p.alt; });
  set("caption", (el) => { el.textContent = `Plate ${p.plate}, ${p.title}`; });
  set("brief", (el) => { el.textContent = p.brief; });
  set("angle", (el) => { el.textContent = p.angle; });
  set("made", (el) => { el.innerHTML = p.made.map((m) => `<li>${esc(m)}</li>`).join(""); });
  set("meta", (el) => {
    const rows = [["Client", `${p.client} (sample)`], ["Discipline", p.discipline], ["Year", String(p.year)], ["Team", p.team], ["Length", `${p.weeks} weeks`]];
    el.innerHTML = rows.map(([a, b]) => `<dt class="mono">${esc(a)}</dt><dd>${esc(b)}</dd>`).join("");
  });
  set("next", (el) => { el.href = `work.html?p=${encodeURIComponent(next.slug)}`; el.innerHTML = `${esc(next.title.split(" ").slice(0, -1).join(" "))} <em>${esc(next.title.split(" ").slice(-1)[0])}</em>`; });
}
ready();
