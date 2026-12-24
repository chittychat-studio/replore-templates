/*
  home.js: the Linewise home page.
  - Hero: today's line is written into the phone letter by letter while a fountain-pen nib rides the ink (anime.js),
    then the mood doodle draws; the marker swipe goes on behind "One line".
  - Try it (the signature): type a line and press Write it in; it is written into the open notebook in the same
    hand, nib and all.
  - A year of lines (Motion scroll): the 365-dot grid fills in day by day as you scroll through it, the count runs,
    and the three opened days light up as the fill reaches them.
  - Inside, prompts (the card shuffle), private, pricing, final call: one scroll-linked behaviour each.
  Transform and opacity only (plus SVG stroke drawing); reduced motion shows everything finished.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";
import { M, reduced, EASE, $, $$, esc, pend, drawPens, swipeIn, toast, write, watch } from "./site.js";
import { APP, HERO_ENTRY, MOODS, HIGHLIGHTS, FEATURES, PROMPTS, PRIVATE, PLANS } from "./content.js";
import { arrow, mood, LOCK, STRIKE, CHECK } from "./doodles.js";

const today = new Date();
const long = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
$$("[data-today]").forEach((el) => (el.textContent = long(today)));
const yest = new Date(today); yest.setDate(today.getDate() - 1);
const y = $("[data-yesterday]"); if (y) y.textContent = long(yest);
const clk = $("[data-clock]"); if (clk) clk.textContent = `${String(today.getHours()).padStart(2, "0")}:${String(today.getMinutes()).padStart(2, "0")}`;

/* ---------- hero ---------- */
(function hero() {
  $("[data-hero-mood]").innerHTML = mood(HERO_ENTRY.mood);
  const rise = $$(".hero [data-rise]");
  pend($(".hero"));
  if (reduced || !M) {
    rise.forEach((el) => (el.style.opacity = 1));
    $("[data-hero-line]").textContent = HERO_ENTRY.line;
    drawPens($$(".hero .pen"));
    return;
  }
  $$(".hero .swipe").forEach((s) => (s.style.transform = "scaleX(0)"));
  rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.32, delay: 0.05 + i * 0.07, ease: EASE }));
  swipeIn($(".hero"), 0.5);
  drawPens($$(".hero__note .pen"), { start: 900 });
  M.animate($(".ribbon"), { rotate: [8, -4, 2, 0] }, { duration: 1.4, delay: 0.4, ease: "easeOut" });
  write($("[data-writing]"), HERO_ENTRY.line, { perChar: 55, delay: 900 }).then(() => drawPens($$(".phone__mood .pen"), { duration: 700 }));
  // scroll: the phone tips upright and lifts as you leave the hero
  if (M.scroll) M.scroll(M.animate($(".phone"), { rotate: [2.5, -2], y: [0, -50] }, { ease: "linear" }), { target: $(".hero"), offset: ["start start", "end start"] });
})();

/* ---------- early access forms ---------- */
$$("[data-join]").forEach((f) => {
  const msg = $("[data-join-msg]", f), input = $("input", f);
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    input.setAttribute("aria-invalid", String(!ok));
    msg.classList.toggle("is-bad", !ok);
    if (!ok) { msg.textContent = "that address looks unfinished"; input.focus(); return; }
    msg.textContent = "you're on the list. see you tomorrow. (sample: nothing was sent)";
    input.value = "";
  });
});

/* ---------- try it: the signature ---------- */
(function tryIt() {
  const f = $("[data-try]"), ta = $("textarea", f), count = $("[data-count]"), box = $("[data-book-writing]");
  const upd = () => (count.textContent = `${ta.value.length} of 90`);
  ta.addEventListener("input", upd); upd();
  let busy = false;
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = ta.value.trim().replace(/\s+/g, " ");
    if (!text) { toast("Write a few words first."); ta.focus(); return; }
    if (busy) return;
    busy = true;
    await write(box, text, { perChar: 50 });
    busy = false;
  });
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
  if (M && M.scroll && !reduced) M.scroll(M.animate($(".book"), { y: [50, 0], rotate: [1.5, 0] }, { ease: "linear" }), { target: $(".book"), offset: ["start end", "start 55%"] });
})();

/* ---------- a year of lines ---------- */
(function year() {
  const grid = $("[data-dots]");
  const ink = Object.fromEntries(MOODS.map((m) => [m.id, m.ink]));
  let s = 11;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const days = Array.from({ length: 365 }, (_, i) => {
    const hl = HIGHLIGHTS.find((h) => h.day === i + 1);
    if (hl) return hl.mood;
    if (rnd() < 0.12) return null; // a missed evening: an empty dot
    const winter = Math.cos(((i + 10) / 365) * Math.PI * 2); // a little heavier in winter
    const r = rnd() + winter * 0.12;
    return r > 0.78 ? "heavy" : r > 0.48 ? "flat" : r > 0.22 ? "calm" : "bright";
  });
  grid.innerHTML = days.map((m, i) => { const hl = HIGHLIGHTS.findIndex((h) => h.day === i + 1); return `<span class="dot${hl >= 0 ? " is-hl" : ""}"${hl >= 0 ? ` data-n="${["a", "b", "c"][hl]}"` : ""}>${m ? `<i style="--ink-c:${ink[m]}"></i>` : ""}</span>`; }).join("");
  $("[data-legend]").innerHTML = MOODS.map((m) => `<span><i style="background:${m.ink}"></i>${m.label}</span>`).join("") + `<span><i style="box-shadow:inset 0 0 0 1.5px var(--rule)"></i>a missed evening</span>`;
  const fmt = (n) => { const d = new Date(2026, 0, n); return d.toLocaleDateString("en-GB", { day: "numeric", month: "long" }); };
  $("[data-opened]").innerHTML = HIGHLIGHTS.map((h, i) => `<li style="border-left-color:${ink[h.mood]}"><p class="opened__n">${["a", "b", "c"][i]}. day ${h.day}, ${fmt(h.day)}</p><p class="opened__line">${esc(h.line)}</p></li>`).join("");
  const fills = $$(".dot i", grid), dots = $$(".dot", grid), opened = $$("[data-opened] li"), countEl = $("[data-year-count]");
  const total = fills.length;
  let shown = -1, most = 0;
  const paint = (p) => {
    most = Math.max(most, Math.min(1, Math.max(0, p))); // filled once: the year never empties as you scroll back
    const upto = Math.round(most * 365);
    if (upto === shown) return;
    shown = upto;
    let written = 0;
    dots.forEach((d, i) => { const f = d.firstElementChild; if (!f) return; const on = i < upto; if (on) written++; f.style.transform = on ? "scale(1)" : "scale(0)"; });
    countEl.textContent = `${written} written`;
    HIGHLIGHTS.forEach((h, i) => { const on = upto >= h.day; opened[i].style.opacity = on ? 1 : 0.35; opened[i].style.transform = on ? "none" : "translateX(10px)"; });
  };
  fills.forEach((f) => (f.style.transition = reduced ? "none" : "transform 220ms cubic-bezier(.22,1,.36,1)"));
  opened.forEach((o) => (o.style.transition = reduced ? "none" : "opacity 240ms ease-out, transform 240ms ease-out"));
  if (reduced || !M || !M.scroll) { paint(1); countEl.textContent = `${total} written`; return; }
  paint(0);
  M.scroll((p) => paint(p), { target: $(".dots"), offset: ["start 85%", "end 45%"] });
})();

/* ---------- what's inside ---------- */
(function inside() {
  const L = FEATURES.filter((f) => f.side === "l"), R = FEATURES.filter((f) => f.side === "r");
  const item = (f, dir) => `<li data-reveal>${arrow(dir)}<p class="notes__t">${esc(f.title)}</p><p class="notes__x">${esc(f.text)}</p></li>`;
  $("[data-notes-l]").innerHTML = L.map((f) => item(f, "r")).join("");
  $("[data-notes-r]").innerHTML = R.map((f) => item(f, "r")).join("");
  $("[data-screen-moods]").innerHTML = MOODS.map((m) => `<i style="background:${m.ink}" title="${m.label}"></i>`).join("");
  const host = $("[data-annotated]");
  pend(host);
  const go = () => drawPens($$(".pen", host), { duration: 500, each: 110, start: 300 });
  if (reduced || !M) go(); else M.inView(host, go, { amount: 0.3 });
  if (M && M.scroll && !reduced) M.scroll(M.animate($(".screen"), { scale: [0.93, 1], rotate: [-1.5, 0] }, { ease: "linear" }), { target: host, offset: ["start end", "center 60%"] });
})();

/* ---------- prompts: the card shuffle ---------- */
(function deck() {
  const deck = $("[data-deck]");
  deck.innerHTML = PROMPTS.map((p) => `<article class="pcard"><p class="pcard__k">${esc(p.k)}</p><p class="pcard__q">${esc(p.q)}</p><p class="pcard__hint">${esc(p.hint)}</p></article>`).join("");
  const cards = $$(".pcard", deck);
  let order = cards.map((_, i) => i); // order[0] is the top card
  const rest = (depth) => `translate(0px, ${depth * 8}px) scale(${1 - depth * 0.035}) rotate(0deg)`;
  const set = (instant) => {
    order.forEach((ci, depth) => {
      const c = cards[ci];
      c.style.zIndex = String(cards.length - depth);
      c.setAttribute("aria-hidden", String(depth !== 0));
      if (instant || reduced || !M) c.style.transform = rest(depth);
      else M.animate(c, { transform: rest(depth) }, { duration: 0.48, ease: EASE });
    });
  };
  set(true);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const next = async (animateIt = true) => {
    const top = cards[order[0]];
    if (animateIt && M && !reduced) { await M.animate(top, { transform: "translate(110%, -4%) rotate(6deg)" }, { duration: 0.42, ease: EASE }).finished; }
    order = [...order.slice(1), order[0]];
    set(!animateIt);
  };
  const prev = async () => {
    const last = order[order.length - 1];
    order = [last, ...order.slice(0, -1)];
    const c = cards[last];
    if (M && !reduced) { c.style.zIndex = String(cards.length + 1); c.style.transform = "translate(-110%, -4%) rotate(-6deg)"; }
    set(false);
  };
  const fan = async () => {
    const n = cards.length;
    order.forEach((ci, depth) => { const a = (depth - (n - 1) / 2) * (44 / (n - 1)); M.animate(cards[ci], { transform: `translate(0px, 0px) scale(1) rotate(${-a}deg)` }, { duration: 0.7, ease: EASE }); });
    await wait(700 + 900);
    set(false);
    await wait(550 + 650);
  };
  let paused = false, visible = false, hover = false, running = false;
  const pauseBtn = $("[data-pause]");
  const active = () => !paused && visible && !hover && !document.hidden && !deck.contains(document.activeElement);
  async function loop() {
    if (running) return; running = true;
    while (active()) {
      await fan(); if (!active()) break;
      for (let k = 0; k < 3 && active(); k++) { await next(true); await wait(900); }
    }
    running = false;
  }
  $("[data-next]").addEventListener("click", () => next(!reduced));
  $("[data-prev]").addEventListener("click", prev);
  if (reduced || !M) { pauseBtn.hidden = true; return; }
  pauseBtn.addEventListener("click", () => { paused = !paused; pauseBtn.setAttribute("aria-pressed", String(paused)); pauseBtn.textContent = paused ? "Play" : "Pause"; if (!paused) loop(); });
  deck.addEventListener("pointerenter", () => (hover = true));
  deck.addEventListener("pointerleave", () => { hover = false; loop(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) loop(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(deck);
  if (M.scroll) M.scroll(M.animate($(".deckwrap"), { y: [40, 0] }, { ease: "linear" }), { target: $(".prompts"), offset: ["start end", "start 40%"] });
})();

/* ---------- private by default ---------- */
(function priv() {
  const lockEl = $("[data-lock]");
  lockEl.innerHTML = LOCK;
  $("[data-private]").innerHTML = PRIVATE.map((p) => p.never
    ? `<li class="is-never"><span class="never">${esc(p.text)}${STRIKE}</span></li>`
    : `<li>${CHECK}<span>${esc(p.text)}</span></li>`).join("");
  const sec = $(".private");
  pend(sec);
  const go = () => { drawPens($$(".lock .pen", sec), { duration: 700, each: 200 }); drawPens($$(".privlist .pen", sec), { duration: 420, each: 160, start: 500 }); };
  if (reduced || !M) go(); else M.inView(sec, go, { amount: 0.3 });
  if (M && M.scroll && !reduced) M.scroll(M.animate(lockEl, { rotate: [-12, 6], y: [30, -20] }, { ease: "linear" }), { target: sec, offset: ["start end", "end start"] });
})();

/* ---------- pricing ---------- */
(function pricing() {
  const box = $("[data-plans]"), save = $("[data-save]");
  const keeper = PLANS.find((p) => p.id === "keeper");
  save.textContent = `save ${APP.currency}${keeper.monthly * 12 - keeper.yearly} a year`;
  const draw = (cycle) => {
    box.innerHTML = PLANS.map((p) => {
      const price = cycle === "yearly" ? p.yearly : p.monthly;
      const per = p.monthly === 0 ? "for good" : cycle === "yearly" ? `a year (${APP.currency}${(p.yearly / 12).toFixed(2)} a month)` : "a month";
      return `<article class="plan plan--${p.id}"><h3 class="plan__name">${esc(p.name)}</h3>
        <p class="plan__price">${APP.currency}${price} <small>${per}</small></p>
        ${p.id === "keeper" ? `<p class="plan__note">${esc(p.note)}</p>` : ""}
        <ul role="list">${p.items.map((t) => `<li>${CHECK}<span>${esc(t)}</span></li>`).join("")}</ul>
        <a class="btn${p.id === "free" ? " btn--line" : ""}" href="#join">${p.id === "free" ? "Start writing" : "Become a Keeper"}</a></article>`;
    }).join("");
    if (M && !reduced) M.animate($$(".plan__price", box), { opacity: [0.3, 1], y: [-6, 0] }, { duration: 0.24 });
    if (drawn) { $$(".pen", box).forEach((p) => p.setAttribute("data-pending", "")); drawPens($$(".pen", box), { duration: 300, each: 60 }); }
  };
  let drawn = false;
  draw("yearly");
  drawn = true;
  $$(".billing input").forEach((r) => r.addEventListener("change", () => draw(r.value)));
  if (M && M.scroll && !reduced && window.matchMedia("(min-width: 760px)").matches) M.scroll(M.animate(box, { y: [40, 0] }, { ease: "linear" }), { target: $(".pricing"), offset: ["start end", "start 35%"] });
})();

/* ---------- final call: "See you tomorrow." is written in, and tilts as you reach the end ---------- */
(function final() {
  const t = $("[data-final]");
  const text = t.textContent;
  t.setAttribute("aria-label", text);
  // letters grouped by word so a word never breaks across lines
  t.innerHTML = text.split(" ").map((w) => `<span class="word" aria-hidden="true">${[...w].map((c) => `<span class="ch">${esc(c)}</span>`).join("")}</span>`).join(" ");
  const chars = $$(".ch", t);
  if (reduced || !M) return;
  chars.forEach((c) => (c.style.opacity = 0));
  M.inView(t, () => animate(chars, { opacity: [0, 1], translateY: [6, 0], duration: 220, delay: stagger(70), ease: "out(2)" }), { amount: 0.6 });
  if (M.scroll) M.scroll(M.animate(t, { rotate: [-5, -1] }, { ease: "linear" }), { target: $(".final"), offset: ["start end", "end end"] });
})();

watch();
