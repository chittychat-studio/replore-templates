/*
  home.js: the Small Hours home page.
  - Hero (signature): a little pencil writes the name letter by letter, then rings it with a loose ellipse and
    scribbles the notes and arrows around it (anime.js timeline; strokes drawn with svg.createDrawable).
  - Contents: the posts and topics come from content.js. Choosing a topic circles it in blue ballpoint and
    strikes through every post that is not about it, in pencil (anime.js); "all" lifts the strikes.
  - Now box: one line carries a crossed-out first try.
  - The Sunday letter: checks the address; shows a handwritten thank-you or a correction.
  Transform, opacity and stroke drawing only. Reduced motion shows every mark at once.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { createTimeline, animate, stagger, svg } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// a hand-drawn loop around a word: an ellipse that overshoots its start, a little different each time
function loopPath(seed) {
  const r = (k) => (Math.sin(seed * 7.3 + k * 2.9) * 3).toFixed(1);
  return `M${22 + +r(1)} ${40 + +r(2)}C${10 + +r(3)} ${16} ${60} ${5 + +r(4)} ${104 + +r(5)} ${6}S${192} ${18 + +r(6)} ${190} ${34 + +r(7)} ${150} ${60 + +r(8)} ${100} ${59} ${12} ${52 + +r(9)} ${12} ${32} ${44} ${7 + +r(10)} ${78} ${9}`;
}

/* ---------- hero ---------- */
function hero() {
  const title = document.querySelector(".hero__title");
  if (!title) return;
  // split the name into letters so the pencil can write them one by one
  title.querySelectorAll("[data-write]").forEach((w) => {
    w.innerHTML = [...w.textContent].map((c) => `<span class="ch">${esc(c)}</span>`).join("");
  });
  title.setAttribute("aria-label", "Small Hours");
  const chars = [...title.querySelectorAll(".ch")];
  const marks = [...document.querySelectorAll(".hero__marks .mark")];
  const notes = [...document.querySelectorAll(".hero .note")];
  if (reduce) return;

  const ring = document.querySelector(".mark--ring");
  const others = marks.filter((m) => m !== ring && !m.classList.contains("mark--dot"));
  const drawRing = svg.createDrawable(ring);
  const drawOthers = svg.createDrawable(others);
  chars.forEach((c) => { c.style.opacity = "0"; });
  notes.forEach((n) => { n.style.opacity = "0"; });
  document.querySelectorAll(".mark--dot").forEach((d) => { d.style.opacity = "0"; });

  // where the pencil tip should be for each letter, relative to the stage
  const pencil = document.querySelector(".pencil");
  const stage = document.querySelector(".hero__stage");
  const sr = stage.getBoundingClientRect();
  const spots = chars.map((c) => { const r = c.getBoundingClientRect(); return [r.left - sr.left + r.width * 0.55, r.top - sr.top + r.height * 0.62]; });
  const per = 110;
  const tl = createTimeline({ defaults: { ease: "out(2)" } });
  tl.add(pencil, { opacity: [0, 1], duration: 200 }, 100);
  chars.forEach((c, i) => {
    const [x, y] = spots[i];
    tl.add(pencil, { translateX: x, translateY: y - 10, rotate: [-28, -24], duration: per, ease: "inOut(1.5)" }, 150 + i * per)
      .add(c, { opacity: [0, 1], translateY: [4, 0], duration: per * 1.4 }, 200 + i * per);
  });
  const done = 220 + chars.length * per;
  tl.add(pencil, { opacity: 0, translateY: "-=30", duration: 300 }, done)
    .add(drawRing, { draw: ["0 0", "0 1"], duration: 1100, ease: "inOut(2)" }, done + 100)
    .add(drawOthers, { draw: ["0 0", "0 1"], duration: 520, delay: stagger(110) }, done + 900)
    .add(".mark--dot", { opacity: [0, 1], duration: 120 }, done + 1600)
    .add(notes, { opacity: [0, 1], translateY: [6, 0], duration: 360, delay: stagger(140) }, done + 900);
}

/* ---------- contents ---------- */
function contents() {
  const box = document.getElementById("topics"), toc = document.getElementById("toc");
  if (!box || !toc || !S.posts) return;
  const all = [{ key: "all", label: "everything" }, ...S.topics];
  box.innerHTML = all.map((t, i) => `<button class="topic" type="button" data-topic="${esc(t.key)}" aria-pressed="${t.key === "all"}">${esc(t.label)}<svg viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true"><path class="mark" d="${loopPath(i + 1)}"/></svg></button>`).join("");
  toc.innerHTML = S.posts.map((p, i) => `<li class="toc__item" data-topic="${esc(p.topic)}">
      <a class="toc__link" href="${esc(p.href)}"><span class="toc__title">${esc(p.title)}<span class="toc__tag">${esc(p.topic)}</span></span><span class="toc__dots" aria-hidden="true"></span><span class="toc__date">${esc(p.date)}</span></a>
      <svg class="toc__strike" viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true"><path class="mark" d="M2 ${16 + (i % 3)}C120 ${10 + (i % 2) * 4} 260 ${18 - (i % 3)} 398 ${9 + (i % 4)}"/></svg>
    </li>`).join("");

  let current = "all";
  function choose(key, instant) {
    current = key;
    box.querySelectorAll(".topic").forEach((b) => {
      const on = b.dataset.topic === key;
      b.setAttribute("aria-pressed", String(on));
      if (on && !instant && !reduce) animate(svg.createDrawable(b.querySelector(".mark")), { draw: ["0 0", "0 1"], duration: 650, ease: "inOut(2)" });
    });
    const outs = [];
    toc.querySelectorAll(".toc__item").forEach((li) => {
      const out = key !== "all" && li.dataset.topic !== key;
      const was = li.classList.contains("is-out");
      li.classList.toggle("is-out", out);
      li.querySelector(".toc__link").setAttribute("aria-hidden", String(out));
      li.querySelector(".toc__link").tabIndex = out ? -1 : 0;
      if (out && !was) outs.push(li.querySelector(".toc__strike .mark"));
    });
    if (outs.length && !instant && !reduce) animate(svg.createDrawable(outs), { draw: ["0 0", "0 1"], duration: 380, delay: stagger(70), ease: "out(2)" });
  }
  box.addEventListener("click", (e) => { const b = e.target.closest(".topic"); if (b && b.dataset.topic !== current) choose(b.dataset.topic); });
  document.querySelectorAll("[data-topic-link]").forEach((a) => a.addEventListener("click", () => choose(a.dataset.topicLink)));
  choose("all", true);
}

/* ---------- now ---------- */
function now() {
  const ul = document.getElementById("now");
  if (!ul || !S.now) return;
  ul.innerHTML = S.now.map((n) => `<li><strong>${esc(n.label)}:</strong>${n.was ? `<span class="now__was">${esc(n.was)}<svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><path class="mark" d="M2 9C30 4 70 10 98 5"/></svg></span><span class="sr-only">(crossed out) </span>` : ""} ${esc(n.text)}</li>`).join("");
}

/* ---------- letter ---------- */
function signup() {
  const f = document.getElementById("signup");
  if (!f) return;
  const input = f.querySelector("input"), msg = document.getElementById("signup-msg");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    f.classList.toggle("is-error", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    msg.textContent = !v ? "you forgot to write your email" : !ok ? "that address looks unfinished, check after the @" : "thank you. see you on Sunday (sample: nothing was sent)";
    if (ok) input.value = "";
  });
}

/* the box, the doodle and the underline draw themselves once, when they reach the screen */
function drawOnView() {
  if (reduce || !window.Motion) return;
  const groups = [".now__box .mark", ".about__doodle .mark", ".signup__line .mark", ".go .mark", ".now__was .mark"];
  groups.forEach((sel) => {
    const els = [...document.querySelectorAll(sel)];
    if (!els.length) return;
    const d = svg.createDrawable(els);
    animate(d, { draw: "0 0", duration: 0 });
    window.Motion.inView(els[0].closest("svg"), () => { animate(d, { draw: ["0 0", "0 1"], duration: 900, delay: stagger(120), ease: "inOut(2)" }); }, { amount: 0.5 });
  });
}

hero();
contents();
now();
signup();
drawOnView();
