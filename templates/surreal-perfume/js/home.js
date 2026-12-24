/*
  home.js: the Low Cloud launch page.
  - Hero (signature): a photographed bottle (AI-generated demo still, see IMAGES.md) that drifts very slowly in
    the air, with three code-drawn cloud wisps rising out of its open neck (anime.js loops on the wall clock,
    paused off screen and in hidden tabs). As the hero scrolls away the bottle sinks slower than the words rise
    (Motion scroll(), parallax by depth). The title words and lines settle in on load (Motion).
  - Statement: the paragraph condenses word by word as it enters (Motion inView, staggered).
  - Notes: three arched windows built from content.js; the small moon drifts inside each window on a slow
    anime.js loop that pauses off screen; the photo settles from a slight scale as it enters (Motion inView).
  - Film band: the cloud loop plays only while on screen; the film eases from a slight zoom and the line rises
    as the band crosses the screen (Motion scroll()).
  - Sizes: three line-drawn bottles at true relative scale rise onto the shelf in turn (Motion inView); picking
    one fills it with amber.
  - Launch: the countdown figures rise in (Motion inView); a real countdown to SITE.launch and an email field
    with error and thank-you states.
  Transform and opacity only. Reduced motion shows every final state and starts no loop.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const EASE = [0.16, 1, 0.3, 1];

// play an anime.js animation only while `el` is on screen and the tab is visible
function whileVisible(el, anims) {
  let on = false;
  const set = () => anims.forEach((a) => (on && !document.hidden ? a.play() : a.pause()));
  new IntersectionObserver(([e]) => { on = e.isIntersecting; set(); }).observe(el);
  document.addEventListener("visibilitychange", set);
}

function hero() {
  document.querySelectorAll("[data-launch-label]").forEach((el) => { el.textContent = S.launchLabel || el.textContent; });
  const stage = document.getElementById("stage");
  const frame = document.getElementById("hero-frame");
  const photo = document.getElementById("hero-photo");
  const copy = document.getElementById("hero-copy");
  if (!stage || reduce) return;

  // 1. the bottle hangs in the air: a slow figure-of-eight drift with a hint of tilt (about 14 s a cycle)
  const drift = animate(photo, {
    translateX: [0, 6, 0, -5, 0], translateY: [0, -10, -3, -8, 0], rotate: [0, 0.35, 0, -0.3, 0],
    duration: 14000, ease: "inOutSine", loop: true, autoplay: false,
  });
  // 2. wisps: each rises out of the neck, swells, leans toward the moon and thins away; staggered so one is
  //    always on its way. Distances are in px of the frame width so phone and desktop look the same.
  const fw = () => photo.getBoundingClientRect().width;
  const wisps = [...stage.querySelectorAll(".wisp")].map((w, i) => {
    const k = fw() / 1500;
    return animate(w, {
      translateY: [0, -(120 + i * 24) * k],
      translateX: [0, (i % 2 ? 18 : 34) * k, (i % 2 ? 6 : 52) * k],
      scale: [0.3, 1.1, 1.9],
      rotate: [0, i % 2 ? -6 : 8],
      opacity: [0, 0.62, 0.34, 0],
      duration: 8200 + i * 900, delay: i * 2800, loopDelay: 600,
      ease: "out(2)", loop: true, autoplay: false,
    });
  });
  whileVisible(stage, [drift, ...wisps]);

  if (!M()) return;
  // 3. on load: the words settle in (the photo surfaces with a CSS fade, so it never waits for a script)
  const parts = document.querySelectorAll(".hero__word, .hero__line, .hero__meta, .hero .btn");
  parts.forEach((el, i) => {
    M().animate(el, { opacity: [0, 1], transform: ["translateY(18px)", "translateY(0px)"] }, { duration: 1.1, delay: 0.5 + i * 0.16, ease: EASE });
  });
  // 4. scroll: as the hero leaves, the bottle sinks slowly (far away) and the words lift and fade (near)
  const hero = stage.closest(".hero");
  M().scroll(M().animate(frame, { transform: ["translateY(0px)", "translateY(120px)"] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
  M().scroll(M().animate(copy, { transform: ["translateY(0px)", "translateY(-70px)"], opacity: [1, 0.15] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
}

function statement() {
  const t = document.querySelector(".statement__text");
  if (!t || reduce || !M()) return;
  t.innerHTML = t.textContent.trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
  const words = t.querySelectorAll(".w"), label = document.querySelector(".statement__label");
  words.forEach((w) => { w.style.opacity = "0.08"; });
  label.style.opacity = "0";
  M().inView(t, () => {
    M().animate(label, { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.5, ease: EASE });
    M().animate(words, { opacity: [0.08, 1] }, { duration: 0.6, delay: M().stagger(0.035, { startDelay: 0.15 }), ease: "easeOut" });
  }, { amount: 0.4 });
}

function notes() {
  const ol = document.getElementById("note-list");
  if (!ol || !S.notes) return;
  ol.innerHTML = S.notes.map((n, i) => `
    <li class="note">
      <figure class="note__win">
        <div class="note__arch"><img src="${esc(n.img)}" width="900" height="1125" loading="lazy" alt="${esc(n.alt)}"><span class="moon" aria-hidden="true"></span></div>
        <figcaption class="note__cap"><span class="mono">${esc(n.caption)}</span><span class="mono">0${i + 1}</span></figcaption>
      </figure>
      <div class="note__text">
        <p class="mono">${esc(n.tier)}</p>
        <h3 class="note__name">${esc(n.name)}</h3>
        <p class="note__line">${esc(n.line)}</p>
      </div>
    </li>`).join("");
  if (reduce) return;
  ol.querySelectorAll(".note").forEach((li, i) => {
    const moon = li.querySelector(".moon");
    const a = animate(moon, { translateX: [0, i % 2 ? 26 : -30, 0], translateY: [0, -18, 0], duration: 9000 + i * 1500, ease: "inOut(2)", loop: true, autoplay: false });
    new IntersectionObserver(([e]) => (e.isIntersecting ? a.play() : a.pause())).observe(li);
    if (M()) {
      const img = li.querySelector(".note__arch img"), text = li.querySelector(".note__text");
      img.style.transform = "scale(1.08)"; text.style.opacity = "0";
      M().inView(li, () => {
        M().animate(img, { transform: "scale(1)" }, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
        M().animate(text, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] }, { duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] });
      }, { amount: 0.3 });
    }
  });
}

function film() {
  const v = document.querySelector(".film__video");
  if (!v || reduce) return;
  const band = v.closest(".film"), line = band.querySelector(".film__line");
  if (M()) {
    M().scroll(M().animate(v, { transform: ["scale(1.14)", "scale(1)"] }, { ease: "linear" }), { target: band, offset: ["start end", "end start"] });
    M().scroll(M().animate(line, { transform: ["translateY(60px)", "translateY(-30px)"] }, { ease: "linear" }), { target: band, offset: ["start end", "end start"] });
    line.style.opacity = "0";
    M().inView(band, () => { M().animate(line, { opacity: 1 }, { duration: 1.2, ease: EASE }); }, { amount: 0.35 });
  }
  const moon = document.querySelector(".moon--film");
  if (moon) {
    const a = animate(moon, { translateX: [0, -60, 0], translateY: [0, 14, 0], duration: 14000, ease: "inOut(2)", loop: true, autoplay: false });
    new IntersectionObserver(([e]) => (e.isIntersecting ? a.play() : a.pause())).observe(v);
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
  }, { threshold: 0.2 }).observe(v);
}

function bottleSvg(k) {
  // one drawing, scaled: a square-shouldered bottle, a neck and a round stopper
  return `<svg viewBox="0 0 120 190" style="--k:${k}" aria-hidden="true">
    <path class="size__liquid" d="M14 92h92v74a16 16 0 0 1-16 16H30a16 16 0 0 1-16-16Z"/>
    <rect x="10" y="48" width="100" height="138" rx="20"/>
    <rect x="44" y="30" width="32" height="18" rx="3"/>
    <circle cx="60" cy="14" r="12"/>
    <line x1="22" y1="92" x2="98" y2="92"/>
  </svg>`;
}
function sizes() {
  const row = document.getElementById("size-row");
  if (!row || !S.sizes) return;
  row.innerHTML = S.sizes.map((s) => `
    <label class="size">
      <input type="radio" name="size" value="${esc(s.key)}"${s.pick ? " checked" : ""}>
      ${bottleSvg(s.scale)}
      <span class="size__meta"><span class="size__ml">${s.ml} ml</span><span class="mono">${esc(s.label)}, $${s.price}</span></span>
    </label>`).join("");
  const note = document.getElementById("size-note");
  const say = () => {
    const s = S.sizes.find((x) => x.key === row.querySelector("input:checked")?.value);
    if (s) note.textContent = `${s.ml} ml, $${s.price} (sample price). Reserved for you on launch morning when you join the list.`;
  };
  row.addEventListener("change", (e) => {
    say();
    if (!reduce && M()) {
      const svg = e.target.closest(".size").querySelector("svg");
      M().animate(svg, { transform: ["translateY(0px)", "translateY(-10px)", "translateY(0px)"] }, { duration: 0.5, ease: [0.22, 1, 0.36, 1] });
    }
  });
  say();
  if (reduce || !M()) return;
  const sizes = row.querySelectorAll(".size");
  sizes.forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(24px)"; });
  M().inView(row, () => {
    M().animate(sizes, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.7, delay: M().stagger(0.08), ease: EASE });
  }, { amount: 0.35 });
}

function countdown() {
  const box = document.getElementById("count");
  if (!box || !S.launch) return;
  const end = new Date(S.launch).getTime();
  const out = (u, v) => { box.querySelector(`[data-u="${u}"]`).textContent = String(v).padStart(2, "0"); };
  const h2 = document.getElementById("launch-h");
  function tick() {
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    if (s === 0) { h2.textContent = "Low Cloud is here"; box.hidden = true; return; }
    out("d", Math.floor(s / 86400)); s %= 86400;
    out("h", Math.floor(s / 3600)); s %= 3600;
    out("m", Math.floor(s / 60)); out("s", s % 60);
    setTimeout(tick, 1000 - (Date.now() % 1000));
  }
  tick();
  if (reduce || !M() || box.hidden) return;
  const cells = box.querySelectorAll(":scope > div"), form = document.getElementById("list");
  [...cells, form].forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(20px)"; });
  M().inView(box, () => {
    M().animate(cells, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.6, delay: M().stagger(0.06), ease: EASE });
    M().animate(form, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.6, delay: 0.3, ease: EASE });
  }, { amount: 0.4 });
}

function list() {
  const f = document.getElementById("list");
  if (!f) return;
  const input = f.querySelector("input"), msg = document.getElementById("list-msg");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    f.classList.toggle("is-error", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    msg.textContent = !v ? "Add your email address first." : !ok ? "That address looks unfinished. Check the part after the @." : "You are on the list. We will write once, on launch morning (sample: nothing was sent).";
    if (ok) input.value = "";
  });
}

hero();
statement();
notes();
film();
sizes();
countdown();
list();
