/*
  site.js: behaviour and motion for Dispatch (served pages only; every page reads in full without it).

  Motion budget
    - Signature (CSS transitions, set off by script): the highlighter. Each marked phrase is split into
      words, and a yellow stroke swipes under them left to right, word by word, as the line reaches the
      reading zone of the screen, the way a reader marks a printed letter. Without script the phrase is
      simply highlighted.
    - Masthead (anime.js timeline, once): the two words rise out of the rule in turn, the front-page
      columns follow.
    - Archive filter (Motion): rows that stay settle into place; the list never jumps.
    - Issue page: reading progress bar (scaleX) and the timetable bars grow once (anime.js).
    - The window video plays only while on screen and never under reduced motion.
    - Scroll (Motion inView + scroll, js/scroll-motion.js): section heads and letters arrive once; the
      cover photo drifts in its frame and the rain window slides past as you read down; the four part
      numbers rise at their own pace; the three reader letters float at different depths; the closing
      line slides in from the margin; on the issue page the progress bar follows Motion's scroll and the
      headline lifts away as the article starts.
  Transform and opacity only. Reduced motion: marks shown at once, no travel, video paused on its poster.
  Original work for Cardzo. MIT licence.
*/
import { reveals, rise, linked, parallax, progressBar, ok as scrollOk } from "./scroll-motion.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate, createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
const EASE = [0.22, 1, 0.36, 1];

/* Signature: the highlighter ------------------------------------------------------------------ */
function marks() {
  const all = document.querySelectorAll("[data-mark]");
  if (!all.length) return;
  all.forEach((m) => {
    if (reduced) return; // the plain <mark> background stays
    const words = m.textContent.trim().split(/\s+/);
    m.textContent = "";
    words.forEach((w, i) => {
      const s = document.createElement("span");
      s.className = "mk__w";
      s.style.setProperty("--i", i);
      s.textContent = w;
      m.appendChild(s);
      if (i < words.length - 1) m.appendChild(document.createTextNode(" "));
    });
    m.classList.add("is-split");
  });
  if (reduced) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-on");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -35% 0px", threshold: 1 });
  all.forEach((m) => io.observe(m));
}

/* Masthead fits the column exactly (a type size, not an animation) ---------------------------------- */
function fitMast() {
  const mast = document.querySelector(".mast");
  if (!mast) return;
  const fit = () => {
    mast.style.fontSize = "";
    const w = mast.querySelectorAll(".mast__w");
    const inner = w[w.length - 1].getBoundingClientRect().right - w[0].getBoundingClientRect().left;
    const room = mast.clientWidth;
    if (inner > 0 && room > 0) {
      const now = parseFloat(getComputedStyle(mast).fontSize);
      mast.style.fontSize = Math.floor(now * (room / inner) * 0.975) + "px";
    }
  };
  document.fonts?.ready.then(fit);
  fit();
  addEventListener("resize", fit);
}

/* Masthead: the words rise out of the rule ------------------------------------------------------ */
function masthead() {
  const words = document.querySelectorAll(".mast__w");
  if (!words.length || reduced) return;
  const mast = document.querySelector(".mast");
  mast.style.overflow = "hidden";
  const after = document.querySelectorAll(".front__pitch > *, .letter > *");
  createTimeline({ defaults: { ease: "outExpo" } })
    .set(words, { translateY: "92%" }, 0)
    .set(after, { opacity: 0, translateY: 14 }, 0)
    .add(words, { translateY: "0%", duration: 900, delay: stagger(120) }, 120)
    .add(after, { opacity: 1, translateY: 0, duration: 280, delay: stagger(50) }, 620)
    .then(() => { mast.style.overflow = ""; });
}

/* Sign-up forms: empty, invalid and done states (front end only) --------------------------------- */
function signups() {
  document.querySelectorAll("[data-signup]").forEach((form) => {
    const input = form.querySelector("input");
    const msg = form.querySelector("[data-msg]");
    const base = msg.textContent;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value.trim();
      form.classList.remove("is-error", "is-done");
      if (!v) { form.classList.add("is-error"); msg.textContent = "Type your email address first."; input.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { form.classList.add("is-error"); msg.textContent = "That address looks incomplete. Check the part after the @."; input.focus(); return; }
      form.classList.add("is-done");
      msg.textContent = "You are on the list. Issue 149 arrives Thursday at 9 pm. (Sample form: nothing was sent.)";
      input.value = "";
      if (M && !reduced) M.animate(msg, { opacity: [0, 1], y: [6, 0] }, { duration: 0.24, ease: EASE });
    });
    input.addEventListener("input", () => {
      if (form.classList.contains("is-error")) { form.classList.remove("is-error"); msg.textContent = base; }
    });
  });
}

/* Archive filter -------------------------------------------------------------------------------- */
function archive() {
  const tabs = document.querySelector("[data-tabs]");
  const list = document.querySelector("[data-issues]");
  if (!tabs || !list) return;
  const empty = document.querySelector("[data-empty]");
  const items = [...list.children];
  const apply = (topic) => {
    tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.topic === topic)));
    let shown = 0;
    items.forEach((li) => {
      const on = topic === "all" || li.dataset.topic === topic;
      li.hidden = !on;
      if (on) shown++;
    });
    empty.hidden = shown > 0;
    if (M && !reduced) {
      items.filter((li) => !li.hidden).forEach((li, i) => {
        M.animate(li, { opacity: [0, 1], y: [8, 0] }, { duration: 0.24, delay: i * 0.03, ease: EASE });
      });
    }
  };
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-topic]");
    if (b) apply(b.dataset.topic);
  });
  document.querySelector("[data-reset]")?.addEventListener("click", () => apply("all"));
}

/* Video: plays only on screen, never under reduced motion ------------------------------------------ */
function loops() {
  document.querySelectorAll("video[data-loop]").forEach((v) => {
    if (reduced) { v.removeAttribute("autoplay"); v.pause(); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !document.hidden) { v.play().catch(() => {}); } else { v.pause(); }
    }, { threshold: 0.2 });
    io.observe(v);
  });
}

/* Issue page: reading progress, timetable bars ------------------------------------------------------ */
function issuePage() {
  const bar = document.querySelector(".progress");
  if (bar && scrollOk) progressBar(bar);
  else if (bar) {
    const upd = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    addEventListener("scroll", upd, { passive: true });
    upd();
  }
  const table = document.querySelector(".timetable");
  if (!table || reduced) return;
  const bars = table.querySelectorAll(".bar");
  bars.forEach((b) => { b.style.transform = "scaleX(0)"; });
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    animate(bars, { scaleX: [0, 1], duration: 600, delay: stagger(60), ease: "outExpo" });
    io.disconnect();
  }, { threshold: 0.4 });
  io.observe(table);
}

/* Scroll story: one scroll behaviour per section (Motion). Never on what anime.js, the highlighter or the
   archive filter moves: the image inside a frame moves, not the frame; the list, not its rows. */
function scrollStory() {
  rise(".inside .kicker, .sechead, .mail .kicker, .about__text, .story__body > .kicker, .story__t, .foot__in, .lost__links", { y: 20 });
  rise(".iprose > h2, .iprose > figure, .lost__t", { y: 18 });
  const front = document.querySelector(".front");
  if (front) linked(".letter__fig img", { y: [0, 36], scale: [1.12, 1.12] }, { target: front, offset: ["start start", "end start"] });
  linked(".parts .num", { y: [26, -10] }, { each: true, offset: ["start end", "center center"] });
  linked(".story__media video", { y: [-40, 40], scale: [1.14, 1.14] }, { target: ".story__media" });
  linked(".mail blockquote:nth-child(1) p", { y: [8, -10] }, { target: ".mail__grid" });
  linked(".mail blockquote:nth-child(2) p", { y: [14, -26] }, { target: ".mail__grid" });
  linked(".mail blockquote:nth-child(3) p", { y: [10, -18] }, { target: ".mail__grid" });
  linked(".band__t", { x: [-60, 0] }, { target: ".band", offset: ["start end", "center center"] });
  const ihead = document.querySelector(".ihead");
  if (ihead) linked(".ihead__t", { y: [0, -50], opacity: [1, 0.35] }, { target: ihead, offset: ["center start", "end start"] });
  parallax(".iside img", { y: [10, -10] });
  linked(".lost__n", { y: [0, 60] }, { target: ".lost", offset: ["start start", "end start"] });
}

initThemeToggle(document.querySelector("[data-theme-toggle]"));
fitMast();
masthead();
marks();
reveals();
scrollStory();
signups();
archive();
loops();
issuePage();
