/*
  changelog.js: renders CHANGELOG from content.js, the tag filter and the subscribe form states.
  Original work for Cardzo. MIT licence.
*/
import { CHANGELOG } from "./content.js";
import { buildRays, lightRays } from "./rays.js";
import { rise } from "./scroll-motion.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const list = $("[data-entries]");
const nice = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

list.innerHTML = CHANGELOG.map((e) => `
  <li class="fl-entry" data-tag="${e.tag}">
    <div><time datetime="${e.date}">${nice(e.date)}</time></div>
    <div>
      <span class="fl-tag fl-tag--${e.tag}">${e.tag}</span>
      <h2>${e.title}</h2>
      <p>${e.body}</p>
      <div class="fl-entry__roll"><span class="fl-rays" data-rays="40" data-pct="${e.pct}" aria-hidden="true"></span><span>${e.pct === 100 ? "Everyone has it" : "Rolled out to " + e.pct + "%"}</span></div>
    </div>
  </li>`).join("");

$$(".fl-entry .fl-rays", list).forEach((el) => {
  const rays = buildRays(el);
  const n = Math.round((+el.dataset.pct / 100) * rays.length);
  if (reduced || !M()) { lightRays(rays, n, true); return; }
  M().inView(el, () => lightRays(rays, n), { amount: 0.6 });
});

/* each entry's date and body rise once as it enters (Motion inView; the filter animates the entry itself) */
rise(".fl-entry", { children: true, y: 18, stagger: 0.06 });

const counts = { all: CHANGELOG.length };
CHANGELOG.forEach((e) => (counts[e.tag] = (counts[e.tag] || 0) + 1));
$$("[data-lcount]").forEach((c) => (c.textContent = counts[c.dataset.lcount] || 0));
const chips = $$("[data-log-filter] button");
chips.forEach((b) => b.addEventListener("click", () => {
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
  const f = b.dataset.f;
  const items = $$(".fl-entry", list);
  items.forEach((i) => (i.hidden = !(f === "all" || i.dataset.tag === f)));
  const shown = items.filter((i) => !i.hidden);
  $("[data-empty]").hidden = shown.length > 0;
  if (!reduced && M()) M().animate(shown, { opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 0.24, delay: M().stagger(0.04) });
}));

const sub = $("[data-sub]");
sub.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = sub.querySelector("input").value.trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  sub.classList.toggle("is-error", !ok);
  sub.querySelector("input").setAttribute("aria-invalid", String(!ok));
  $("[data-sub-msg]").textContent = ok ? "Sample form: nothing was sent. Connect it to your own list." : "Add a full address, like you@company.com.";
});
