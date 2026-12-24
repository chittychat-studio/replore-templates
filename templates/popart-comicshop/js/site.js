/*
  site.js: behaviour and motion for Inkwell (Pop Art comic shop). Content comes from content.js.

  Motion budget (a page being printed)
    - Signature (anime.js timeline): the first screen is a comic page that prints itself. The panel
      borders are inked first, then each panel's colour rolls on from its left edge like a print pass,
      the narration box drops in, the lead cover swings into its panel leaning out of the frame, and the
      KRAK! burst pops last. Press the burst for another sound effect.
    - Pull list (Motion): adding a series drops its cover into the longbox with a bounce; the counter in
      the bar ticks. The list is kept in this browser only (localStorage), so it survives a reload.
    - Scroll (Motion inView + scroll, js/scroll-motion.js): section heads and cards arrive once as they
      enter; the lead cover lifts off the page and the halftone panel drifts as the hero leaves; the new
      rack slides past like a wall you walk by; the longbox rises into place; each event's sound effect
      punches in as its card reaches the middle; the picks' speech boxes float off their covers; the shop
      photo drifts against its caption.
  Transform and opacity only (plus SVG stroke drawing). Reduced motion: the page is printed at once.
  Original work for Cardzo. MIT licence.
*/
import { reveals, rise, linked, parallax } from "./scroll-motion.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, createTimeline, svg, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { cover } from "./covers.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const byId = (id) => C.series.find((s) => s.id === id);
const money = (n) => `${C.currency === "GBP" ? "£" : ""}${n.toFixed(2)}`;

/* Pull list state (this browser only) ------------------------------------------------------- */
const KEY = "pulp-pull-list";
let pull = [];
try { pull = JSON.parse(localStorage.getItem(KEY) || "[]").filter(byId); } catch { pull = []; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(pull)); } catch {} };
const listeners = [];
const changed = (id, added) => { save(); listeners.forEach((f) => f(id, added)); };
const toggle = (id) => { const i = pull.indexOf(id); if (i >= 0) pull.splice(i, 1); else pull.push(id); changed(id, i < 0); };

function counter() {
  const c = $("[data-count]");
  if (!c) return;
  const draw = (id, added) => {
    c.textContent = pull.length;
    if (id && M && !reduced) M.animate(c, { scale: added ? [1.6, 1] : [0.6, 1], rotate: [added ? -20 : 20, 0] }, { duration: 0.3, ease: EASE });
  };
  listeners.push(draw); draw();
}

/* Signature: the page prints itself --------------------------------------------------------- */
function heroPage() {
  const page = $("[data-page-hero]");
  if (!page) return;
  const lead = byId("moth");
  $("[data-hero-cover]").innerHTML = cover(lead, { size: "lg", id: "hero" });
  // opening line for today
  const d = new Date().getDay();
  const now = $("[data-now]");
  now.textContent = d === 1 ? "Closed today. Back tomorrow at 11." : d === 3 ? "Open today 10 to 8. New comics day." : d === 0 ? "Open today 12 to 4." : "Open today 11 to 6.";

  const words = ["KRAK!", "POW!", "ZAP!", "BLAM!", "SHH!", "KA-CHUNK!"];
  const burst = $("[data-burst]"), word = $("[data-burst-word]");
  let wi = 0;
  burst.addEventListener("click", () => {
    wi = (wi + 1) % words.length;
    word.textContent = words[wi];
    burst.setAttribute("aria-label", `${words[wi]} (press for another sound)`);
    if (!reduced) anime(burst.firstElementChild, { scale: [0.7, 1.12, 1], rotate: [0, 10, 0], duration: 420, ease: "outBack(2)" });
  });

  if (reduced || matchMedia("(max-width: 62em)").matches) return;
  const fills = $$(".pn__fill", page);
  const boxes = [$(".box--title", page), $(".box--cta", page), $(".box--hours", page)];
  const cov = $("[data-hero-cover]"), bsvg = burst.firstElementChild;
  fills.forEach((f) => { f.style.transform = "scaleX(0)"; });
  [...boxes, cov, bsvg].forEach((e) => { e.style.opacity = "0"; });
  const tl = createTimeline({ defaults: { ease: "outQuad" } });
  tl.add(svg.createDrawable($$(".page__ink polygon", page)), { draw: ["0 0", "0 1"], duration: 520, delay: stagger(110) }, 0)
    .add(fills, { scaleX: [0, 1], duration: 380, delay: stagger(110), ease: "inOutQuad" }, 360)
    .add(boxes[0], { opacity: [0, 1], translateY: [-30, 0], rotate: [-3, 0], duration: 360, ease: "outBack(1.6)" }, 780)
    .add(cov, { opacity: [0, 1], translateX: [80, 0], rotate: [18, 6], duration: 480, ease: "outBack(1.4)" }, 900)
    .add([boxes[1], boxes[2]], { opacity: [0, 1], translateY: [24, 0], duration: 320, delay: stagger(90), ease: "outBack(1.4)" }, 1040)
    .add(bsvg, { opacity: [0, 1], scale: [0.2, 1], rotate: [-40, 0], duration: 420, ease: "outBack(2.2)" }, 1220);
}

/* Rack ---------------------------------------------------------------------------------------- */
function rack() {
  const host = $("[data-rack]");
  if (!host) return;
  host.innerHTML = C.rack.map(byId).map((s) => `<li class="rk" data-reveal>
      <button class="rk__cover" type="button" data-toggle="${s.id}" aria-label="Add ${esc(s.title)} to your pull list">${cover(s, { id: "r" })}</button>
      <div class="rk__meta"><span>${esc(s.title)} #${s.issue}</span><span class="rk__price">${money(s.price)}</span></div>
      <p class="rk__who">${esc(s.creators)}</p>
      <button class="btn btn--mustard" type="button" data-toggle="${s.id}" aria-pressed="false">Add to pull list</button>
    </li>`).join("");
  const sync = () => $$("[data-toggle]", host).forEach((b) => {
    const on = pull.includes(b.dataset.toggle);
    if (b.classList.contains("btn")) { b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "On your list" : "Add to pull list"; }
    else b.setAttribute("aria-label", `${on ? "Remove" : "Add"} ${byId(b.dataset.toggle).title} ${on ? "from" : "to"} your pull list`);
  });
  host.addEventListener("click", (e) => { const b = e.target.closest("[data-toggle]"); if (b) toggle(b.dataset.toggle); });
  listeners.push(sync); sync();
}

/* Longbox ----------------------------------------------------------------------------------- */
const monthly = () => pull.reduce((t, id) => { const s = byId(id); return t + s.price * s.monthly; }, 0);
function longbox() {
  const host = $("[data-longbox]");
  if (!host) return;
  const sum = $("[data-pull-summary]"), tot = $("[data-pull-total]"), clear = $("[data-pull-clear]");
  const draw = (id, added) => {
    const n = pull.length;
    host.innerHTML = pull.slice(-7).map((pid, i, a) => `<div class="lb" data-lb="${pid}" style="--r:${(i - (a.length - 1) / 2) * 5}deg">${cover(byId(pid), { size: "sm", id: "lb" + i })}</div>`).join("") || `<p class="longbox__empty">Empty. It is very sad about it.</p>`;
    sum.textContent = n ? `${n} ${n === 1 ? "series" : "series"} in your box: ${pull.map((p) => byId(p).title).join(", ")}.` : "Nothing in your box yet. Add a series above, or browse the whole wall.";
    tot.textContent = n ? `About ${money(monthly())} a month` : "";
    clear.hidden = !n;
    if (added && id && M && !reduced) { const el = $(`[data-lb="${id}"]`, host); if (el) M.animate(el, { y: [-260, 0], rotate: [-20, 0], opacity: [0, 1] }, { type: "spring", stiffness: 260, damping: 16 }); }
  };
  clear.addEventListener("click", () => { pull = []; changed(null, false); });
  listeners.push(draw); draw();
}

/* Event panel art: flat ink line drawings, one per motif. */
const MOTIF = {
  pencil: `<svg class="evt__art" viewBox="0 0 160 160" aria-hidden="true"><g stroke="var(--line)" stroke-width="6" stroke-linejoin="round"><polygon points="36,124 118,42 138,62 56,144" fill="var(--red)"/><polygon points="118,42 128,32 148,52 138,62" fill="var(--pink)"/><polygon points="36,124 56,144 22,150" fill="var(--news)"/></g><polygon points="22,150 28,138 34,144" fill="var(--line)"/><path d="M48 132l78-78" stroke="var(--line)" stroke-width="4"/></svg>`,
  pen: `<svg class="evt__art" viewBox="0 0 160 160" aria-hidden="true"><g stroke="var(--line)" stroke-width="6" stroke-linejoin="round"><path d="M104 18l38 38-58 58-38-38z" fill="var(--teal)"/><path d="M46 76l38 38-30 14-22-22z" fill="var(--news)"/><path d="M32 106l22 22-34 14z" fill="var(--mustard)"/></g><circle cx="44" cy="118" r="5" fill="var(--line)"/><path d="M20 148c20-6 40 4 64-6s40-2 58-8" fill="none" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/></svg>`,
  box: `<svg class="evt__art" viewBox="0 0 160 160" aria-hidden="true"><g stroke="var(--line)" stroke-width="6" stroke-linejoin="round"><rect x="42" y="34" width="26" height="66" fill="var(--red)" transform="rotate(-12 55 67)"/><rect x="70" y="28" width="26" height="70" fill="var(--mustard)" transform="rotate(6 83 63)"/><rect x="96" y="38" width="24" height="60" fill="var(--pink)" transform="rotate(14 108 68)"/><rect x="22" y="84" width="118" height="58" fill="#C9A46A"/></g><rect x="56" y="102" width="50" height="20" fill="var(--news)" stroke="var(--line)" stroke-width="4"/></svg>`,
};

function lists() {
  const ev = $("[data-events]");
  if (ev) {
    ev.innerHTML = C.events.map((e, i) => `<li class="evt evt--${esc(e.colour)}" data-reveal><p class="evt__cap"><b>${esc(e.day)} ${esc(e.date)}</b>, ${esc(e.time)}</p><span class="evt__sfx" aria-hidden="true">${esc(e.sfx || "")}</span>${MOTIF[e.motif] || ""}<div class="evt__body"><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p><p class="evt__foot"><span>${esc(e.cost)}</span><button class="btn btn--paper" type="button" data-seat="${i}" aria-pressed="false">Save a seat</button></p></div></li>`).join("");
    ev.addEventListener("click", (x) => {
      const b = x.target.closest("[data-seat]"); if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "Seat saved" : "Save a seat";
      if (on && M && !reduced) M.animate(b, { scale: [0.86, 1.08, 1], rotate: [0, -3, 0] }, { duration: 0.32, ease: EASE });
    });
  }
  const pk = $("[data-picks]");
  if (pk) pk.innerHTML = C.picks.map((p, i) => { const s = byId(p.id); return `<article class="pick" data-reveal>${cover(s, { size: "sm", id: "pk" + i })}<div class="pick__say"><blockquote class="pick__box"><p class="pick__text">${esc(p.text)}</p></blockquote><p class="pick__who">${esc(p.who)}</p><p class="pick__t">On ${esc(s.title)} #${s.issue}</p></div></article>`; }).join("");
  const h = $("[data-hours]");
  if (h) {
    h.innerHTML = `<caption class="sr-only">Opening hours</caption><tbody>${C.hours.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("")}</tbody>`;
    const d = new Date().getDay(); const row = d === 1 ? 0 : d === 2 ? 1 : d === 3 ? 2 : d === 0 ? 4 : 3;
    h.rows[row]?.classList.add("is-today");
  }
  $$("[data-sample]").forEach((p) => { p.textContent = C.site.sample; });
  $$("[data-address]").forEach((p) => { p.textContent = C.site.address; });
}

/* Pull list page ---------------------------------------------------------------------------- */
function pullPage() {
  const grid = $("[data-series]");
  if (!grid) return;
  grid.innerHTML = C.series.map((s) => `<article class="ser" data-genre="${esc(s.genre)}">${cover(s, { id: "p" })}<h3>${esc(s.title)}</h3><p class="meta">${esc(s.genre)}. ${esc(s.creators)}. ${money(s.price)}, ${s.monthly === 1 ? "monthly" : "twice a month"}.</p><p>${esc(s.blurb)}</p><button class="btn btn--mustard" type="button" data-toggle="${s.id}" aria-pressed="false">Add to pull list</button></article>`).join("");
  const genres = ["All", ...new Set(C.series.map((s) => s.genre))];
  const f = $("[data-filters]");
  f.innerHTML = genres.map((g, i) => `<button class="btn ${i ? "btn--paper" : "btn--ink"}" type="button" aria-pressed="${!i}" data-g="${g}">${g}</button>`).join("");
  f.addEventListener("click", (e) => {
    const b = e.target.closest("[data-g]"); if (!b) return;
    $$("[data-g]", f).forEach((x) => { const on = x === b; x.setAttribute("aria-pressed", String(on)); x.classList.toggle("btn--ink", on); x.classList.toggle("btn--paper", !on); });
    $$(".ser", grid).forEach((s) => { s.hidden = !(b.dataset.g === "All" || s.dataset.genre === b.dataset.g); });
    if (M && !reduced) M.animate($$(".ser:not([hidden])", grid), { opacity: [0, 1], y: [10, 0] }, { duration: 0.24, delay: M.stagger(0.03), ease: EASE });
  });
  const sync = () => $$("[data-toggle]", grid).forEach((b) => { const on = pull.includes(b.dataset.toggle); b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "On your list" : "Add to pull list"; });
  grid.addEventListener("click", (e) => { const b = e.target.closest("[data-toggle]"); if (b) toggle(b.dataset.toggle); });
  const list = $("[data-sum-list]"), tot = $("[data-sum-total]");
  const sum = () => {
    list.innerHTML = pull.length ? pull.map((id) => { const s = byId(id); return `<li><span>${esc(s.title)}</span><span>${money(s.price * s.monthly)}</span></li>`; }).join("") : `<li class="empty">No series yet. Add some from the wall.</li>`;
    tot.textContent = pull.length ? `About ${money(monthly())} a month` : "";
  };
  listeners.push(sync, sum); sync(); sum();
  const form = $("[data-reserve]"), msg = $("[data-reserve-msg]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name, mail = form.elements.email;
    [name, mail].forEach((x) => x.removeAttribute("aria-invalid"));
    msg.classList.add("is-err");
    if (!pull.length) { msg.textContent = "Add at least one series first."; return; }
    if (!name.value.trim()) { name.setAttribute("aria-invalid", "true"); msg.textContent = "Add the name for your box."; name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim())) { mail.setAttribute("aria-invalid", "true"); msg.textContent = "Add an email so we can tell you when it lands."; mail.focus(); return; }
    msg.classList.remove("is-err");
    msg.textContent = `Box reserved for ${name.value.trim()}. Sample: nothing was sent.`;
    if (M && !reduced) M.animate(msg, { scale: [1.15, 1], rotate: [-3, 0] }, { duration: 0.3, ease: EASE });
  });
}

/* Scroll story: one purposeful scroll behaviour per section (Motion). Never on an element anime.js or
   the pull list already animates: the cover's inner art moves, not the cover; the event word, not the card. */
function scrollStory() {
  rise(".head, .pl-head, .lost__text", { children: true, y: 20, stagger: 0.07 });
  const hero = $("[data-page-hero]");
  if (hero) {
    linked("[data-hero-cover] > svg", { y: [0, -70], rotate: [0, 4] }, { target: hero, offset: ["start start", "end start"] });
    linked(".pn__dots", { y: [0, 48] }, { target: hero, offset: ["start start", "end start"] });
  }
  linked(".rack__list", { x: [36, -36] }, { target: "#rack" });
  linked(".longbox", { y: [70, 0] }, { target: ".box-sec", offset: ["start end", "center center"] });
  linked(".evt__sfx", { scale: [0.55, 1.08], rotate: [-18, -8], opacity: [0.3, 1] }, { each: true, offset: ["start end", "center center"] });
  linked(".pick__box", { y: [28, -14] }, { each: true });
  parallax(".visit__pic", { y: [36, -36] });
}

function boot() {
  if (!C) return;
  initThemeToggle($("[data-theme-toggle]"));
  counter();
  heroPage();
  rack();
  longbox();
  lists();
  pullPage();
  reveals();
  scrollStory();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
