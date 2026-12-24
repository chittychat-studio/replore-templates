/*
  site.js: behaviour and motion for Margin (served pages only; every page reads in full without it).

  Motion budget (calm, few moments)
    - Signature (Motion springs): in the work index a black and white preview trails a fine pointer.
      It follows on a soft spring, leans a little with the pointer's speed, and wipes to the next
      project's photo as you move between rows. Touch screens get the photo inline instead.
    - Hero sequence (anime.js timeline, once): the Now panel's lines arrive in order, the
      availability dot lands with one scale beat, then the name rises line by line (engine split-text).
    - Scroll (Motion inView + scroll, js/scroll-motion.js): sections arrive once as they enter; the
      hero text sinks and the rail lifts as the hero leaves; project numbers step in as each row
      passes; the three rules' numbers drift; the notes list slides into line; the about text drifts
      against the desk photo; the email address slides in from the left.
    - Inner pages: a reading progress bar (scaleX), the contents list follows the section in view, the
      page head lifts away, headings and the outcome rise once, and the read-next title slides in.
  Transform and opacity only (clip-path for the photo wipe). Reduced motion: no travel, no trailing
  preview, everything in its final state.
  Original work for Cardzo. MIT licence.
*/
import { reveals, rise, linked, parallax } from "./scroll-motion.js";
import { revealText } from "../engine/motion/split-text.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const M = window.Motion;
const EASE = [0.22, 1, 0.36, 1];

/* Live local time in the Now panel ------------------------------------------------------- */
function clock() {
  const el = document.querySelector("[data-clock]");
  if (!el) return;
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: el.dataset.tz || "Europe/Lisbon" });
  const tick = () => { el.textContent = fmt.format(new Date()); el.dateTime = el.textContent; };
  tick();
  setInterval(tick, 15000);
}

/* Hero: one short ordered arrival ------------------------------------------------------------ */
function heroSequence() {
  const now = document.querySelector(".now");
  if (!now || reduced) return;
  const lines = now.querySelectorAll("p");
  const dot = now.querySelector(".dot");
  const side = document.querySelectorAll(".hero__side > *");
  const rail = document.querySelectorAll(".rail li");
  const tl = createTimeline({ defaults: { ease: "outExpo" } });
  tl.set([...lines, ...side, ...rail], { opacity: 0, translateY: 10 }, 0)
    .set(dot, { scale: 0 }, 0)
    .add(lines, { opacity: 1, translateY: 0, duration: 280, delay: stagger(70) }, 260)
    .add(dot, { scale: [0, 1.6, 1], duration: 300, ease: "outQuad" }, 520)
    .add(side, { opacity: 1, translateY: 0, duration: 280, delay: stagger(80) }, 640)
    .add(rail, { opacity: 1, translateY: 0, duration: 260, delay: stagger(50) }, 760);
}

/* Signature: the trailing preview ------------------------------------------------------------- */
function peek() {
  const fig = document.querySelector("[data-peek]");
  const list = document.querySelector("[data-index]");
  if (!fig || !list || !finePointer || reduced || !M) return;
  const img = fig.querySelector("img");
  const W = () => fig.offsetWidth, H = () => fig.offsetHeight;
  let current = null, lastX = 0, shown = false;
  const spring = { type: "spring", stiffness: 260, damping: 30, mass: 0.7 };

  const place = (x, y, instant) => {
    const vx = Math.max(-18, Math.min(18, (x - lastX) * 0.6));
    lastX = x;
    const tx = Math.min(x + 28, innerWidth - W() - 16);
    const ty = Math.min(Math.max(y - H() / 2, 16), innerHeight - H() - 16);
    M.animate(fig, { x: tx, y: ty, rotate: vx * 0.25 }, instant ? { duration: 0 } : spring);
  };

  list.querySelectorAll(".row").forEach((row) => {
    row.addEventListener("pointerenter", (e) => {
      const src = row.dataset.preview;
      if (!shown) {
        lastX = e.clientX;
        place(e.clientX, e.clientY, true);
        fig.classList.add("is-on");
        M.animate(fig, { opacity: [0, 1], scale: [0.92, 1] }, { duration: 0.24, ease: EASE });
        shown = true;
      }
      if (src !== current) {
        current = src;
        img.src = src;
        img.alt = "";
        M.animate(img, { clipPath: ["inset(100% 0 0 0)", "inset(0% 0 0 0)"], scale: [1.08, 1] }, { duration: 0.3, ease: EASE });
      }
    });
    row.addEventListener("pointermove", (e) => place(e.clientX, e.clientY));
  });
  list.addEventListener("pointerleave", () => {
    shown = false;
    M.animate(fig, { opacity: 0, scale: 0.94 }, { duration: 0.18, ease: EASE }).finished.then(() => {
      if (!shown) fig.classList.remove("is-on");
    });
  });
  addEventListener("scroll", () => {
    if (shown) { shown = false; M.animate(fig, { opacity: 0 }, { duration: 0.15 }); }
  }, { passive: true });
}

/* Copy the address ------------------------------------------------------------------------- */
function copyButton() {
  const btn = document.querySelector("[data-copy]");
  if (!btn) return;
  const label = btn.querySelector("[data-copy-label]");
  const status = document.querySelector("[data-copy-status]");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      label.textContent = "Copied";
      btn.classList.add("is-done");
      status.textContent = "";
    } catch {
      status.textContent = "Your browser blocked copying. Select the address above instead.";
    }
    if (M && !reduced) M.animate(label, { opacity: [0, 1], y: [6, 0] }, { duration: 0.22, ease: EASE });
    setTimeout(() => { label.textContent = "Copy address"; btn.classList.remove("is-done"); }, 2400);
  });
}

/* Inner pages: reading progress and the contents list -------------------------------------- */
function reading() {
  const bar = document.querySelector(".progress");
  if (bar) {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    addEventListener("scroll", update, { passive: true });
    update();
  }
  const links = [...document.querySelectorAll(".toc a")];
  if (!links.length) return;
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      map.get(e.target.id)?.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-20% 0px -70% 0px" });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* Writing: one page, four notes (content in js/notes.js) ------------------------------------- */
async function notePage() {
  const host = document.querySelector("[data-note]");
  if (!host) return;
  const { NOTES } = await import("./notes.js");
  const key = new URLSearchParams(location.search).get("n") || "merge";
  const note = NOTES[key];
  const others = document.querySelector("[data-others]");
  if (!note) {
    host.innerHTML = `<p class="lead">That note does not exist. It may have been renamed.</p><p><a href="index.html#writing">See every note</a></p>`;
    return;
  }
  document.title = `${note.title}, notes by Ines Varga`;
  document.querySelector("[data-note-title]").textContent = note.title;
  document.querySelector("[data-note-meta]").textContent = `${note.date}, ${note.len} read`;
  host.innerHTML = note.body;
  if (others) {
    others.innerHTML = Object.entries(NOTES).filter(([k]) => k !== key)
      .map(([k, n]) => `<a class="link-slide" href="note.html?n=${k}">${n.title}</a>`).join("");
  }
}

/* Scroll story: one scroll behaviour per section (Motion). Never on an element anime.js, split-text,
   the engine reveal or a hover transition already moves: wrappers and children move instead. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) {
    linked(".hero__in", { y: [0, 70], opacity: [1, 0.35] }, { target: hero, offset: ["start start", "end start"] });
    linked(".rail", { y: [0, -50] }, { target: hero, offset: ["start start", "end start"] });
  }
  linked(".row__n", { x: [16, 0], opacity: [0.3, 1] }, { each: true, offset: ["start end", "center center"] });
  parallax(".principles li > .mono", { y: [24, -24] });
  linked(".posts", { x: [40, 0] }, { target: ".writing", offset: ["start end", "center center"] });
  parallax(".about__text", { y: [40, -24], target: ".about" });
  rise(".contact__title");
  linked(".email", { x: [-60, 0] }, { target: ".contact", offset: ["start end", "center center"] });
  /* Inner pages */
  linked(".page-head", { y: [0, -40], opacity: [1, 0.4] }, { offset: ["start start", "end start"], each: true });
  rise(".prose > h2, .prose blockquote, .outcome", { y: 18 });
  linked(".next .wrap", { x: [60, 0] }, { target: ".next", offset: ["start end", "center center"] });
  linked(".lost__code", { y: [0, -36] }, { target: ".lost", offset: ["start start", "end start"] });
}

clock();
initThemeToggle(document.querySelector("[data-theme-toggle]"));
await notePage();
heroSequence();
revealText(".name, .page-title", { on: "load", duration: 900 });
reveals();
scrollStory();
peek();
copyButton();
reading();
