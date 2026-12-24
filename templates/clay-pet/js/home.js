/*
  home.js: Crumb home page.
  - Hero: the portion dial (species, weight) works out the grams a day, the two meals and how long a tin lasts,
    and the clay bowl (three.js, js/bowl.js, loaded when near) fills with that many pieces of clay kibble; the
    bowl turns as the hero scrolls away (Motion scroll). The headline lines rise in (Motion), the floating tags
    drift with the scroll.
  - Recipes: one featured, two stacked; choosing one recolours the hero bowl and its tag.
  - Ingredients: hovering or focusing a row lifts its clay object off the plate.
  - The tin: the clay tin rolls along the rail with the scroll (Motion scroll) and the stop it reaches lifts.
  - Prices: worked out from the feeding guide; the row for the dial's pet is marked.
  Reduced motion: final states, no travel. Transform and opacity only.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { grams, perDay, tinDays, pieces, gbp } from "./portion.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const KIBBLE = { salmon: ["#EFB394", "#D8876A", "#E9BE97"], turkey: ["#E8C58F", "#C99A5F", "#DDB47A"], beef: ["#B8693F", "#94502F", "#CB8450"] };
const BOWL = { salmon: "#BFD9E8", turkey: "#A9C5A0", beef: "#F08A73" };

let bowl = null;
let pending = { count: 0, recipe: null };
const state = { sp: "dog", kg: S.feed.weight.dog[2] };

/* ---------- hero dial + bowl ---------- */
function dial() {
  const slider = $("[data-weight]");
  const set = () => {
    const g = grams(state.sp, state.kg);
    $("[data-kg]").textContent = `${state.kg} kg`;
    $("[data-g]").textContent = `${g} g`;
    $("[data-meals]").textContent = `2 x ${Math.round(g / 2)} g`;
    $("[data-days]").textContent = `${tinDays(g)} days`;
    slider.setAttribute("aria-valuetext", `${state.kg} kilograms, ${g} grams a day`);
    pending.count = pieces(g);
    if (bowl) bowl.setCount(pending.count);
    prices();
  };
  slider.addEventListener("input", () => { state.kg = Number(slider.value); set(); });
  $$("[data-species] button").forEach((b) => b.addEventListener("click", () => {
    state.sp = b.dataset.sp;
    $$("[data-species] button").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    const [mn, mx, def] = S.feed.weight[state.sp];
    slider.min = mn; slider.max = mx; slider.value = def; state.kg = def;
    set();
  }));
  set();
}

function hero() {
  const fig = $("[data-bowl]");
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    try { bowl = (await import("./bowl.js")).mountBowl(fig); } catch (err) { bowl = null; }
    if (!bowl) return;
    if (pending.recipe) bowl.setColours(BOWL[pending.recipe], KIBBLE[pending.recipe]);
    // pour after a beat, so the first view shows the bowl filling
    setTimeout(() => bowl.setCount(pending.count), reduce ? 0 : 450);
    const m = M();
    if (m && !reduce) m.scroll((p) => bowl.setProgress(p), { target: $(".hero"), offset: ["start start", "end start"] });
  }, { rootMargin: "200px" });
  io.observe(fig);

  const m = M();
  if (!m || reduce) return;
  m.animate($$(".hero__title span"), { opacity: [0, 1], transform: ["translateY(28px)", "translateY(0px)"] }, { duration: 0.5, delay: m.stagger(0.09), ease: [0.22, 1, 0.36, 1] });
  m.animate($$(".hero__copy > :not(h1)"), { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.42, delay: m.stagger(0.06, { startDelay: 0.25 }) });
  m.animate($(".dial-card"), { opacity: [0, 1], transform: ["translateY(24px) rotate(1.5deg)", "translateY(0px) rotate(0deg)"] }, { duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] });
  m.scroll(m.animate($(".float--a"), { transform: ["rotate(-6deg) translateY(0px)", "rotate(-14deg) translateY(-70px)"] }, { ease: "linear" }), { target: $(".hero"), offset: ["start start", "end start"] });
  m.scroll(m.animate($(".float--b"), { transform: ["rotate(5deg) translateY(0px)", "rotate(12deg) translateY(-40px)"] }, { ease: "linear" }), { target: $(".hero"), offset: ["start start", "end start"] });
}

/* ---------- recipes ---------- */
function recipes() {
  const el = $("[data-recipes]");
  if (!el || !S.recipes) return;
  el.innerHTML = S.recipes.map((r) => `
    <article class="card recipe ${r.featured ? "recipe--big" : "recipe--small"}">
      <img class="recipe__img" src="${esc(r.img)}" alt="A clay bowl of ${esc(r.name.toLowerCase())} biscuits" width="800" height="640" loading="lazy">
      <div class="recipe__top"><span class="pill pill--butter">${esc(r.tag)}</span><span class="pill pill--sage">${esc(r.for)}</span></div>
      <h3>${esc(r.name)}</h3>
      <p>${esc(r.text)}</p>
      <ul class="chips" aria-label="Main ingredients">${r.ingredients.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      <div class="recipe__foot"><span class="recipe__pp">${esc(r.protein)}</span><button type="button" class="button${r.featured ? "" : " button--quiet"}" data-pick="${esc(r.id)}" aria-pressed="false">Fill the bowl</button></div>
    </article>`).join("");
  el.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]");
    if (!b) return;
    const id = b.dataset.pick, r = S.recipes.find((x) => x.id === id);
    $$("[data-pick]", el).forEach((x) => { x.setAttribute("aria-pressed", String(x === b)); x.textContent = x === b ? "In the bowl" : "Fill the bowl"; });
    $("[data-recipe-tag]").textContent = r.name;
    pending.recipe = id;
    if (bowl) bowl.setColours(BOWL[id], KIBBLE[id]);
    $(".hero").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });
}

/* ---------- ingredients ---------- */
function ingredients() {
  const ul = $("[data-ing-list]");
  if (!ul || !S.ingredients) return;
  ul.innerHTML = S.ingredients.map((i) => `<li class="ing__row" tabindex="0" data-for="${esc(i.id)}"><span class="ing__sw" style="background:${esc(i.colour)}" aria-hidden="true"></span><div><h3>${esc(i.name)}</h3><p>${esc(i.what)}</p></div></li>`).join("");
  const lift = (id) => {
    $$(".ing").forEach((x) => x.classList.toggle("is-up", x.dataset.ing === id));
    $$(".ing__row").forEach((x) => x.classList.toggle("is-up", x.dataset.for === id));
  };
  ul.addEventListener("pointerover", (e) => { const r = e.target.closest(".ing__row"); if (r) lift(r.dataset.for); });
  ul.addEventListener("focusin", (e) => { const r = e.target.closest(".ing__row"); if (r) lift(r.dataset.for); });
  ul.addEventListener("pointerleave", () => lift(null));
  const m = M();
  if (m && !reduce) m.scroll(m.animate($("[data-plate]"), { transform: ["rotate(-12deg)", "rotate(10deg)"] }, { ease: "linear" }), { target: $(".ingredients"), offset: ["start end", "end start"] });
}

/* ---------- the tin ---------- */
function tin() {
  const ol = $("[data-tin-stops]");
  if (!ol || !S.tin) return;
  ol.innerHTML = S.tin.map((t) => `<li class="stop"><span class="stop__day">${esc(t.day)}</span><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></li>`).join("");
  const can = $("[data-tin]"), rail = $(".track__rail"), stops = $$(".stop", ol);
  const m = M();
  const place = (p) => {
    const w = rail.getBoundingClientRect().width;
    can.style.transform = `translateX(${(p * w).toFixed(1)}px) rotate(${(p * 720).toFixed(1)}deg)`;
    const idx = Math.min(stops.length - 1, Math.round(p * (stops.length - 1)));
    stops.forEach((s, i) => s.classList.toggle("is-here", i === idx));
  };
  if (!m || reduce) { place(1); stops.forEach((s) => s.classList.remove("is-here")); return; }
  m.scroll(place, { target: $(".track"), offset: ["start 75%", "end 45%"] });
}

/* ---------- prices ---------- */
function prices() {
  const tb = $("[data-prices]");
  if (!tb || !S.sizes) return;
  const yourG = grams(state.sp, state.kg);
  const yours = state.sp === "cat" ? "c" : state.kg < 10 ? "s" : state.kg < 25 ? "m" : "l";
  tb.innerHTML = S.sizes.map((z) => {
    const sp = z.cat ? "cat" : "dog", g = grams(sp, z.eg);
    return `<tr class="${z.id === yours ? "is-yours" : ""}"><td>${esc(z.name)}</td><td>${esc(z.range)}, e.g. ${z.eg} kg</td><td>${g} g</td><td>${tinDays(g)} days</td><td>${gbp(perDay(sp, g))}</td></tr>`;
  }).join("");
  $("[data-price-note]").textContent = `Your ${state.sp} at ${state.kg} kg: ${yourG} g a day, ${gbp(perDay(state.sp, yourG))} a day. Marked row is the closest size.`;
}

dial();
hero();
recipes();
ingredients();
tin();
