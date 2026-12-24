/*
  site.js: Solenne's behaviour and motion, added on top of pages that read in full without it.

  One tool per job:
    - anime.js 4.5.0 runs the sequences: the hero's opening (headline lines rise, the three arches lift
      and their light blooms behind them) and the signature, Mix your light, where each chosen plant's
      light pools into the vessel and the pools rearrange as you add or remove one.
    - Motion 14.6.0 (window.Motion) runs UI motion: the slow drift of the light fields, section entrances,
      the shelf filter, the plan cards and the toast. Section entrances wait on Motion's inView.
    - Scroll (Motion scroll, js/scroll-motion.js): the three arches lift away at their own pace as the
      hero leaves; each ingredient number slides into its row; the vessel rises into place; the steam
      film drifts behind the ritual; each bottle climbs to its shelf; the plan lists settle; the journal
      note, the questions and the letter arrive line by line. Product: the side photo drifts past the
      main one, the plant rows arrive. 404: the message lifts away.
  Transform and opacity only, wall-clock timing. Reduced motion: no drift, no sequences; states change at once.
*/
import { animate as aAnimate, createTimeline, stagger as aStagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { BOTANICALS, PRODUCTS, CURRENCY, REFILL } from "./content.js";
import { rise, linked } from "./scroll-motion.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const money = (n) => CURRENCY + (Number.isInteger(n) ? n : n.toFixed(2));

initThemeToggle($("[data-theme-toggle]"));

/* Header and phone menu. ------------------------------------------------------------------------ */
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
  M.animate(el, { opacity: [0, 1], y: [16, 0] }, { duration: 0.5, delay, ease: EASE });
}
/* Motion's inView decides when (the CSS failsafe still shows anything after 2.5 s). */
const fallback = !(M && M.inView) && new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { show(e.target); fallback.unobserve(e.target); } });
}, { rootMargin: "0px 0px -8% 0px" });
const io = { observe: (el) => {
  if (fallback) return fallback.observe(el);
  const stop = M.inView(el, () => { show(el); stop(); }, { margin: "0px 0px -8% 0px", amount: 0 });
} };
$$("[data-reveal]").forEach((el) => io.observe(el));

/* Light fields drift on long loops (Motion), only while their section is on screen. -------------- */
$$("[data-drift]").forEach((field) => {
  const glows = $$(".glow", field);
  if (reduced || !M || !glows.length) return;
  const anims = glows.map((g, i) => M.animate(g,
    { x: [0, i % 2 ? 60 : -50, i % 2 ? -30 : 40, 0], y: [0, i % 2 ? -40 : 30, 20, 0], scale: [1, 1.12, 0.94, 1] },
    { duration: 26 + i * 5, repeat: Infinity, ease: "easeInOut", delay: -i * 4 }));
  new IntersectionObserver(([e]) => anims.forEach((a) => (e.isIntersecting ? a.play() : a.pause()))).observe(field);
});

/* Hero opening (anime.js): the two words rise, then the arches lift and bloom. ------------------- */
const lines = $$("[data-line]");
const arches = $$("[data-arch]");
const rises = $$("[data-rise]");
if (!lines.length) {
  rises.forEach((el, i) => show(el, 0.08 + i * 0.06));
} else if (reduced) {
  [...lines, ...arches, ...rises].forEach((el) => { el.style.animation = "none"; el.style.opacity = 1; });
} else {
  [...lines, ...arches, ...rises].forEach((el) => (el.style.animation = "none"));
  const tl = createTimeline({ defaults: { ease: "outExpo" } });
  tl.add(lines, { opacity: [0, 1], translateY: ["0.35em", 0], duration: 1100, delay: aStagger(140) }, 80)
    .add(arches, { opacity: [0, 1], translateY: [60, 0], duration: 1200, delay: aStagger(120) }, 380)
    .add(arches.map((a) => $(".arch__light", a)), { scale: [0.55, 1], opacity: [0, 1], duration: 1800, ease: "outQuad", delay: aStagger(120) }, 520)
    .add(rises, { opacity: [0, 1], translateY: [14, 0], duration: 800, delay: aStagger(80) }, 600);
}

/* 01 Ingredient index, rendered from content.js. ------------------------------------------------- */
const list = $("[data-ingredients]");
if (list) {
  list.innerHTML = BOTANICALS.map((b, i) => `
    <li class="ingredient" data-reveal style="--c:var(--l-${b.light})">
      <span class="ingredient__n">${String(i + 1).padStart(2, "0")}</span>
      <p class="ingredient__name"><span class="ingredient__dot" aria-hidden="true"></span>${b.name}<i>${b.latin}</i></p>
      <p class="ingredient__where">${b.origin}</p>
      <p class="ingredient__note">${b.note}</p>
    </li>`).join("");
  $$("[data-reveal]", list).forEach((el) => io.observe(el));
}

/* 02 Mix your light: the signature (anime.js). ---------------------------------------------------- */
const chipsBox = $("[data-chips]");
const vesselLight = $("[data-vessel-light]");
if (chipsBox && vesselLight) {
  const MAX = 3;
  chipsBox.insertAdjacentHTML("beforeend", BOTANICALS.map((b) => `
    <label class="chip" style="--c:var(--l-${b.light})"><input type="checkbox" value="${b.id}" name="botanical"><span>${b.name}</span><span class="chip__dot" aria-hidden="true"></span></label>`).join(""));
  vesselLight.innerHTML = BOTANICALS.map((b) => `<span class="vessel__glow" data-glow="${b.id}" style="--c:var(--l-${b.light})"></span>`).join("");
  const glows = Object.fromEntries($$("[data-glow]", vesselLight).map((g) => [g.dataset.glow, g]));
  const inputs = $$("input", chipsBox);
  const chosen = [];
  const nameEl = $("[data-blend-name]"), notesEl = $("[data-blend-notes]"), matchEl = $("[data-blend-match]"), countEl = $("[data-chosen]");
  // Where each pool settles: one plant fills the window, two lean apart, three make a loose triangle.
  const SLOTS = { 1: [[0, 0, 1.05]], 2: [[-16, -10, 0.95], [16, 12, 0.95]], 3: [[-18, -14, 0.82], [18, -8, 0.82], [0, 18, 0.86]] };

  const place = () => {
    const slots = SLOTS[chosen.length] || [];
    BOTANICALS.forEach((b) => {
      const g = glows[b.id];
      const k = chosen.indexOf(b.id);
      const on = k > -1;
      const [x, y, s] = on ? slots[k] : [0, 30, 0.4];
      if (reduced) {
        g.style.opacity = on ? 0.95 : 0;
        g.style.transform = `translate(${x}%, ${y}%) scale(${s})`;
        return;
      }
      aAnimate(g, { translateX: `${x}%`, translateY: `${y}%`, scale: s, opacity: on ? 0.95 : 0, duration: on ? 1400 : 700, ease: on ? "outElastic(1, .9)" : "outQuad" });
    });
  };

  const describe = () => {
    countEl.textContent = chosen.length;
    inputs.forEach((i) => (i.disabled = !i.checked && chosen.length >= MAX));
    if (!chosen.length) {
      nameEl.textContent = "Choose a plant to begin";
      notesEl.textContent = "The light in the window takes the colour of each plant you add.";
      matchEl.hidden = true;
      return;
    }
    const picks = chosen.map((id) => BOTANICALS.find((b) => b.id === id));
    const am = picks.filter((p) => p.hour === "morning").length;
    const hour = am * 2 > picks.length ? "Morning" : am * 2 < picks.length ? "Evening" : "Any hour";
    const words = picks.map((p) => p.word);
    nameEl.textContent = `${hour}, ${words.length > 1 ? words.slice(0, -1).join(", ") + " and " + words.at(-1) : words[0]}`;
    notesEl.textContent = picks.map((p) => p.name).join(" with ") + ".";
    const best = PRODUCTS.map((p) => ({ p, n: p.botanicals.filter((b) => chosen.includes(b)).length }))
      .sort((a, b) => b.n - a.n)[0];
    matchEl.hidden = !best || !best.n;
    if (best && best.n) {
      matchEl.textContent = `Closest bottle: ${best.p.name}`;
      matchEl.href = best.p.page || `#shelf`;
    }
  };

  chipsBox.addEventListener("change", (e) => {
    const id = e.target.value;
    if (e.target.checked) chosen.push(id); else chosen.splice(chosen.indexOf(id), 1);
    place(); describe();
  });
  $("[data-clear]").addEventListener("click", () => {
    inputs.forEach((i) => (i.checked = false)); chosen.length = 0; place(); describe();
  });

  // The window breathes slowly while it is on screen.
  if (!reduced) {
    const breathe = aAnimate(vesselLight, { rotate: [0, 360], duration: 90000, ease: "linear", loop: true, autoplay: false });
    new IntersectionObserver(([e]) => (e.isIntersecting ? breathe.play() : breathe.pause())).observe(vesselLight);
  }

  // A first blend so the window is never empty when you arrive: calendula and sage.
  ["calendula", "sage"].forEach((id) => { const i = inputs.find((x) => x.value === id); i.checked = true; chosen.push(id); });
  place(); describe();
}

/* 04 The shelf, the filter and a sample bag. ------------------------------------------------------ */
const shelf = $("[data-shelf]");
const toastEl = $("[data-toast]");
let toastTimer;
function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2600);
}
const bag = { count: 0 };
try { bag.count = Number(sessionStorage.getItem("solenne-bag")) || 0; } catch (e) { /* storage off */ }
const paintBag = () => $$("[data-bag-count]").forEach((c) => (c.textContent = bag.count));
paintBag();
function addToBag(name, n = 1) {
  bag.count += n;
  try { sessionStorage.setItem("solenne-bag", bag.count); } catch (e) { /* storage off */ }
  paintBag();
  toast(`${name} is in your bag (sample checkout)`);
}
window.solenneAddToBag = addToBag;

if (shelf) {
  shelf.innerHTML = PRODUCTS.map((p) => {
    const tone = BOTANICALS.find((b) => b.id === p.botanicals[0]).light;
    const href = p.page || "#shelf";
    return `<li class="bottle" data-reveal data-hours="${p.hours.join(" ")}" style="--rise:${p.rise};--c:var(--l-${tone})">
      <a class="bottle__media" href="${href}" tabindex="-1" aria-hidden="true"><img src="${p.img}" width="720" height="900" alt="" loading="lazy"><span class="bottle__size">${p.size}</span></a>
      <p class="bottle__kind">${p.kind}, ${p.hours.length > 1 ? "any hour" : p.hours[0]}</p>
      <h3 class="bottle__name"><a href="${href}">${p.name}</a></h3>
      <div class="bottle__row"><span>${money(p.price)}</span><button class="add" type="button" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add to bag</button></div>
    </li>`;
  }).join("");
  $$("[data-reveal]", shelf).forEach((el) => io.observe(el));
  shelf.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const p = PRODUCTS.find((x) => x.id === b.dataset.add);
    addToBag(p.name);
    b.textContent = "Added"; b.classList.add("is-added");
    setTimeout(() => { b.textContent = "Add to bag"; b.classList.remove("is-added"); }, 1800);
  });

  const filter = $("[data-filter]");
  const empty = $("[data-shelf-empty]");
  filter.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    $$("button", filter).forEach((x) => x.setAttribute("aria-checked", String(x === btn)));
    const h = btn.dataset.hour;
    let shown = 0;
    $$(".bottle", shelf).forEach((li) => {
      const on = h === "all" || li.dataset.hours.split(" ").includes(h);
      li.hidden = !on;
      if (on) {
        shown++;
        li.style.animation = "none"; li.style.opacity = 1;
        if (!reduced && M) M.animate(li, { opacity: [0, 1], y: [12, 0] }, { duration: 0.28, ease: EASE, delay: shown * 0.04 });
      }
    });
    empty.hidden = shown > 0;
  });
  filter.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const bs = $$("button", filter); const i = bs.indexOf(document.activeElement);
    const n = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length];
    n.focus(); n.click();
  });
}

/* 05 Refill plan toggle. --------------------------------------------------------------------------- */
const plan = $("[data-plan]");
if (plan) {
  const tonic = PRODUCTS.find((p) => p.id === REFILL.product);
  $("[data-price-once]").textContent = money(tonic.price);
  $("[data-price-refill]").textContent = money(Math.round(tonic.price * (1 - REFILL.discount) * 100) / 100);
  plan.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    $$("button", plan).forEach((x) => x.setAttribute("aria-checked", String(x === btn)));
    $$("[data-plan-card]").forEach((c) => {
      const on = c.dataset.planCard === btn.dataset.planOpt;
      c.classList.toggle("plan--on", on);
      if (on && !reduced && M) M.animate(c, { scale: [0.985, 1] }, { duration: 0.28, ease: EASE });
    });
  });
}

/* Ritual film: plays only on screen, never under reduced motion. ------------------------------------ */
const video = $("[data-video]");
if (video && !reduced) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { video.preload = "auto"; video.play().catch(() => {}); } else video.pause();
  }, { rootMargin: "200px 0px" }).observe(video);
}

/* Sign-up form states. ------------------------------------------------------------------------------ */
const form = $("[data-signup]");
if (form) {
  const msg = $("[data-signup-msg]", form);
  const input = $("input", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value.trim() || !input.checkValidity()) {
      input.setAttribute("aria-invalid", "true");
      msg.textContent = "Please enter an email address like name@example.com.";
      input.focus();
      return;
    }
    input.removeAttribute("aria-invalid");
    msg.textContent = "Thank you. The next letter comes at the turn of the season. (Sample form, nothing was sent.)";
    form.reset();
  });
  input.addEventListener("input", () => { input.removeAttribute("aria-invalid"); msg.textContent = ""; });
}

/* Product page: plan choice, quantity and the sample bag. ------------------------------------------ */
const pdp = $("[data-pdp]");
if (pdp) {
  const tonic = PRODUCTS.find((p) => p.id === REFILL.product);
  const refillPrice = Math.round(tonic.price * (1 - REFILL.discount) * 100) / 100;
  $("[data-opt-once]").textContent = money(tonic.price);
  $("[data-opt-refill]").textContent = money(refillPrice);
  const out = $("[data-qty-out]", pdp);
  const priceEl = $("[data-pdp-price]");
  let qty = 1;
  const paint = () => {
    const each = pdp.plan.value === "refill" ? refillPrice : tonic.price;
    out.textContent = qty;
    priceEl.textContent = money(Math.round(each * qty * 100) / 100);
  };
  pdp.addEventListener("click", (e) => {
    const b = e.target.closest("[data-qty]");
    if (!b) return;
    qty = Math.min(6, Math.max(1, qty + Number(b.dataset.qty)));
    paint();
  });
  pdp.addEventListener("change", paint);
  pdp.addEventListener("submit", (e) => { e.preventDefault(); addToBag(`${qty} x ${tonic.name}`, qty); });
  paint();
}

/* Scroll story (Motion scroll): one behaviour per section, on wrappers and children that anime.js, the
   entrances, the drift and the hover zooms never touch (the arch frame, not the arch or its photo). ---- */
function scrollStory() {
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  const arrive = { each: true, offset: ["start end", "center center"] };
  [[0, -36], [0, -80], [0, -56]].forEach((y, i) => linked(`[data-arch]:nth-child(${i + 1}) .arch__frame`, { y }, leave(".hero")));
  linked(".ingredient__n", { x: [-24, 0], opacity: [0.3, 1] }, arrive);
  linked(".vessel", { y: [64, 0] }, { target: ".mix", offset: ["start end", "center center"] });
  linked(".ritual__video", { scale: [1.16, 1.04], y: [-32, 32] }, { target: ".ritual" });
  linked(".bottle__media", { y: [48, 0] }, arrive);
  linked(".plan .ticks", { y: [24, 0], opacity: [0.4, 1] }, arrive);
  rise(".story--text, .faq__list, .signup__inner, .notes-table tbody", { children: true, y: 18, stagger: 0.07 });
  linked(".pdp__gallery .side", { y: [40, -32] }, { target: ".pdp__gallery" });
  linked(".lost__inner", { y: [0, -48] }, leave(".lost"));
}
scrollStory();
