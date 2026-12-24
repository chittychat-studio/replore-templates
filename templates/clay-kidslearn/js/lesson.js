/*
  lesson.js: the sample lesson. Count: each tapped bead leaves the tray and drops into the pot on a spring
  (Motion), the number goes up; at five the pot wobbles and a well-done line appears; "Tip them out" resets.
  At five the well-done line bounces in letter by letter (anime.js stagger).
  Press: five clay letters from the week; a press squashes the button and writes (and, where possible, says)
  the sound. Reduced motion: no travel, the states still change.
  Scroll (Motion scroll, js/scroll-motion.js): the pot and its beads drift gently as the page moves.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";
import { linked } from "./scroll-motion.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const COLORS = ["tomato", "butter", "mint", "pink", "sky"];
const GOAL = 5;
const WORDS = { s: "s, as in sun.", a: "a, as in apple.", t: "t, as in tap.", p: "p, as in pot.", i: "i, as in ink." };

function speak(text) {
  try { if (!("speechSynthesis" in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = 0.85; u.pitch = 1.15; speechSynthesis.speak(u); } catch (e) { /* caption still shows */ }
}

function count() {
  const tray = document.getElementById("beads"), inpot = document.getElementById("inpot"), n = document.getElementById("count");
  const done = document.getElementById("done"), pot = document.querySelector(".potzone img");
  let c = 0;
  function fill() {
    c = 0; n.textContent = "0"; done.textContent = ""; inpot.innerHTML = "";
    tray.innerHTML = COLORS.concat(["tomato", "butter"]).map((col, i) => `<button type="button" class="bead" data-c="${col}" aria-label="Drop a ${col} bead"><img src="assets/clay/bead-${col}.webp" width="200" height="200" alt=""></button>`).join("");
  }
  tray.addEventListener("click", (e) => {
    const b = e.target.closest(".bead");
    if (!b || c >= GOAL) return;
    c += 1;
    const col = b.dataset.c;
    const img = document.createElement("img");
    img.src = `assets/clay/bead-${col}.webp`; img.width = 200; img.height = 200; img.alt = "";
    inpot.appendChild(img);
    b.remove();
    n.textContent = String(c);
    speak(String(c));
    if (M() && !reduce) {
      M().animate(img, { transform: ["translateY(-160px) scale(0.8)", "translateY(0px) scale(1)"], opacity: [0, 1] }, { type: "spring", stiffness: 300, damping: 16 });
      M().animate(n, { transform: ["scale(1.25)", "scale(1)"] }, { type: "spring", stiffness: 500, damping: 18 });
    }
    if (c === GOAL) {
      const line = "Five! One, two, three, four, five.";
      // anime.js: the well-done line bounces in letter by letter
      done.innerHTML = `<span class="sr-only">${line}</span>` + [...line].map((ch) => `<span class="ch" aria-hidden="true" style="display:inline-block">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
      if (!reduce) animate(done.querySelectorAll(".ch"), { translateY: [-26, 0], scale: [0.6, 1], opacity: [0, 1], duration: 520, delay: stagger(28), ease: "outBack(2)" });
      tray.querySelectorAll(".bead").forEach((x) => { x.disabled = true; });
      if (M() && !reduce) M().animate(pot, { transform: ["rotate(0deg)", "rotate(-6deg)", "rotate(5deg)", "rotate(-3deg)", "rotate(0deg)"] }, { duration: 0.7 });
    }
  });
  document.getElementById("again").addEventListener("click", fill);
  fill();
}

function press() {
  const row = document.getElementById("press-row"), say = document.getElementById("press-say");
  if (!row || !S.week) return;
  row.innerHTML = S.week.map((d) => `<button type="button" data-l="${d.letter}" aria-label="Press the clay ${d.letter}"><img src="${d.img}" width="400" height="400" alt=""></button>`).join("");
  row.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const w = WORDS[b.dataset.l] || b.dataset.l;
    say.textContent = w;
    speak(w);
    if (M() && !reduce) M().animate(b, { transform: ["scale(1.12, 0.8)", "scale(1, 1)"] }, { type: "spring", stiffness: 520, damping: 12 });
  });
}

count();
press();

linked(".potzone", { y: [24, -24] }, { target: ".lesson" });
