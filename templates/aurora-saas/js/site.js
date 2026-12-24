/*
  site.js: Fieldline template behaviour.
    - anime.js 4.5.0 runs the signature: on load the light sweeps in from the left to the console's rollout,
      the headline rises line by line, and the kill switch drops the light to the horizon and lifts it back.
    - Motion 14.6.0 (window.Motion) runs UI motion: ray meters, the release stops, the ledger filter,
      the big switch, the price, entrances.
    - Scroll (Motion inView + scroll, js/scroll-motion.js): section heads rise once as they enter; the
      sky sinks behind the headline as the hero leaves; each release stop's time slides in beside its
      step; the kill band's rays lower into place; the flag ledger and the price quote rise to meet
      you; the code editor straightens as it passes; the closing aurora settles as you reach it.
      Changelog: the lake photo drifts as the head leaves, each entry rises. 404: the message lifts away.
  Transform and opacity only. Under reduced motion the sky is a still frame and changes are instant.
  Original work for Cardzo. MIT licence.
*/
import { animate as aAnimate, createTimeline } from "../engine/vendor/anime/anime.esm.min.js";
import { mountAurora } from "./aurora.js";
import { HERO, FLAGS, CODE, PRICING } from "./content.js";
import { buildRays, lightRays } from "./rays.js";
import { rise, linked } from "./scroll-motion.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const fmt = (n) => Math.round(n).toLocaleString("en-US");
const root = document.documentElement;
root.classList.add("ready");

/* ---------- theme ---------- */
let sky = null;
function syncThemeButton() {
  const dark = root.dataset.theme === "dark";
  $$("[data-theme-toggle]").forEach((b) => b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme"));
}
$$("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("fl-theme", next); } catch (e) {}
  syncThemeButton();
  if (sky) {
    if (reduced) { sky.state.day = next === "light" ? 1 : 0; sky.render(); }
    else aAnimate(sky.state, { day: next === "light" ? 1 : 0, duration: 900, ease: "outCubic", onUpdate: () => sky.render() });
  }
}));
syncThemeButton();

/* ---------- header and menu ---------- */
const head = $("[data-head]");
const hero = $("[data-hero]");
const darkTop = hero || $(".fl-pagehead") || $(".fl-404");
if (head && darkTop) {
  const solid = () => head.classList.toggle("is-solid", scrollY > 24);
  addEventListener("scroll", solid, { passive: true });
  solid();
} else if (head) head.classList.add("is-solid");
const menu = $("[data-menu]");
menu?.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  head.classList.toggle("is-open", open);
});
addEventListener("keydown", (e) => { if (e.key === "Escape" && menu?.getAttribute("aria-expanded") === "true") { menu.click(); menu.focus(); } });
$$("#fl-nav a").forEach((a) => a.addEventListener("click", () => { menu?.setAttribute("aria-expanded", "false"); head?.classList.remove("is-open"); }));

/* ---------- hero: the sky and the console ---------- */
const canvas = $("[data-sky]");
const range = $("[data-rollout]");
const pctOut = $("[data-console-pct]");
const usersOut = $("[data-console-users]");
const errOut = $("[data-console-err]");
const killBtn = $("[data-kill]");
const dot = $("[data-console-dot]");
let killed = false;

function consoleText(p) {
  pctOut.textContent = (killed ? 0 : p) + "%";
  usersOut.textContent = fmt(killed ? 0 : (HERO.users * p) / 100);
  errOut.textContent = killed ? "0.00%" : (0.17 + 0.0006 * p).toFixed(2) + "%";
  range.style.setProperty("--fill", p + "%");
}
if (canvas && range) {
  const narrow = matchMedia("(max-width: 760px)").matches;
  /* the horizon sits just above the headline, so the words always stand on the water */
  const title = $(".fl-hero__title");
  const hz = () => {
    const hr = hero.getBoundingClientRect(), tr = title.getBoundingClientRect();
    const v = Math.min(0.72, Math.max(0.3, (hr.bottom - tr.top + 22) / hr.height));
    hero.style.setProperty("--hz", v.toFixed(4));
    return v;
  };
  sky = mountAurora(canvas, { spread: reduced ? HERO.start / 100 : 0, day: root.dataset.theme === "light" ? 1 : 0, horizon: hz(), still: reduced, scale: narrow ? 0.7 : 0.6 });
  addEventListener("resize", () => { if (sky) { sky.state.horizon = hz(); sky.render(); } });
  if (sky) hero.classList.add("has-gl");
  range.value = HERO.start;
  consoleText(HERO.start);

  range.addEventListener("input", () => {
    const p = +range.value;
    if (killed) setKilled(false);
    consoleText(p);
    if (!sky) return;
    if (reduced) { sky.state.spread = p / 100; sky.render(); }
    else aAnimate(sky.state, { spread: p / 100, duration: 500, ease: "outCubic" });
  });

  function setKilled(v) {
    killed = v;
    killBtn.setAttribute("aria-pressed", String(v));
    killBtn.textContent = v ? "Turn it back on" : "Kill switch";
    dot.classList.toggle("is-off", v);
    consoleText(+range.value);
    if (!sky) return;
    if (reduced) { sky.state.power = v ? 0 : 1; sky.render(); return; }
    aAnimate(sky.state, v ? { power: 0, duration: 700, ease: "inQuad" } : { power: 1, duration: 1400, ease: "outCubic" });
  }
  killBtn.addEventListener("click", () => setKilled(!killed));

  /* the signature intro: light sweeps in from the left while the headline rises */
  if (!reduced) {
    const lines = $$(".fl-hero__title .fl-line > span");
    const tl = createTimeline({ defaults: { ease: "outCubic" } });
    if (sky) tl.add(sky.state, { spread: [0, HERO.start / 100], duration: 2600, ease: "inOutSine" }, 0);
    tl.add(lines, { translateY: ["105%", "0%"], opacity: [0, 1], duration: 300, delay: (_, i) => i * 90 }, 250)
      .add(".fl-hero__lead, .fl-hero__cta", { translateY: [14, 0], opacity: [0, 1], duration: 280, delay: (_, i) => i * 70 }, 520)
      .add(".fl-console", { translateY: [18, 0], opacity: [0, 1], duration: 300 }, 700);
    const counter = { p: 0 };
    tl.add(counter, { p: HERO.start, duration: 2300, ease: "inOutSine", onUpdate: () => { if (+range.value === HERO.start && !killed) consoleText(Math.round(counter.p)); } }, 300);
  }
}

/* ---------- 01 release stops ---------- */
const relRaysEl = $("[data-rel-rays]");
if (relRaysEl) {
  const rays = buildRays(relRaysEl);
  const pctEl = $("[data-rel-pct]"), usersEl = $("[data-rel-users]");
  const stops = $$("[data-stops] .fl-stop");
  let cur = -1, shown = 1;
  function setStop(i) {
    if (i === cur) return; cur = i;
    stops.forEach((s, k) => s.classList.toggle("is-active", k === i));
    const p = +stops[i].dataset.pct;
    usersEl.textContent = stops[i].dataset.users + (p === 100 ? " people, everyone," : " people");
    lightRays(rays, p);
    if (reduced || !M()) { pctEl.textContent = p; shown = p; return; }
    const from = shown; shown = p;
    M().animate(from, p, { duration: 0.28, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (pctEl.textContent = Math.round(v)) });
  }
  lightRays(rays, 1, true);
  setStop(0);
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setStop(stops.indexOf(e.target)); }), { rootMargin: "-45% 0px -45% 0px" });
  stops.forEach((s) => io.observe(s));
}

/* ---------- 02 kill band ---------- */
const band = $("[data-killband]");
if (band) {
  const rays = buildRays($(".fl-rays--band", band));
  lightRays(rays, rays.length, true);
  const sw = $("[data-bigswitch]"), st = $("[data-bigswitch-state]"), log = $("[data-log]");
  const regions = ["eu-west", "us-east", "ap-south", "us-west", "eu-north", "sa-east"];
  sw.addEventListener("click", () => {
    const on = sw.getAttribute("aria-checked") !== "true";
    sw.setAttribute("aria-checked", String(on));
    st.textContent = on ? "On" : "Off";
    band.classList.toggle("is-off", !on);
    lightRays(rays, on ? rays.length : 0);
    const base = new Date();
    const stamp = (ms) => { const d = new Date(base.getTime() + ms); return d.toTimeString().slice(0, 8) + "." + String(d.getMilliseconds()).padStart(3, "0"); };
    log.innerHTML = "";
    const lines = [[0, `switch set ${on ? "on" : "off"} by you`]].concat(regions.map((r, i) => [90 + i * 70 + (i % 2) * 31, `${r.padEnd(8, " ")} applied, ${on ? "showing" : "hidden"}`]));
    lines.forEach(([ms, text], i) => {
      const li = document.createElement("li");
      li.innerHTML = `<time>${stamp(ms)}</time> ${text}`;
      log.appendChild(li);
      if (!reduced && M()) M().animate(li, { opacity: [0, 1], transform: ["translateY(6px)", "none"] }, { duration: 0.2, delay: Math.min(ms / 1000, 0.6) });
    });
  });
}

/* ---------- 03 flags ledger ---------- */
const rowsEl = $("[data-flag-rows]");
if (rowsEl) {
  const label = { rolling: "Rolling", full: "Everyone", off: "Off" };
  rowsEl.innerHTML = FLAGS.map((f) => `
    <tr data-state="${f.state}">
      <th scope="row"><span class="mono">${f.name}</span></th>
      <td>${f.team}</td>
      <td class="muted">${f.audience}</td>
      <td class="fl-col-bar"><div class="fl-barcell"><span class="fl-bar" style="--p:${f.pct}%"><i></i></span><span class="mono fl-bar__n">${f.pct}%</span></div></td>
      <td><span class="fl-state fl-state--${f.state}">${label[f.state]}</span></td>
    </tr>`).join("");
  const counts = { all: FLAGS.length };
  FLAGS.forEach((f) => (counts[f.state] = (counts[f.state] || 0) + 1));
  $$("[data-count]").forEach((c) => (c.textContent = counts[c.dataset.count] || 0));
  const chips = $$("[data-flag-filter] button");
  chips.forEach((b) => b.addEventListener("click", () => {
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    const f = b.dataset.f;
    const rows = $$("tr", rowsEl);
    rows.forEach((r) => (r.hidden = !(f === "all" || r.dataset.state === f)));
    if (!reduced && M()) M().animate(rows.filter((r) => !r.hidden), { opacity: [0, 1], transform: ["translateY(6px)", "none"] }, { duration: 0.22, delay: M().stagger(0.04) });
  }));
  /* bars fill when the table comes into view */
  const bars = $$(".fl-bar", rowsEl);
  if (reduced || !M()) bars.forEach((b) => b.classList.add("is-in"));
  else M().inView(rowsEl, () => { bars.forEach((b, i) => setTimeout(() => b.classList.add("is-in"), i * 60)); }, { amount: 0.3 });
}

/* ---------- 04 code tabs ---------- */
const codeEl = $("[data-code]");
if (codeEl) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const paint = (src) => esc(src)
    .replace(/(&quot;|")([^"\n]*)"/g, '<span class="tk-s">"$2"</span>')
    .replace(/\b(import|from|const|await|if|return|func|fieldline|Fieldline)\b(?![^<]*<\/span>)/g, '<span class="tk-k">$1</span>');
  const tabs = $$("[data-code-tabs] [role=tab]");
  let lang = "js";
  const show = (l) => { lang = l; codeEl.innerHTML = paint(CODE[l]); tabs.forEach((t) => { const on = t.dataset.lang === l; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; }); };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(t.dataset.lang));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      n.focus(); show(n.dataset.lang);
    });
  });
  show("js");
  const copy = $("[data-copy]");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(CODE[lang]); copy.textContent = "Copied"; }
    catch (e) { copy.textContent = "Select and copy"; }
    setTimeout(() => (copy.textContent = "Copy"), 1600);
  });
}

/* ---------- 05 pricing calculator ---------- */
const mau = $("[data-mau]");
if (mau) {
  const P = PRICING;
  const out = $("[data-mau-out]"), planEl = $("[data-plan]"), priceEl = $("[data-price]"), perEl = $("[data-per]"), howEl = $("[data-how]"), incEl = $("[data-includes]"), cta = $("[data-plan-cta]");
  const billBtns = $$("[data-bill] button");
  let period = "month", lastPrice = null;
  const users = (s) => {
    const raw = P.minUsers * Math.pow(P.maxUsers / P.minUsers, s / 100);
    const mag = Math.pow(10, Math.floor(Math.log10(raw)) - 1);
    return Math.round(raw / mag) * mag;
  };
  /* tick positions follow the log scale */
  $$(".fl-price__ticks span").forEach((t) => {
    const v = { "1k": 1e3, "10k": 1e4, "100k": 1e5, "1M": 1e6, "2M": 2e6 }[t.textContent];
    t.style.left = (Math.log(v / P.minUsers) / Math.log(P.maxUsers / P.minUsers)) * 100 + "%";
  });
  function update() {
    const s = +mau.value, u = users(s);
    mau.style.setProperty("--fill", s + "%");
    out.textContent = fmt(u);
    let plan, monthly, how;
    if (u <= P.freeUpTo) { plan = "Free"; monthly = 0; how = `Free up to ${fmt(P.freeUpTo)} monthly users, for as long as you like.`; }
    else if (u <= P.team.upTo) {
      plan = "Team";
      const extra = Math.max(0, Math.ceil((u - P.team.included) / P.team.step));
      monthly = P.team.base + extra * P.team.perStep;
      how = `$${P.team.base} with ${fmt(P.team.included)} users, then $${P.team.perStep} for each ${fmt(P.team.step)} more.`;
    } else { plan = "Scale"; monthly = null; how = "Above a million monthly users we price by contract, with your own data region."; }
    planEl.textContent = plan;
    incEl.innerHTML = P.includes[plan].map((x) => `<li>${x}</li>`).join("");
    cta.textContent = plan === "Free" ? "Create a free project" : plan === "Team" ? "Start a 30-day trial" : "Talk to an engineer";
    howEl.textContent = how;
    if (monthly === null) { priceEl.textContent = "Let's talk"; perEl.textContent = ""; lastPrice = null; return; }
    const val = period === "year" ? monthly * P.yearlyMonthsPaid : monthly;
    perEl.textContent = monthly === 0 ? "forever" : period === "year" ? "per year" : "per month";
    if (reduced || !M() || lastPrice === null) priceEl.textContent = "$" + fmt(val);
    else M().animate(lastPrice, val, { duration: 0.24, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (priceEl.textContent = "$" + fmt(v)) });
    lastPrice = val;
  }
  mau.addEventListener("input", update);
  billBtns.forEach((b) => b.addEventListener("click", () => { period = b.dataset.period; billBtns.forEach((c) => c.setAttribute("aria-pressed", String(c === b))); lastPrice = null; update(); }));
  update();
}

/* ---------- 06 closing video and sign-up ---------- */
const vid = $("[data-close-video]");
if (vid && !reduced) {
  new IntersectionObserver((e) => { if (e[0].isIntersecting) { vid.preload = "auto"; vid.play().catch(() => {}); } else vid.pause(); }, { threshold: 0.2 }).observe(vid);
}
const form = $("[data-signup]");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = form.querySelector("input"), msg = $("[data-signup-msg]");
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
  form.classList.toggle("is-error", !ok);
  form.classList.toggle("is-done", ok);
  input.setAttribute("aria-invalid", String(!ok));
  msg.textContent = ok ? "Sample form: nothing was sent. Point it at your own list in js/site.js." : "That address looks incomplete. Try one like you@company.com.";
});

/* ---------- entrances (Motion) ---------- */
if (!reduced && M()) {
  $$("[data-in]").forEach((el) => {
    el.style.opacity = "0";
    M().inView(el, () => { M().animate(el, { opacity: [0, 1], transform: ["translateY(16px)", "none"] }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] }); }, { amount: 0.2 });
  });
}

/* ---------- scroll story (Motion inView + scroll): one behaviour per section, never on an element the
   anime.js intro, the ray meters or the filters already move ---------- */
function scrollStory() {
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  const arrive = (t) => ({ target: t, offset: ["start end", "center 72%"] });
  rise(".fl-release__stick, .fl-killgrid > div:first-child, .fl-flags__head, .fl-code__grid > div:first-child, .fl-price__calc", { children: true, y: 20, stagger: 0.06 });
  linked(".fl-sky", { y: [0, 64] }, leave(".fl-hero"));
  linked(".fl-stop__time", { x: [-28, 0], opacity: [0.4, 1] }, { each: true, offset: ["start end", "center 72%"] });
  linked(".fl-rays--band", { y: [-56, 0] }, arrive(".fl-kill-band"));
  linked(".fl-table-wrap", { y: [48, 0] }, arrive(".fl-table-wrap"));
  linked(".fl-editor", { y: [56, -8], rotate: [-1.5, 0] }, { target: ".fl-code" });
  linked(".fl-quote", { y: [56, 0] }, arrive(".fl-quote"));
  linked(".fl-close__vid", { scale: [1.14, 1.02], y: [-28, 0] }, { target: ".fl-close", offset: ["start end", "end end"] });
  linked(".fl-pagehead__img", { scale: [1.02, 1.12], y: [0, 40] }, leave(".fl-pagehead"));
  linked(".fl-404__in", { y: [0, -48] }, leave(".fl-404"));
}
scrollStory();
