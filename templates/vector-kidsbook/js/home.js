/*
  home.js: Little Lantern Books home page.
  - Hero (anime.js, once): the stars come out one by one, then the kite lifts off from Pip's paw and climbs to its
    place in the night page while the string pays out behind it. Afterwards it bobs on the wind (paused off screen).
    Scrolling on lets the kite rise further out of the book and the ribbon swing (Motion scroll).
  - Look inside: a real page turn. The right page lifts and turns over to show the next spread (Motion, rotateY);
    tabs, arrows and the arrow keys.
  - Characters: tap one to hear their line; they hop.
  - Colour-in teaser: crayons recolour the kite on the line drawing.
  - Story time: the kite string draws down the list as you scroll (Motion scroll); Save a seat toggles.
  - Order: format, copies, gift wrap and delivery add up to a real total.
  - Closing band: three layers of stars drift at different speeds with the scroll (Motion scroll).
  Reduced motion: every part shows its final state; nothing travels. Transform and opacity only.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate as aAnimate, stagger } from "../vendor/anime/anime.esm.min.js";
import { pip, kite, owl, star, scene } from "./art.js";
import { crayonSVG } from "./crayon.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const gbp = (n) => "£" + n.toFixed(2);
const EASE = [0.22, 1, 0.36, 1];

/* ---------- hero ---------- */
function hero() {
  const svg = $("[data-hero-art]");
  if (!svg) return;
  $("[data-pip]", svg).innerHTML = pip({ arm: true });
  $("[data-kite]", svg).innerHTML = kite();
  const pts = [[660, 60, 7], [720, 150, 5], [800, 90, 6], [860, 260, 5], [990, 60, 6], [1040, 250, 7], [1150, 220, 5], [700, 330, 6], [1120, 360, 5], [960, 330, 4]];
  $("[data-stars]", svg).innerHTML = pts.map(([x, y, r]) => star(x, y, r, "hstar")).join("");

  const wrap = $("[data-kite-wrap]", svg);
  const str = $("[data-string]", svg);
  const ribbon = $(".openbook__ribbon");
  const PAW = [419, 349], END = [926, 185];
  let intro = reduce ? 1 : 0, rise = 0, t = 0;

  const render = () => {
    const e = intro;
    // during the climb the kite follows a lifting curve from the paw to its place
    const lift = Math.sin(e * Math.PI) * -70;
    let dx = (PAW[0] - END[0]) * (1 - e), dy = (PAW[1] - END[1]) * (1 - e) + lift;
    const bob = e >= 1 && !reduce ? 1 : 0;
    dx += bob * Math.cos(t * 0.9) * 7 + rise * 50;
    dy += bob * Math.sin(t * 1.3) * 9 - rise * 150;
    const rot = bob * Math.sin(t * 1.1) * 5 + (1 - e) * -30 + rise * 10;
    const sc = 0.45 + 0.55 * e;
    wrap.setAttribute("transform", `translate(${dx.toFixed(1)} ${dy.toFixed(1)}) rotate(${rot.toFixed(2)} 930 170) translate(930 170) scale(${sc.toFixed(3)}) translate(-930 -170)`);
    const ex = END[0] + dx, ey = END[1] + dy;
    const sag = 60 * (1 - rise * 0.6);
    str.setAttribute("d", `M${PAW[0]} ${PAW[1]}C${PAW[0] + (ex - PAW[0]) * 0.3} ${PAW[1] - 20 + sag * 0.2} ${PAW[0] + (ex - PAW[0]) * 0.7} ${ey + sag} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
  };
  render();
  if (reduce) return;

  const stars = $$(".hstar", svg);
  stars.forEach((s) => { s.style.transformBox = "fill-box"; s.style.transformOrigin = "center"; s.style.opacity = "0"; });
  aAnimate(stars, { opacity: [0, 1], scale: [0.2, 1], duration: 420, delay: stagger(110, { start: 300 }), ease: "outBack(2)" });
  const k = { v: 0 };
  aAnimate(k, { v: 1, duration: 2200, delay: 900, ease: "outCubic", onUpdate: () => { intro = k.v; render(); } });

  // bob on the wind while the book is on screen
  let on = true, raf = 0, last = performance.now();
  const loop = (now) => { t += (now - last) / 1000; last = now; if (intro >= 1) render(); if (on) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([en]) => {
    on = en.isIntersecting;
    if (on) { last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
  }).observe(svg);

  const m = M();
  if (m) {
    m.scroll((p) => { rise = p; if (intro >= 1) render(); }, { target: $(".hero"), offset: ["start start", "end start"] });
    if (ribbon) m.scroll(m.animate(ribbon, { transform: ["rotate(0deg)", "rotate(14deg)"] }, { ease: "linear" }), { target: $(".hero"), offset: ["start start", "end start"] });
  }
}

/* ---------- facts ---------- */
function facts() {
  const el = $("[data-facts]");
  if (!el || !S.book) return;
  el.innerHTML = S.book.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join("");
}

/* ---------- look inside: page turn ---------- */
const TAB_NAMES = ["The busy wind", "Up goes Pip", "Over the harbour", "Home again"];
function pageHTML(i, side, extra = "") {
  const s = S.spreads[i];
  const [a, b] = s.pages.split(" to ");
  const vb = side === "l" ? "0 24 300 296" : "300 24 300 296";
  return `<div class="page page--${side}${extra}">
    <p class="page__text">${esc(side === "l" ? s.left : s.right)}</p>
    <div class="page__pic"><svg viewBox="${vb}" aria-hidden="true">${scene(s.scene, { fold: false })}</svg></div>
    <p class="page__foot"><b>${esc(side === "l" ? a : b)}</b><span>${esc(TAB_NAMES[i] || "")}</span></p>
  </div>`;
}
function inside() {
  const sp = $("[data-spread]");
  const tabs = $("[data-tabs]");
  if (!sp || !S.spreads) return;
  let cur = 0, busy = false;
  const n = S.spreads.length;
  tabs.innerHTML = S.spreads.map((s, i) => `<button type="button" class="reader__tab" data-i="${i}"><span>0${i + 1}</span><b>${esc(TAB_NAMES[i])}</b></button>`).join("");
  const mark = () => $$(".reader__tab", tabs).forEach((b, i) => b.setAttribute("aria-current", String(i === cur)));
  const draw = (i) => { sp.innerHTML = pageHTML(i, "l") + pageHTML(i, "r"); sp.setAttribute("aria-label", `Spread ${i + 1} of ${n}, pages ${S.spreads[i].pages}`); };
  draw(0); mark();

  const go = (to) => {
    if (busy || to === cur || to < 0 || to >= n) return;
    const m = M();
    const fwd = to > cur;
    if (reduce || !m || window.matchMedia("(max-width: 720px)").matches) { cur = to; draw(cur); mark(); return; }
    busy = true;
    const from = cur;
    cur = to; mark();
    const leaf = document.createElement("div");
    leaf.className = "leaf " + (fwd ? "leaf--next" : "leaf--prev");
    leaf.setAttribute("aria-hidden", "true");
    // the turning leaf: front is the page being lifted, back is the page it reveals on the other side
    leaf.innerHTML = fwd ? pageHTML(from, "r") + pageHTML(to, "l", " page--back") : pageHTML(from, "l") + pageHTML(to, "r", " page--back");
    const pages = $$(":scope > .page", sp);
    if (fwd) pages[1].outerHTML = pageHTML(to, "r"); else pages[0].outerHTML = pageHTML(to, "l");
    sp.appendChild(leaf);
    m.animate(leaf, { transform: fwd ? ["rotateY(0deg)", "rotateY(-180deg)"] : ["rotateY(0deg)", "rotateY(180deg)"] }, { duration: 0.8, ease: [0.45, 0.05, 0.25, 1] }).then(() => {
      draw(cur);
      busy = false;
    });
  };
  tabs.addEventListener("click", (e) => { const b = e.target.closest(".reader__tab"); if (b) go(Number(b.dataset.i)); });
  $("[data-prev]").addEventListener("click", () => go(cur - 1));
  $("[data-next]").addEventListener("click", () => go(cur + 1));
  $(".reader").addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
  });
}

/* ---------- characters ---------- */
function chars() {
  const el = $("[data-chars]");
  if (!el || !S.characters) return;
  const art = {
    pip: `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-400" y="-400" width="1280" height="700" fill="#FFE1B3"/><circle cx="390" cy="80" r="34" fill="var(--sun)" stroke="var(--line)" stroke-width="3"/><path d="M-400 250c300-20 420-80 520-70s300 10 760 40v80H-400z" fill="var(--hill)" stroke="var(--line)" stroke-width="3"/><path d="M70 -150c-26 0-34-28-12-36 0-26 34-34 48-14 12-18 48-12 48 14 22 2 26 36-4 36z" fill="#FFFDF7" stroke="var(--line)" stroke-width="3" stroke-linejoin="round"/><path d="M307 153C330 60 350 -40 368 -150" fill="none" stroke="var(--line)" stroke-width="2.5"/><g transform="translate(372 -176) rotate(10) scale(.7)">${kite()}</g><g class="char__fig" transform="translate(150 50) scale(1)">${pip({ arm: true })}</g></svg>`,
    kite: `<svg viewBox="0 0 400 200" aria-hidden="true"><rect width="400" height="200" fill="var(--night)"/>${star(60, 40, 6)}${star(330, 50, 5)}${star(300, 160, 6)}${star(110, 150, 4)}<g class="char__fig" transform="translate(200 82) rotate(12) scale(.82)">${kite()}</g></svg>`,
    owl: `<svg viewBox="0 0 400 200" aria-hidden="true"><rect width="400" height="200" fill="var(--sky)"/><path d="M60 200v-40h280v40" fill="#C7895B" stroke="var(--line)" stroke-width="3"/><path d="M80 160h240" stroke="var(--line)" stroke-width="3"/><g class="char__fig" transform="translate(140 6) scale(.85)">${owl()}</g></svg>`
  };
  const panel = { pip: "", kite: " char__panel--night", owl: "" };
  el.innerHTML = S.characters.map((c, i) => `
    <article class="card char${i === 0 ? " char--big" : ""}" data-char="${esc(c.id)}">
      <div class="char__top"><span class="tag${i === 0 ? " tag--sun" : ""}">${["The hero", "The kite", "The neighbour"][i] || ""}</span><span class="char__folio">Folio 0${i + 1}</span></div>
      <div class="char__panel${panel[c.id] || ""}">${art[c.id] || ""}<span class="char__say" aria-hidden="true">${esc(c.say)}</span></div>
      <h3>${esc(c.name)}</h3>
      <p class="char__role">${esc(c.role)}</p>
      <p>${esc(c.text)}</p>
      <button type="button" class="char__hint">Hear ${esc(c.name)}</button>
    </article>`).join("");
  const live = document.createElement("p");
  live.className = "sr-only"; live.setAttribute("aria-live", "polite");
  el.after(live);
  el.addEventListener("click", (e) => {
    const b = e.target.closest(".char");
    if (!b) return;
    const c = S.characters.find((x) => x.id === b.dataset.char);
    $$(".char", el).forEach((x) => x.classList.toggle("is-talking", x === b));
    live.textContent = `${c.name} says: ${c.say}`;
    clearTimeout(b._t);
    b._t = setTimeout(() => b.classList.remove("is-talking"), 2600);
    const fig = $(".char__fig", b), m = M();
    if (fig && m && !reduce) {
      const base = fig.getAttribute("transform");
      const hop = { v: 0 };
      aAnimate(hop, { v: [0, 1], duration: 520, ease: "outQuad", onUpdate: () => fig.setAttribute("transform", `translate(0 ${(-22 * Math.sin(hop.v * Math.PI)).toFixed(1)}) ${base}`), onComplete: () => fig.setAttribute("transform", base) });
    }
  });
}

/* ---------- colour-in teaser ---------- */
const CRAYONS = [
  { name: "Kite red", hex: "#E4513F" }, { name: "Sun yellow", hex: "#FFC845" }, { name: "Sea teal", hex: "#2E8C86" },
  { name: "Sky blue", hex: "#7FC3DE" }, { name: "Plum", hex: "#8D5A97" }, { name: "Leaf green", hex: "#5FAE85" }
];
function colour() {
  const mini = $("[data-mini]");
  const box = $("[data-crayons]");
  if (!mini || !box) return;
  $("[data-mini-pip]", mini).innerHTML = pip({ arm: true });
  $("[data-mini-kite]", mini).innerHTML = kite();
  mini.classList.add("lineart");
  box.innerHTML = CRAYONS.map((c, i) => `<button type="button" class="crayon" role="radio" aria-checked="${i === 0}" aria-label="${c.name}" data-hex="${c.hex}">${crayonSVG(c.hex)}</button>`).join("");
  const pick = (b) => {
    $$(".crayon", box).forEach((x) => { x.setAttribute("aria-checked", String(x === b)); x.tabIndex = x === b ? 0 : -1; });
    mini.style.setProperty("--pick", b.dataset.hex);
  };
  pick($(".crayon", box));
  box.addEventListener("click", (e) => { const b = e.target.closest(".crayon"); if (b) pick(b); });
  box.addEventListener("keydown", (e) => {
    const all = $$(".crayon", box), i = all.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); const n = all[(i + 1) % all.length]; pick(n); n.focus(); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); const n = all[(i - 1 + all.length) % all.length]; pick(n); n.focus(); }
  });
}

/* ---------- story time ---------- */
function readings() {
  const el = $("[data-events]");
  if (!el || !S.readings) return;
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  el.innerHTML = S.readings.map((r, i) => {
    const d = new Date(r.date + "T12:00:00");
    return `<li class="card event"><time class="event__date" datetime="${esc(r.date)}T${esc(r.time)}"><small>${mon[d.getMonth()]}</small><b>${d.getDate()}</b></time>
      <div><h3>${esc(r.shop)}</h3><p>${day[d.getDay()]} ${esc(r.time)}, ${esc(r.town)}. ${esc(r.note)}.</p></div>
      <button type="button" class="event__save" aria-pressed="false" data-save="${i}">Save a seat</button></li>`;
  }).join("");
  el.addEventListener("click", (e) => {
    const b = e.target.closest("[data-save]");
    if (!b) return;
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? "Seat saved" : "Save a seat";
    const m = M();
    if (m && !reduce) m.animate(b, { transform: ["scale(.92)", "scale(1)"] }, { duration: 0.24, ease: EASE });
  });
  const line = $(".readings__string span");
  const m = M();
  if (line && m && !reduce) {
    line.style.transform = "scaleY(0)";
    m.scroll(m.animate(line, { transform: ["scaleY(0)", "scaleY(1)"] }, { ease: "linear" }), { target: $(".readings__list"), offset: ["start 80%", "end 60%"] });
  }
}

/* ---------- order ---------- */
function order() {
  const form = $("[data-order]");
  if (!form || !S.formats) return;
  $("[data-formats]").innerHTML = S.formats.map((f, i) => `<label class="fmt"><input type="radio" name="format" value="${esc(f.id)}"${i === 0 ? " checked" : ""}><span class="fmt__dot" aria-hidden="true"></span><span><span class="fmt__name">${esc(f.name)}</span><span class="fmt__detail">${esc(f.detail)}</span></span><span class="fmt__price">${gbp(f.price)}</span></label>`).join("");
  let qty = 1;
  const out = $("[data-qty-out]");
  const calc = () => {
    const f = S.formats.find((x) => x.id === form.format.value) || S.formats[0];
    const gift = $("[data-gift]").checked ? 1.5 : 0;
    const sub = f.price * qty;
    const ship = sub + gift >= S.shipping.free_from ? 0 : S.shipping.price;
    $("[data-sub]").textContent = gbp(sub);
    $("[data-gift-line]").hidden = !gift;
    $("[data-ship]").textContent = ship ? gbp(ship) : "Free";
    $("[data-ship-note]").textContent = ship ? `Free delivery from ${gbp(S.shipping.free_from)}. ${gbp(S.shipping.free_from - sub - gift)} to go.` : "Delivery is free on this order.";
    $("[data-total]").textContent = gbp(sub + gift + ship);
    out.textContent = qty;
    $("[data-done]").hidden = true;
  };
  form.addEventListener("change", calc);
  $$("[data-qty]", form).forEach((b) => b.addEventListener("click", () => { qty = Math.min(20, Math.max(1, qty + Number(b.dataset.qty))); calc(); }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = $(".summary__go", form), done = $("[data-done]");
    btn.disabled = true; btn.textContent = "Saving your pre-order...";
    setTimeout(() => {
      btn.disabled = false; btn.textContent = "Pre-order now";
      const f = S.formats.find((x) => x.id === form.format.value);
      done.hidden = false;
      done.textContent = `Pre-order noted: ${qty} x ${f.name}, ${$("[data-total]").textContent}. This is a sample shop, so nothing was charged.`;
      const m = M();
      if (m && !reduce) m.animate(done, { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0px)"] }, { duration: 0.28 });
    }, reduce ? 0 : 700);
  });
  calc();
}

/* ---------- closing night band ---------- */
function night() {
  const svg = $("[data-night]");
  if (!svg) return;
  const rnd = (i, k) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const layer = (n, r, k) => Array.from({ length: n }, (_, i) => star(Math.round(rnd(i, k) * 1440), Math.round(rnd(i, k + 1) * 470), r)).join("");
  svg.innerHTML = `<g data-l="0">${layer(14, 4, 1)}</g><g data-l="1">${layer(10, 6, 5)}</g><g data-l="2">${layer(6, 8, 9)}</g>
    <path d="M1240 74a40 40 0 1 0 30 66 34 34 0 1 1-30-66z" fill="var(--star)" stroke="var(--line)" stroke-width="3"/>
    <path d="M0 470c240-40 520-44 760-14 260 32 480 26 680-6v80H0z" fill="#2F3963" stroke="var(--line)" stroke-width="3"/>
    <g transform="translate(200 300) rotate(-14) scale(.7)">${kite()}</g>
    <path d="M206 342C230 400 260 430 300 476" fill="none" stroke="#F5EEDD" stroke-width="2"/>`;
  const m = M();
  if (!m || reduce) return;
  $$("[data-l]", svg).forEach((g) => {
    const d = (Number(g.dataset.l) + 1) * 40;
    m.scroll(m.animate(g, { transform: [`translateY(${d}px)`, `translateY(${-d}px)`] }, { ease: "linear" }), { target: $(".night"), offset: ["start end", "end start"] });
  });
}

hero();
facts();
inside();
chars();
colour();
readings();
order();
night();
