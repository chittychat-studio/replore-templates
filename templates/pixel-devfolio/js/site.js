/*
  site.js: Remy Calder's behaviour and motion, on pages that read in full without it.

  One tool per job:
    - anime.js 4.5.0 runs the sequences: the hero's walk across the overworld tile by tile (the
      signature), and the dialogue box typing its line.
    - Motion 14.6.0 (window.Motion) runs UI motion: first rise, entrances (inView, once), the project panel swap,
      and scroll: one scroll-linked move per section in whole 4px steps, like a sprite. As the hero leaves its
      copy lifts away; the overworld map zooms to full size; each quest title slides in as it passes; the side
      quest lists rise into their boxes; the save point dialog slides up; the footer name walks in. Case
      study: the editor shot zooms to size. 404: the scene lifts away.
    - The canvases redraw on the wall clock at 8 frames a second (sprite frames), only while on
      screen.
  Transform and opacity only for page elements; pixel art moves in whole pixels. Reduced motion:
  no walk (the hero appears on the flag), no typing, still frames, no blinking.
*/
import { animate as aAnimate } from "../vendor/anime/anime.esm.min.js";
import { drawDesk, drawMap, drawEditor, drawOver, NODES, TILE, pathBetween } from "./sprites.js";
import { LEVELS } from "./content.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* Menu ---------------------------------------------------------------------------------------- */
const menuBtn = $("[data-menu]");
if (menuBtn) {
  const nav = $(".nav");
  const set = (open) => { menuBtn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
  menuBtn.addEventListener("click", () => set(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

/* Entrances (Motion), stepped to feel like a sprite appearing ---------------------------------- */
function show(el, delay = 0) {
  el.style.animation = "none";
  if (reduced || !M) { el.style.opacity = 1; return; }
  M.animate(el, { opacity: [0, 1], y: [12, 0] }, { duration: 0.24, delay, ease: EASE });
}
$$("[data-rise]").forEach((el, i) => show(el, 0.05 + i * 0.07));
if (M && M.inView) $$("[data-reveal]").forEach((el) => M.inView(el, () => { show(el); }, { margin: "0px 0px -8% 0px" }));
else {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$("[data-reveal]").forEach((el) => io.observe(el));
}

/* Scroll (Motion scroll): one move per section, in whole 4px steps. place(p, i) gives a transform for progress
   0..1. Never on a [data-rise] or [data-reveal] element (Motion moves those), only on a parent or child.
   Reduced motion or no Motion: nothing is set, everything sits in its CSS place. */
const snap = (v, s = 4) => Math.round(v / s) * s;
function pixelScroll(sel, place, { target, offset = ["start end", "end start"], each = false } = {}) {
  const els = $$(sel);
  if (reduced || !M || !M.scroll || !els.length) return;
  const run = (group, t) => M.scroll((p) => group.forEach((el, i) => { el.style.transform = place(p, i); }), { target: t, offset });
  if (each) els.forEach((el) => run([el], el));
  else { const t = typeof target === "string" ? $(target) : els[0]; if (t) run(els, t); }
}
const enter = ["start end", "start 35%"];
pixelScroll(".hero__copy", (p) => `translateY(${snap(p * -48)}px)`, { target: ".hero", offset: ["start start", "end start"] });
pixelScroll(".map__frame", (p) => `scale(${(0.9 + Math.round(p * 5) * 0.02).toFixed(2)})`, { target: "#levels", offset: enter });
pixelScroll(".quest__head", (p) => `translateX(${snap((1 - p) * -32)}px)`, { each: true, offset: ["start end", "center 60%"] });
pixelScroll(".side__list", (p) => `translateY(${snap((1 - p) * 24)}px)`, { each: true, offset: ["start end", "center 60%"] });
pixelScroll(".dialog", (p) => `translateY(${snap((1 - p) * 48)}px)`, { target: "#save", offset: enter });
pixelScroll(".footer__name", (p) => `translateX(${snap((1 - p) * -64)}px)`, { target: ".footer", offset: ["start end", "end end"] });
pixelScroll(".case-shot canvas", (p) => `scale(${(0.9 + Math.round(p * 5) * 0.02).toFixed(2)})`, { target: ".case-shot", offset: ["start end", "center 55%"] });
pixelScroll("[data-over]", (p) => `translateY(${snap(p * -40)}px)`, { target: ".over", offset: ["start start", "end start"] });

/* A canvas that redraws only while visible. ----------------------------------------------------- */
function loop(canvas, draw) {
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  if (reduced) { draw(ctx, 0); return () => draw(ctx, 0); }
  let on = false, raf = 0;
  const tick = (t) => { draw(ctx, t); if (on) raf = requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (on) raf = requestAnimationFrame(tick); else cancelAnimationFrame(raf);
  }).observe(canvas);
  draw(ctx, 0);
  return () => draw(ctx, performance.now());
}
const desk = $("[data-desk]");
if (desk) loop(desk, drawDesk);
const editor = $("[data-editor]");
if (editor) loop(editor, drawEditor);

/* Level select: the signature. ------------------------------------------------------------------ */
const map = $("[data-map]");
if (map) {
  const list = $("[data-level-list]"), panel = $("[data-panel]");
  const hero = { x: NODES[0][0] * TILE, y: NODES[0][1] * TILE, moving: false, left: false };
  let at = 0, sel = 0, walking = null;
  const visited = new Set([0]);
  const redraw = loop(map, (ctx, t) => drawMap(ctx, t, hero, sel, visited));

  // crisp HTML labels over each flag
  const wrap = map.parentElement; wrap.style.position = "relative";
  NODES.forEach(([nx, ny], i) => {
    const tag = document.createElement("span");
    tag.className = "map__tag"; tag.textContent = LEVELS[i].id; tag.setAttribute("aria-hidden", "true");
    tag.style.left = `${((nx * TILE + 4) / 384) * 100}%`; tag.style.top = `calc(${((ny * TILE + 10) / 192) * 100}% + 2px)`;
    wrap.appendChild(tag);
  });
  list.innerHTML = LEVELS.map((l, i) => `<li><button type="button" class="lvl" data-go="${i}" aria-pressed="${i === 0}"><b>${l.id}</b>${l.name}</button></li>`).join("");

  function fill(i) {
    const l = LEVELS[i];
    $("[data-p-id]").textContent = l.id;
    $("[data-p-name]").textContent = l.name;
    $("[data-p-year]").textContent = l.year;
    $("[data-p-role]").textContent = l.role;
    $("[data-p-text]").textContent = l.text;
    $("[data-p-stack]").innerHTML = l.stack.map((s) => `<li>${s}</li>`).join("");
    const a = $("[data-p-link]"); a.href = l.link.href; a.textContent = l.link.label;
    $$(".lvl", list).forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    if (!reduced && M) M.animate(panel, { opacity: [0.2, 1], x: [8, 0] }, { duration: 0.22, ease: EASE });
  }

  // Tiles from node a to node b, walking through the nodes in between.
  function route(a, b) {
    const pts = []; const dir = Math.sign(b - a);
    for (let i = a; i !== b; i += dir) pts.push(...pathBetween(NODES[i], NODES[i + dir]));
    return pts;
  }
  function go(i) {
    if (i === sel && !walking) return;
    sel = i; fill(i);
    if (walking) { walking.pause(); walking = null; }
    const from = at; at = i;
    if (reduced || from === i) { hero.x = NODES[i][0] * TILE; hero.y = NODES[i][1] * TILE; visited.add(i); redraw(); return; }
    // Re-route from the tile the hero stands on now.
    const here = [Math.round(hero.x / TILE), Math.round(hero.y / TILE)];
    let pts = route(from, i);
    const k = pts.findIndex(([x, y]) => x === here[0] && y === here[1]);
    if (k >= 0) pts = pts.slice(k + 1);
    if (!pts.length) { visited.add(i); return; }
    hero.moving = true;
    const ms = 95; // per tile
    const xs = [hero.x, ...pts.map((p) => p[0] * TILE)], ys = [hero.y, ...pts.map((p) => p[1] * TILE)];
    walking = aAnimate(hero, {
      x: xs.map((v) => ({ to: v, duration: ms, ease: "linear" })).slice(1),
      y: ys.map((v) => ({ to: v, duration: ms, ease: "linear" })).slice(1),
      onUpdate: () => { hero.x = Math.round(hero.x); hero.y = Math.round(hero.y); },
      onComplete: () => { hero.moving = false; walking = null; visited.add(i); },
    });
    // Face the way of the first horizontal step.
    const firstX = pts.find((p) => p[0] !== Math.round(xs[0] / TILE));
    hero.left = firstX ? firstX[0] * TILE < hero.x : hero.left;
  }

  $$("[data-go]", list).forEach((b) => b.addEventListener("click", () => go(+b.dataset.go)));
  map.addEventListener("keydown", (e) => {
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (k) { e.preventDefault(); go(Math.max(0, Math.min(NODES.length - 1, sel + k))); }
    if (e.key === "Enter") { const a = $("[data-p-link]"); if (a) a.click(); }
  });
  map.addEventListener("click", (e) => {
    const r = map.getBoundingClientRect();
    const tx = ((e.clientX - r.left) / r.width) * 48, ty = ((e.clientY - r.top) / r.height) * 24;
    let best = 0, bd = Infinity;
    NODES.forEach(([x, y], i) => { const d = Math.hypot(x + 0.5 - tx, y + 0.5 - ty); if (d < bd) { bd = d; best = i; } });
    if (bd < 6) go(best);
  });
  fill(0);
}

/* The save point: the dialogue line types itself once, then the form works. -------------------- */
const typer = $("[data-typer]");
if (typer && !reduced) {
  const full = typer.textContent; const state = { n: 0 };
  typer.setAttribute("aria-label", full);
  typer.textContent = "";
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return; obs.disconnect();
    aAnimate(state, { n: full.length, duration: full.length * 32, ease: "linear",
      onUpdate: () => { typer.textContent = full.slice(0, Math.round(state.n)); } });
  }, { threshold: 0.6 }).observe(typer);
}
const contact = $("[data-contact]");
if (contact) {
  const msg = $("[data-contact-msg]", contact), btn = $("button[type=submit]", contact);
  contact.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#c-name"), email = $("#c-email"), body = $("#c-msg");
    const checks = [[name, name.value.trim().length > 0, "Enter a name so Remy knows who wrote."],
      [email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim()), "That email needs an @ and a dot."],
      [body, body.value.trim().length > 4, "Write a line or two first."]];
    checks.forEach(([el, ok]) => el.setAttribute("aria-invalid", String(!ok)));
    const bad = checks.find(([, ok]) => !ok);
    if (bad) { msg.className = "dialog__msg is-error"; msg.textContent = bad[2]; bad[0].focus(); return; }
    btn.disabled = true; btn.textContent = "Saving";
    setTimeout(() => { btn.textContent = "Saved"; msg.className = "dialog__msg is-ok"; msg.textContent = "Game saved. Remy will reply within two working days. (Sample: nothing was sent.)"; }, 800);
  });
}

/* Case study contents follow the section in view. ----------------------------------------------- */
const toc = $$(".toc a");
if (toc.length) {
  const map2 = new Map(toc.map((a) => [a.getAttribute("href").slice(1), a]));
  const to = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    toc.forEach((a) => a.removeAttribute("aria-current"));
    const a = map2.get(e.target.id); if (a) a.setAttribute("aria-current", "true");
  }), { rootMargin: "-30% 0px -60% 0px" });
  map2.forEach((_, id) => { const s = document.getElementById(id); if (s) to.observe(s); });
}

/* 404: game over, continue? ---------------------------------------------------------------------- */
const over = $("[data-over]");
if (over) {
  loop(over, drawOver);
  const count = $("[data-count]");
  let n = 9;
  if (!reduced) {
    const id = setInterval(() => {
      n -= 1; count.textContent = String(n);
      if (n <= 0) { clearInterval(id); count.textContent = "0"; $("[data-continue-note]").textContent = "Time's up. The buttons still work."; }
    }, 1000);
  }
}
