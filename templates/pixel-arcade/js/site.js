/*
  site.js: The Token Room home page.
    - anime.js 4.5.0, sequences: the marquee bulbs chase in steps, the coin drops into the slot, the screen
      switches from the attract demo to the menu, the token stack builds.
    - Motion 14.6.0 (window.Motion), UI and scroll: the carpet and the side panels drift at different speeds as the
      hero scrolls away, the floor tiles deal in, the little player walks the week as you scroll through it, the
      skyline layers part over the footer, tab and filter changes. Each stage also has one scroll-linked move in
      whole 4px steps (shell.js pixelScroll): the genre buttons slide onto the floor, the menu tabs slide in, the
      score board rides up past its copy, the token receipt prints line by line, the booth form rises out of the
      slot, the hours board slides in from the side.
    - The attract demo is a tiny canvas game (160 by 44 pixels, scaled up crisp) on wall-clock time, paused off screen.
  Transform and opacity only. Reduced motion: no loops, the demo shows one still frame, every end state at once.
  Original work for Cardzo. MIT licence.
*/
import { animate as aAnimate, stagger as aStagger, createTimeline, steps } from "../engine/vendor/anime/anime.esm.min.js";
import { GAMES, GENRES, MENU, SCORES, WEEK, HOURS, ADULTS_FROM, TOKEN_PRICE, BONUS, PACKAGES } from "./content.js";
import { $, $$, reduced, M, esc, iconSVG, fmtH, openState, pixelScroll, snap } from "./shell.js";

const st = openState();
const today = new Date().getDay();

/* ---------- hero copy that reads the clock ---------- */
$("[data-tonight-title]").textContent = WEEK[today].title;
$("[data-tonight-text]").textContent = WEEK[today].text;
$("[data-today-hours]").textContent = `${fmtH(HOURS[today].open)} to ${fmtH(HOURS[today].close)}`;
const openLine = $("[data-open-line]");
openLine.textContent = st.open ? `OPEN NOW UNTIL ${fmtH(st.until)}` : `CLOSED NOW. DOORS ${st.tomorrow ? "TOMORROW " : ""}AT ${fmtH(st.opensAt)}`;
openLine.classList.toggle("is-closed", !st.open);

/* ---------- marquee bulbs ---------- */
const bulbsEl = $("[data-bulbs]");
const bulbs = [];
{
  const n = 14; // along each long edge
  for (let i = 0; i < n; i++) bulbs.push(["top", (i / (n - 1)) * 100]);
  for (let i = 1; i < 3; i++) bulbs.push(["right", (i / 3) * 100]);
  for (let i = n - 1; i >= 0; i--) bulbs.push(["bottom", (i / (n - 1)) * 100]);
  for (let i = 2; i >= 1; i--) bulbs.push(["left", (i / 3) * 100]);
  bulbsEl.innerHTML = bulbs.map(([side, p]) => {
    const pos = side === "top" ? `top:0;left:calc(${p}% - 3px)` : side === "bottom" ? `bottom:0;left:calc(${p}% - 3px)` : `${side}:0;top:calc(${p}% - 3px)`;
    return `<i style="${pos}"></i>`;
  }).join("");
  const els = $$("i", bulbsEl);
  if (reduced) els.forEach((b, i) => b.classList.toggle("is-on", i % 2 === 0));
  else {
    // a chase in hard steps: every third bulb lit, the pattern moves one bulb every 140ms
    let k = 0, visible = true;
    new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(bulbsEl);
    setInterval(() => { if (!visible) return; k = (k + 1) % 3; els.forEach((b, i) => b.classList.toggle("is-on", (i + k) % 3 === 0)); }, 140);
  }
}

/* ---------- the attract demo: a tiny auto-playing shooter ---------- */
const cv = $("[data-demo]"), cx = cv.getContext("2d");
const W = 160, H = 44;
const stars = Array.from({ length: 34 }, (_, i) => ({ x: (i * 47) % W, y: (i * 13) % H, s: 1 + (i % 3) }));
let rocks = [], shipY = 22, score = 0, lastT = 0, spawn = 0, demoOn = true, rafId = 0;
function px(x, y, w, h, c) { cx.fillStyle = c; cx.fillRect(Math.round(x), Math.round(y), w, h); }
function drawShip(y) {
  const x = 14;
  px(x, y - 1, 8, 3, "#F7EAD3"); px(x + 8, y, 2, 1, "#F7EAD3"); px(x + 2, y - 3, 3, 2, "#4FD3E0"); px(x + 2, y + 2, 3, 2, "#4FD3E0"); px(x - 2, y, 2, 1, "#F2542D");
}
function frame(t) {
  const dt = Math.min(0.05, (t - (lastT || t)) / 1000);
  lastT = t;
  px(0, 0, W, H, "#0B1626");
  stars.forEach((s) => { s.x -= s.s * 22 * dt; if (s.x < 0) s.x += W; px(s.x, s.y, 1, 1, s.s === 3 ? "#F7EAD3" : "#4A6A8A"); });
  spawn -= dt;
  if (spawn <= 0) { rocks.push({ x: W + 4, y: 6 + ((t * 7) % 32), v: 38 + (t % 30) }); spawn = 0.55; }
  // the ship steers away from the nearest rock in its lane
  const threat = rocks.filter((r) => r.x > 14 && r.x < 70).sort((a, b) => a.x - b.x)[0];
  const target = threat ? (Math.abs(threat.y - shipY) < 9 ? (threat.y > 22 ? threat.y - 14 : threat.y + 14) : shipY) : 22;
  shipY += Math.max(-40 * dt, Math.min(40 * dt, target - shipY));
  shipY = Math.max(5, Math.min(H - 6, shipY));
  rocks.forEach((r) => { r.x -= r.v * dt; px(r.x, r.y - 2, 5, 5, "#8A4B2A"); px(r.x + 1, r.y - 1, 2, 2, "#FF8A3D"); });
  rocks = rocks.filter((r) => r.x > -6);
  drawShip(shipY);
  score += dt * 130;
  cx.fillStyle = "#FFC43D"; cx.font = "6px monospace"; cx.fillText(String(Math.floor(score)).padStart(6, "0"), W - 36, 7);
}
function loop(t) { frame(t); if (demoOn) rafId = requestAnimationFrame(loop); }
if (reduced) frame(1000);
else {
  new IntersectionObserver((e) => { demoOn = e[0].isIntersecting; if (demoOn) { lastT = 0; rafId = requestAnimationFrame(loop); } else cancelAnimationFrame(rafId); }).observe(cv);
}

/* ---------- insert coin: the coin drops, credit goes up, the screen becomes a menu ---------- */
let credit = 0, sel = 0;
const attract = $("[data-attract]"), menuScr = $("[data-menu-screen]"), list = $("[data-menu-list]"), items = $$("[role=option]", list);
const creditLine = $("[data-credit-line]"), press = $("[data-press]"), coin = $("[data-coin]"), ball = $("[data-stick-ball]");
const select = (i) => { sel = (i + items.length) % items.length; items.forEach((li, j) => li.setAttribute("aria-selected", String(j === sel))); list.setAttribute("aria-activedescendant", ""); };
const showMenu = (on) => {
  attract.hidden = on; menuScr.hidden = !on;
  press.textContent = on ? "PLAYER 1" : "PRESS START";
  if (on && !reduced) aAnimate(menuScr, { opacity: [0, 1, 0.3, 1], duration: 360, ease: steps(4) });
};
$("[data-insert]").addEventListener("click", () => {
  credit = Math.min(99, credit + 1);
  const done = () => { creditLine.textContent = `CREDIT ${String(credit).padStart(2, "0")}`; $("[data-credit]").textContent = String(credit).padStart(2, "0"); if (menuScr.hidden) { showMenu(true); select(0); } list.focus({ preventScroll: true }); };
  if (reduced) { done(); return; }
  createTimeline({ onComplete: done })
    .add(coin, { opacity: [0, 1], translateY: [-46, -46], duration: 1 })
    .add(coin, { translateY: [-46, 6], duration: 420, ease: steps(6) })
    .add(coin, { opacity: [1, 0], duration: 80, ease: steps(1) });
});
const nudgeStick = (dir) => {
  if (reduced || !M()) return;
  M().animate(ball, { transform: ["translateY(0px)", `translateY(${dir * 9}px)`, "translateY(0px)"] }, { duration: 0.22, ease: "easeOut" });
};
const go = () => {
  if (menuScr.hidden) { $("[data-insert]").click(); return; }
  const t = $(items[sel].dataset.go);
  if (t) t.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
};
const back = () => { if (!menuScr.hidden) showMenu(false); };
$$("[data-stick]").forEach((b) => b.addEventListener("click", () => { const d = b.dataset.stick === "up" ? -1 : 1; nudgeStick(d); if (!menuScr.hidden) select(sel + d); }));
$$("[data-btn]").forEach((b) => b.addEventListener("click", () => (b.dataset.btn === "a" ? go() : back())));
list.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const d = e.key === "ArrowDown" ? 1 : -1; nudgeStick(d); select(sel + d); }
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); }
  if (e.key === "Escape" || e.key === "Backspace") { e.preventDefault(); back(); }
});
items.forEach((li, i) => li.addEventListener("click", () => { select(i); go(); }));

/* ---------- hero scroll: the carpet and the side panels drift apart as the hero leaves ---------- */
if (M() && !reduced) {
  const carpet = $("[data-carpet]"), sides = $$("[data-side]");
  M().scroll((p) => {
    carpet.style.transform = `translateY(${(p * 140).toFixed(1)}px)`;
    sides.forEach((s, i) => { s.style.transform = `translateY(${(p * (i ? -60 : 60)).toFixed(1)}px)`; });
  }, { target: $(".pa-hero"), offset: ["start start", "end start"] });
}

/* ---------- STAGE 01 the floor ---------- */
const shelf = $("[data-shelf]"), detail = $("[data-detail]"), genresEl = $("[data-genres]");
let genre = "All", pick = GAMES[0].id;
shelf.innerHTML = GAMES.map((g) => `<li class="pa-tile${g.span === 1 ? " pa-tile--s" : ""}" data-genre="${g.genre}" style="--span:${g.span};--bg-t:${g.bg};--ink-t:${g.ink}">
  <button type="button" data-game="${g.id}" aria-pressed="${g.id === pick}"><span class="pa-tile__name">${esc(g.name.toUpperCase())}</span>
  <span class="pa-tile__meta"><span>${g.genre}</span><span>${g.tokens} TOKEN${g.tokens > 1 ? "S" : ""}</span></span></button></li>`).join("");
genresEl.innerHTML = GENRES.map((x) => `<button type="button" aria-pressed="${x === genre}" data-genre-btn="${x}">${x}</button>`).join("");
function showDetail() {
  const g = GAMES.find((x) => x.id === pick);
  detail.innerHTML = `<p class="pa-detail__name">${esc(g.name.toUpperCase())}</p><span class="pa-detail__genre">${g.genre.toUpperCase()}</span>
    <p>${esc(g.note)}</p>
    <dl><div><dt>PLAYERS</dt><dd>${g.players.replace(" to ", "-")}</dd></div><div><dt>TOKENS</dt><dd>${g.tokens}</dd></div><div><dt>CABINETS</dt><dd>${g.cabs}</dd></div></dl>
    <a href="games.html#${g.id}">Find it on the floor map</a>`;
  if (!reduced && M()) M().animate(detail.children, { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0px)"] }, { duration: 0.24, delay: M().stagger(0.04) });
}
showDetail();
shelf.addEventListener("click", (e) => {
  const b = e.target.closest("[data-game]"); if (!b) return;
  pick = b.dataset.game; $$("[data-game]", shelf).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); showDetail();
});
genresEl.addEventListener("click", (e) => {
  const b = e.target.closest("[data-genre-btn]"); if (!b) return;
  genre = b.dataset.genreBtn;
  $$("[data-genre-btn]", genresEl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  const tiles = $$(".pa-tile", shelf);
  tiles.forEach((t) => t.classList.toggle("is-out", genre !== "All" && t.dataset.genre !== genre));
  const shown = tiles.filter((t) => !t.classList.contains("is-out"));
  if (!reduced && M()) M().animate(shown, { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] }, { duration: 0.24, delay: M().stagger(0.04) });
  const first = shown[0]?.querySelector("[data-game]");
  if (first && !shown.some((t) => t.querySelector(`[data-game="${pick}"]`))) first.click();
});
// scroll: the tiles deal onto the shelf one after another the first time it comes into view
if (M() && !reduced) {
  const tiles = $$(".pa-tile", shelf);
  tiles.forEach((t) => { t.style.opacity = "0"; t.style.transform = "translateY(24px)"; });
  M().inView(shelf, () => { M().animate(tiles, { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] }, { duration: 0.4, delay: M().stagger(0.06), ease: [0.22, 1, 0.36, 1] }); }, { amount: 0.2 });
}

/* ---------- STAGE 02 power-ups ---------- */
const tabsEl = $("[data-tabs]"), panel = $("[data-panel]");
const keys = Object.keys(MENU);
tabsEl.innerHTML = keys.map((k, i) => `<button type="button" role="tab" id="tab-${k}" aria-controls="pp" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" data-tab="${k}">${MENU[k].label.toUpperCase()}</button>`).join("");
panel.id = "pp";
function showTab(k, focus) {
  $$("[data-tab]", tabsEl).forEach((t) => { const on = t.dataset.tab === k; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
  panel.setAttribute("aria-labelledby", `tab-${k}`);
  panel.innerHTML = MENU[k].items.map((i) => `<div class="pa-item"><span class="pa-item__ico">${iconSVG(i.icon, 48)}</span>
    <div><p class="pa-item__name">${esc(i.name.toUpperCase())}</p><p class="pa-item__desc">${esc(i.desc)}</p></div>
    <p class="pa-item__price">&pound;${i.price.toFixed(2)}</p></div>`).join("");
  if (!reduced && M()) M().animate(panel.children, { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.3, delay: M().stagger(0.05), ease: [0.22, 1, 0.36, 1] });
}
showTab(keys[0]);
tabsEl.addEventListener("click", (e) => { const t = e.target.closest("[data-tab]"); if (t) showTab(t.dataset.tab); });
tabsEl.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const i = keys.indexOf($("[aria-selected=true]", tabsEl).dataset.tab);
  showTab(keys[(i + (e.key === "ArrowRight" ? 1 : keys.length - 1)) % keys.length], true);
});

/* ---------- STAGE 03 high scores ---------- */
const scoresEl = $("[data-scores]");
let mine = [];
try { mine = JSON.parse(localStorage.getItem("pa-scores") || "[]"); } catch (e) { mine = []; }
const ord = (n) => n + (n === 1 ? "ST" : n === 2 ? "ND" : n === 3 ? "RD" : "TH");
function drawScores(highlight) {
  const all = SCORES.concat(mine).sort((a, b) => b.score - a.score).slice(0, 10);
  scoresEl.innerHTML = all.map((s, i) => `<tr${s === highlight ? ' class="is-you"' : ""}><td>${ord(i + 1)}</td><td>${String(s.score).padStart(6, "0")}</td><td>${esc(s.name)}</td></tr>`).join("");
  return all;
}
drawScores();
// scroll: rows type onto the board top to bottom, like a cabinet's high-score screen
if (M() && !reduced) {
  const rows = $$("tr", scoresEl);
  rows.forEach((r) => (r.style.opacity = "0"));
  M().inView(scoresEl, () => { M().animate(rows, { opacity: [0, 1] }, { duration: 0.12, delay: M().stagger(0.08), ease: "linear" }); }, { amount: 0.3 });
}
const sf = $("[data-scoreform]"), smsg = $("[data-scoremsg]");
sf.addEventListener("submit", (e) => {
  e.preventDefault();
  const ini = sf.ini.value.trim().toUpperCase(), sc = parseInt(sf.score.value.replace(/[^0-9]/g, ""), 10);
  sf.ini.removeAttribute("aria-invalid"); sf.score.removeAttribute("aria-invalid");
  if (!/^[A-Z]{3}$/.test(ini)) { sf.ini.setAttribute("aria-invalid", "true"); smsg.textContent = "Three letters, A to Z."; smsg.className = "pa-form__msg is-error"; sf.ini.focus(); return; }
  if (!sc || sc > 999999) { sf.score.setAttribute("aria-invalid", "true"); smsg.textContent = "A score from 1 to 999999."; smsg.className = "pa-form__msg is-error"; sf.score.focus(); return; }
  const entry = { name: ini, score: sc };
  mine.push(entry);
  try { localStorage.setItem("pa-scores", JSON.stringify(mine)); } catch (err) { /* private window */ }
  const board = drawScores(entry);
  const rank = board.indexOf(entry);
  smsg.textContent = rank >= 0 ? `${ini} is ${ord(rank + 1)} on the board. Saved on this device only.` : `Not in the top ten yet. Saved on this device only.`;
  smsg.className = "pa-form__msg is-ok";
  sf.reset();
});

/* ---------- STAGE 04 the week, and the player who walks it ---------- */
$("[data-days]").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => `<li class="pa-day${d === today ? " is-today" : ""}"${d === today ? ' aria-current="date"' : ""}>
  <p class="pa-day__d">${WEEK[d].day}</p><p class="pa-day__t">${esc(WEEK[d].title)}</p><p class="pa-day__x">${esc(WEEK[d].text)}</p>${d === today ? '<span class="pa-day__tag">TONIGHT</span>' : ""}</li>`).join("");
const walker = $("[data-walker]");
const FRAMES = [
  ["..kkkk..", "..kwwk..", "..kwwk..", "...kk...", ".krrrrk.", "k.rrrr.k", "..rrrr..", "..cc.c..", ".cc...c.", ".k....k."],
  ["..kkkk..", "..kwwk..", "..kwwk..", "...kk...", ".krrrrk.", ".krrrrk.", "..rrrr..", "...cc...", "...cc...", "...kk..."]
];
const PAL = { k: "#15100E", w: "#F7EAD3", r: "#F2542D", c: "#4FD3E0" };
const frameSVG = (f) => `<svg viewBox="0 0 8 10" shape-rendering="crispEdges">${f.map((row, y) => [...row].map((ch, x) => ch === "." ? "" : `<rect x="${x}" y="${y}" width="1" height="1" fill="${PAL[ch]}"/>`).join("")).join("")}</svg>`;
walker.innerHTML = frameSVG(FRAMES[0]);
if (M() && !reduced) {
  const track = $(".pa-week__track");
  let lastF = 0;
  M().scroll((p) => {
    const max = Math.max(0, track.clientWidth - 32);
    walker.style.transform = `translateX(${Math.round(p * max / 4) * 4}px)`; // move in whole 4px steps, like a sprite
    const f = Math.floor(p * 40) % 2;
    if (f !== lastF) { walker.innerHTML = frameSVG(FRAMES[f]); lastF = f; }
  }, { target: $(".pa-week"), offset: ["start end", "end start"] });
}

/* ---------- STAGE 05 tokens ---------- */
const range = $("[data-tokens]"), stack = $("[data-stack]");
function tokens() {
  const n = +range.value, band = BONUS.find((b) => n >= b.from), extra = band ? Math.round(n * band.extra) : 0;
  $("[data-pay]").textContent = `£${n * TOKEN_PRICE}`;
  $("[data-bonus]").textContent = extra ? `+${extra}` : "+0";
  $("[data-get]").textContent = `${n + extra} TOKENS`;
  const coins = Math.min(30, Math.round((n + extra) / 4));
  const bonusCoins = extra ? Math.max(1, Math.round(extra / 4)) : 0;
  stack.innerHTML = Array.from({ length: coins }, (_, i) => `<i${i >= coins - bonusCoins ? ' class="is-bonus"' : ""}></i>`).join("");
  range.setAttribute("aria-valuetext", `${n} tokens, you get ${n + extra}`);
}
tokens();
range.addEventListener("input", tokens);

/* ---------- STAGE 06 book a booth ---------- */
const bf = $("[data-bookform]"), packsEl = $("[data-packs]"), groupEl = $("[data-group]"), bmsg = $("[data-bookmsg]");
let group = 6, pack = PACKAGES[0].id;
const dateIn = $("[data-date]");
const iso = (d) => d.toISOString().slice(0, 10);
dateIn.min = iso(new Date());
packsEl.setAttribute("role", "radiogroup"); packsEl.setAttribute("aria-label", "Package");
packsEl.innerHTML = PACKAGES.map((p) => `<button type="button" class="pa-pack" role="radio" aria-checked="${p.id === pack}" data-pack="${p.id}"><b>${esc(p.name.toUpperCase())}</b><span>${esc(p.text)}</span><em>£${p.price} a head</em></button>`).join("");
function total() {
  const p = PACKAGES.find((x) => x.id === pack);
  groupEl.textContent = group;
  $("[data-total]").textContent = `£${p.price * group}`;
  $("[data-total-note]").textContent = `${group} x £${p.price}`;
}
total();
packsEl.addEventListener("click", (e) => { const b = e.target.closest("[data-pack]"); if (!b) return; pack = b.dataset.pack; $$("[data-pack]", packsEl).forEach((x) => x.setAttribute("aria-checked", String(x === b))); total(); });
$$("[data-step]", bf).forEach((b) => b.addEventListener("click", () => { group = Math.max(4, Math.min(20, group + +b.dataset.step)); total(); }));
bf.addEventListener("submit", (e) => {
  e.preventDefault();
  const bad = [];
  ["name", "email", "date"].forEach((n) => bf[n].removeAttribute("aria-invalid"));
  if (!bf.name.value.trim()) bad.push(["name", "your name"]);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bf.email.value.trim())) bad.push(["email", "an email we can reply to"]);
  if (!bf.date.value || bf.date.value < dateIn.min) bad.push(["date", "a date from today on"]);
  if (bad.length) {
    bad.forEach(([n]) => bf[n].setAttribute("aria-invalid", "true"));
    bmsg.textContent = `Add ${bad.map((b) => b[1]).join(", ")}.`; bmsg.className = "pa-form__msg is-error"; bf[bad[0][0]].focus(); return;
  }
  const p = PACKAGES.find((x) => x.id === pack);
  const when = new Date(bf.date.value + "T12:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  bf.classList.add("is-done");
  bf.insertAdjacentHTML("beforeend", `<div class="pa-ticket" role="status"><b>BOOTH HELD</b><p>${group} players, ${esc(p.name)}, ${esc(when)}. Total £${p.price * group}.</p><p class="pa-form__msg">Sample form: nothing was sent. Connect it to your booking inbox.</p></div>`);
});

/* ---------- scroll: one stepped move per stage (never on a [data-reveal] child, a tile, a row or the walker) ---------- */
const enter = ["start end", "start 35%"];
pixelScroll("[data-genres]", (p) => `translateX(${snap((1 - p) * -64)}px)`, { target: "#floor", offset: enter });
pixelScroll("[data-tabs]", (p) => `translateX(${snap((1 - p) * 64)}px)`, { target: "#powerups", offset: enter });
pixelScroll(".pa-board", (p) => `translateY(${snap(40 - p * 80)}px)`, { target: "#scores" });
pixelScroll(".pa-tokencard__sum > div", (p, el, i) => `translateX(${snap((1 - p) * (i + 1) * 24)}px)`, { target: ".pa-tokens", offset: enter });
pixelScroll("[data-bookform]", (p) => `translateY(${snap((1 - p) * 48)}px)`, { target: "#book", offset: enter });
pixelScroll(".pa-hours", (p) => `translateX(${snap((1 - p) * 56)}px)`, { target: ".pa-visit", offset: enter });

/* ---------- STAGE 07 visit ---------- */
const now = $("[data-open-now]");
now.textContent = st.open ? `Open now until ${fmtH(st.until)}.${new Date().getHours() >= ADULTS_FROM || new Date().getHours() < 6 ? " Over 18s only right now." : ""}` : `Closed now. Doors ${st.tomorrow ? "tomorrow " : ""}at ${fmtH(st.opensAt)}.`;
now.classList.toggle("is-closed", !st.open);
$("[data-hours]").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => `<tr${d === today ? ' class="is-today" aria-current="date"' : ""}><th scope="row">${HOURS[d].day.toUpperCase()}</th><td>${fmtH(HOURS[d].open)} to ${fmtH(HOURS[d].close)}</td></tr>`).join("");
