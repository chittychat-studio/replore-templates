/*
  site.js: behaviour and motion for Late Lot (Top Deck template). Every word comes from content.js.

  Motion budget (one purposeful behaviour per section)
    - Hero (anime.js, then Motion): LATE and LOT drop in and land at their tilts, the script swings in, the
      stickers slap on one by one (Motion); as you scroll the collage drifts apart at different speeds (Motion
      scroll, CSS translate so it never fights the tilts). The stall-name marquee runs and pauses on hover.
    - When night falls (signature, Motion scroll, pinned): the evening runs from 17:00 to midnight as you scroll.
      The sky steps from day to sunset to blue hour to night, the sun sinks behind the skyline, office windows
      light one by one, the awnings roll open, four hundred bulbs chase on at 20:00, the brass band marches up the
      ramp at 21:00, the moon and stars come out, and the bulbs go off one by one at midnight. The clock and the
      six programme stickers follow.
    - Stalls (Motion): the sticker wall reshuffles when a filter changes; hearts save stalls to "my night".
    - Line-up: Friday tabs; the bands slide in from alternate sides (Motion); hearts save acts.
    - Trade: the pitch fee recounts live.
    - Getting here (Motion scroll): a lift car rides from street level up to level 5.
  Transform and opacity only. Reduced motion: nothing pins, the deck shows 21:00, every state shows at once.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, stagger as aStagger } from "../engine/vendor/anime/anime.esm.min.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = () => matchMedia("(max-width: 860px)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, t) => { const x = clamp01((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;
const eur = (n) => "EUR " + Math.round(n).toLocaleString("en-GB");
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.7-8 11-8 11Z"/></svg>';
const KEY = "latelot-night";

if (!M) document.documentElement.classList.add("no-motion");
const live = !!M && !reduced;

/* My night store ------------------------------------------------------------------------------- */
const mem = { acts: [], stalls: [] };
const night = {
  load() { try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v) { mem.acts = v.acts || []; mem.stalls = v.stalls || []; } } catch {} return mem; },
  save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} counts(); },
  has(type, id) { return mem[type].includes(id); },
  toggle(type, id) { const a = mem[type]; const i = a.indexOf(id); if (i >= 0) a.splice(i, 1); else a.push(id); night.save(); return i < 0; },
};
function counts() {
  const n = mem.acts.length + mem.stalls.length;
  $$("[data-count]").forEach((el) => {
    if (el.textContent !== String(n) && live) M.animate(el, { transform: ["scale(1.5)", "scale(1)"] }, { duration: 0.3, ease: EASE });
    el.textContent = n;
  });
}

function rise(root, items, opts = {}) {
  const r = typeof root === "string" ? $(root) : root;
  if (!r || !live) return;
  const els = (typeof items === "string" ? $$(items, r) : items).filter(Boolean);
  els.forEach((el) => el.setAttribute("data-rise", ""));
  M.inView(r, () => {
    M.animate(els, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] }, { duration: 0.42, ease: EASE, delay: M.stagger(opts.stagger || 0.06) });
  }, { amount: opts.amount || 0.15 });
}

const nightDate = (n) => new Date(n.y, n.m, n.d);
function nextNightIndex() {
  const t = new Date(); t.setHours(0, 0, 0, 0);
  const i = C.nights.findIndex((n) => nightDate(n) >= t);
  return i < 0 ? 0 : i;
}

/* Shared --------------------------------------------------------------------------------------- */
function shared() {
  night.load(); counts();
  const e = C.event;
  $$("[data-place]").forEach((el) => { el.textContent = `${e.place}. ${e.hours}, ${e.entry.toLowerCase()}.`; });
  $$("[data-email]").forEach((el) => { el.textContent = e.email; });
  $$("[data-email-link]").forEach((el) => { el.href = "mailto:" + e.email; });
  $$("[data-footnote]").forEach((el) => { el.textContent = e.footnote; });
  const ds = C.nights.map((n) => n.d);
  $$("[data-footdates]").forEach((el) => { el.textContent = `Fridays ${ds.slice(0, -1).join(", ")} and ${ds[ds.length - 1]} ${MONTHS[C.nights[0].m]} ${C.nights[0].y}, ${e.hours}. ${e.place}.`; });
  initThemeToggle($("[data-theme-toggle]"));
  const links = $$(".nav a[href^='#']");
  if (links.length && M) links.forEach((a) => {
    const sec = $(a.getAttribute("href"));
    if (sec) M.inView(sec, () => { links.forEach((l) => l.removeAttribute("aria-current")); a.setAttribute("aria-current", "true"); return () => a.removeAttribute("aria-current"); }, { amount: 0.2 });
  });
}

/* Hero ----------------------------------------------------------------------------------------- */
function hero() {
  const root = $("[data-hero]");
  if (!root) return;
  const next = nextNightIndex();
  $("[data-dates]", root).innerHTML = C.nights.map((n, i) => `<li class="date${i === next ? " is-next" : ""}"><small>${esc(n.label)}</small><b>${DAYS[nightDate(n).getDay()]} ${n.d} ${MONTHS[n.m].slice(0, 3)}</b></li>`).join("");
  const track = $("[data-marquee]");
  const run = C.marquee.map((s) => `<span>${esc(s)} <i>*</i></span>`).join("");
  track.innerHTML = run + run;

  if (!live) return;
  const w1 = $(".w--1", root), w2 = $(".w--2", root), ws = $(".w--script", root);
  anime(w1, { translateY: ["-140%", "0%"], rotate: [-18, -3], duration: 700, delay: 120, ease: "outBack(1.6)" });
  anime(w2, { translateY: ["-140%", "4%"], rotate: [16, 2], duration: 700, delay: 300, ease: "outBack(1.6)" });
  anime(ws, { scale: [0, 1], rotate: [-30, -6], opacity: [0, 1], duration: 650, delay: 620, ease: "outBack(2)" });
  const art = $$("[data-layer]", root);
  art.forEach((el, i) => {
    const cs = getComputedStyle(el).transform;
    const base = cs === "none" ? "" : cs;
    el.style.opacity = "0";
    M.animate(el, { opacity: [0, 1], transform: [`${base} scale(1.35)`, `${base} scale(1)`] }, { duration: 0.32, delay: 0.5 + i * 0.12, ease: [0.34, 1.56, 0.64, 1] });
  });
  rise(root, [$(".hero__intro", root), ...$$(".date", root), $(".hero__cta", root)], { amount: 0.05, stagger: 0.05 });
  M.scroll((p) => {
    art.forEach((el) => { el.style.translate = `0 ${-180 * p * parseFloat(el.dataset.layer)}px`; });
  }, { target: root, offset: ["start start", "end start"] });
  // the marquee: half its width per 28 s, paused on hover
  const half = () => track.scrollWidth / 2;
  const mq = M.animate(track, { transform: ["translateX(0px)", `translateX(${-half()}px)`] }, { duration: 28, ease: "linear", repeat: Infinity });
  track.parentElement.addEventListener("mouseenter", () => mq.pause());
  track.parentElement.addEventListener("mouseleave", () => mq.play());
}

/* When night falls (signature) ------------------------------------------------------------------- */
function deckSVG() {
  const W = 1440, H = 600, HZ = 380; // horizon (rail) line
  const sky = (bands) => bands.map(([c, y0, y1]) => `<rect x="0" y="${y0}" width="${W}" height="${y1 - y0}" fill="${c}"/>`).join("");
  const skies = [
    sky([["#12C4E6", 0, 150], ["#7BDCEB", 150, 250], ["#FFF0A6", 250, 320], ["#FFE24A", 320, HZ]]),
    sky([["#E5177E", 0, 130], ["#FF4F5E", 130, 230], ["#FF6A13", 230, 310], ["#FFB23A", 310, HZ]]),
    sky([["#2A0F2E", 0, 120], ["#5B1A5E", 120, 220], ["#A0186F", 220, 300], ["#FF6A13", 300, HZ]]),
    sky([["#14061A", 0, 160], ["#1E0A22", 160, 260], ["#2A0F2E", 260, HZ]]),
  ];
  // skyline with windows
  let city = "", wins = "";
  const blocks = [[0, 250, 120], [130, 300, 80], [220, 270, 110], [340, 230, 70], [420, 290, 130], [560, 250, 90], [660, 310, 70], [740, 240, 120], [870, 280, 90], [970, 220, 80], [1060, 300, 110], [1180, 260, 90], [1280, 290, 160]];
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  blocks.forEach(([x, y, w]) => {
    city += `<rect x="${x}" y="${y}" width="${w}" height="${HZ - y}" fill="#2A0F2E"/>`;
    for (let wy = y + 14; wy < HZ - 16; wy += 22) for (let wx = x + 12; wx < x + w - 14; wx += 20) {
      if (rnd() < 0.45) wins += `<rect data-win="${(19.3 + rnd() * 1.6).toFixed(2)}" x="${wx}" y="${wy}" width="9" height="11" fill="#FFE24A" opacity="0"/>`;
    }
  });
  // stars
  let stars = "";
  for (let i = 0; i < 40; i++) stars += `<rect x="${(rnd() * W).toFixed(0)}" y="${(rnd() * 220).toFixed(0)}" width="${rnd() < 0.2 ? 5 : 3}" height="${rnd() < 0.2 ? 5 : 3}" fill="#FFF4E2"/>`;
  // floor, bays, ramp
  let bays = "";
  for (let i = 0; i <= 12; i++) { const x = 60 + i * 110; bays += `<path d="M${x} ${HZ + 30} L${x - 60 + i * 2} ${H}" stroke="#FFF4E2" stroke-width="5" opacity=".7"/>`; }
  // stalls: awning colours
  const cols = ["#FF6A13", "#E5177E", "#12C4E6", "#FFE24A", "#FF6A13", "#E5177E"];
  let stalls = "";
  [90, 300, 510, 760, 970, 1180].forEach((x, i) => {
    const c = cols[i];
    stalls += `<g class="stall"><rect x="${x}" y="${HZ + 52}" width="170" height="70" fill="#FFF4E2" stroke="#2A0F2E" stroke-width="4"/>
      <rect x="${x + 10}" y="${HZ + 64}" width="150" height="16" fill="#2A0F2E" opacity=".15"/>
      <path d="M${x + 8} ${HZ + 52} V${HZ - 8} M${x + 162} ${HZ + 52} V${HZ - 8}" stroke="#2A0F2E" stroke-width="5"/>
      <g data-awning style="transform-box: fill-box; transform-origin: 50% 0%">
        <path d="M${x - 6} ${HZ - 12} H${x + 176} L${x + 186} ${HZ + 22} H${x - 16} Z" fill="${c}" stroke="#2A0F2E" stroke-width="4"/>
        ${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${x + 4 + k * 32} ${HZ - 12} h16 l3 34 h-22 Z" fill="#FFF4E2" opacity=".85"/>`).join("")}
        <path d="M${x - 16} ${HZ + 22} ${[0, 1, 2, 3, 4, 5, 6].map((k) => `q14 16 29 0`).join(" ")}" fill="${c}" stroke="#2A0F2E" stroke-width="4"/>
      </g></g>`;
  });
  // bulb strings: catenaries between poles
  const poles = [40, 520, 980, 1420];
  let wires = "", bulbs = "", n = 0;
  for (let s = 0; s < poles.length - 1; s++) {
    const x0 = poles[s], x1 = poles[s + 1], y0 = 300, sag = 70;
    wires += `<path d="M${x0} ${y0} Q${(x0 + x1) / 2} ${y0 + sag * 2} ${x1} ${y0}" fill="none" stroke="#2A0F2E" stroke-width="3"/>`;
    for (let k = 1; k < 20; k++) {
      const t = k / 20, x = lerp(x0, x1, t), y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0;
      bulbs += `<circle cx="${x.toFixed(1)}" cy="${(y + 9).toFixed(1)}" r="8" fill="#6B4A63" stroke="#2A0F2E" stroke-width="3"/><circle data-bulb="${n++}" cx="${x.toFixed(1)}" cy="${(y + 9).toFixed(1)}" r="8" fill="#FFE24A" stroke="#2A0F2E" stroke-width="3" opacity="0"/>`;
    }
  }
  const polesSvg = poles.map((x) => `<rect x="${x - 6}" y="290" width="12" height="${H - 290}" fill="#2A0F2E"/>`).join("");
  // the band: four sticker figures (abstract, no faces) and a sign
  const band = `<g data-band><g transform="translate(0 0)">
      ${[0, 1, 2, 3].map((k) => `<g transform="translate(${k * 40} ${k % 2 ? 6 : 0})"><rect x="0" y="0" width="26" height="46" rx="13" fill="${["#E5177E", "#12C4E6", "#FFE24A", "#FF6A13"][k]}" stroke="#2A0F2E" stroke-width="4"/><circle cx="13" cy="-10" r="10" fill="#FFF4E2" stroke="#2A0F2E" stroke-width="4"/><path d="M26 12 h12 l8 -10" stroke="#FFE24A" stroke-width="6" fill="none" stroke-linecap="round"/></g>`).join("")}
      <g transform="translate(-30 -64) rotate(-6)"><rect width="150" height="34" fill="#E5177E" stroke="#2A0F2E" stroke-width="4"/><text x="75" y="23" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-weight="900" font-size="15" fill="#FFF4E2">BRASS BAND</text></g>
    </g></g>`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The top deck of the car park with striped stalls, strings of bulbs, a ramp and the city skyline behind, shown at the time on the clock.">
    ${skies.map((s, i) => `<g data-sky="${i}"${i ? ' opacity="0"' : ""}>${s}</g>`).join("")}
    <g data-stars opacity="0">${stars}</g>
    <g data-moon opacity="0"><path d="M250 74 A38 38 0 1 0 250 150 A46 46 0 0 1 250 74Z" fill="#FFF4E2"/></g>
    <g data-sun><circle cx="1110" cy="190" r="70" fill="#FFE24A" stroke="#2A0F2E" stroke-width="5"/></g>
    <g>${city}</g><g>${wins}</g>
    <rect x="0" y="${HZ}" width="${W}" height="${H - HZ}" fill="#D9C2A8"/>
    <rect x="0" y="${HZ}" width="${W}" height="30" fill="#BFA68C"/>
    <g>${bays}</g>
    <path d="M1180 ${H} L1300 ${HZ + 30} H1440 V${H} Z" fill="#BFA68C" stroke="#2A0F2E" stroke-width="4"/>
    <rect x="0" y="${HZ - 6}" width="${W}" height="10" fill="#2A0F2E"/>
    ${Array.from({ length: 37 }, (_, i) => `<rect x="${i * 40}" y="${HZ - 40}" width="6" height="40" fill="#2A0F2E"/>`).join("")}
    <rect x="0" y="${HZ - 44}" width="${W}" height="6" fill="#2A0F2E"/>
    <g><rect x="1330" y="200" width="90" height="${HZ - 200}" fill="#FF6A13" stroke="#2A0F2E" stroke-width="5"/><rect x="1352" y="226" width="46" height="46" fill="#FFF4E2" stroke="#2A0F2E" stroke-width="4"/><text x="1375" y="262" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-weight="900" font-size="34" fill="#2A0F2E">5</text></g>
    <rect data-shade x="0" y="${HZ - 44}" width="${W}" height="${H - HZ + 44}" fill="#14061A" opacity="0"/>
    ${polesSvg}
    <g>${stalls}</g>
    <g data-bandpath transform="translate(1250 560)">${band}</g>
    <g>${wires}${bulbs}</g>
  </svg>`;
}

function nightFalls() {
  const root = $("[data-night]");
  if (!root) return;
  const deck = $("[data-deck]", root);
  deck.innerHTML = deckSVG();
  const E = C.evening;
  $("[data-moments]", root).innerHTML = E.map((m) => `<li class="moment"><b>${esc(m.time)}</b><span>${esc(m.what)}</span></li>`).join("");
  const sk = $$("[data-sky]", deck), sun = $("[data-sun]", deck), stars = $("[data-stars]", deck), moon = $("[data-moon]", deck);
  const wins = $$("[data-win]", deck).map((w) => [w, +w.dataset.win]);
  const bulbs = $$("[data-bulb]", deck), shade = $("[data-shade]", deck), aw = $$("[data-awning]", deck), band = $("[data-bandpath]", deck);
  const clock = $("[data-clock]", root), what = $("[data-clock-what]", root), moms = $$(".moment", root);
  const nb = bulbs.length;
  let lastKey = "";
  const render = (h) => {
    sk[1].setAttribute("opacity", smooth(17.6, 19.2, h).toFixed(3));
    sk[2].setAttribute("opacity", smooth(19.1, 20.4, h).toFixed(3));
    sk[3].setAttribute("opacity", smooth(20.3, 21.8, h).toFixed(3));
    sun.style.transform = `translateY(${(lerp(0, 290, smooth(17, 20.2, h))).toFixed(1)}px)`;
    stars.setAttribute("opacity", smooth(21, 22.2, h).toFixed(3));
    moon.setAttribute("opacity", smooth(21.2, 22, h).toFixed(3));
    shade.setAttribute("opacity", (0.42 * smooth(19, 21.5, h)).toFixed(3));
    wins.forEach(([w, t]) => w.setAttribute("opacity", h >= t && h < 23.4 + (t - 19.3) / 3 ? "1" : "0"));
    const open = smooth(17, 17.5, h);
    aw.forEach((a, i) => { a.style.transform = `scaleY(${clamp01(open * 1.6 - i * 0.1).toFixed(3)})`; });
    bulbs.forEach((b, i) => {
      const on = h >= 20 + (i / nb) * 0.4 && h < 24 - ((nb - i) / nb) * 0.45;
      b.setAttribute("opacity", on ? "1" : "0");
    });
    // the band marches up the ramp from 21:00, plays on the deck, leaves after 22:30
    const up = smooth(20.8, 21.7, h), off = smooth(22.4, 23, h);
    band.setAttribute("transform", `translate(${lerp(1250, 980, up) - off * 600} ${lerp(600, 470, up)})`);
    band.setAttribute("opacity", h < 20.75 || h > 23 ? "0" : "1");
    const mins = Math.min(24 * 60, Math.round(h * 60)), hh = Math.floor(mins / 60) % 24, mm = mins % 60;
    clock.textContent = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
    let k = 0; E.forEach((m, i) => { if (h >= m.at - 0.01) k = i; });
    const key = String(k);
    if (key !== lastKey) {
      lastKey = key;
      what.textContent = E[k].what;
      moms.forEach((m, i) => { m.classList.toggle("is-on", i === k); m.classList.toggle("is-past", i < k); });
    }
  };
  if (!live || narrow()) { render(21); return; }
  root.classList.add("is-live");
  render(17);
  M.scroll((p) => render(17 + 7 * clamp01((p - 0.02) / 0.96)), { target: root, offset: ["start start", "end end"] });
  rise(".night__head", ".night__head > .tag, .night__head > .h2");
}

/* Stalls ---------------------------------------------------------------------------------------- */
const ART = {
  rings: '<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#12C4E6"/><path d="M50 100 L62 40 L74 100Z M98 100 L110 46 L122 100Z" fill="#FF6A13" stroke="#2A0F2E" stroke-width="4"/><ellipse cx="62" cy="64" rx="22" ry="8" fill="none" stroke="#FFE24A" stroke-width="7"/><ellipse cx="62" cy="64" rx="22" ry="8" fill="none" stroke="#2A0F2E" stroke-width="2"/><ellipse cx="118" cy="30" rx="18" ry="7" fill="none" stroke="#E5177E" stroke-width="7" transform="rotate(-20 118 30)"/></svg>',
  quiz: '<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#E5177E"/><circle cx="80" cy="60" r="40" fill="#FFE24A" stroke="#2A0F2E" stroke-width="5"/><text x="80" y="80" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-weight="900" font-size="56" fill="#2A0F2E">?</text></svg>',
};
function stalls() {
  const wall = $("[data-wall]");
  if (!wall) return;
  const kinds = ["All", ...new Set(C.stalls.map((s) => s.kind))];
  const chips = $("[data-kinds]");
  chips.innerHTML = kinds.map((k, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-kind="${esc(k)}">${esc(k)}${i ? ` <span>${C.stalls.filter((s) => s.kind === k).length}</span>` : ""}</button>`).join("");
  const empty = $("[data-wall-empty]");
  const render = (k, animateIn) => {
    const list = C.stalls.filter((s) => k === "All" || s.kind === k);
    empty.hidden = list.length > 0;
    wall.innerHTML = list.map((s) => `<article class="card card--${esc(s.color)} card--${esc(s.shape)}">
        <button class="save" type="button" aria-pressed="${night.has("stalls", s.name)}" aria-label="Save ${esc(s.name)} to my night" data-save="${esc(s.name)}">${HEART}</button>
        <div class="card__media"><div>${s.src ? `<img src="${esc(s.src)}" alt="" loading="lazy">` : ART[s.art] || ""}</div></div>
        <h3 class="card__name">${esc(s.name)}</h3>
        <p class="card__text">${esc(s.text)}</p>
        <p class="card__meta"><span class="price">EUR ${esc(s.price)}</span>${s.tags.map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</p>
      </article>`).join("");
    if (animateIn && live) {
      const cards = $$(".card", wall);
      cards.forEach((c) => { c.style.opacity = "0"; });
      M.animate(cards, { opacity: [0, 1], translate: ["0 30px", "0 0px"], scale: [0.9, 1] }, { duration: 0.32, ease: [0.34, 1.4, 0.64, 1], delay: M.stagger(0.05) });
    }
  };
  render("All", false);
  chips.addEventListener("click", (e) => {
    const b = e.target.closest("[data-kind]");
    if (!b) return;
    $$("[data-kind]", chips).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render(b.dataset.kind, true);
  });
  wall.addEventListener("click", (e) => {
    const b = e.target.closest("[data-save]");
    if (!b) return;
    const on = night.toggle("stalls", b.dataset.save);
    b.setAttribute("aria-pressed", String(on));
    if (live) M.animate(b, { scale: [0.7, 1.15, 1] }, { duration: 0.3 });
  });
  if (live) {
    M.inView(wall, () => {
      const cards = $$(".card", wall);
      M.animate(cards, { opacity: [0, 1], translate: ["0 40px", "0 0px"] }, { duration: 0.4, ease: EASE, delay: M.stagger(0.05) });
    }, { amount: 0.1 });
    $$(".card", wall).forEach((c) => { c.style.opacity = "0"; });
  }
  rise("#stalls .sec-head", ".sec-head > *");
}

/* Line-up --------------------------------------------------------------------------------------- */
function bandsHtml(nid, onlySaved) {
  const list = C.programme[nid].filter((a) => !onlySaved || night.has("acts", `${nid}|${a.t}`));
  return list.map((a) => {
    const id = `${nid}|${a.t}`, on = night.has("acts", id);
    return `<li class="band band--${esc(a.color)}"><span class="band__t">${esc(a.t)}</span><p class="band__act">${esc(a.act)}<span class="band__where">${esc(a.where)}</span></p><button class="heart" type="button" aria-pressed="${on}" data-act="${esc(id)}">${HEART}<span>${on ? "In my night" : "Add to my night"}</span></button></li>`;
  }).join("");
}
function fridayTabs(el, sel, extra = () => "") {
  el.innerHTML = C.nights.map((n, i) => `<button class="friday" role="tab" type="button" aria-selected="${i === sel}" data-night="${n.id}">${DAYS[nightDate(n).getDay()]} ${n.d} ${MONTHS[n.m].slice(0, 3)}<small>${esc(n.label)}${extra(n)}</small></button>`).join("");
}
function bindHearts(root, after = () => {}) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const on = night.toggle("acts", b.dataset.act);
    b.setAttribute("aria-pressed", String(on));
    b.querySelector("span").textContent = on ? "In my night" : "Add to my night";
    if (live) M.animate(b.querySelector("svg"), { scale: [0.6, 1.3, 1] }, { duration: 0.32 });
    after();
  });
}
function lineup() {
  const bands = $("[data-bands]");
  if (!bands) return;
  const tabs = $("[data-fridays]");
  let cur = C.nights[nextNightIndex()].id;
  const render = () => {
    fridayTabs(tabs, C.nights.findIndex((n) => n.id === cur));
    bands.innerHTML = bandsHtml(cur, false);
    if (live) {
      const items = $$(".band", bands);
      items.forEach((b, i) => M.animate(b, { opacity: [0, 1], translate: [`${i % 2 ? 60 : -60}px 0`, "0px 0"] }, { duration: 0.34, delay: i * 0.05, ease: EASE }));
    }
  };
  render();
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-night]"); if (b && b.dataset.night !== cur) { cur = b.dataset.night; render(); } });
  bindHearts(bands);
  rise("#lineup .sec-head", ".sec-head > .tag, .sec-head > .h2");
}

/* Trade ----------------------------------------------------------------------------------------- */
function trade() {
  const form = $("[data-trade]");
  if (!form) return;
  const P = C.pitch;
  $("[data-pitch-note]").textContent = P.note;
  $("[data-pkinds]", form).innerHTML = P.kinds.map((k, i) => `<span class="opt"><input type="radio" name="kind" id="pk-${k.id}" value="${k.id}"${i === 0 ? " checked" : ""}><label for="pk-${k.id}">${esc(k.label)}<small>${eur(k.fee)} a night</small></label></span>`).join("");
  $("[data-psizes]", form).innerHTML = P.sizes.map((s, i) => `<span class="opt"><input type="radio" name="size" id="ps-${s.id}" value="${s.id}"${i === 0 ? " checked" : ""}><label for="ps-${s.id}">${esc(s.label)}<small>${s.extra ? "+ " + eur(s.extra) : "Included"}</small></label></span>`).join("");
  $("[data-pnights]", form).innerHTML = C.nights.map((n) => `<span class="opt"><input type="checkbox" name="night" id="pn-${n.id}" value="${n.id}"><label for="pn-${n.id}">${DAYS[nightDate(n).getDay()]} ${n.d} ${MONTHS[n.m].slice(0, 3)}<small>${esc(n.label)}</small></label></span>`).join("") + `<span class="opt"><input type="checkbox" id="pn-all" data-all><label for="pn-all">All four<small>Save ${Math.round(P.allDiscount * 100)}%</small></label></span>`;
  const fee = $("[data-fee]", form), how = $("[data-fee-how]", form);
  const nightsChecked = () => $$("input[name=night]:checked", form);
  const calc = () => {
    const k = P.kinds.find((x) => x.id === $("input[name=kind]:checked", form).value);
    const s = P.sizes.find((x) => x.id === $("input[name=size]:checked", form).value);
    const n = nightsChecked().length, per = k.fee + s.extra, all = n === C.nights.length;
    const total = n * per * (all ? 1 - P.allDiscount : 1);
    $("[data-all]", form).checked = all;
    const before = fee.textContent;
    fee.textContent = eur(total);
    how.textContent = n ? `${n} ${n === 1 ? "Friday" : "Fridays"} x ${eur(per)}${all ? `, less ${Math.round(P.allDiscount * 100)}% for all four` : ""}. Sample fees.` : "Choose at least one Friday.";
    if (live && before !== fee.textContent) M.animate(fee, { transform: ["scale(1.08) rotate(-2deg)", "scale(1) rotate(0deg)"] }, { duration: 0.28, ease: EASE });
    return { k, s, n, total };
  };
  form.addEventListener("change", (e) => {
    if (e.target.matches("[data-all]")) $$("input[name=night]", form).forEach((x) => { x.checked = e.target.checked; });
    calc();
  });
  calc();
  const err = $("[data-trade-err]", form), done = $("[data-trade-done]", form), go = $("[data-trade-go]", form);
  const parts = $$(".tset, .trow, .fee", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = calc();
    const fields = $$(".trow input", form);
    let first = null;
    fields.forEach((f) => {
      const v = f.value.trim(), ok = v && (f.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      f.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !first) first = f;
    });
    const msg = !r.n ? "Pick at least one Friday." : first ? (first.type === "email" && first.value ? "That email address looks incomplete." : "Fill in your name, stall name and email.") : "";
    err.hidden = !msg; err.textContent = msg;
    if (msg) { (first || $("input[name=night]", form)).focus(); return; }
    go.setAttribute("aria-busy", "true"); go.textContent = "Sending";
    setTimeout(() => {
      go.removeAttribute("aria-busy"); go.textContent = "Send the application";
      const ref = "LL-" + String(Date.now()).slice(-5);
      $("[data-trade-summary]", form).textContent = `${$("input[name=stall]", form).value.trim()}: ${r.k.label.toLowerCase()}, ${r.s.label.toLowerCase()}, ${r.n} ${r.n === 1 ? "Friday" : "Fridays"}, ${eur(r.total)}. Reference ${ref}. We reply within a week with your pitch number. Sample: nothing was sent.`;
      parts.forEach((p) => { p.hidden = true; });
      done.hidden = false; done.focus();
      if (live) M.animate(done, { opacity: [0, 1], transform: ["rotate(-3deg) scale(0.9)", "rotate(0deg) scale(1)"] }, { duration: 0.32, ease: [0.34, 1.56, 0.64, 1] });
    }, 800);
  });
  $("[data-trade-again]", form).addEventListener("click", () => { parts.forEach((p) => { p.hidden = false; }); done.hidden = true; });
  $$(".trow input", form).forEach((f) => f.addEventListener("input", () => f.setAttribute("aria-invalid", "false")));
  rise(".trade__panel", [$(".trade__head", form.parentElement), ...$$(".tset", form)]);
}

/* Getting here ---------------------------------------------------------------------------------- */
function getting() {
  const lv = $("[data-levels]");
  if (!lv) return;
  lv.insertAdjacentHTML("afterbegin", C.levels.map((l) => `<div class="level${l.here ? " is-here" : ""}" data-level="${esc(l.no)}"><span class="level__no">${esc(l.no)}</span><p><b>${esc(l.name)}</b><span>${esc(l.note)}</span></p></div>`).join(""));
  $("[data-faq]").innerHTML = C.questions.map((q, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join("");
  const car = $("[data-lift]"), levels = $$(".level", lv);
  const place = (p) => {
    const top = levels[0].offsetTop, bottom = levels[levels.length - 1].offsetTop;
    const h = levels[0].offsetHeight, ch = car.offsetHeight;
    const y = lerp(bottom, top, p) + (h - ch) / 2;
    car.style.transform = `translateY(${y.toFixed(1)}px)`;
    car.textContent = String(Math.round(lerp(1, levels.length, p)));
  };
  if (!live) { place(1); return; }
  place(0);
  M.scroll((p) => place(smooth(0, 1, p)), { target: $("[data-getting]"), offset: ["start end", "center center"] });
  rise("#getting .sec-head", ".sec-head > *");
  rise("[data-faq]", "details");
}

/* My night page --------------------------------------------------------------------------------- */
function planPage() {
  const root = $("[data-plan]");
  if (!root) return;
  const tabs = $("[data-plan-tabs]", root), acts = $("[data-plan-acts]", root), side = $("[data-plan-stalls]", root), msg = $("[data-plan-msg]", root);
  let cur = C.nights[nextNightIndex()].id;
  const savedCount = (n) => mem.acts.filter((a) => a.startsWith(n.id + "|")).length;
  const render = () => {
    fridayTabs(tabs, C.nights.findIndex((n) => n.id === cur), (n) => `, ${savedCount(n)} saved`);
    const mine = bandsHtml(cur, true);
    acts.innerHTML = mine ? `<ol class="bands" role="list">${mine}</ol>` : `<div class="empty"><b>Nothing saved for this Friday yet.</b><p>Add acts from the line-up with the heart. They stay in this browser.</p><a class="big-btn big-btn--cyan" href="index.html#lineup">Open the line-up</a></div>`;
    const st = C.stalls.filter((s) => mem.stalls.includes(s.name));
    side.innerHTML = st.length ? st.map((s) => `<div class="mini">${s.src ? `<img src="${esc(s.src)}" alt="">` : `<span></span>`}<p><b>${esc(s.name)}</b><span>${esc(s.kind)}, EUR ${esc(s.price)}</span></p><button type="button" data-unsave="${esc(s.name)}">Remove</button></div>`).join("") : `<div class="empty"><b>No stalls saved.</b><a class="big-btn big-btn--butter" href="index.html#stalls">Browse the stalls</a></div>`;
    if (live) M.animate($$(".band, .mini, .empty", root), { opacity: [0, 1], translate: ["0 14px", "0 0"] }, { duration: 0.3, delay: M.stagger(0.04), ease: EASE });
  };
  render();
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-night]"); if (b) { cur = b.dataset.night; render(); } });
  bindHearts(acts, () => setTimeout(render, 250));
  side.addEventListener("click", (e) => { const b = e.target.closest("[data-unsave]"); if (b) { night.toggle("stalls", b.dataset.unsave); render(); } });
  $("[data-plan-copy]", root).addEventListener("click", async () => {
    const lines = C.nights.flatMap((n) => {
      const a = C.programme[n.id].filter((x) => night.has("acts", `${n.id}|${x.t}`));
      return a.length ? [`${DAYS[nightDate(n).getDay()]} ${n.d} ${MONTHS[n.m]}`, ...a.map((x) => `  ${x.t}  ${x.act} (${x.where})`)] : [];
    });
    const st = mem.stalls.length ? ["Stalls: " + mem.stalls.join(", ")] : [];
    const text = ["My night at Late Lot", ...lines, ...st].join("\n");
    if (lines.length + st.length === 0) { msg.textContent = "Save something first, then copy your plan."; return; }
    try { await navigator.clipboard.writeText(text); msg.textContent = "Copied. Paste it into a message to your friends."; }
    catch { msg.textContent = "Copy is blocked in this browser. Select the list and copy it by hand."; }
  });
  $("[data-plan-clear]", root).addEventListener("click", () => {
    if (!mem.acts.length && !mem.stalls.length) { msg.textContent = "Your night is already empty."; return; }
    mem.acts.length = 0; mem.stalls.length = 0; night.save(); render(); msg.textContent = "Cleared.";
  });
}

function lost() {
  const cone = $("[data-cone]");
  if (!cone || !live) return;
  anime(cone, { rotate: [0, -14, 10, -6, 0], duration: 1400, delay: 600, loop: true, loopDelay: 1800, ease: "inOutSine" });
}

shared();
hero();
nightFalls();
stalls();
lineup();
trade();
getting();
planPage();
lost();
rise(".foot", ".foot__in > *");
