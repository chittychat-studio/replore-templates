/*
  home.js: the album home page.
  - Hero: places the two title words on the horizon either side of the record (the same maths as the scene in
    js/record-scene.js, a 2D canvas over the photograph). "Listen to the first single" plays track one's sketch
    and spins the record up to 33 1/3 rpm.
  - Tracks: two ruled columns from content.js. Pressing a title plays its 20-second sketch (js/sketch-audio.js),
    draws a thin progress line under it and fades the sky behind the list to that track's colour (opacity
    only, Motion). anime.js staggers the rows in.
  - Vinyl editions, tour dates and the mailing list form, with their states. Nothing is sent or charged.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";
import { play, stop, PREVIEW_SECONDS } from "./sketch-audio.js";
import { mountRecord, layout } from "./record-scene.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let record = null;
let playing = -1;

/* ---------- hero ---------- */
function placeTitle() {
  const hero = document.querySelector(".hero"), fig = document.getElementById("flat");
  if (!hero || !fig || record) return;              // once the scene runs it keeps these up to date
  const r = fig.getBoundingClientRect();
  const L = layout(r.width, r.height);
  hero.style.setProperty("--hx", `${L.x}px`); hero.style.setProperty("--hy", `${L.y}px`); hero.style.setProperty("--hr", `${L.r}px`);
}

function hero() {
  const fig = document.getElementById("flat");
  if (!fig) return;
  placeTitle();
  new ResizeObserver(placeTitle).observe(fig);
  const still = new URLSearchParams(location.search).has("still");
  record = mountRecord(fig, { still });
  window.__record = record;
  if (!reduce && !still) {
    animate(".hero__w", { opacity: [0, 1], translateY: [28, 0], duration: 1400, delay: stagger(240, { start: 1100 }), ease: "outQuart" });
    animate(".hero__foot > *", { opacity: [0, 1], translateY: [12, 0], duration: 900, delay: stagger(120, { start: 1900 }), ease: "outQuart" });
  }
  document.getElementById("hero-play")?.addEventListener("click", () => toggle(0));
}

/* ---------- tracks ---------- */
function setSky(color) {
  const box = document.querySelector(".tracks");
  if (!box) return;
  const layer = document.createElement("div");
  layer.className = "tracks__sky";
  layer.style.setProperty("--c", color);
  box.prepend(layer);
  const old = [...box.querySelectorAll(".tracks__sky")].slice(1);
  if (reduce || !M()) { layer.style.opacity = "1"; old.forEach((o) => o.remove()); return; }
  M().animate(layer, { opacity: [0, 1] }, { duration: 1.2, ease: "easeOut" }).then(() => old.forEach((o) => o.remove()));
}

function render() {
  const box = document.getElementById("track-list");
  if (!box || !S.tracks) return;
  const sides = ["A", "B"].map((side) => {
    const list = S.tracks.filter((t) => t.side === side);
    return `<div class="side"><p class="mono side__k">Side ${side}</p><ol class="side__list" role="list">${list.map((t) => `
      <li class="track" data-i="${t.n - 1}">
        <button type="button" class="track__btn" aria-pressed="false">
          <span class="mono track__n">${String(t.n).padStart(2, "0")}</span>
          <span class="track__title">${esc(t.title)}</span>
          <span class="mono track__time">${esc(t.time)}</span>
        </button>
        <span class="track__bar" aria-hidden="true"></span>
      </li>`).join("")}</ol></div>`;
  });
  box.innerHTML = sides.join("");
  box.addEventListener("click", (e) => {
    const li = e.target.closest(".track");
    if (li) toggle(Number(li.dataset.i));
  });
  if (!reduce) {
    const rows = box.querySelectorAll(".track");
    rows.forEach((r) => { r.style.opacity = "0"; });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      animate(rows, { opacity: [0, 1], translateY: [14, 0], duration: 700, delay: stagger(60), ease: "outQuart" });
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(box);
  }
}

function toggle(i) {
  const now = document.getElementById("now");
  const heroBtn = document.getElementById("hero-play");
  const rows = [...document.querySelectorAll(".track")];
  const reset = () => {
    rows.forEach((r) => { r.classList.remove("is-playing"); r.querySelector(".track__btn").setAttribute("aria-pressed", "false"); r.querySelector(".track__bar").style.transform = "scaleX(0)"; });
    heroBtn?.setAttribute("aria-pressed", "false");
    heroBtn && (heroBtn.querySelector(".hero__label").textContent = "Listen to the first single");
    record?.setPlaying(false);
  };
  if (playing === i) { playing = -1; stop(); reset(); now.textContent = "Stopped."; return; }
  stop();
  reset();
  const t = S.tracks[i];
  const row = rows[i];
  const ok = play(t.chord, {
    onProgress: (f) => { if (row) row.querySelector(".track__bar").style.transform = `scaleX(${f})`; },
    onEnd: (finished) => { if (finished && playing === i) { playing = -1; reset(); now.textContent = `End of the ${PREVIEW_SECONDS}-second sketch of ${t.title}.`; } }
  });
  if (!ok) { now.textContent = "This browser cannot play the sketches."; return; }
  playing = i;
  row?.classList.add("is-playing");
  row?.querySelector(".track__btn").setAttribute("aria-pressed", "true");
  if (i === 0 && heroBtn) { heroBtn.setAttribute("aria-pressed", "true"); heroBtn.querySelector(".hero__label").textContent = "Pause Salt Hours"; }
  record?.setPlaying(true);
  now.textContent = `Playing a sketch of ${t.title} (${t.time} on the record).`;
  setSky(t.sky);
}

/* ---------- vinyl ---------- */
function editions() {
  const list = document.getElementById("edition-list"), form = document.getElementById("pre-order");
  if (!list || !S.editions) return;
  list.innerHTML = S.editions.map((e, i) => `
    <label class="ed">
      <input type="radio" name="edition" value="${esc(e.id)}"${i === 0 ? " checked" : ""}>
      <span class="ed__swatch ed__swatch--${esc(e.id)}" aria-hidden="true"></span>
      <span class="ed__text"><span class="ed__name">${esc(e.name)}</span><span class="ed__note">${esc(e.note)}</span></span>
      <span class="mono ed__price">$${e.price}</span>
    </label>`).join("");
  const total = document.getElementById("ed-total"), msg = document.getElementById("ed-msg");
  const pick = () => S.editions.find((e) => e.id === form.edition.value);
  const sleeve = document.querySelector(".sleeve"), disc = sleeve?.querySelector(".sleeve__disc");
  const OUT = "translateX(46%) rotate(0deg)", IN = "translateX(0%) rotate(-120deg)";
  const show = () => { const e = pick(); total.innerHTML = `<span class="mono">${esc(e.name)}</span> <strong>$${e.price}</strong>`; };
  // the record slides back into the sleeve, changes colour inside it, and slides out again
  const swap = async () => {
    const e = pick();
    show();
    if (!disc || reduce || !M()) { sleeve?.setAttribute("data-ed", e.id); return; }
    await M().animate(disc, { transform: [OUT, IN] }, { duration: 0.32, ease: [0.4, 0, 1, 1] });
    sleeve.setAttribute("data-ed", e.id);
    await M().animate(disc, { transform: [IN, OUT] }, { duration: 0.7, ease: [0.16, 1, 0.3, 1] });
  };
  sleeve?.setAttribute("data-ed", pick().id);
  form.addEventListener("change", swap);
  form.addEventListener("submit", (ev) => { ev.preventDefault(); const e = pick(); msg.textContent = `Reserved: ${e.name}, $${e.price}. Sample shop: nothing was charged.`; });
  show();
}

/* ---------- tour ---------- */
function tour() {
  const tb = document.getElementById("dates");
  if (!tb || !S.tour) return;
  const label = { on: "Tickets", few: "Few left", sold: "Sold out" };
  tb.innerHTML = S.tour.map((d) => `
    <tr class="date date--${d.status}">
      <td class="mono">${esc(d.date)}</td><td class="date__city">${esc(d.city)}</td><td>${esc(d.venue)}</td>
      <td>${d.status === "sold" ? `<span class="mono date__st">${label.sold}</span>` : `<a class="mono date__st" href="#tour" aria-label="${label[d.status]}: ${esc(d.city)}, ${esc(d.date)}">${label[d.status]}</a>`}</td>
    </tr>`).join("");
}

/* ---------- letter ---------- */
function letter() {
  const f = document.getElementById("letter-form");
  if (!f) return;
  const input = f.querySelector("input"), msg = document.getElementById("letter-msg");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    input.setAttribute("aria-invalid", String(!ok));
    msg.textContent = !v ? "Add your email address first." : !ok ? "That address looks incomplete." : "Thank you. One letter when the record ships (sample: nothing was sent).";
    if (ok) input.value = "";
  });
}

render();
hero();
editions();
tour();
letter();
