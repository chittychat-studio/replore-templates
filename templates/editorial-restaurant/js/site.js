/*
  site.js: behaviour and motion for Folio (editorial restaurant). Content comes from content.js.

  Motion budget (quiet, print-like)
    - Signature (Motion): tonight's menu is a contents page that holds still while you scroll. Each
      course takes its turn: its name steps in from the margin, the photograph beside it is wiped up
      from the bottom edge like a page being turned, and the caption changes to its supplier and note.
      Click a course to jump to it. On phones the list switches the photo instead.
    - Standfirst (anime.js): the three small photos set between the words settle into the line in turn.
    - Hero: a muted film loop of the stock pot, with a pause control; still under reduced motion.
    - Headline lines rise once (engine split-text); journal stories arrive once (Motion inView).
    - Scroll (Motion inView + scroll, js/scroll-motion.js): the hero film sinks and the headline lifts
      away as you leave it; the standfirst settles into the page; the course photograph opens to full
      size as the contents page pins; the journal quote floats against its column; the reservation card
      straightens onto the table; the Visit heading slides in from the margin; the name in the footer
      rises from the bottom edge. Menu page: each course photo drifts beside its text.
  Transform, opacity and clip-path only. Reduced motion: no travel, photos swap at once, film paused.
  Original work for Cardzo. MIT licence.
*/
import { reveals, rise, linked, parallax } from "./scroll-motion.js";
import { revealText } from "../engine/motion/split-text.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, stagger } from "../engine/vendor/anime/anime.esm.min.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function bar() {
  const b = $(".bar");
  if (!b) return;
  const on = () => b.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", on, { passive: true }); on();
}

function film() {
  const v = $("[data-film]"), btn = $("[data-film-toggle]");
  if (!v) return;
  let userPaused = reduced;
  const set = () => { btn.textContent = v.paused ? "Play film" : "Pause film"; btn.setAttribute("aria-pressed", String(v.paused)); };
  if (reduced) { v.removeAttribute("autoplay"); v.pause(); }
  btn.addEventListener("click", () => { if (v.paused) { userPaused = false; v.play().catch(() => {}); } else { userPaused = true; v.pause(); } set(); });
  v.addEventListener("play", set); v.addEventListener("pause", set);
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); else if (!userPaused) v.play().catch(() => {}); }).observe(v);
  set();
}

function standfirst() {
  const chips = $$(".stand .chip");
  if (!chips.length || reduced) return;
  chips.forEach((c) => { c.style.opacity = "0"; });
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    anime(chips, { opacity: [0, 1], scale: [0.4, 1], rotate: [-10, 0], duration: 520, delay: stagger(140, { start: 120 }), ease: "outBack(1.6)" });
  }, { threshold: 0.4 });
  io.observe($(".stand"));
}

/* Signature: the menu as a contents page ------------------------------------------------- */
function courses() {
  const root = $("[data-courses]");
  if (!root) return;
  const list = $("[data-clist]"), frame = $("[data-frame]"), steps = $("[data-steps]");
  const count = $("[data-count]"), from = $("[data-from]"), note = $("[data-note]");
  const N = C.courses.length;
  list.innerHTML = C.courses.map((c, i) => `<li><button type="button" class="citem" data-i="${i}"${i === 0 ? ' aria-current="true"' : ""}><span class="citem__n">${c.n}</span><span class="citem__name">${esc(c.name)}</span><span class="citem__from">${esc(c.from)}</span></button></li>`).join("");
  steps.innerHTML = C.courses.map(() => "<div></div>").join("");
  $("[data-price]").textContent = `${["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"][N - 1] || N} courses, ${C.price.currency} ${C.price.menu}. Wine pairing, ${C.price.currency} ${C.price.pairing}.`;
  let cur = 0;
  const items = $$(".citem", list);

  const show = (i) => {
    if (i === cur) return;
    const c = C.courses[i];
    items.forEach((b) => b.removeAttribute("aria-current"));
    items[i].setAttribute("aria-current", "true");
    const img = document.createElement("img");
    img.src = c.photo; img.alt = c.alt; img.width = 680; img.height = 850;
    frame.append(img);
    const old = $$("img", frame).slice(0, -1);
    const done = () => old.forEach((o) => o.remove());
    if (reduced || !M) done();
    else {
      const down = i > cur;
      M.animate(img, { clipPath: [down ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)", "inset(0% 0 0 0)"], scale: [1.06, 1] }, { duration: 0.6, ease: EASE }).finished.then(done);
    }
    count.textContent = `Course ${i + 1} of ${N}`;
    from.textContent = c.from;
    note.textContent = c.note;
    if (M && !reduced) M.animate([from, note], { opacity: [0, 1], y: [6, 0] }, { duration: 0.28, delay: M.stagger(0.05), ease: EASE });
    cur = i;
  };
  // first frame from content
  const first = $("[data-frame-img]");
  first.src = C.courses[0].photo; first.alt = C.courses[0].alt;
  count.textContent = `Course 1 of ${N}`; from.textContent = C.courses[0].from; note.textContent = C.courses[0].note;

  const wide = matchMedia("(min-width: 62em)");
  const stepEls = $$("div", steps);
  let io = null;
  const setup = () => {
    io?.disconnect();
    root.classList.toggle("is-pinned", wide.matches);
    if (!wide.matches) return;
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) show(stepEls.indexOf(e.target)); }), { rootMargin: "-50% 0px -50% 0px" });
    stepEls.forEach((s) => io.observe(s));
  };
  wide.addEventListener("change", setup);
  setup();
  items.forEach((b, i) => b.addEventListener("click", () => {
    if (wide.matches) {
      const r = stepEls[i].getBoundingClientRect();
      scrollTo({ top: scrollY + r.top + r.height / 2 - innerHeight / 2, behavior: reduced ? "auto" : "smooth" });
    } else {
      const fr = frame.getBoundingClientRect();
      if (fr.top < 0) frame.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" });
    }
    show(i);
  }));
}

function journal() {
  const host = $("[data-journal]");
  if (!host) return;
  host.innerHTML = C.journal.map((s) => {
    if (s.quote) return `<article class="story story--quote" data-reveal><p class="kicker">${esc(s.kicker)}</p><blockquote>${esc(s.quote)}</blockquote><a href="#journal"><h3>${esc(s.title)}</h3></a><p class="story__meta">${esc(s.time)} read. Sample story.</p></article>`;
    if (s.lead) return `<article class="story story--lead" data-reveal><a href="#journal"><figure><img src="${s.photo}" width="1280" height="800" alt="${esc(s.alt)}" loading="lazy" decoding="async"></figure><p class="kicker" style="margin-top:var(--space-s)">${esc(s.kicker)}</p><h3>${esc(s.title)}</h3></a><p class="story__dek">${esc(s.dek)}</p><p class="story__body">${esc(s.body || "")}</p><p class="story__meta">${esc(s.time)} read. Sample story.</p></article>`;
    return `<article class="story story--side" data-reveal><a href="#journal"><figure><img src="${s.photo}" width="960" height="720" alt="${esc(s.alt)}" loading="lazy" decoding="async"></figure><p class="kicker" style="margin-top:var(--space-s)">${esc(s.kicker)}</p><h3>${esc(s.title)}</h3></a><p class="story__dek">${esc(s.dek)}</p><p class="story__meta">${esc(s.time)} read. Sample story.</p></article>`;
  }).join("");
}

function hours() {
  const t = $("[data-hours]");
  if (!t) return;
  t.innerHTML = `<caption class="sr-only">Opening hours</caption><tbody>${C.hours.map((h) => `<tr><th scope="row">${esc(h[0])}</th><td>${esc(h[1])}</td></tr>`).join("")}</tbody>`;
  const d = new Date().getDay(); // 0 Sunday
  const row = d === 0 ? 2 : d === 1 ? 3 : d >= 5 ? 1 : 0;
  t.rows[row]?.classList.add("is-today");
  $$("[data-sample]").forEach((p) => { p.textContent = C.site.sample; });
  $$("[data-address]").forEach((p) => { p.textContent = C.site.address; });
}

function booking() {
  const form = $("[data-book]");
  if (!form) return;
  const B = C.booking;
  $("[data-deposit]").textContent = B.deposit;
  $("[data-times]").innerHTML = B.times.map((t, i) => {
    const full = B.full.includes(t);
    return `<label><input type="radio" name="time" value="${t}"${full ? " disabled" : ""}${t === "20:30" ? " checked" : ""}><span>${t}${full ? " (full)" : ""}</span></label>`;
  }).join("");
  const date = $("[data-date]");
  const iso = (d) => d.toISOString().slice(0, 10);
  const today = new Date(); today.setHours(12);
  date.min = iso(today);
  const next = new Date(today); next.setDate(today.getDate() + ((4 - today.getDay() + 7) % 7 || 7)); // next Thursday
  date.value = iso(next);
  let g = 2;
  const out = $("[data-guests]");
  const btns = $$("[data-step]", form);
  const upd = () => { out.textContent = g; btns[0].disabled = g <= 1; btns[1].disabled = g >= B.maxGuests; };
  btns.forEach((b) => b.addEventListener("click", () => { g = Math.min(B.maxGuests, Math.max(1, g + +b.dataset.step)); upd(); if (M && !reduced) M.animate(out, { scale: [0.8, 1] }, { duration: 0.2, ease: EASE }); }));
  upd();
  const status = $("[data-book-status]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    $$(".line__v", form).forEach((x) => x.removeAttribute("aria-invalid"));
    status.classList.add("is-err");
    const name = form.elements.name, mail = form.elements.email;
    const d = new Date(date.value + "T12:00");
    if (!date.value || d < new Date(iso(today) + "T00:00")) { date.setAttribute("aria-invalid", "true"); status.textContent = "Pick a date from today on."; date.focus(); return; }
    if (d.getDay() === 1) { date.setAttribute("aria-invalid", "true"); status.textContent = "We are closed on Mondays. Try Tuesday."; date.focus(); return; }
    if (!name.value.trim()) { name.setAttribute("aria-invalid", "true"); status.textContent = "Add the name the table is under."; name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim())) { mail.setAttribute("aria-invalid", "true"); status.textContent = "Add an email so we can confirm."; mail.focus(); return; }
    const time = form.elements.time.value;
    status.classList.remove("is-err");
    const when = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    status.textContent = `Held for ${name.value.trim()}: ${when}, ${time}, ${g} ${g === 1 ? "guest" : "guests"}. Sample: nothing was booked.`;
    form.classList.add("is-held");
    if (!$(".stamp", form)) {
      const s = document.createElement("p"); s.className = "stamp"; s.textContent = "Held";
      status.after(s);
      if (M && !reduced) M.animate(s, { opacity: [0, 1], scale: [1.4, 1], rotate: [-12, -3] }, { duration: 0.28, ease: EASE });
    }
  });
}

/* Menu page --------------------------------------------------------------------------------- */
function menuPage() {
  const list = $("[data-menu]");
  if (!list) return;
  list.innerHTML = C.courses.map((c) => `<article class="mcourse" data-diet="${c.diet.join(" ")}"><span class="mcourse__n">${c.n}</span><div><h2>${esc(c.name)}</h2><p class="mcourse__from">${esc(c.from)}</p><p class="mcourse__note">${esc(c.note)}</p><p class="mcourse__wine" data-wine hidden>With it: ${esc(c.wine)}</p></div><img src="${c.photo}" width="680" height="850" alt="${esc(c.alt)}" loading="lazy" decoding="async"></article>`).join("");
  const total = $("[data-total]"), empty = $("[data-empty]");
  const P = C.price;
  let diet = "all", wine = false;
  const draw = () => {
    let n = 0;
    $$(".mcourse", list).forEach((el) => {
      const ok = diet === "all" || el.dataset.diet.split(" ").includes(diet);
      el.classList.toggle("is-out", !ok); if (ok) n++;
    });
    $$("[data-wine]", list).forEach((w) => { w.hidden = !wine; });
    empty.hidden = n > 0;
    total.innerHTML = `<span>${diet === "all" ? "Six courses" : `${n} of six courses suit this`}</span><span>${P.currency} ${P.menu + (wine ? P.pairing : 0)}</span>`;
    if (M && !reduced) M.animate($$(".mcourse:not(.is-out)", list), { opacity: [0, 1], y: [8, 0] }, { duration: 0.24, delay: M.stagger(0.04), ease: EASE });
  };
  $$("[data-diet-btn]").forEach((b) => b.addEventListener("click", () => {
    $$("[data-diet-btn]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    diet = b.dataset.dietBtn; draw();
  }));
  $("[data-wine-toggle]").addEventListener("change", (e) => { wine = e.target.checked; draw(); });
  $("[data-menu-issue]").textContent = `${C.issue.day}, issue ${C.issue.n}`;
  draw();
}

/* Scroll story: one scroll behaviour per section (Motion). Never on what anime.js, split-text, the course
   swap or a hover moves: the film and the frame box move, not the photos inside; the card, not the stamp. */
function scrollStory() {
  const hero = $(".hero");
  if (hero) {
    linked(".hero__film", { y: [0, 90], scale: [1.08, 1.08] }, { target: hero, offset: ["start start", "end start"] });
    linked(".hero__copy", { y: [0, -50], opacity: [1, 0.25] }, { target: hero, offset: ["start start", "end start"] });
  }
  linked(".stand__text", { y: [36, 0] }, { target: ".stand", offset: ["start end", "center center"] });
  rise(".stand__by, .sect-head, .book__intro, .visit__addr, .visit__hours, .visit__contact, .foot__in, .mhead > p, .mtotal", { y: 20 });
  linked(".frame__img", { scale: [0.92, 1] }, { target: ".courses", offset: ["start end", "start start"] });
  linked(".story--quote blockquote", { y: [30, -20] }, { each: true });
  linked(".card", { y: [50, 0], rotate: [-1.6, 0] }, { target: ".book", offset: ["start end", "center center"] });
  linked(".visit__title", { x: [-48, 0] }, { target: ".visit", offset: ["start end", "center center"] });
  linked(".foot__word", { y: [60, 0], opacity: [0.3, 1] }, { target: ".foot", offset: ["start end", "end end"] });
  parallax(".mcourse img", { y: [18, -18] });
  linked(".lost__n", { y: [0, 40] }, { target: ".lost", offset: ["start start", "end start"] });
}

function boot() {
  if (!C) return;
  initThemeToggle($("[data-theme-toggle]"));
  bar();
  film();
  standfirst();
  courses();
  journal();
  hours();
  booking();
  menuPage();
  $$("[data-issue]").forEach((s) => { s.textContent = `Issue ${C.issue.n}`; });
  revealText();
  reveals();
  scrollStory();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
