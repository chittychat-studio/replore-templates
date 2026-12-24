/*
  menu.js: the full menu page. Renders every section from content.js, the filters (with an empty state),
  and shares the guest check with the home page. Theme and header come from site-shell.js.
  Scroll (Motion, js/scroll-motion.js): the "Order up" title lifts away and its ticket straightens as the
  head leaves; the footer columns rise once.
  Original work for Cardzo. MIT licence.
*/
import "./shell.js";
import { MENU } from "./content.js";
import { rise, linked } from "./scroll-motion.js";
import { mountCheck, addItem } from "./check.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const money = (n) => "$" + n.toFixed(2);
const cover = $("[data-cover]");
let filter = "all";
const pass = (i) => filter === "all" || (filter === "veg" && i.veg) || (filter === "under8" && i.price < 8);
function itemHTML(i) {
  return `<li class="dn-item"><button type="button" data-add="${i.id}" aria-label="Add ${i.name}, ${money(i.price)}">
    <span class="dn-item__name">${i.name}${i.tag ? ` <em>${i.tag}</em>` : ""}${i.veg ? ' <abbr title="Vegetarian">V</abbr>' : ""}</span>
    <span class="dn-item__dots" aria-hidden="true"></span><span class="dn-item__price">${i.price.toFixed(2)}</span>
    <span class="dn-item__desc">${i.desc}</span><span class="dn-item__plus" aria-hidden="true">+</span></button></li>`;
}
function render() {
  const secs = Object.values(MENU).map((c) => ({ c, items: c.items.filter(pass) })).filter((s) => s.items.length);
  cover.innerHTML = secs.length ? secs.map(({ c, items }) => `<section class="dn-cover__sec"><h2>${c.label} <small>${c.note}</small></h2><ul class="dn-items" role="list">${items.map(itemHTML).join("")}</ul></section>`).join("")
    : `<p class="dn-empty">Nothing matches that. Try another filter.</p>`;
  if (!reduced && M()) M().animate($$(".dn-item", cover), { opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 0.22, delay: M().stagger(0.02) });
}
$$("[data-filters] button").forEach((b, _, all) => b.addEventListener("click", () => {
  filter = b.dataset.f; all.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); render();
}));
render();
mountCheck($("[data-check]"));
document.addEventListener("click", (e) => { const b = e.target.closest("[data-add]"); if (b) addItem(b.dataset.add); });

rise(".dn-foot__grid", { y: 20 });
linked(".dn-pagehead h1", { y: [0, -48] }, { target: ".dn-pagehead", offset: ["start start", "end start"] });
linked(".dn-pagehead .dn-ticket", { rotate: [0, -6] }, { target: ".dn-pagehead", offset: ["start start", "end start"] });
