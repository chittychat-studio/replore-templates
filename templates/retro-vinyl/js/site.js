/*
  site.js: Side B's behaviour and motion, on pages that read in full without it.

  One tool per job:
    - anime.js 4.5.0 runs the sequences: the hero record sliding out of its sleeve, the sticker's
      turn, and the signature deck (tonearm swing and lift, a record lifted off and dropped on).
    - Motion 14.6.0 (window.Motion) runs UI motion: first rise, entrances (Motion inView), the basket pill's bump.
    - Scroll (Motion scroll, js/scroll-motion.js): as the hero leaves, the record art lifts and the zigzags drift;
      each record sleeve in the rack tilts as it passes, like flicking through a crate; the deck rises onto the
      counter; the booth video settles to full size while it is pinned; the sell photo and the grade stamps turn
      as they pass; the Saturday photo drifts in its column; the newsletter card lifts into place; the footer
      word slides in. Crates: the sleeves tilt the same way. 404: the skipping record floats up as you leave.
    - The platter's spin is driven by the wall clock (requestAnimationFrame), so 33 and 45 rpm are
      true speeds, with a spin-up and a run-down.
  Transform and opacity only. Reduced motion: no spin, no slide, no swing; the deck still plays
  (the tracklist and timer run) and every control works.
*/
import { animate as aAnimate, createTimeline } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { RECORDS, GRADES, sleeve } from "./records.js";
import { linked } from "./scroll-motion.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const byId = Object.fromEntries(RECORDS.map((r) => [r.id, r]));

initThemeToggle($("[data-theme-toggle]"));

/* Menu --------------------------------------------------------------------------------------- */
const menuBtn = $("[data-menu]");
if (menuBtn) {
  const nav = $(".nav");
  const set = (open) => { menuBtn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
  menuBtn.addEventListener("click", () => set(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

/* Entrances (Motion) ------------------------------------------------------------------------- */
function show(el, delay = 0) {
  el.style.animation = "none";
  if (reduced || !M) { el.style.opacity = 1; return; }
  M.animate(el, { opacity: [0, 1], y: [16, 0] }, { duration: 0.28, delay, ease: EASE });
}
$$("[data-rise]").forEach((el, i) => show(el, 0.06 + i * 0.06));
/* Motion's inView decides when each [data-reveal] arrives; a scroll catch-up shows anything a jump skipped. */
const waiting = new Set();
const catchUp = () => waiting.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) { waiting.delete(el); show(el); } });
if (M && M.inView) addEventListener("scroll", () => requestAnimationFrame(catchUp), { passive: true });
const io = M && M.inView ? null : new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }),
  { rootMargin: "0px 0px -8% 0px" });
const observe = (root = document) => $$("[data-reveal]", root).forEach((el) => {
  if (io) { io.observe(el); return; }
  waiting.add(el);
  const stop = M.inView(el, () => { stop(); if (waiting.delete(el)) show(el); }, { margin: "0px 0px -8% 0px" });
});
observe();

/* Basket: a per-visitor convenience, kept in this browser only. ----------------------------- */
const KEY = "sideb-basket";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]").filter((id) => byId[id]); } catch { return []; } };
let basket = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(basket)); } catch { /* private mode: basket lasts this visit */ } };
function syncBasket(bump) {
  $$("[data-basket-count]").forEach((n) => (n.textContent = basket.length));
  $$(".rec__add").forEach((b) => {
    const on = basket.includes(b.dataset.id);
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? "In basket" : "Add";
  });
  if (bump && !reduced && M) M.animate("[data-basket-count]", { scale: [1, 1.3, 1] }, { duration: 0.3, ease: EASE });
  renderBasket();
}
function toggle(id) {
  basket = basket.includes(id) ? basket.filter((x) => x !== id) : [...basket, id];
  save(); syncBasket(true);
}

/* Record cards (new in the crates, and the full crates page) ---------------------------------- */
const card = (r) => `<li class="rec" data-genre="${r.genre}">
  <div class="rec__media"><div class="disc" style="--label:${r.label}"><div class="disc__label"></div></div><div class="sleeve">${sleeve(r.art, r.title)}</div>
  <span class="rec__stamp"><span class="stamp" title="${GRADES[r.grade]}">${r.grade}</span></span></div>
  <p class="rec__title">${r.title}</p><p class="rec__artist">${r.artist}, ${r.year}</p>
  <div class="rec__row"><p class="rec__price">&pound;${r.price}</p><button type="button" class="rec__add" data-id="${r.id}" aria-pressed="false">Add</button></div></li>`;

function wireAdds(root) { $$(".rec__add", root).forEach((b) => b.addEventListener("click", () => toggle(b.dataset.id))); }

const rackNew = $('[data-rack="new"]');
if (rackNew) {
  const items = RECORDS.filter((r) => r.isNew);
  rackNew.innerHTML = items.map(card).join("");
  wireAdds(rackNew);
  const empty = $("[data-rack-empty]");
  $$("[data-filter] .chip").forEach((c) => c.addEventListener("click", () => {
    $$("[data-filter] .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
    let shown = 0;
    $$(".rec", rackNew).forEach((li) => {
      const on = c.dataset.genre === "all" || li.dataset.genre === c.dataset.genre;
      li.hidden = !on; if (on) shown++;
      if (on && !reduced && M) M.animate(li, { opacity: [0, 1], y: [10, 0] }, { duration: 0.24, ease: EASE });
    });
    empty.hidden = shown > 0;
  }));
}

/* The full crates page: genre, grade, sort, count, empty state, basket list. -------------------- */
const rackAll = $('[data-rack="all"]');
if (rackAll) {
  const state = { genre: "all", grade: "any", sort: "new" };
  const order = { NM: 0, "VG+": 1, VG: 2, G: 3 };
  const render = () => {
    let list = RECORDS.filter((r) => (state.genre === "all" || r.genre === state.genre) && (state.grade === "any" || order[r.grade] <= order[state.grade]));
    if (state.sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (state.sort === "year") list = [...list].sort((a, b) => a.year - b.year);
    rackAll.innerHTML = list.map(card).join("");
    wireAdds(rackAll); syncBasket(false);
    $("[data-count]").textContent = `${list.length} record${list.length === 1 ? "" : "s"}`;
    $("[data-rack-empty]").hidden = list.length > 0;
    if (!reduced && M) $$(".rec", rackAll).forEach((li, i) => M.animate(li, { opacity: [0, 1], y: [12, 0] }, { duration: 0.26, delay: Math.min(i, 8) * 0.04, ease: EASE }));
  };
  $$("[data-filter] .chip").forEach((c) => c.addEventListener("click", () => {
    $$("[data-filter] .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
    state.genre = c.dataset.genre; render();
  }));
  $("[data-grade]").addEventListener("change", (e) => { state.grade = e.target.value; render(); });
  $("[data-sort]").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("[data-reset]").addEventListener("click", () => {
    state.genre = "all"; state.grade = "any"; $("[data-grade]").value = "any";
    $$("[data-filter] .chip").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.genre === "all"))); render();
  });
  render();
}
function renderBasket() {
  const box = $("[data-basket]");
  if (!box) return;
  const list = $("ul", box), total = $("[data-total]", box), none = $("[data-basket-empty]", box);
  list.innerHTML = basket.map((id) => `<li><span>${byId[id].title}, ${byId[id].artist} (${byId[id].grade})</span><span>&pound;${byId[id].price} <button type="button" class="rec__add" data-remove="${id}">Remove</button></span></li>`).join("");
  $$("[data-remove]", list).forEach((b) => b.addEventListener("click", () => toggle(b.dataset.remove)));
  total.textContent = "£" + basket.reduce((s, id) => s + byId[id].price, 0);
  none.hidden = basket.length > 0;
  list.hidden = basket.length === 0;
}
syncBasket(false);

/* Hero: the record slides out of its sleeve and keeps turning (anime.js). --------------------- */
const rays = $("#hero-rays");
if (rays) {
  let d = "";
  for (let i = 0; i < 12; i++) {
    const a0 = (-90 + i * 15) * Math.PI / 180, a1 = (-90 + i * 15 + 7.5) * Math.PI / 180;
    d += `<path d="M0 200 L${(Math.cos(a0) * 320).toFixed(1)} ${(200 + Math.sin(a0) * 320).toFixed(1)} L${(Math.cos(a1) * 320).toFixed(1)} ${(200 + Math.sin(a1) * 320).toFixed(1)}Z" fill="${["#E8A93A", "#D9472B", "#F1E6CF"][i % 3]}"/>`;
  }
  rays.innerHTML = d;
}
const heroDisc = $("[data-hero-disc]"), heroSet = $("[data-hero-set]"), sticker = $("[data-sticker]");
if (heroDisc && !reduced) {
  const tl = createTimeline({ defaults: { ease: "outQuart" } });
  tl.add(heroSet, { opacity: [0, 1], translateY: [40, 0], rotate: [-9, -4], duration: 700 }, 150)
    .add(heroDisc, { translateX: ["0%", "46%"], rotate: [0, 160], duration: 1100, ease: "inOutQuad" }, 650)
    .add(sticker, { opacity: [0, 1], scale: [0.6, 1], duration: 420, ease: "outBack(1.6)" }, 1300);
  tl.then(() => aAnimate(heroDisc, { rotate: [160, 520], duration: 1800, ease: "linear", loop: true }));
  aAnimate(sticker, { rotate: 360, duration: 24000, ease: "linear", loop: true });
}

/* The deck (signature) --------------------------------------------------------------------------- */
const deck = $("[data-deck]");
if (deck) {
  const PILE = ["velvet-hours", "blue-ferry", "mirrorball", "low-field"];
  const pile = $("[data-pile]"), tracksBox = $("[data-tracks]");
  const disc = $("[data-deck-disc]"), wrap = $("[data-disc-wrap]"), label = $("[data-deck-label]"), title = $("[data-deck-title]");
  const arm = $("[data-arm]"), playBtn = $("[data-play]"), readout = $("[data-readout]");
  let rec = byId[PILE[0]], side = "A", rpm = 33, playing = false, startAt = 0, busy = false;
  let angle = 0, omega = 0, last = performance.now();
  const target = () => (playing ? (rpm / 60) * 360 : 0);  // degrees per second

  pile.innerHTML = PILE.map((id, i) => `<button type="button" class="pile__item" role="radio" aria-checked="${i === 0}" aria-label="${byId[id].title} by ${byId[id].artist}" data-pick="${id}">${sleeve(byId[id].art, byId[id].title)}</button>`).join("");
  const secs = (t) => { const [m, s] = t.split(":").map(Number); return m * 60 + s; };
  const fmt = (n) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;

  function drawTracks() {
    const sideList = (k) => rec.tracks[k].map((t, i) => `<li data-side="${k}" data-i="${i}"><span class="n">${k}${i + 1}</span><span class="t">${t[0]}</span><time>${t[1]}</time></li>`).join("");
    tracksBox.innerHTML = `<p class="tracks__now">${rec.title}</p><p class="tracks__by">${rec.artist}, ${rec.year}. ${GRADES[rec.grade]}, &pound;${rec.price}.</p>
      <p class="tracks__side">Side A</p><ol>${sideList("A")}</ol><p class="tracks__side">Side B</p><ol>${sideList("B")}</ol>
      <p style="margin-top:1rem"><button type="button" class="button button--small button--line" data-flip style="color:inherit;border-color:currentColor">Flip to side ${side === "A" ? "B" : "A"}</button></p>`;
    $("[data-flip]", tracksBox).addEventListener("click", () => { side = side === "A" ? "B" : "A"; startAt = performance.now(); drawTracks(); tick(); });
  }
  function setLabel() {
    disc.style.setProperty("--label", rec.label);
    title.innerHTML = rec.title.replace(/ /g, "<br>").replace(/(<br>[^<]*<br>)/, "$1");
    label.style.color = ["#F1E6CF", "#E8A93A"].includes(rec.label) ? "#1C1A17" : "#F1E6CF";
  }
  function tick() {
    if (!playing) { readout.textContent = "Needle up"; $$("li", tracksBox).forEach((l) => l.classList.remove("is-playing")); return; }
    const el = (performance.now() - startAt) / 1000;
    let acc = 0, idx = rec.tracks[side].length - 1, inTrack = 0;
    for (let i = 0; i < rec.tracks[side].length; i++) {
      const d = secs(rec.tracks[side][i][1]);
      if (el < acc + d) { idx = i; inTrack = el - acc; break; }
      acc += d;
    }
    const t = rec.tracks[side][idx];
    $$("li", tracksBox).forEach((l) => l.classList.toggle("is-playing", l.dataset.side === side && +l.dataset.i === idx));
    readout.textContent = `${side}${idx + 1}  ${fmt(inTrack)} / ${t[1]}  at ${rpm} rpm`;
  }
  setInterval(tick, 500);

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const goal = target();
    omega += (goal - omega) * Math.min(1, dt * (playing ? 2.2 : 1.1));  // spin-up and a slower run-down
    if (Math.abs(omega) < 0.5 && !playing) omega = 0;
    angle = (angle + omega * dt) % 360;
    disc.style.transform = `rotate(${angle}deg)`;
    requestAnimationFrame(frame);
  }
  if (!reduced) requestAnimationFrame(frame);

  const armTo = (deg, ms = 900) => reduced
    ? (arm.style.transform = `rotate(${deg}deg)`, Promise.resolve())
    : aAnimate(arm, { rotate: deg, duration: ms, ease: "inOutQuad" }).then(() => {});
  async function play(on) {
    if (busy) return; busy = true;
    if (on) {
      await armTo(19);
      if (!reduced) await aAnimate(arm, { scale: [1, 0.97, 1], duration: 260, ease: "outQuad" }).then(() => {});  // the needle drops
      playing = true; startAt = performance.now();
    } else {
      playing = false;
      await armTo(0, 700);
    }
    playBtn.setAttribute("aria-pressed", String(playing));
    playBtn.textContent = playing ? "Stop" : "Play";
    tick(); busy = false;
  }
  playBtn.addEventListener("click", () => play(!playing));
  $$("[data-rpm]").forEach((b) => b.addEventListener("click", () => {
    rpm = +b.dataset.rpm; $$("[data-rpm]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); tick();
  }));
  $$("[data-pick]", pile).forEach((b) => b.addEventListener("click", async () => {
    if (busy || byId[b.dataset.pick] === rec) return;
    $$("[data-pick]", pile).forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    const was = playing;
    if (was) await play(false);
    busy = true;
    if (!reduced) await aAnimate(wrap, { opacity: [1, 0], scale: [1, 1.06], translateY: [0, -16], duration: 260, ease: "inQuad" }).then(() => {});
    rec = byId[b.dataset.pick]; side = "A"; setLabel(); drawTracks();
    if (!reduced) await aAnimate(wrap, { opacity: [0, 1], scale: [1.08, 1], translateY: [-16, 0], duration: 360, ease: "outQuart" }).then(() => {});
    wrap.style.opacity = 1; busy = false;
    await play(true);
  }));
  setLabel(); drawTracks(); tick();
}

/* Booths ---------------------------------------------------------------------------------------- */
const boothsBox = $("[data-booths]");
if (boothsBox) {
  const BOOTHS = [
    { id: 1, tag: "Booth 1", name: "The teal room", gear: "Valve amp, open headphones, a deck with a light-touch arm.", free: ["12:00", "14:00", "16:00", "19:00"], taken: ["13:00", "15:00"] },
    { id: 2, tag: "Booth 2", name: "The mustard room", gear: "Two small speakers at ear height, for listening together.", free: ["13:00", "17:00", "18:00"], taken: ["12:00", "14:00", "15:00"] },
    { id: 3, tag: "Booth 3", name: "The back room", gear: "Room for four, a sofa, and the shop's loudest speakers.", free: ["15:00", "20:00"], taken: ["16:00", "17:00"] },
  ];
  boothsBox.innerHTML = BOOTHS.map((b) => `<article class="booth" data-reveal><div><span class="booth__tag">${b.tag}</span><h3>${b.name}</h3><p>${b.gear}</p></div>
    <div class="booth__times" role="group" aria-label="${b.tag}, today">${[...b.free, ...b.taken].sort().map((t) => `<button type="button" class="slot" data-booth="${b.id}" data-time="${t}" aria-pressed="false" ${b.taken.includes(t) ? 'disabled aria-label="' + t + ', taken"' : 'aria-label="' + t + ', free"'}>${t}</button>`).join("")}</div></article>`).join("");
  observe(boothsBox);
  const text = $("[data-hold-text]"), btn = $("[data-hold-btn]");
  let pick = null;
  $$(".slot", boothsBox).forEach((s) => s.addEventListener("click", () => {
    $$(".slot", boothsBox).forEach((x) => x.setAttribute("aria-pressed", String(x === s)));
    pick = s; const b = BOOTHS[s.dataset.booth - 1];
    const end = String(+s.dataset.time.slice(0, 2) + 1).padStart(2, "0") + ":00";
    text.textContent = `${b.tag}, ${b.name}: today ${s.dataset.time} to ${end}.`;
    btn.disabled = false; btn.textContent = "Hold it for me";
  }));
  btn.addEventListener("click", () => {
    if (!pick) return;
    text.textContent = `Held for 15 minutes past ${pick.dataset.time}. Ask at the counter for the key. (Sample: nothing was booked.)`;
    pick.disabled = true; pick.setAttribute("aria-pressed", "false"); btn.disabled = true; btn.textContent = "Held"; pick = null;
  });
}

/* Newsletter: validation, sending and done states (demo, nothing is sent). --------------------- */
const news = $("[data-news]");
if (news) {
  const input = $("input", news), msg = $("[data-news-msg]", news), btn = $("button", news);
  news.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value.trim());
    input.setAttribute("aria-invalid", String(!ok));
    msg.className = "news__msg " + (ok ? "" : "is-error");
    if (!ok) { msg.textContent = "That address looks short of an @ or a dot. Try again?"; input.focus(); return; }
    btn.disabled = true; btn.textContent = "Sending";
    setTimeout(() => { btn.textContent = "Signed up"; msg.className = "news__msg is-ok"; msg.textContent = "You're on the Tuesday list. (Sample: nothing was sent.)"; }, 700);
  });
}

/* Video plays only on screen, never under reduced motion. ------------------------------------- */
$$("[data-lazy-video]").forEach((v) => {
  if (reduced) return;
  new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 }).observe(v);
});

/* 404: the groove skips. ------------------------------------------------------------------------ */
const skip = $("[data-skip]");
if (skip && !reduced) {
  const tl = createTimeline({ loop: true });
  tl.add(skip, { rotate: [0, 220], duration: 1400, ease: "linear" })
    .add(skip, { rotate: [220, 200], duration: 90, ease: "outQuad" })
    .add(skip, { rotate: [200, 260], duration: 500, ease: "linear" })
    .add(skip, { rotate: [260, 240], duration: 90, ease: "outQuad" })
    .add(skip, { rotate: [240, 360], duration: 700, ease: "linear" });
  const arm404 = $("[data-skip-arm]");
  if (arm404) aAnimate(arm404, { rotate: [24, 22.5, 24], duration: 180, delay: 1400, loop: true, loopDelay: 1200, ease: "outQuad" });
}

/* Scroll story (Motion scroll): one behaviour per section, never on an element anime.js (hero set, disc,
   sticker, deck arm and platter), the reveals ([data-reveal], [data-rise]) or a hover transition moves. */
function scrollStory() {
  const hero = $(".hero");
  if (hero) {
    const leave = { target: hero, offset: ["start start", "end start"] };
    linked(".hero__art", { y: [0, -70] }, leave);
    linked(".zig--a", { x: [0, -40] }, leave);
    linked(".zig--b", { rotate: [-14, 12] }, leave);
  }
  linked(".rec__media", { rotate: [-4, 3] }, { each: true });
  linked(".deck__plinth", { y: [60, 0] }, { target: ".deck", offset: ["start end", "center center"] });
  linked(".booths__media video", { scale: [0.92, 1] }, { target: ".booths", offset: ["start end", "center center"] });
  linked(".sell__photo img", { rotate: [7, 2], y: [30, -10] }, { target: ".sell__photo" });
  linked(".grades .stamp", { rotate: [-32, -6] }, { each: true, offset: ["start end", "center center"] });
  linked(".sets__photo", { y: [40, -40] }, { target: ".sets" });
  linked(".news", { y: [50, 0] }, { target: ".visit", offset: ["start end", "center center"] });
  linked(".footer__word", { x: [-70, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  linked(".lost__deck", { y: [0, -50] }, { target: ".lost", offset: ["start start", "end start"] });
}
scrollStory();
