/*
  home.js: the Starcharm home page.
  - Hero (three.js): a mirror-chrome four-point star charm turns in front of a wireframe globe; Motion's scroll()
    hands the hero's exit progress to the scene so the charm turns a quarter and rises as you leave. The word,
    stickers and info bar arrive with Motion.
  - The twelve: a poster grid, one charm large; cells pop in as the grid arrives and drift on scroll.
  - Open a capsule (signature): turn the dial; the dial spins, the balls in the dome tumble, a capsule drops into
    the slot, splits open, and the charm inside is shown with a sample edition number (anime.js timeline).
  - What you get, the drop timeline (scroll-filled track), prices with a live total, postage, questions.
  Transform and opacity only; reduced motion shows every state at once.
*/
import { mountScene } from "../engine/three/runner.js";
import { M, reduced, EASE, $, $$, esc, toast, watch, animate, stagger } from "./site.js";
import { DROP, CHARMS, GET, STEPS, POSTAGE, FAQ } from "./content.js";
import { charm } from "./charms.js";
import { createTimeline } from "../vendor/anime/anime.esm.min.js";

const money = (n) => DROP.currency + n.toLocaleString("en-GB");
const fmt = (s, o = { day: "numeric", month: "short", year: "numeric" }) => new Date(s + "T12:00:00").toLocaleDateString("en-GB", o);

/* ---------- hero ---------- */
const sceneEl = $("[data-scene-star]");
const heroScroll = { p: 0 };
mountScene(sceneEl, { scene: () => import("./star-scene.js"), options: { quality: "auto", scroll: heroScroll } });
$("[data-draw-date]").textContent = fmt(STEPS[1].date);
/* The word fills the poster's width exactly, like a printed headline (measured once per resize). */
const fitTitle = () => { const t = $(".poster__title"), s = $("span", t); t.style.fontSize = ""; const k = (t.clientWidth - 4) / s.scrollWidth; t.style.fontSize = `${parseFloat(getComputedStyle(t).fontSize) * Math.min(1.6, k)}px`; };
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle); else fitTitle();
window.addEventListener("resize", fitTitle);
(function hero() {
  const rise = $$(".hero [data-rise]");
  if (reduced || !M) { rise.forEach((el) => (el.style.opacity = 1)); return; }
  rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: 0.4, delay: 0.05 + i * 0.08, ease: EASE }));
  $$(".poster .sticker").forEach((s, i) => M.animate(s, { scale: [1.6, 1], opacity: [0, 1] }, { type: "spring", stiffness: 300, damping: 16, delay: 0.7 + i * 0.15 }));
  if (M.scroll) {
    M.scroll((p) => { heroScroll.p = p; }, { target: $(".hero"), offset: ["start start", "end start"] });
    M.scroll(M.animate($(".poster__title span"), { x: [0, -120] }, { ease: "linear" }), { target: $(".hero"), offset: ["start start", "end start"] });
    M.scroll(M.animate($(".poster__globe"), { rotate: [0, 25], scale: [1, 1.12] }, { ease: "linear" }), { target: $(".hero"), offset: ["start start", "end start"] });
  }
})();

/* ---------- the twelve ---------- */
(function twelve() {
  const box = $("[data-twelve]");
  box.innerHTML = CHARMS.map((c, i) => `<a class="cell${i === 0 ? " cell--big" : ""}" href="charm.html#${c.id}" data-reveal>
    <span class="cell__top"><span>No. ${c.no}</span><span>${DROP.edition} made</span></span>
    <span class="cell__art">${charm(c.shape, { label: c.name + " charm" })}</span>
    <span class="cell__name">${esc(c.name)}</span>${i === 0 ? `<p class="cell__line">${esc(c.line)}</p><span class="tag">first of twelve</span>` : ""}</a>`).join("");
  if (M && M.scroll && !reduced && window.matchMedia("(min-width: 980px)").matches) {
    $$(".cell .charm", box).forEach((c, i) => M.scroll(M.animate(c, { y: [14 + (i % 3) * 8, -(10 + (i % 4) * 6)], rotate: [i % 2 ? -6 : 6, 0] }, { ease: "linear" }), { target: box, offset: ["start end", "end start"] }));
  }
})();

/* ---------- open a capsule ---------- */
(function capsule() {
  const balls = $("[data-balls]"), dial = $("[data-dial]"), cap = $("[data-cap]"), btn = $("[data-turn]");
  const card = $("[data-reveal-card]"), art = $("[data-reveal-art]"), nameEl = $("[data-reveal-name]"), kEl = $(".reveal-card__k", card), hist = $("[data-history]");
  const tones = ["#D2FF3A", "#FF6A1A", "#E8EBEE", "#2B4BFF", "#0B0C0E"];
  // a pile: six along the bottom, five on top of them, three above
  const rows = [[6, 2], [5, 30], [3, 58]];
  const spots = rows.flatMap(([n, y], r) => Array.from({ length: n }, (_, i) => ({ x: 50 + (i - (n - 1) / 2) * 15 + (r % 2 ? 2 : 0) - 6, y, t: tones[(i + r * 2) % tones.length] })));
  balls.innerHTML = spots.map((s) => `<span class="ball" style="left:${s.x}%;bottom:${s.y}%;background:${s.t}"></span>`).join("");
  const ballEls = $$(".ball", balls);
  let busy = false, count = 0;
  const pickNum = () => String(1 + Math.floor(Math.random() * DROP.edition)).padStart(3, "0");
  const show = (c, num) => {
    kEl.textContent = `capsule ${++count}, sample only`;
    art.innerHTML = charm(c.shape, { label: c.name + " charm" });
    nameEl.innerHTML = `No. ${c.no} ${esc(c.name)}<small>${esc(c.line)}</small><small class="mono">${num} / ${DROP.edition}</small>`;
    const li = document.createElement("li"); li.textContent = `${c.name} ${num}`; hist.prepend(li);
    while (hist.children.length > 6) hist.lastChild.remove();
  };
  btn.addEventListener("click", () => {
    if (busy) return;
    const c = CHARMS[Math.floor(Math.random() * CHARMS.length)], num = pickNum();
    cap.style.setProperty("--cap", c.tone === "lime" ? "#D2FF3A" : "#FF6A1A");
    if (reduced) { cap.style.opacity = 1; show(c, num); return; }
    busy = true; btn.disabled = true;
    const tl = createTimeline({ onComplete: () => { busy = false; btn.disabled = false; } });
    tl.add(dial, { rotate: "+=360", duration: 700, ease: "inOut(3)" }, 0);
    // the balls tumble in the dome, each on its own short arc
    ballEls.forEach((b, i) => tl.add(b, { translateY: [0, -20 - (i % 4) * 14, 0], translateX: [0, i % 2 ? 10 : -10, 0], rotate: [0, i % 2 ? 90 : -90], duration: 700, ease: "out(2)" }, i * 25));
    tl
      .add(cap, { opacity: [0, 1], translateY: [-60, 0], duration: 520, ease: "outBounce" }, 600)
      .add($(".cap__top", cap), { translateY: [0, -16], rotate: [0, -24], duration: 260, ease: "out(3)" }, 1250)
      .add($(".cap__bottom", cap), { translateY: [0, 10], duration: 260, ease: "out(3)" }, 1250)
      .call(() => show(c, num), 1400)
      .add(card, { scale: [0.94, 1], duration: 320, ease: "outBack(2)" }, 1400)
      .add([$(".cap__top", cap), $(".cap__bottom", cap)], { translateY: 0, rotate: 0, duration: 1 }, 2600)
      .add(cap, { opacity: 0, duration: 200 }, 2400);
  });
})();

/* ---------- what you get ---------- */
GET.forEach((g, i) => { $(`[data-get="${i}"]`).textContent = g.title; $(`[data-get-text="${i}"]`).textContent = g.text; });
$("[data-get-charm]").innerHTML = charm("star", { label: "The star charm" });
$("[data-pin]").innerHTML = charm("heart", { label: "The heart as an enamel pin" });
if (M && M.scroll && !reduced) {
  M.scroll(M.animate($("[data-get-charm] .charm"), { rotate: [-14, 14], y: [20, -20] }, { ease: "linear" }), { target: $(".get"), offset: ["start end", "end start"] });
  M.scroll(M.animate($(".cert"), { rotate: [8, 3] }, { ease: "linear" }), { target: $(".get"), offset: ["start end", "center center"] });
}

/* ---------- how the drop works ---------- */
(function how() {
  const today = new Date().toISOString().slice(0, 10);
  const nextI = STEPS.findIndex((s) => s.date >= today);
  $("[data-steps]").innerHTML = STEPS.map((s, i) => `<li class="step${s.date < today ? " is-past" : ""}${i === nextI ? " is-next" : ""}" data-reveal><span class="step__n">0${i + 1}</span><span class="tag step__date">${fmt(s.date)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");
  const cd = $("[data-countdown]");
  if (nextI >= 0) { const days = Math.ceil((new Date(STEPS[nextI].date + "T12:00:00") - new Date()) / 864e5); cd.textContent = `${STEPS[nextI].title.toLowerCase()} in ${days} day${days === 1 ? "" : "s"} (sample dates)`; }
  const fill = $("[data-track]");
  if (reduced || !M || !M.scroll) { fill.style.transform = "scaleX(1)"; return; }
  M.scroll(M.animate(fill, { scaleX: [0, 1] }, { ease: "linear" }), { target: $(".how"), offset: ["start 80%", "end 70%"] });
})();

/* ---------- prices ---------- */
(function prices() {
  $("[data-price-one]").textContent = money(DROP.price);
  $("[data-price-set]").textContent = money(DROP.setPrice);
  $("[data-save]").textContent = `${money(DROP.price * 12 - DROP.setPrice)} less than twelve singles`;
  const qty = $("[data-qty]"), out = $("[data-qty-out]"), calc = $("[data-calc]");
  const upd = () => {
    const n = Number(qty.value);
    out.textContent = n;
    const single = n * DROP.price;
    calc.textContent = n === 12 ? `${money(single)} as singles, or ${money(DROP.setPrice)} as the set` : `${n} x ${money(DROP.price)} = ${money(single)}`;
  };
  qty.addEventListener("input", upd); upd();
  $("[data-postage]").innerHTML = `<caption class="visually-hidden">Postage by region</caption><thead><tr><th scope="col">Region</th><th scope="col">One pin</th><th scope="col">The set</th><th scope="col">Time</th></tr></thead>
    <tbody>${POSTAGE.map((p) => `<tr><th scope="row">${esc(p.region)}</th><td>${p.one ? money(p.one) : "free"}</td><td>${p.set ? money(p.set) : "free"}</td><td>${esc(p.days)}</td></tr>`).join("")}</tbody>`;
  if (M && M.scroll && !reduced && window.matchMedia("(min-width: 960px)").matches) M.scroll(M.animate($(".price--set"), { y: [50, -10], rotate: [2, -1] }, { ease: "linear" }), { target: $(".prices"), offset: ["start end", "end start"] });
})();

/* ---------- questions ---------- */
$("[data-faq]").innerHTML = FAQ.map(([q, a]) => `<details data-reveal><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
if (M && M.scroll && !reduced) M.scroll(M.animate($(".join__card"), { rotate: [-2, 0], y: [40, 0] }, { ease: "linear" }), { target: $(".join"), offset: ["start end", "start 40%"] });

void toast; void animate;
watch();
