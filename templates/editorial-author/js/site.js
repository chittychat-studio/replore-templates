/*
  site.js: behaviour and motion for the Ruth Calder site (Margin template). Copy comes from content.js.

  Motion budget
    - Signature (anime.js, wall clock): the hardback in the hero opens. Its jacket swings on the spine
      (rotateY, 1.7 s) to show the endpaper and dedication on the left and the printed first page on
      the right, whose lines then settle in one by one (Motion). "Close the book" swings it shut again.
    - The pull quote arrives word by word as it scrolls in (engine split-text).
    - Jackets on the contents list lift and tilt a little on hover (CSS).
    - Chapter page: a reading progress line (Motion scroll).
    - Sections arrive once (engine reveal styles, Motion inView decides when). Transform and opacity only.
    - Scroll (Motion inView + scroll, js/scroll-motion.js): the open book sinks behind the title as the hero
      leaves; the pull quote slides in under its own weight; the shelf numbers drift against the jackets; the
      notebook photo settles from a close crop; the beacon drifts in its band; the about text rises once;
      the order block rises beside the letter form; the name in the footer rises into place. Chapter page:
      the photo drifts in its frame and each break rises once. Never on an element the book, the reveal or
      a hover already moves: the image inside a clipping frame, the number beside the jacket.
  Reduced motion: the book is already open, words are in place, the progress line still tracks.
  Original work for Cardzo. MIT licence.
*/
import { reveals, rise, linked, ok as motionOk } from "./scroll-motion.js";
import { revealText } from "../engine/motion/split-text.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime } from "../engine/vendor/anime/anime.esm.min.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (iso, o = { day: "numeric", month: "long", year: "numeric" }) => new Date(iso + "T12:00:00").toLocaleDateString("en-GB", o);

function shared() {
  const bar = $("[data-bar]");
  initThemeToggle($("[data-theme-toggle]"));
  $$("[data-footnote]").forEach((el) => { el.textContent = C.site.footnote; });
  $$("[data-email]").forEach((el) => { el.href = "mailto:" + C.site.email; });
  $$("[data-agent]").forEach((el) => { el.textContent = C.site.agent; });
  $$("[data-out]").forEach((el) => { el.textContent = C.book.out; });
  $$("[data-dedication]").forEach((el) => { el.textContent = C.book.dedication; });
  const q = $("[data-quote]");
  if (q) { q.textContent = "“" + C.quote.text + "”"; $("[data-quote-page]").textContent = C.quote.page; }
  return bar;
}

/* Signature: the book opens ---------------------------------------------------------------------------- */
function book() {
  const root = $("[data-book]");
  if (!root) return;
  const cover = $("[data-cover]", root);
  const first = $("[data-first]", root);
  first.innerHTML = C.book.firstLines.map((l) => `<p>${esc(l)}</p>`).join("");
  const btn = $("[data-book-toggle]");
  let open = true, busy = false;
  const lines = () => $$("p", first);
  const setBtn = () => { btn.textContent = open ? "Close the book" : "Open the book"; btn.setAttribute("aria-pressed", String(open)); };

  if (reduced) {
    cover.style.transform = "rotateY(-176deg)";
    btn.addEventListener("click", () => { open = !open; cover.style.transform = open ? "rotateY(-176deg)" : "rotateY(0deg)"; setBtn(); });
    return;
  }
  const swing = (to, opts = {}) => new Promise((res) => {
    busy = true;
    anime(cover, { rotateY: to, duration: opts.duration || 1100, delay: opts.delay || 0, ease: "inOutCubic", onComplete: () => { busy = false; res(); } });
  });
  cover.style.transform = "rotateY(0deg)";
  lines().forEach((p) => { p.style.opacity = "0"; });
  open = false; setBtn();
  swing(-176, { duration: 1700, delay: 700 }).then(() => {
    open = true; setBtn();
    if (M) lines().forEach((p, i) => M.animate(p, { opacity: [0, 1], y: [6, 0] }, { duration: 0.5, delay: i * 0.25, ease: EASE }));
    else lines().forEach((p) => { p.style.opacity = "1"; });
  });
  btn.addEventListener("click", () => {
    if (busy) return;
    open = !open; setBtn();
    swing(open ? -176 : 0);
  });
}

/* Books, notebook, readings ------------------------------------------------------------------------------ */
function books() {
  const ol = $("[data-books]");
  if (!ol) return;
  ol.innerHTML = C.books.map((b, i) => `
    <li data-reveal>
      <span class="shelf__n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <div class="jacket" style="background:${esc(b.jacket)};color:${esc(b.ink)}" aria-hidden="true"><span>Ruth Calder</span><span>${esc(b.title)}</span></div>
      <div><p class="kicker">${esc(b.kicker)}</p><h3>${esc(b.title)}</h3><p class="shelf__text">${esc(b.text)}</p></div>
      <div class="shelf__side"><span>${esc(b.year)}</span><a href="${esc(b.href)}">${esc(b.link)}</a></div>
    </li>`).join("");
}
function essays() {
  const box = $("[data-essays]");
  if (!box) return;
  const [f, ...rest] = C.essays;
  const meta = (e) => `<p class="nb__meta">${fmt(e.date)} <span aria-hidden="true">/</span> ${e.mins} min read</p>`;
  box.innerHTML = `
    <article class="nb__feature" data-reveal>
      <figure><img src="${esc(f.photo)}" alt="${esc(f.alt)}" width="1280" height="538" loading="lazy" decoding="async"><figcaption>The north shore at slack water. Sample photo.</figcaption></figure>
      <p class="kicker" style="margin-top:var(--space-m)">Essay</p>
      <h3>${esc(f.title)}</h3><p class="nb__dek">${esc(f.dek)}</p>${meta(f)}
    </article>
    <div class="nb__list">${rest.map((e) => `<article class="nb__item" data-reveal><p class="kicker">Essay</p><h3>${esc(e.title)}</h3><p class="nb__dek">${esc(e.dek)}</p>${meta(e)}</article>`).join("")}
      <p class="nb__meta">Essays go out with the letter first. <a href="#letter">Get the letter</a></p></div>`;
}
function events() {
  const tb = $("[data-events] tbody");
  if (!tb) return;
  const label = { open: "Seats open", few: "A few seats left", full: "Sold out" };
  tb.innerHTML = C.events.map((e) => `<tr data-reveal><td><time datetime="${e.date}">${fmt(e.date, { weekday: "short", day: "numeric", month: "short" })}</time></td><td>${esc(e.town)}</td><td>${esc(e.venue)}</td><td><span class="seat seat--${e.status}">${label[e.status]}</span></td></tr>`).join("");
}

/* Letter form ------------------------------------------------------------------------------------------- */
function sub() {
  const f = $("[data-sub]");
  if (!f) return;
  const input = $("input", f), msg = $("[data-sub-msg]", f), btn = $("[data-sub-btn]", f);
  const def = msg.textContent;
  const say = (t, s) => { msg.textContent = t; f.dataset.state = s; input.setAttribute("aria-invalid", s === "error" ? "true" : "false"); };
  input.addEventListener("input", () => { if (f.dataset.state === "error") say(def, ""); });
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return say("Add your email address first.", "error"), input.focus();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return say("That address needs an @ and a dot.", "error"), input.focus();
    btn.disabled = true; btn.textContent = "Adding";
    say("Adding you to the list.", "loading");
    // Replace this timeout with a POST to your newsletter service.
    setTimeout(() => {
      btn.disabled = false; btn.textContent = "Send me the letter";
      say(`Done. The spring letter goes to ${v}. (Sample form: nothing was sent.)`, "done");
      input.value = "";
      if (M && !reduced) M.animate(msg, { opacity: [0, 1], y: [4, 0] }, { duration: 0.24, ease: EASE });
    }, 800);
  });
}

/* Chapter page ---------------------------------------------------------------------------------------------- */
function chapter() {
  const body = $("[data-chapter]");
  if (!body) return;
  const ch = C.chapter;
  $("[data-ch-n]").textContent = "Chapter " + ch.number;
  $("[data-ch-title]").textContent = ch.title;
  const words = ch.paragraphs.join(" ").split(/\s+/).length;
  $("[data-ch-meta]").textContent = `${words.toLocaleString("en-GB")} words, about ${Math.max(1, Math.round(words / 230))} minutes. From The Salt Year, out ${C.book.out}.`;
  body.innerHTML = ch.paragraphs.map((p) => p.startsWith("## ") ? `<h2 class="ch__break">${esc(p.slice(3))}</h2>` : `<p>${esc(p)}</p>`).join("");
  const bar = $("[data-progress]");
  if (M && M.scroll) M.scroll(M.animate(bar, { scaleX: [0, 1] }, { ease: "linear" }), { target: body, offset: ["start 60%", "end end"] });
}

shared();
book();
books();
essays();
events();
sub();
chapter();
revealText("[data-split]", { by: "lines", on: "load" });

/* Scroll story: one purposeful scroll behaviour per section (Motion). */
function framed(sel) {
  // a clipping frame round the image, so it can drift or zoom inside it (only when the motion runs)
  return $$(sel).map((img) => {
    if (!motionOk) return img;
    const f = document.createElement("div");
    f.style.overflow = "hidden";
    img.before(f); f.append(img);
    return img;
  });
}
function scrollStory() {
  const mid = ["start end", "center center"];
  const hero = $(".hero");
  if (hero) linked("[data-stage]", { y: [0, 64] }, { target: hero, offset: ["start start", "end start"] });
  linked(".quote__q p", { x: [-40, 0] }, { target: ".quote", offset: mid });
  linked(".shelf__n", { y: [26, -26] }, { each: true });
  framed(".nb__feature img").forEach((img) => linked(img, { scale: [1.16, 1] }, { target: img.parentElement, offset: mid }));
  framed(".band img, .ch__photo img").forEach((img) => linked(img, { y: [-40, 40], scale: [1.16, 1.16] }, { target: img.parentElement }));
  rise(".about__cols, .ch__end", { children: true, y: 20, stagger: 0.08 });
  rise(".sh__note, .ch__break", { y: 18 });
  linked(".order", { y: [44, 0] }, { target: ".letter", offset: mid });
  linked(".foot__name", { y: [60, 0] }, { target: ".foot", offset: ["start end", "end end"] });
}
scrollStory();
reveals();
