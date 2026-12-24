/*
  site.js: Morrow's motion and behaviour, added on top of pages that read in full without it.

  One tool per job:
    - anime.js 4.5.0 runs the signature: an answer streams in word by word while the aurora
      curtains above it flare in a wave that travels across the sky (inner <i> of each curtain).
    - Motion 14.6.0 (window.Motion) runs UI motion: the curtains' slow sway (outer span), the hero's
      first rise, section entrances (inView), the clock's digit change and the tab panels.
    - Scroll (Motion scroll, js/scroll-motion.js): the sky lifts away and the hero exchange floats up as
      the hero leaves; the day's sky photo settles as you read the steps; the request card climbs past
      the tabs; the night video drifts behind the privacy promises; each ledger number slides into its
      row; the price rows arrive one by one; the closing chips rise to meet the question field. Privacy
      page: the photo drifts in its frame. 404: the sky lifts as you scroll to the footer.
  Transform and opacity only, wall-clock timing. Reduced motion: no sway, no flare, no stream;
  answers appear whole, the video never plays.
*/
import { animate as aAnimate, createTimeline, stagger as aStagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { rise, linked, parallax } from "./scroll-motion.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

initThemeToggle($("[data-theme-toggle]"));

/* Header: solid after the first screen, phone menu. ------------------------------------------- */
const mast = $("#masthead");
const onScroll = () => mast && mast.classList.toggle("is-solid", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
const menuBtn = $("[data-menu]");
if (menuBtn) {
  const nav = $(".nav");
  const set = (open) => { menuBtn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
  menuBtn.addEventListener("click", () => set(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

/* Entrances (Motion). ---------------------------------------------------------------------------- */
function show(el, delay = 0) {
  el.style.animation = "none";
  if (reduced || !M) { el.style.opacity = 1; return; }
  M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.28, delay, ease: EASE });
}
$$("[data-rise]").forEach((el, i) => show(el, 0.08 + i * 0.06));
/* Section entrances wait on Motion's inView (the CSS failsafe still shows anything after 3 s). */
if (M && M.inView) {
  $$("[data-reveal]").forEach((el) => { const stop = M.inView(el, () => { show(el); stop(); }, { margin: "0px 0px -10% 0px", amount: 0 }); });
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -10% 0px" });
  $$("[data-reveal]").forEach((el) => io.observe(el));
}

/* Scroll story (Motion scroll): one behaviour per section, never on an element something else moves.
   The curtains' container moves, not the curtains (Motion sway) or their flares (anime.js). */
function scrollStory() {
  const head = $(".hero") || $(".page-head") || $(".lost");
  if (head) linked(head.querySelector(".curtains"), { y: [0, -70], opacity: [1, 0.55] }, { target: head, offset: ["start start", "end start"] });
  linked(".chat--hero", { y: [0, -48] }, { target: ".hero", offset: ["start start", "end start"] });
  linked(".day__sky img", { scale: [1.14, 1] }, { target: "#day", offset: ["start end", "end end"] });
  linked(".ask__stage", { y: [64, -16] }, { target: "#ask" });
  rise(".tabs", { children: true, y: 18, stagger: 0.06 });
  linked(".private__media video", { scale: [1.18, 1.06], y: [-36, 36] }, { target: ".private" });
  linked(".ledger__num", { x: [-28, 0], opacity: [0.3, 1] }, { each: true, offset: ["start end", "center 72%"] });
  rise(".compare tbody", { children: true, y: 16, stagger: 0.04 });
  linked(".asker__chips", { y: [56, 0] }, { target: ".closing", offset: ["start end", "center 72%"] });
  parallax(".doc__photo img", { y: [18, -18] });
}
scrollStory();

/* The curtains sway, each on its own slow loop (Motion, outer span). ----------------------------- */
const curtains = $$(".curtain");
const flares = curtains.map((c) => c.querySelector("i"));
if (!reduced && M) {
  curtains.forEach((c, i) => {
    const d = 9 + (i % 4) * 2.5;
    M.animate(c, { x: [i % 2 ? -14 : 12, i % 2 ? 16 : -12], rotate: [i % 2 ? -3 : 2, i % 2 ? 2 : -3], scaleY: [1, 1.06], skewX: [i % 2 ? 5 : -6, i % 2 ? 2 : -3] },
      { duration: d, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: -i * 1.3 });
  });
}

/* The signature: the answer streams in while the sky answers with it (anime.js). ----------------- */
function splitWords(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) nodes.push(walker.currentNode);
  nodes.forEach((n) => {
    const frag = document.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
      const w = document.createElement("span"); w.className = "w"; w.textContent = part; frag.appendChild(w);
    });
    n.parentNode.replaceChild(frag, n);
  });
  return $$(".w", root);
}

let flareAnim = null;
function flare(on) {
  if (reduced || !flares.length) return;
  if (flareAnim) { flareAnim.pause(); flareAnim = null; }
  if (on) {
    flareAnim = aAnimate(flares, {
      scaleY: [1, 1.22, 1], opacity: [0.75, 1, 0.75], duration: 1400, ease: "inOutSine",
      delay: aStagger(110), loop: true,
    });
  } else {
    aAnimate(flares, { scaleY: 1, opacity: 1, duration: 600, ease: "outQuad" });
  }
}

/** Stream every [data-stream] block inside `answer`. Resolves when the last word is in. */
function stream(answer, { thinkMs = 700 } = {}) {
  const blocks = $$("[data-stream]", answer);
  if (reduced) { blocks.forEach((b) => b.classList.add("is-done")); return Promise.resolve(); }
  const words = blocks.flatMap((b) => splitWords(b));
  blocks.forEach((b) => { if (b.matches("li")) b.style.opacity = 0; });
  const dots = document.createElement("p");
  dots.className = "typing"; dots.setAttribute("aria-hidden", "true");
  dots.innerHTML = "<span></span><span></span><span></span>";
  answer.prepend(dots);
  const dotAnim = aAnimate($$("span", dots), { opacity: [0.3, 1, 0.3], duration: 900, delay: aStagger(150), loop: true });
  flare(true);
  return new Promise((resolve) => {
    setTimeout(() => {
      dotAnim.pause(); dots.remove();
      const tl = createTimeline({ onComplete: () => { flare(false); resolve(); } });
      let t = 0;
      blocks.forEach((b) => {
        const ws = $$(".w", b);
        if (b.matches("li")) tl.add(b, { opacity: [0, 1], translateY: [8, 0], duration: 240, ease: "outQuad" }, t);
        tl.add(ws, { opacity: [0, 1], duration: 160, ease: "outQuad", delay: aStagger(34) }, t);
        t += ws.length * 34 + 120;
      });
      if (!words.length) { flare(false); resolve(); }
    }, thinkMs);
  });
}

/* Hero exchange and its follow-ups. */
const chat = $("[data-chat]");
const FOLLOW = {
  move: {
    q: "Move the review to later in the morning.",
    a: `<p data-stream>Moved the design review to 11:00. Priya is free then, and I told her why.</p>
        <ol class="slots" role="list"><li class="slot" data-stream><time class="mono">11:00</time><span class="slot__what"><b>Design review with Priya</b> <span>Same room, same notes.</span></span><span class="tag tag--mint">Moved</span></li>
        <li class="slot" data-stream><time class="mono">13:00</time><span class="slot__what"><b>Lunch, kept clear</b> <span>Still held for you.</span></span><span class="tag tag--sky">Held</span></li></ol>`,
  },
  note: {
    q: "Draft a note to Priya about the review.",
    a: `<p data-stream>Here's a draft. It goes nowhere until you send it.</p>
        <p class="draft" data-stream>Hi Priya, I've added last week's notes to tomorrow's invite. Could we start with the sign-up flow? Ten minutes is enough for the rest.</p>`,
  },
};
if (chat) {
  const body = $(".chat__body", chat);
  const first = body.innerHTML;
  const chips = $(".chat__chips", chat);
  const chipHTML = chips.innerHTML;
  const lock = (on) => $$(".chip", chips).forEach((c) => (c.disabled = on));
  const run = () => { lock(true); return stream($("[data-answer]", body), { thinkMs: 900 }).then(() => lock(false)); };
  const wire = () => $$(".chip", chips).forEach((c) => c.addEventListener("click", () => {
    const key = c.dataset.follow;
    if (key === "back") { body.innerHTML = first; chips.innerHTML = chipHTML; wire(); run(); return; }
    const f = FOLLOW[key];
    body.innerHTML = `<p class="msg msg--you">${f.q}</p><div class="msg msg--morrow" data-answer>${f.a}</div>`;
    chips.innerHTML = `<button type="button" class="chip" data-follow="back">Back to Thursday</button>`;
    wire();
    if (!reduced && M) M.animate($(".msg--you", body), { opacity: [0, 1], y: [10, 0] }, { duration: 0.24, ease: EASE });
    run();
  }));
  wire();
  if (reduced) $$("[data-stream]", body).forEach((b) => b.classList.add("is-done"));
  else setTimeout(run, 650);
}

/* A day with Morrow: the clock, sky, list and tint follow the step in view. ---------------------- */
const day = $("[data-day]");
if (day) {
  const clock = $("[data-clock]"), label = $("[data-clock-label]"), bar = $("[data-day-progress]");
  const skies = $$("[data-sky]"), items = $$("[data-day-item]"), steps = $$(".step", day);
  let at = -1;
  const go = (i) => {
    if (i === at) return;
    const old = at; at = i;
    day.dataset.at = i;
    const s = steps[i];
    skies.forEach((im, k) => im.classList.toggle("is-on", k === i));
    items.forEach((it, k) => it.classList.toggle("is-on", k === i));
    if (bar) bar.style.transform = `scaleX(${(i + 1) / steps.length})`;
    label.textContent = s.dataset.label;
    if (old < 0 || reduced || !M) { clock.textContent = s.dataset.time; return; }
    const dir = i > old ? 1 : -1;
    M.animate(clock, { y: [0, -40 * dir], opacity: [1, 0] }, { duration: 0.16, ease: "easeIn" }).finished.then(() => {
      clock.textContent = s.dataset.time;
      M.animate(clock, { y: [40 * dir, 0], opacity: [0, 1] }, { duration: 0.26, ease: EASE });
    });
  };
  go(0);
  const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(+e.target.dataset.step); }),
    { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((s) => so.observe(s));
}
const send = $("[data-send]");
if (send) send.addEventListener("click", () => {
  const st = $("[data-send-status]");
  const sent = send.textContent === "Undo";
  send.textContent = sent ? "Send" : "Undo";
  st.textContent = sent ? "" : "Sent at 16:31. (Sample: nothing was sent.)";
});

/* Tabs (keyboard: arrows, Home, End). ------------------------------------------------------------ */
const tablist = $("[data-tabs]");
if (tablist) {
  const tabs = $$("[role=tab]", tablist);
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute("aria-controls"));
      p.hidden = !on;
      if (on && !reduced && M) M.animate(p, { opacity: [0, 1], y: [12, 0] }, { duration: 0.26, ease: EASE });
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
      if (e.key === "Home") { e.preventDefault(); select(tabs[0], true); }
      if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });
}

/* The private band's video plays only on screen, never under reduced motion. -------------------- */
$$("[data-lazy-video]").forEach((v) => {
  if (reduced) return;
  new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 }).observe(v);
});

/* The closing question field: sample answers, written in advance. -------------------------------- */
const asker = $("[data-asker]");
if (asker) {
  const input = $("#q"), reply = $("[data-asker-reply]");
  const ANSWERS = [
    [/free|friday|time/i, `<p data-stream>Friday has two open stretches in this sample week:</p><ol class="slots" role="list"><li class="slot" data-stream><time class="mono">08:30</time><span class="slot__what"><b>Until 10:00</b> <span>Before the chapter block.</span></span><span class="tag tag--sky">Open</span></li><li class="slot" data-stream><time class="mono">16:30</time><span class="slot__what"><b>Until 19:00</b> <span>After the venue call.</span></span><span class="tag tag--mint">Open</span></li></ol>`],
    [/promise|jonas|owe/i, `<p data-stream>You told Jonas on Tuesday you'd read the new version "on the train", so Wednesday morning. It hasn't arrived yet. Want me to ask him for it?</p>`],
    [/sunday|slow|weekend|rest/i, `<p data-stream>A slow Sunday, from what you usually enjoy:</p><ol class="slots" role="list"><li class="slot" data-stream><time class="mono">09:30</time><span class="slot__what"><b>Late breakfast</b> <span>No alarm. I've muted mail until Monday.</span></span><span class="tag tag--honey">Quiet</span></li><li class="slot" data-stream><time class="mono">14:00</time><span class="slot__what"><b>The coast walk</b> <span>Dry after noon in this sample forecast.</span></span><span class="tag tag--sky">Outside</span></li></ol>`],
  ];
  const answer = (q) => {
    const hit = ANSWERS.find(([re]) => re.test(q));
    const a = hit ? hit[1] : `<p data-stream>In the app I'd answer that from your own calendar, mail and notes. This sample site only knows three questions; try one of the suggestions.</p>`;
    reply.hidden = false;
    reply.innerHTML = `<p class="msg msg--you"></p><div class="msg msg--morrow" data-answer>${a}</div>`;
    $(".msg--you", reply).textContent = q; // the visitor's words are text, never markup
    reply.style.display = "grid"; reply.style.gap = "0.8rem";
    if (!reduced && M) M.animate(reply, { opacity: [0, 1], y: [14, 0] }, { duration: 0.28, ease: EASE });
    stream($("[data-answer]", reply), { thinkMs: 600 });
  };
  asker.addEventListener("submit", (e) => { e.preventDefault(); if (input.value.trim()) answer(input.value.trim()); });
  $$("[data-suggest]").forEach((b) => b.addEventListener("click", () => { input.value = b.textContent; answer(b.textContent); }));
}

/* Privacy page: contents follow the section in view; the delete switch has a confirm state. ----- */
const toc = $$(".toc a");
if (toc.length) {
  const map = new Map(toc.map((a) => [a.getAttribute("href").slice(1), a]));
  const to = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    toc.forEach((a) => a.removeAttribute("aria-current"));
    const a = map.get(e.target.id); if (a) a.setAttribute("aria-current", "true");
  }), { rootMargin: "-30% 0px -60% 0px" });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) to.observe(s); });
}
const wipe = $("[data-wipe]");
if (wipe) {
  const sw = $(".switch", wipe), st = $("[data-wipe-status]", wipe), confirm = $("[data-wipe-confirm]", wipe);
  sw.addEventListener("click", () => {
    const on = sw.getAttribute("aria-checked") === "true";
    sw.setAttribute("aria-checked", String(!on));
    confirm.hidden = !on;
    st.textContent = on ? "Turn it off? Morrow will forget everything on every device." : "Memory is on.";
  });
  $("[data-wipe-yes]", wipe).addEventListener("click", () => { confirm.hidden = true; st.textContent = "Memory is off and cleared. (Sample: nothing was deleted.)"; sw.focus(); });
  $("[data-wipe-no]", wipe).addEventListener("click", () => { confirm.hidden = true; sw.setAttribute("aria-checked", "true"); st.textContent = "Memory is on."; sw.focus(); });
}

/* 404: the curtains still drift; the answer streams. */
const lost = $("[data-lost]");
if (lost) {
  const path = $("[data-path]", lost);
  if (path) path.textContent = location.pathname;
  if (reduced) $$("[data-stream]", lost).forEach((b) => b.classList.add("is-done"));
  else setTimeout(() => stream(lost, { thinkMs: 800 }), 400);
}
