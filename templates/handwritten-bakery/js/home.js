/*
  home.js: the Crumb and Co home page.
  - Signature: the chalkboard is written line by line when you arrive (each line is uncovered left to right like
    chalk going on), then the sold-out lines are struck through in chalk and "sold out" is scribbled beside them,
    the ring round "two" is drawn and the pencil arrow points at the board (anime.js timeline).
  - The week: today's column is marked from your clock; the specials are ringed in red as the table arrives.
  - How a loaf happens: a pencil line runs through the five sketches as you scroll (Motion scroll()).
  - Photographs: each print tilts a little as it passes (Motion scroll()).
  - The order slip: days, quantities, a running total in a red ring, a name, and its states. Nothing is sent.
  - Visit: today's hours ringed; the route from the bus stop is drawn when the map arrives.
  Transform, opacity and SVG line drawing only; reduced motion shows everything finished.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, createTimeline, stagger } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const RING = '<svg class="ring__svg" viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true"><path class="draw" pathLength="1" d="M18 52C10 22 70 8 120 10s82 22 72 46-70 30-118 26S6 70 30 30"/></svg>';
const TICK = '<svg class="tick" viewBox="0 0 28 24" aria-hidden="true"><path d="M3 13c4 3 6 6 8 8 4-8 9-14 15-18"/></svg>';
const pending = (root) => { if (!reduce) root.querySelectorAll(".draw").forEach((p) => p.setAttribute("data-pending", "")); };
const drawIn = (paths, opts = {}) => {
  if (reduce || !paths.length) return;
  animate(paths, { strokeDashoffset: [1, 0], duration: opts.duration || 700, delay: stagger(opts.stagger || 120, { start: opts.start || 0 }), ease: "inOutQuad",
    onComplete: () => paths.forEach((p) => p.removeAttribute("data-pending")) });
};
const onView = (el, fn, margin = "0px 0px -20% 0px") => {
  if (!el) return;
  if (reduce || !M()) { fn(); return; }
  M().inView(el, () => { fn(); }, { margin });
};

/* ---------- today's board (signature) ---------- */
function board() {
  const ul = document.getElementById("board-list");
  if (!ul || !S.board) return;
  document.getElementById("board-time").textContent = S.board.updated;
  const bd = document.getElementById("board-date");
  if (bd) bd.textContent = `${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" })}, oven lit ${S.board.fired || "04:15"}`;
  ul.innerHTML = S.board.items.map((it) => `
    <li class="bi${it.sold ? " is-sold" : ""}">
      <span class="bi__n">${esc(it.name)}</span><span class="bi__dots" aria-hidden="true"></span><span class="bi__p">${esc(it.price)}</span>
      ${it.sold ? `<svg class="bi__strike" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path class="draw" pathLength="1" d="M2 14C80 8 160 16 298 9"/></svg><span class="bi__sold">sold out</span><span class="sr-only">, sold out</span>` : ""}
      <span class="bi__wipe" aria-hidden="true"></span>
    </li>`).join("");
  const hero = document.querySelector(".hero");
  pending(hero);
  if (reduce) { ul.querySelectorAll(".bi__wipe").forEach((w) => w.remove()); return; }
  const strikes = [...ul.querySelectorAll(".bi__strike .draw")];
  const tl = createTimeline({ defaults: { ease: "outQuad" }, onComplete: () => ul.querySelectorAll(".bi__wipe").forEach((w) => w.remove()) });
  tl.add(".board__title", { opacity: [0, 1], translateY: [8, 0], duration: 500 }, 150)
    .add(".bi__wipe", { scaleX: [1, 0], duration: 420, delay: stagger(230) }, 450)
    .add(strikes, { strokeDashoffset: [1, 0], duration: 520, delay: stagger(260), ease: "inOutQuad" }, 2500)
    .add(".bi__sold", { opacity: [0, 1], scale: [1.25, 1], duration: 380, delay: stagger(260) }, 2700)
    .add(".board__sketch", { opacity: [0, 0.8], duration: 900, delay: stagger(200) }, 2300)
    .add(".hero__title .draw", { strokeDashoffset: [1, 0], duration: 800, ease: "inOutQuad" }, 1300)
    .add(".hero__arrow .draw", { strokeDashoffset: [1, 0], duration: 600, delay: stagger(450), ease: "inOutQuad" }, 3100);
  ul.querySelectorAll(".bi__sold").forEach((s) => { s.style.opacity = "0"; });
  document.querySelectorAll(".board__sketch").forEach((s) => { s.style.opacity = "0"; });
}

/* ---------- the week ---------- */
function week() {
  const t = document.getElementById("week-t");
  if (!t || !S.week) return;
  const dow = new Date().getDay();                       // 0 Sunday ... 6 Saturday
  const todayCol = dow === 0 ? 5 : dow - 2;              // Tue is column 0; Monday has no column
  t.innerHTML = `<thead><tr><th scope="col"><span class="sr-only">Loaf</span></th>${S.days.map((d, i) => `<th scope="col"${i === todayCol ? ' class="is-today"' : ""}>${esc(d)}${i === todayCol ? '<span class="today-tag">today</span>' : ""}</th>`).join("")}</tr></thead>
    <tbody>${S.week.map((r) => `<tr><th scope="row">${esc(r.loaf)}</th>${r.on.map((on, i) => {
      const cls = i === todayCol ? ' class="is-today"' : "";
      if (!on) return `<td${cls}><span class="nope" aria-label="not baked">-</span></td>`;
      const mark = `${TICK}<span class="sr-only">baked${r.special === i ? ", only this day" : ""}</span>`;
      return `<td${cls}>${r.special === i ? `<span class="ring">${mark}${RING}</span>` : mark}</td>`;
    }).join("")}</tr>`).join("")}</tbody>`;
  pending(t);
  onView(t, () => drawIn([...t.querySelectorAll(".draw")], { start: 300, stagger: 220 }));
}

/* ---------- how a loaf happens ---------- */
const ART = {
  bowl: '<path class="ink" d="M14 52h92c-2 30-22 48-46 48S16 82 14 52Z"/><path class="ink ink--thin" d="M22 52c8-10 22-14 38-12s28 6 38 12"/><path class="ink" d="M84 20l-24 40"/>',
  fold: '<path class="ink" d="M18 84c10-30 28-44 46-44s32 16 38 44Z"/><path class="ink" d="M40 56c10-16 30-18 44-4"/><path class="ink ink--thin" d="M78 46l8 6-10 2"/>',
  shape: '<ellipse class="ink" cx="60" cy="64" rx="40" ry="26"/><path class="ink ink--thin" d="M34 58c10 8 42 8 52 0"/><path class="ink" d="M16 98h88"/>',
  basket: '<path class="ink" d="M14 50h92l-10 40H24Z"/><path class="ink ink--thin" d="M20 62h80M24 74h72M28 86h64"/><path class="ink" d="M26 50c4-16 20-22 34-22s30 6 34 22"/>',
  oven: '<rect class="ink" x="12" y="18" width="96" height="76" rx="6"/><rect class="ink ink--thin" x="24" y="34" width="72" height="44"/><path class="ink" d="M36 70c4-12 14-18 24-18s20 6 24 18Z"/><path class="ink ink--thin" d="M48 60l6-4M62 58l6-4"/>'
};
function steps() {
  const ol = document.getElementById("steps");
  if (!ol || !S.steps) return;
  ol.innerHTML = S.steps.map((s) => `
    <li class="step">
      <div class="step__art" aria-hidden="true"><svg viewBox="0 0 120 110">${ART[s.art] || ""}</svg></div>
      <span class="step__time">${esc(s.time)}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.note)}</p>
      ${s.aside ? `<p class="hand step__aside">${esc(s.aside)}</p>` : ""}
    </li>`).join("");
  const path = document.getElementById("loaf-path");
  if (!path) return;
  if (reduce || !M()) { document.querySelector(".loaf").classList.add("no-motion"); return; }
  // the pencil line follows your scroll through the section (Motion scroll; an SVG line, drawn by its offset)
  M().scroll((p) => { path.style.strokeDashoffset = String(1 - Math.min(1, p * 1.25)); },
    { target: document.querySelector(".loaf__strip"), offset: ["start 85%", "end 45%"] });
}

/* ---------- photographs ---------- */
function shots() {
  const box = document.getElementById("shots");
  if (!box || !S.photos) return;
  const tilt = [-2.2, 1.8, -1.2, 2.4, -1.6];
  box.innerHTML = S.photos.map((p, i) => `
    <figure class="shot" style="transform: rotate(${tilt[i % tilt.length]}deg)">
      <div class="shot__frame"><img src="${esc(p.src)}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" loading="lazy">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="98" height="98"/></svg></div>
      <span class="tape" aria-hidden="true"></span>
      <figcaption>${esc(p.note)}</figcaption>
    </figure>`).join("") + (S.log ? `
    <figure class="shot shot--log" style="transform: rotate(1.4deg)">
      <span class="tape" aria-hidden="true"></span>
      <div class="logcard"><p class="logcard__h">${esc(S.log.title)}</p><ul role="list">${S.log.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul><p class="logcard__sign">${esc(S.log.sign)}</p></div>
      <figcaption>pinned up by the oven (sample notes)</figcaption>
    </figure>` : "");
  if (reduce || !M()) return;
  // each print turns a few degrees as it passes, as if pinned at one corner
  box.querySelectorAll(".shot").forEach((el, i) => {
    const a = el.classList.contains("shot--log") ? 1.4 : tilt[i % tilt.length];
    M().scroll(M().animate(el, { transform: [`rotate(${a - 2.5}deg)`, `rotate(${a + 2.5}deg)`] }, { ease: "linear" }), { target: el, offset: ["start end", "end start"] });
  });
}

/* ---------- the order slip ---------- */
function slip() {
  const f = document.getElementById("slip");
  if (!f || !S.order) return;
  const daysBox = document.getElementById("slip-days"), list = document.getElementById("slip-items");
  const totalEl = document.getElementById("slip-total"), msg = document.getElementById("slip-msg"), name = document.getElementById("slip-name");
  // earliest pick-up: tomorrow if it is before two o'clock, otherwise the day after; never Sunday or Monday
  const now = new Date();
  const first = new Date(now); first.setDate(now.getDate() + (now.getHours() < 14 ? 1 : 2));
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const opts = [];
  for (let d = new Date(first); opts.length < 5; d.setDate(d.getDate() + 1)) {
    if (S.order.days.includes(names[d.getDay()])) opts.push(new Date(d));
  }
  daysBox.innerHTML = opts.map((d, i) => `<label class="chip"><input type="radio" name="day" value="${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}"${i === 0 ? " checked" : ""}><span>${names[d.getDay()]} ${d.getDate()}</span></label>`).join("");
  const sliceBox = document.getElementById("slip-slice");
  if (sliceBox && S.order.slice) sliceBox.innerHTML = S.order.slice.map((s, i) => `<label class="chip"><input type="radio" name="slice" value="${esc(s)}"${i === 0 ? " checked" : ""}><span>${esc(s)}</span></label>`).join("");
  const q = {};
  list.innerHTML = S.order.items.map((it) => {
    q[it.id] = 0;
    return `<li class="si" data-id="${esc(it.id)}"><span class="si__n">${esc(it.name)}</span><span class="si__p">${it.price.toFixed(2)}</span>
      <span class="step-q"><button type="button" data-d="-1" aria-label="One fewer ${esc(it.name)}" disabled>-</button><output aria-live="polite">0</output><button type="button" data-d="1" aria-label="One more ${esc(it.name)}">+</button></span></li>`;
  }).join("");
  const total = () => S.order.items.reduce((s, it) => s + q[it.id] * it.price, 0);
  // the paper bag beside the slip shows the name and the day as you write them
  const bagName = document.getElementById("bag-name"), bagDay = document.getElementById("bag-day");
  const syncBag = () => {
    if (bagName) bagName.textContent = name.value.trim() || "your name";
    const v = f.day && f.day.value ? new Date(f.day.value + "T08:00:00") : null;
    if (bagDay && v) bagDay.textContent = `${v.toLocaleDateString("en-GB", { weekday: "long" })}, from 7`;
  };
  f.addEventListener("input", syncBag);
  f.addEventListener("change", syncBag);
  list.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const li = b.closest(".si"), id = li.dataset.id;
    const max = S.order.max || 12;
    const want = q[id] + Number(b.dataset.d);
    if (want > max) {
      // the stamp on the slip gives a little shake: that is the limit
      const st = document.getElementById("slip-stamp");
      if (st && M() && !reduce) M().animate(st, { transform: ["rotate(-6deg) scale(1)", "rotate(-2deg) scale(1.15)", "rotate(-9deg) scale(1)", "rotate(-6deg) scale(1)"] }, { duration: 0.36 });
      msg.classList.remove("is-ok"); msg.textContent = `${max} is the most we can put aside of one thing.`;
      return;
    }
    q[id] = Math.max(0, want);
    li.querySelector("output").textContent = q[id];
    li.querySelector('[data-d="-1"]').disabled = q[id] === 0;
    li.querySelector('[data-d="1"]').setAttribute("aria-disabled", String(q[id] >= max));
    totalEl.textContent = total().toFixed(2);
    if (M() && !reduce) M().animate(totalEl, { transform: ["scale(1.18)", "scale(1)"] }, { duration: 0.24, ease: [0.22, 1, 0.36, 1] });
    msg.textContent = ""; msg.classList.remove("is-ok");
  });
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.classList.remove("is-ok");
    name.removeAttribute("aria-invalid");
    const n = Object.values(q).reduce((a, b) => a + b, 0);
    if (!n) { msg.textContent = "Nothing on the slip yet. Add a loaf or two."; return; }
    if (!name.value.trim()) { name.setAttribute("aria-invalid", "true"); msg.textContent = "Which name shall we write on the bag?"; name.focus(); return; }
    const day = new Date(f.day.value + "T08:00:00");
    const when = day.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    msg.classList.add("is-ok");
    msg.textContent = `Pinned. ${n} thing${n > 1 ? "s" : ""} in a bag for ${name.value.trim()}, ready from seven on ${when}. ${f.slice && f.slice.value && f.slice.value !== S.order.slice[0] ? "Loaves: " + f.slice.value.toLowerCase() + ". " : ""}Pay ${total().toFixed(2)} when you collect. (Sample: nothing was sent.)`;
    if (!f.querySelector(".pin")) {
      const pin = document.createElement("span"); pin.className = "pin"; pin.setAttribute("aria-hidden", "true"); f.appendChild(pin);
      if (M() && !reduce) M().animate(pin, { transform: ["translateY(-30px) scale(1.3)", "translateY(0px) scale(1)"], opacity: [0, 1] }, { duration: 0.3, ease: [0.22, 1, 0.36, 1] });
    }
  });
  syncBag();
  pending(f);
  onView(f.querySelector(".slip__total"), () => drawIn([...f.querySelectorAll(".draw")], { start: 200 }));
}

/* ---------- visit ---------- */
function visit() {
  const ul = document.getElementById("hours");
  if (ul && S.hours) {
    const d = new Date().getDay();
    const order = [2, 3, 4, 5, 6, 0, 1];
    ul.innerHTML = order.map((i) => S.hours.find((h) => h.d === i)).map((h) => h.d === d
      ? `<li class="is-today"><span class="ring">${esc(h.label)}${RING}</span><span>${esc(h.time)}</span></li>`
      : `<li><span>${esc(h.label)}</span><span>${esc(h.time)}</span></li>`).join("");
    pending(ul);
  }
  const route = document.getElementById("map-route");
  if (route && !reduce) route.setAttribute("data-pending", "");
  const mapNote = document.querySelector(".map__note");
  if (mapNote) pending(mapNote);
  onView(document.querySelector(".visit"), () => {
    drawIn([...document.querySelectorAll("#hours .draw")], { start: 300 });
    if (route) drawIn([route], { duration: 1400, start: 500 });
    drawIn([...document.querySelectorAll(".map__note .draw")], { start: 1900, stagger: 300 });
  });
}

board();
week();
steps();
shots();
slip();
visit();
