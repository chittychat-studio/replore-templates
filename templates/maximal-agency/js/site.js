/*
  site.js: behaviour and motion for Racket (maximal creative agency). Content comes from content.js.

  Motion budget (loud, but every move is a reaction)
    - Signature (anime.js): the hero is a sticker sheet. On load the headline words drop in one by one,
      then eight stickers slap down on top of them in turn. Every sticker can be dragged anywhere in the
      hero and flung; it springs to rest inside the edges. "Shuffle the stickers" throws them all to new
      places, "Tidy up" sends them home. Keyboard: focus a sticker, move it with the arrow keys.
    - Work index (Motion + CSS): hovering or focusing a client floods the whole section with that
      project's colour, and its photo swaps inside the matching cut-out shape with a little twist.
    - Sections arrive once (Motion inView driving the engine's [data-reveal] styles, js/scroll-motion.js).
    - Scroll (Motion scroll): the headline lifts off the sticker sheet as the hero leaves; "Selected work"
      slides in; "What we make" runs sideways across its section; the service panels rise; "Clients said"
      tips upright; the pitch form rises; the footer word runs along the bottom. Case: the title lifts away,
      the facts slide in, the swatches rise, each shaped photo drifts in its cut-out, "Next" slides in.
      404: the zero hops up as you scroll.
  Transform and opacity only. Reduced motion: no drop-ins, no throws; stickers still move by drag or keys.
  Original work for Cardzo. MIT licence.
*/
import { reveals, linked } from "./scroll-motion.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, createDraggable, createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* Signature: the sticker sheet ----------------------------------------------------------- */
function stickers() {
  const hero = $("[data-hero]");
  if (!hero) return;
  const sts = $$(".st", hero);
  const area = $("[data-stickers]", hero);
  const drags = sts.map((el) => createDraggable(el, {
    container: area,
    containerPadding: 8,
    containerFriction: 0.8,
    releaseStiffness: 120,
    cursor: { onHover: "grab", onGrab: "grabbing" },
    onGrab: () => { el.classList.add("is-grabbed"); el.parentNode.append(el); },
    onRelease: () => el.classList.remove("is-grabbed"),
  }));

  // Keyboard: arrows move the focused sticker; shift moves further.
  sts.forEach((el, i) => el.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 60 : 20;
    const d = drags[i];
    const k = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!k) return;
    e.preventDefault();
    move(i, d.x + k[0], d.y + k[1], 160);
  }));

  // Keep a target inside the sticker area.
  const clampTo = (i, x, y) => {
    const el = sts[i], a = area.getBoundingClientRect(), r = el.getBoundingClientRect();
    const baseL = r.left - drags[i].x - a.left, baseT = r.top - drags[i].y - a.top;
    return [Math.max(-baseL, Math.min(a.width - r.width - baseL, x)), Math.max(-baseT, Math.min(a.height - r.height - baseT, y))];
  };
  const move = (i, x, y, dur = 700) => {
    const d = drags[i];
    [x, y] = clampTo(i, x, y);
    if (reduced) { d.x = x; d.y = y; return; }
    const o = { x: d.x, y: d.y };
    anime(o, { x, y, duration: dur, ease: dur > 300 ? "outBack(1.2)" : "outQuad", onUpdate: () => { d.x = o.x; d.y = o.y; } });
  };
  $("[data-shuffle]")?.addEventListener("click", () => {
    const a = area.getBoundingClientRect();
    sts.forEach((_, i) => setTimeout(() => move(i, (Math.random() - 0.5) * a.width * 0.7, (Math.random() - 0.5) * a.height * 0.6), reduced ? 0 : i * 45));
  });
  $("[data-tidy]")?.addEventListener("click", () => sts.forEach((_, i) => setTimeout(() => move(i, 0, 0, 520), reduced ? 0 : i * 40)));
  addEventListener("resize", () => sts.forEach((_, i) => { const [x, y] = clampTo(i, drags[i].x, drags[i].y); drags[i].x = x; drags[i].y = y; }));

  // Intro: words drop in, then stickers slap down (on inner bodies, so dragging stays free).
  if (reduced) return;
  const words = $$(".hero__title .w", hero);
  const bodies = sts.map((s) => $(".st__body", s));
  words.forEach((w) => { w.style.opacity = "0"; });
  bodies.forEach((b) => { b.style.opacity = "0"; });
  const tl = createTimeline({ defaults: { ease: "outBack(1.6)" } });
  tl.add(words, { opacity: [0, 1], translateY: ["-60%", "0%"], duration: 420, delay: stagger(90) }, 80)
    .add(bodies, { opacity: [0, 1], scale: [1.7, 1], duration: 360, delay: stagger(85) }, 620);
}

/* Work index: colour flood and shaped peek ------------------------------------------------ */
function work() {
  const sec = $("[data-work]"), list = $("[data-windex]");
  if (!sec || !list) return;
  list.innerHTML = C.work.map((w) => `<li class="wrow" data-reveal><a href="${w.href}" data-colour="${w.colour}" data-shape="${w.shape}" data-photo="${w.photo}"><span class="wrow__n">${w.n}</span><span class="wrow__c">${esc(w.client)}</span><span class="wrow__meta"><span>${esc(w.what)} <em>Sample</em></span><span>${w.year}</span></span><img class="wrow__img shape-${w.shape}" src="${w.photo}" width="720" height="900" alt="${esc(w.alt)}" loading="lazy" decoding="async"></a></li>`).join("");
  const peek = $("[data-peek]"), img = $("img", peek);
  let cur = "";
  const on = (a) => {
    sec.dataset.flood = a.dataset.colour;
    if (cur === a.dataset.photo) return;
    cur = a.dataset.photo;
    peek.className = `peek shape-${a.dataset.shape}`;
    img.src = a.dataset.photo;
    if (M && !reduced) M.animate(peek, { opacity: [0, 1], scale: [0.85, 1], rotate: [-8, 0] }, { duration: 0.32, ease: EASE });
  };
  $$("a", list).forEach((a) => { a.addEventListener("pointerenter", () => on(a)); a.addEventListener("focus", () => on(a)); });
  list.addEventListener("pointerleave", () => { delete sec.dataset.flood; });
  list.addEventListener("focusout", (e) => { if (!list.contains(e.relatedTarget)) delete sec.dataset.flood; });
  const first = $("a", list);
  peek.className = `peek shape-${first.dataset.shape}`;
}

function services() {
  const host = $("[data-services]");
  if (!host) return;
  host.innerHTML = C.services.map((s, i) => `<article class="panel" data-reveal><span class="panel__n">0${i + 1}</span><h3>${esc(s.title)}</h3><ul role="list">${s.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>`).join("");
}

function quotes() {
  const host = $("[data-quotes]");
  if (!host) return;
  host.innerHTML = C.quotes.map((q) => `<figure class="bub bg-${q.colour}" data-reveal><blockquote>${esc(q.text)}</blockquote><figcaption>${esc(q.who)} <span>(sample)</span></figcaption></figure>`).join("");
}

function pitch() {
  const form = $("[data-pitch]");
  if (!form) return;
  $("[data-types]").innerHTML = C.contact.types.map((t, i) => `<label><input type="radio" name="type" value="${esc(t)}"${i === 0 ? " checked" : ""}><span>${esc(t)}</span></label>`).join("");
  $("[data-budgets]").innerHTML = C.contact.budgets.map((t, i) => `<label><input type="radio" name="budget" value="${esc(t)}"${i === 1 ? " checked" : ""}><span>${esc(t)}</span></label>`).join("");
  const msg = $("[data-pitch-msg]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const mail = form.elements.email;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim())) {
      mail.setAttribute("aria-invalid", "true"); msg.classList.add("is-err");
      msg.textContent = mail.value.trim() ? "That email is missing a piece. Check it and press send again." : "We need an email to say hullo back.";
      mail.focus(); return;
    }
    mail.removeAttribute("aria-invalid"); msg.classList.remove("is-err");
    msg.textContent = `Sample form: we would now reply to ${mail.value.trim()} about ${form.elements.type.value.toLowerCase()}. Nothing was sent.`;
    if (M && !reduced) M.animate(msg, { opacity: [0, 1], y: [8, 0], rotate: [-2, 0] }, { duration: 0.28, ease: EASE });
  });
}

/* Case page: swatches copy their hex ----------------------------------------------------- */
function casePage() {
  const out = $("[data-sw-out]");
  if (!out) return;
  $$(".sw").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.hex); out.textContent = `Copied ${b.dataset.hex}.`; }
    catch { out.textContent = `${b.dataset.hex}. Your browser blocked copying.`; }
    if (M && !reduced) M.animate(b, { rotate: [0, -10, 6, 0], scale: [1, 1.08, 1] }, { duration: 0.3, ease: EASE });
  }));
}

/* Scroll story: one behaviour per section, never on a sticker (anime.js drags them), a [data-reveal]
   element, the peek (Motion hover) or anything with a hover transform; headings, lists and inner parts move. */
function scrollStory() {
  const settle = { offset: ["start end", "center 72%"] };
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  linked(".hero__in", { y: [0, -60] }, leave("[data-hero]"));
  linked(".work__head", { x: [-56, 0] }, { target: "#work", ...settle });
  linked(".services__title", { x: [72, 0] }, { target: "#services", ...settle });
  linked(".panels", { y: [48, 0] }, { target: "#services", ...settle });
  linked(".said__title", { rotate: [-6, 0], y: [30, 0] }, { target: "#said", ...settle });
  linked(".pitch", { y: [48, 0] }, { target: "#contact", ...settle });
  linked(".foot__word", { x: ["6%", "-4%"] }, { target: ".foot", offset: ["start end", "end end"] });
  linked(".case-hero h1", { y: [0, -40] }, leave(".case-hero"));
  linked(".facts", { x: [44, 0] }, settle);
  linked(".swatches", { y: [36, 0] }, settle);
  linked(".shapes img", { y: [28, -28] }, { each: true });
  linked(".next > span", { x: [-40, 0] }, { target: ".next", ...settle });
  linked(".lost__n span:nth-child(2)", { y: [0, -36] }, leave(".lost"));
}

function boot() {
  if (!C) return;
  initThemeToggle($("[data-theme-toggle]"));
  stickers();
  work();
  services();
  quotes();
  pitch();
  casePage();
  $$("[data-sample]").forEach((p) => { p.textContent = C.site.sample; });
  reveals();
  scrollStory();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
