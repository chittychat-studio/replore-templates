/*
  site.js: behaviour and motion for Morrow (Dawn template). Copy comes from content.js (window.CONTENT).

  Motion budget (calm, few moments)
    - Signature (anime.js, wall clock): a thirty minute sunrise compressed into seven seconds. The
      sun climbs from behind the horizon line, ember red to amber to daylight, while a hairline fills
      along the horizon and the clock runs 06:30 to 07:00. Then hairline rings breathe out from it
      (Motion) and the clock becomes a slider: drag it to replay any minute of the morning.
      Rings pause off screen and in a hidden tab.
    - A morning (Motion): the horizon under each stop draws itself left to right and each small sun
      rises behind it, larger and warmer each time.
    - The object (anime.js): the front and side drawings draw themselves as hairlines, then the disc
      lights up.
    - What it leaves out (Motion): a strike runs through each line in turn.
    - Headline lines rise once (engine split-text); sections arrive once (engine reveal styles, Motion inView).
    - Scroll (Motion scroll, js/scroll-motion.js): section labels and questions rise once; the hero copy lifts
      as the sunrise takes the screen; the morning stops drift along like the clock; the drawing floats
      against its specs; the leave-out list settles; the steps copy slides past the curtain photo; the sun
      at the foot of the page rises as you reach the last form. Joined and 404: the copy lifts away and the
      404 sun sets further.
  Transform and opacity only. Reduced motion: the sun is up, every strike and line is drawn, no loop.
  Original work for Cardzo. MIT licence.
*/
import { revealText } from "../engine/motion/split-text.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, svg, stagger as aStagger } from "../engine/vendor/anime/anime.esm.min.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const smooth = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};

/* Shared: bar, theme, footer, batch notes --------------------------------------------------- */
function shared() {
  const bar = $("[data-bar]");
  if (bar) { const on = () => bar.classList.toggle("is-scrolled", scrollY > 8); addEventListener("scroll", on, { passive: true }); on(); }
  initThemeToggle($("[data-theme-toggle]"));
  $$("[data-footnote]").forEach((el) => { el.textContent = C.site.footnote; });
  $$("[data-batch]").forEach((el) => { el.textContent = C.site.batch + " Sample dates."; el.dataset.default = el.textContent; });
  $$("[data-contact]").forEach((el) => { el.textContent = C.site.contact; el.href = "mailto:" + C.site.contact; });
}

/* Signature: the sunrise --------------------------------------------------------------------- */
function sunrise() {
  const root = $("[data-horizon]");
  if (!root) return;
  const sun = $("[data-sun]", root);
  const d2 = $('[data-tone="2"]', sun), d3 = $('[data-tone="3"]', sun);
  const rings = $$("[data-ring]", sun);
  const bar = $("[data-progress]", root);
  const now = $("[data-now]", root), state = $("[data-state]", root), scrub = $("[data-scrub]", root);
  const names = C.morning.map((m) => m.title);
  const label = (t) => (t >= 1 ? names[3] : t >= 0.83 ? names[2] : t >= 0.5 ? names[1] : names[0]);

  const render = (t) => {
    sun.style.transform = `translate3d(0, ${100 - 46 * t}%, 0)`;
    d2.style.opacity = smooth(0.18, 0.55, t);
    d3.style.opacity = smooth(0.62, 0.98, t);
    bar.style.transform = `scaleX(${t})`;
    const min = Math.round(30 * t);
    const hh = min === 30 ? "07:00" : `06:${String(30 + min).padStart(2, "0")}`;
    now.textContent = hh;
    now.setAttribute("datetime", hh);
    state.textContent = label(t);
    scrub.value = String(min);
    scrub.setAttribute("aria-valuetext", `${hh}, ${label(t).toLowerCase()}`);
  };

  // Rings breathe out from the risen sun: hairlines, scale and opacity only.
  let ringAnims = [];
  const startRings = () => {
    if (reduced || !M || ringAnims.length) return;
    ringAnims = rings.map((r, i) => M.animate(r, { scale: [1, 1.7], opacity: [0.55, 0] },
      { duration: 4.2, delay: i * 1.4, repeat: Infinity, ease: "linear" }));
  };
  const pauseRings = (p) => ringAnims.forEach((a) => (p ? a.pause() : a.play()));

  let intro = null;
  if (reduced) { render(1); return wireScrub(); }
  render(0);
  const proxy = { t: 0 };
  intro = anime(proxy, {
    t: 1, duration: 7000, delay: 600, ease: "inOutSine",
    onUpdate: () => render(proxy.t),
    onComplete: startRings,
  });
  wireScrub();

  // Off screen or in a hidden tab, the rings stop.
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; pauseRings(!visible || document.hidden); }).observe(root);
  document.addEventListener("visibilitychange", () => pauseRings(!visible || document.hidden));

  function wireScrub() {
    scrub.addEventListener("input", () => {
      if (intro && !intro.completed) intro.pause();
      render(Number(scrub.value) / 30);
      if (Number(scrub.value) >= 20) startRings();
    });
  }
}

/* A morning --------------------------------------------------------------------------------- */
function morning() {
  const list = $("[data-morning]");
  if (!list) return;
  list.innerHTML = C.morning.map((m) => `
    <li class="stop" data-reveal>
      <time class="stop__time" datetime="${esc(m.time)}">${esc(m.time)}</time>
      <div class="stop__sun" aria-hidden="true"><span data-tone="${m.tone}" style="--d:${m.size}px;width:${m.size}px;height:${m.size}px"></span><i class="stop__line"></i></div>
      <h3>${esc(m.title)}</h3>
      <p>${esc(m.text)}</p>
    </li>`).join("");
  const suns = $$(".stop__sun span", list), lines = $$(".stop__line", list);
  if (reduced || !M) return;
  suns.forEach((s) => { s.style.transform = "translateY(100%)"; });
  lines.forEach((l) => { l.style.transform = "scaleX(0)"; });
  M.inView(list, () => {
    lines.forEach((l, i) => M.animate(l, { scaleX: [0, 1] }, { duration: 0.6, delay: 0.15 + i * 0.35, ease: [0.65, 0, 0.35, 1] }));
    suns.forEach((s, i) => M.animate(s, { transform: ["translateY(100%)", "translateY(0%)"] }, { duration: 0.9, delay: 0.45 + i * 0.35, ease: EASE }));
  }, { amount: 0.35 });
}

/* The object: drawing and specs ----------------------------------------------------------------- */
function object() {
  const dl = $("[data-specs]");
  if (dl) dl.innerHTML = C.specs.map(([k, v]) => `<div data-reveal><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  const fig = $("[data-object]");
  if (!fig) return;
  const disc = $("[data-fig-sun]", fig);
  if (reduced || !M) { disc.style.opacity = "0.9"; return; }
  const paths = $$("[data-draw]", fig);
  const drawables = svg.createDrawable(paths);
  drawables.forEach((d) => d.setAttribute("draw", "0 0"));
  M.inView(fig, () => {
    anime(drawables, { draw: ["0 0", "0 1"], duration: 900, delay: aStagger(110), ease: "inOutQuad" });
    M.animate(disc, { opacity: [0, 0.9], scale: [0.86, 1] }, { duration: 1.2, delay: 1.3, ease: EASE });
  }, { amount: 0.4 });
}

/* What it leaves out ------------------------------------------------------------------------------ */
function leavesOut() {
  const ul = $("[data-out]");
  if (!ul) return;
  ul.innerHTML = C.leavesOut.map((w) => `<li><span class="out__word"><s class="sr-only">No </s>${esc(w)}<span class="out__strike" aria-hidden="true"></span></span></li>`).join("");
  const strikes = $$(".out__strike", ul);
  if (reduced || !M) { strikes.forEach((s) => { s.style.transform = "none"; }); return; }
  M.inView(ul, () => {
    strikes.forEach((s, i) => M.animate(s, { scaleX: [0, 1] }, { duration: 0.42, delay: 0.2 + i * 0.22, ease: [0.65, 0, 0.35, 1] }));
  }, { amount: 0.5 });
}

/* Steps, price, questions ----------------------------------------------------------------------- */
function steps() {
  const ol = $("[data-steps]");
  if (ol) ol.innerHTML = C.steps.map((s) => `<li data-reveal><span class="steps__n">${esc(s.n)}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join("");
  const price = $("[data-price]");
  if (price) price.textContent = C.site.price + " Sample price.";
}
function faq() {
  const box = $("[data-faq]");
  if (!box) return;
  box.innerHTML = C.faq.map((f, i) => `<details class="qa"${i === 0 ? " open" : ""}><summary>${esc(f.q)}<span class="qa__mark" aria-hidden="true"></span></summary><p class="qa__a">${esc(f.a)}</p></details>`).join("");
  if (reduced || !M) return;
  $$(".qa", box).forEach((d) => d.addEventListener("toggle", () => {
    if (d.open) M.animate($(".qa__a", d), { opacity: [0, 1], y: [-6, 0] }, { duration: 0.24, ease: EASE });
  }));
}

/* Join forms: empty, invalid, loading, saved ------------------------------------------------------- */
function forms() {
  $$("[data-join]").forEach((form) => {
    const input = $("input", form), msg = $("[data-msg]", form), label = $("[data-label]", form);
    const say = (text, st) => {
      form.dataset.state = st;
      msg.textContent = text;
      input.setAttribute("aria-invalid", st === "error" ? "true" : "false");
      if (M && !reduced && st === "error") M.animate(msg, { opacity: [0, 1], y: [4, 0] }, { duration: 0.2, ease: EASE });
    };
    input.addEventListener("input", () => { if (form.dataset.state === "error") say(msg.dataset.default || "", ""); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v) { say("Add your email first.", "error"); input.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { say("That address is missing an @ or a dot.", "error"); input.focus(); return; }
      say("Saving your place", "loading");
      label.textContent = "Saving";
      // Replace this timeout with a POST to your list (form service, CRM or your own endpoint).
      setTimeout(() => {
        store.set("morrow-email", v);
        if (!store.get("morrow-joined")) store.set("morrow-joined", new Date().toISOString());
        location.href = "joined.html";
      }, 700);
    });
  });
}

/* Joined page ----------------------------------------------------------------------------------------- */
function joined() {
  const box = $("[data-joined]");
  if (!box) return;
  const email = store.get("morrow-email");
  const when = store.get("morrow-joined");
  const title = $("[data-joined-title]"), lead = $("[data-joined-lead]"), ticket = $("[data-ticket]");
  const actions = $("[data-actions]"), leave = $("[data-leave]"), status = $("[data-status]");
  const empty = () => {
    title.textContent = "Nothing saved here yet.";
    lead.textContent = "This browser has not joined the list. It takes one field on the home page.";
    ticket.hidden = true; leave.hidden = true;
    actions.innerHTML = `<a class="btn btn--solid" href="index.html#join">Join the waitlist</a>`;
  };
  if (!email) { empty(); return; }
  const d = when ? new Date(when) : new Date();
  ticket.innerHTML = [
    ["Email", email],
    ["Joined", d.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })],
    ["Batch", "One, spring 2027 (sample)"],
    ["Next email", "One, when your light is boxed"],
  ].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  $("[data-copy]")?.addEventListener("click", async () => {
    const url = new URL("index.html", location.href).href;
    try { await navigator.clipboard.writeText(url); status.textContent = "Link copied. Send it to someone who sleeps beside their phone."; }
    catch { status.textContent = "Copy this link: " + url; }
  });
  leave.addEventListener("click", () => {
    store.del("morrow-email"); store.del("morrow-joined");
    title.textContent = "You are off the list.";
    lead.textContent = "Your address is gone from this browser and you will not hear from us. Nothing else to do.";
    ticket.hidden = true; leave.hidden = true; status.textContent = "";
    actions.innerHTML = `<a class="btn" href="index.html">Back to Morrow</a>`;
    title.focus();
  });
  if (M && !reduced) {
    M.animate("[data-dawn-sun]", { transform: ["translate3d(0, 100%, 0)", "translate3d(0, 30%, 0)"] }, { duration: 1.6, ease: EASE });
  }
}

/* Scroll story (Motion): calm and small, one behaviour per section, never on an element anime.js (the
   sunrise, the drawing), the Motion inView moments (stop suns and lines, strikes, disc), split-text or the
   engine reveal ([data-reveal]) already moves. */
function scrollStory() {
  rise(".section .label, .band .label", { y: 16 });
  rise(".faq__list", { children: true, y: 16, stagger: 0.05 });
  const hero = $(".hero");
  if (hero) linked(".hero__text", { y: [0, -40] }, { target: hero, offset: ["start start", "end start"] });
  linked(".timeline", { x: [24, -24] }, { target: ".morning" });
  linked(".object__fig", { y: [30, -30] }, { target: ".object" });
  linked(".out", { y: [40, 0] }, { target: ".out", offset: ["start end", "center center"] });
  linked(".steps__text", { y: [40, -20] }, { target: ".steps" });
  linked(".setting__sun", { transform: ["translate3d(0, 100%, 0)", "translate3d(0, 62%, 0)"] }, { target: ".final", offset: ["start end", "end end"] });
  linked(".page__in", { y: [0, -40] }, { target: ".page", offset: ["start start", "end start"] });
  linked(".dawnline--set .dawnline__sun", { transform: ["translate3d(0, 82%, 0)", "translate3d(0, 100%, 0)"] }, { target: ".page", offset: ["start start", "end start"] });
}

shared();
sunrise();
morning();
object();
leavesOut();
steps();
faq();
forms();
joined();
revealText("[data-split]", { by: "lines", on: "load" });
scrollStory();
reveals();
