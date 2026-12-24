/*
  site.js: behaviour and motion for Kontur (Raster template). Copy comes from content.js (window.CONTENT),
  artwork from art.js.

  Motion budget
    - Signature (anime.js, wall clock): the hero poster changes by grid column. The next poster rises in
      six column strips, left to right, each 70 ms after the last, so you watch the grid build it. Every
      4.5 s, with Prev, Next and Pause; it stops off screen and in a hidden tab.
    - Intro (anime.js): the letters of the wordmark rise from their baseline, then the yellow square drops
      into place as the full stop.
    - Process chart (Motion): bars grow from their start week; switching project type moves and resizes
      every bar to its new weeks.
    - Statement (Motion scroll): the outline word runs sideways with the scroll.
    - Sections arrive once (engine reveal styles, Motion inView decides when). Transform and opacity only.
    - Scroll (Motion scroll, js/scroll-motion.js): as the hero leaves, the poster lifts and the wordmark sinks;
      each section number slides in to its column; the work tiles open to full size on the grid; the
      discipline rows rise in order; the studio list climbs beside the photo; the address follows the brief
      up the yellow band; the footer mark slides in. Case study: the poster set opens the same way. 404: the
      yellow full stop turns as you scroll.
  Reduced motion: posters change only when asked, bars and words are in place, nothing runs sideways.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { art } from "./art.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (n) => String(n).padStart(2, "0");

/* Shared ------------------------------------------------------------------------------------------- */
function shared() {
  const bar = $("[data-bar]");
  if (bar) { const on = () => bar.classList.toggle("is-scrolled", scrollY > 8); addEventListener("scroll", on, { passive: true }); on(); }
  initThemeToggle($("[data-theme-toggle]"));
  $$("[data-footnote]").forEach((el) => { el.textContent = C.site.footnote; });
  $$("[data-addr]").forEach((el) => { el.innerHTML = C.site.address.map(esc).join("<br>"); });
  $$("[data-email]").forEach((el) => { el.textContent = C.site.email; el.href = "mailto:" + C.site.email; });
  $$("[data-phone]").forEach((el) => { el.textContent = C.site.phone + " (sample)"; });
}

/* Hero: wordmark intro ---------------------------------------------------------------------------------- */
function wordmark() {
  const w = $("[data-word]");
  if (!w) return;
  w.innerHTML = [...w.textContent].map((ch) => `<span class="ch" style="display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:0.08em;margin-bottom:-0.08em"><span style="display:inline-block">${esc(ch)}</span></span>`).join("");
  if (reduced) return;
  const inner = $$(".ch > span", w);
  const stop = $("[data-stop]");
  inner.forEach((s) => { s.style.transform = "translateY(105%)"; });
  stop.style.opacity = "0";
  anime(inner, { translateY: ["105%", "0%"], duration: 620, delay: stagger(55), ease: "outExpo" });
  anime(stop, { opacity: [0, 1], translateY: ["-1.2em", "0em"], duration: 520, delay: 520, ease: "outBack(1.4)" });
}

/* Signature: the poster that changes column by column ------------------------------------------------------- */
function posters() {
  const root = $("[data-poster]");
  if (!root) return;
  const frame = $("[data-poster-frame]", root);
  const title = $("[data-poster-title]", root), meta = $("[data-poster-meta]", root), num = $("[data-poster-n]", root);
  const btnPause = $("[data-poster-pause]", root);
  const list = C.posters;
  const COLS = 6;
  let i = 0, busy = false, paused = false, visible = true, timer = null;

  const cur = document.createElement("div");
  cur.style.cssText = "position:absolute;inset:0";
  cur.innerHTML = art(list[0].art);
  frame.append(cur);
  const wall = $("[data-wall]");
  if (wall) wall.innerHTML = list.map((p, k) => `<li><button type="button" data-go="${k}" aria-current="${k === 0}"><span class="wall__n">${pad(k + 1)}</span><span>${esc(p.title)}</span><span>${esc(p.meta)}</span></button></li>`).join("");
  wall?.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) { go(Number(b.dataset.go)); schedule(); } });
  const label = (k) => {
    $$("[data-go]", wall || document).forEach((b) => b.setAttribute("aria-current", String(Number(b.dataset.go) === k)));
    title.textContent = list[k].title;
    meta.textContent = list[k].meta + ". Sample.";
    num.textContent = `${pad(k + 1)}/${pad(list.length)}`;
  };
  label(0);

  function go(k) {
    if (busy) return;
    k = (k + list.length) % list.length;
    if (k === i) return;
    const svg = art(list[k].art);
    label(k);
    if (reduced) { cur.innerHTML = svg; i = k; return; }
    busy = true;
    const strips = [];
    for (let c = 0; c < COLS; c++) {
      const s = document.createElement("div");
      s.className = "poster__strip";
      s.style.left = `${(c * 100) / COLS}%`;
      s.style.width = `${100 / COLS + 0.4}%`;
      s.innerHTML = `<div style="left:${-c * 100}%;width:${COLS * 100}%">${svg}</div>`;
      s.firstChild.firstChild.setAttribute("aria-hidden", "true");
      s.style.transform = "translateY(100%)";
      frame.append(s);
      strips.push(s);
    }
    anime(strips, {
      translateY: ["100%", "0%"], duration: 560, delay: stagger(70), ease: "inOutQuart",
      onComplete: () => { cur.innerHTML = svg; strips.forEach((s) => s.remove()); i = k; busy = false; },
    });
  }
  const schedule = () => {
    clearInterval(timer);
    if (reduced || paused || !visible || document.hidden) return;
    timer = setInterval(() => go(i + 1), 4500);
  };
  $("[data-poster-next]", root).addEventListener("click", () => { go(i + 1); schedule(); });
  $("[data-poster-prev]", root).addEventListener("click", () => { go(i - 1); schedule(); });
  btnPause.addEventListener("click", () => {
    paused = !paused;
    btnPause.textContent = paused ? "Play" : "Pause";
    btnPause.setAttribute("aria-pressed", String(paused));
    schedule();
  });
  if (reduced) { btnPause.hidden = true; return; }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; schedule(); }).observe(root);
  document.addEventListener("visibilitychange", schedule);
  schedule();
}

/* Work ---------------------------------------------------------------------------------------------------- */
function workTiles(target, items) {
  target.innerHTML = items.map((w, n) => {
    const media = w.photo
      ? `<img src="${esc(w.photo)}" alt="${esc(w.alt)}" loading="lazy" decoding="async">`
      : art(w.art);
    const cap = `<figcaption class="cap"><span class="cap__title">${esc(w.client)}</span><span class="cap__meta">${esc(w.what)}, ${esc(w.year)}</span><span class="cap__n">${pad(n + 1)}</span></figcaption>`;
    const inner = `<div class="work__media">${media}</div>${cap}`;
    return w.slug === "rheinorchester"
      ? `<a class="work__item work__item--${w.size}" href="work.html" data-reveal><figure>${inner}</figure><span class="sr-only">Read the case study</span></a>`
      : `<figure class="work__item work__item--${w.size}" data-reveal>${inner}</figure>`;
  }).join("");
}
function work() {
  const el = $("[data-work]");
  if (el) workTiles(el, C.work);
}

/* Disciplines ------------------------------------------------------------------------------------------- */
function disciplines() {
  const tb = $("[data-disc] tbody");
  if (!tb) return;
  tb.innerHTML = C.disciplines.map((d) => `<tr><th scope="row">${esc(d.name)}</th><td>${esc(d.gets)}</td><td>${esc(d.weeks)}</td></tr>`).join("");
}

/* Process chart ------------------------------------------------------------------------------------------- */
function chart() {
  const root = $("[data-chart]");
  if (!root) return;
  const tabs = $("[data-tabs]"), weeks = $("[data-weeks]"), rows = $("[data-rows]"), total = $("[data-chart-total]");
  tabs.innerHTML = C.plans.map((p, k) => `<button type="button" role="tab" aria-selected="${k === 0}" data-plan="${p.id}">${esc(p.label)}</button>`).join("");
  const names = C.plans[0].phases.map((ph) => ph.name);
  rows.innerHTML = names.map(() => `<li class="chart__row"><p class="chart__name"></p><div class="chart__track"><span class="chart__bar"></span><span class="chart__len"></span></div></li>`).join("");
  const rowEls = $$(".chart__row", rows);
  let shown = false;

  const tf = (ph, n) => `translateX(${(ph.start / n) * 100}%) scaleX(${ph.len / n})`;
  function set(plan, animateIt) {
    const n = plan.weeks;
    root.style.setProperty("--weeks", n);
    weeks.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
    weeks.innerHTML = Array.from({ length: n }, (_, k) => `<span>${k + 1}</span>`).join("");
    $$(".chart__track", rows).forEach((t) => t.style.setProperty("--weeks", n));
    total.textContent = `${plan.label}: ${n} weeks from first meeting to hand-over.`;
    plan.phases.forEach((ph, k) => {
      const row = rowEls[k];
      $(".chart__name", row).innerHTML = `${esc(ph.name)}<small>${esc(ph.note)}</small>`;
      const bar = $(".chart__bar", row), len = $(".chart__len", row);
      bar.classList.toggle("is-key", !!ph.key);
      len.classList.toggle("is-key", !!ph.key);
      len.style.left = `${(ph.start / n) * 100}%`;
      len.textContent = `${ph.len} wk`;
      if (animateIt && M && !reduced) {
        M.animate(bar, { transform: tf(ph, n) }, { duration: 0.5, delay: k * 0.04, ease: EASE });
        M.animate(len, { opacity: [0, 1] }, { duration: 0.3, delay: 0.25 + k * 0.04 });
      } else bar.style.transform = tf(ph, n);
    });
  }
  set(C.plans[0], false);
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-plan]");
    if (!b) return;
    $$("[data-plan]", tabs).forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    set(C.plans.find((p) => p.id === b.dataset.plan), shown);
  });
  tabs.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const bs = $$("[data-plan]", tabs), k = bs.indexOf(document.activeElement);
    const nx = bs[(k + (e.key === "ArrowRight" ? 1 : -1) + bs.length) % bs.length];
    nx.focus(); nx.click();
  });
  if (reduced || !M) { shown = true; return; }
  const bars = $$(".chart__bar", rows), lens = $$(".chart__len", rows);
  const plan0 = C.plans[0];
  bars.forEach((b, k) => { b.style.transform = `translateX(${(plan0.phases[k].start / plan0.weeks) * 100}%) scaleX(0)`; });
  lens.forEach((l) => { l.style.opacity = "0"; });
  M.inView(root, () => {
    bars.forEach((b, k) => M.animate(b, { transform: tf(plan0.phases[k], plan0.weeks) }, { duration: 0.7, delay: 0.15 + k * 0.22, ease: [0.65, 0, 0.35, 1] }));
    lens.forEach((l, k) => M.animate(l, { opacity: [0, 1] }, { duration: 0.3, delay: 0.6 + k * 0.22 }));
    setTimeout(() => { shown = true; }, 1600);
  }, { amount: 0.4 });
}

/* Statement: the outline word runs with the scroll ------------------------------------------------------ */
function statement() {
  const run = $("[data-run]");
  if (!run || reduced || !M || !M.scroll) return;
  M.scroll(M.animate(run, { transform: ["translateX(0%)", "translateX(-28%)"] }, { ease: "linear" }), { target: run.closest("section"), offset: ["start end", "end start"] });
}

/* Scroll story (Motion scroll): one behaviour per section, never on an element anime.js (wordmark letters,
   poster strips), Motion (chart bars, outline word), the reveal ([data-reveal]) or a hover transition moves. */
function scrollStory() {
  const hero = $(".hero");
  if (hero) {
    const leave = { target: hero, offset: ["start start", "end start"] };
    linked(".poster", { y: [0, -60] }, leave);
    linked(".hero__word", { y: [0, 40] }, leave);
  }
  linked(".shead__n", { x: [-32, 0] }, { each: true, offset: ["start end", "center center"] });
  linked(".work__media", { scale: [0.93, 1] }, { each: true, offset: ["start end", "center center"] });
  rise("[data-disc] tbody", { children: true, y: 16, stagger: 0.06 });
  if (matchMedia("(min-width: 64.01rem)").matches) linked(".studio__list", { y: [70, 0] }, { target: ".studio", offset: ["start end", "center center"] });
  linked(".contact__addr", { y: [80, 0] }, { target: ".contact", offset: ["start end", "center center"] });
  linked(".foot__mark", { x: [-40, 0] }, { target: ".foot", offset: ["start end", "end end"] });
  linked(".nf__code span:last-child", { rotate: [0, 45] }, { target: ".nf", offset: ["start start", "end start"] });
}

/* Studio ------------------------------------------------------------------------------------------------- */
function people() {
  const ol = $("[data-people]");
  if (ol) ol.innerHTML = C.people.map(([n, r]) => `<li data-reveal><span>${esc(n)}</span><span>${esc(r)}</span></li>`).join("");
}

/* Brief form: empty, invalid, sending, sent ----------------------------------------------------------------- */
function brief() {
  const form = $("[data-brief]");
  if (!form) return;
  const msg = $("[data-brief-msg]", form), btn = $("[data-brief-btn]", form);
  const def = msg.textContent;
  const say = (t, st) => { msg.textContent = t; form.dataset.state = st; if (M && !reduced) M.animate(msg, { opacity: [0, 1], y: [4, 0] }, { duration: 0.2, ease: EASE }); };
  $$("input, textarea", form).forEach((f) => f.addEventListener("input", () => { f.removeAttribute("aria-invalid"); if (form.dataset.state === "error") say(def, ""); }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim(), email = form.email.value.trim(), m = form.message.value.trim();
    const bad = [];
    if (!name) bad.push([form.name, "your name"]);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad.push([form.email, "an email we can answer"]);
    if (m.length < 10) bad.push([form.message, "a sentence about the project"]);
    $$("[aria-invalid]", form).forEach((f) => f.removeAttribute("aria-invalid"));
    if (bad.length) {
      bad.forEach(([f]) => f.setAttribute("aria-invalid", "true"));
      say("Missing: " + bad.map((b) => b[1]).join(", ") + ".", "error");
      bad[0][0].focus();
      return;
    }
    btn.disabled = true; btn.textContent = "Sending";
    say("Sending the brief.", "loading");
    // Replace this timeout with a POST to your form service or inbox.
    setTimeout(() => {
      btn.textContent = "Sent";
      say(`Thank you, ${name}. Lea or Jonas will write to ${email} within two working days. (Sample form: nothing was sent.)`, "sent");
      form.reset();
      setTimeout(() => { btn.disabled = false; btn.textContent = "Send the brief"; }, 2400);
    }, 900);
  });
}

/* Case study page ------------------------------------------------------------------------------------------- */
function study() {
  const root = $("[data-study]");
  if (!root) return;
  const s = C.study;
  $("[data-study-title]").textContent = s.title;
  $("[data-study-lead]").textContent = s.lead;
  $("[data-study-meta]").innerHTML = s.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  $("[data-study-set]").innerHTML = C.posters.map((p, n) => `<figure data-reveal><div class="work__media">${art(p.art)}</div><figcaption class="cap"><span class="cap__title">${esc(p.title)}</span><span class="cap__meta">${esc(p.meta)}</span><span class="cap__n">${pad(n + 1)}</span></figcaption></figure>`).join("");
  $("[data-study-body]").innerHTML = s.sections.map((x, n) => `<section class="case__part" data-reveal><p class="shead__n">${pad(n + 1)}</p><h2>${esc(x.h)}</h2><p>${esc(x.p)}</p></section>`).join("")
    + `<table class="disc case__spec" data-reveal><caption class="sr-only">Specification</caption><tbody>${s.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td colspan="2">${esc(v)}</td></tr>`).join("")}</tbody></table>`;
}

shared();
wordmark();
posters();
work();
disciplines();
chart();
statement();
people();
brief();
study();
reveals();
scrollStory();
