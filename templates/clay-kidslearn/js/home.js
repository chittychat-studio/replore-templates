/*
  home.js: the Little Lump home page.
  - Hero: the clay shelf (js/shelf-scene.js, three.js) is imported only when the hero is near. Five real buttons
    sit over the five pieces, so a keyboard or screen reader can press them too; each press squashes the piece
    and writes its sound in the caption (and says it aloud where the browser can speak).
  - Week: five day tiles from content.js; today's tile is lifted.
  - Entrances and presses come from js/site.js (Motion). Reduced motion: final pose, no travel.
  - Scroll (Motion inView + scroll, js/scroll-motion.js): the clay shelf turns and settles as the hero
    leaves (the three.js scene reads the scroll progress); section heads rise once; each game's clay
    photo plumps up as it arrives; each day's letter wobbles as it passes; the Sunday note settles onto
    the page and the never list arrives line by line; the closing blob rolls in.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { rise, linked, sceneProgress } from "./scroll-motion.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function speak(text) {
  try {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.85; u.pitch = 1.15;
    window.speechSynthesis.speak(u);
  } catch (e) { /* no voice on this device: the caption still shows the sound */ }
}

function hero() {
  const fig = document.getElementById("shelf"), keys = document.getElementById("shelf-keys"), say = document.getElementById("say");
  if (!fig || !S.sounds) return;
  let handle = null;
  const onPress = (i) => {
    const s = S.sounds[i];
    say.textContent = s.say;
    say.dataset.tone = String(i);
    speak(s.speak);
    if (window.Motion && !reduce) window.Motion.animate(say, { transform: ["scale(0.92)", "scale(1)"], opacity: [0.4, 1] }, { type: "spring", stiffness: 420, damping: 20 });
  };
  keys.innerHTML = S.sounds.map((s, i) => `<button type="button" class="shelf__key" data-i="${i}" aria-label="Press the clay ${esc(s.label)}"></button>`).join("");
  keys.addEventListener("click", (e) => {
    const b = e.target.closest(".shelf__key");
    if (!b) return;
    const i = Number(b.dataset.i);
    if (handle) handle.press(i); else onPress(i);
  });
  const start = () => import("./shelf-scene.js").then(({ mountShelf }) => {
    handle = mountShelf(fig, { onPress });
    // the canvas takes pointer presses itself once it is live; the buttons stay for the keyboard
    handle?.ready.then(() => fig.classList.add("is-live"));
    if (handle) sceneProgress((p) => handle.setProgress(p), ".hero");
  }).catch(() => {});
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start(); } }, { rootMargin: "300px" });
  io.observe(fig);
}

function week() {
  const ol = document.getElementById("days");
  if (!ol || !S.week) return;
  const today = new Date().getDay();               // 1 to 5 are Monday to Friday
  const lift = today >= 1 && today <= 5 ? today - 1 : -1;   // weekends: no tile is lifted
  ol.innerHTML = S.week.map((d, i) => `
    <li class="day day--${esc(d.tone)}${i === lift ? " is-today" : ""}" data-rise="${i}">
      <p class="day__name">${esc(d.day)}${i === lift ? ' <span class="day__today">Today</span>' : ""}</p>
      <img src="${esc(d.img)}" width="400" height="400" loading="lazy" alt="Clay letter ${esc(d.letter)}">
      <p class="day__num" aria-label="Number ${d.num}">${d.num}<span class="day__dots" aria-hidden="true">${"<i></i>".repeat(d.num)}</span></p>
      <p class="day__game">${esc(d.game)}</p>
    </li>`).join("");
}

// scroll story: one behaviour per section, on children the [data-rise] cards and presses never move
function scrollStory() {
  rise(".sec-head, .grown__note > h2, .grown__note > .lead, .never__list, .faq-sec__grid", { children: true, y: 20, stagger: 0.07 });
  linked(".way img", { scale: [0.86, 1], y: [24, 0] }, { each: true, offset: ["start end", "center center"] });
  linked(".day img", { rotate: [-8, 6] }, { each: true });
  linked(".note", { y: [56, 0], rotate: [3, -1.2] }, { target: ".note", offset: ["start end", "center center"] });
  linked(".closer__art", { x: [-60, 0], rotate: [-40, 0] }, { target: ".closer", offset: ["start end", "center center"] });
}

week();
hero();
scrollStory();
