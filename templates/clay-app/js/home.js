/*
  home.js: the home page.
  - The clay welcome scene (js/clay-scene.js, three.js), loaded lazily once the page is idle.
  - The week tray: rows built from content.js habits; press a day to roll or un-roll its pebble
    (Motion: a quick squash and spring, transform only).
  - The phone's last pebble smooths when pressed.
  - Scroll (Motion inView + scroll, js/scroll-motion.js): the clay shapes lift and turn as the hero
    leaves (the three.js scene reads the scroll progress); section heads rise once; each step's clay
    floats up as it passes; the detail phone tilts upright; the week rows arrive one by one; the
    cairn widget sways; the closing card swells into place.
  Reduced motion: states change at once.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { squash } from "./squash.js";
import { rise, linked, sceneProgress } from "./scroll-motion.js";

const S = window.SITE || {};
const M = window.Motion;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];


// clay scene, lazily
const fig = document.querySelector("[data-clay-scene]");
if (fig && location.protocol !== "file:") {
  const go = () => import("./clay-scene.js").then((m) => {
    const s = m.mountClay(fig);
    if (s) sceneProgress((p) => s.setProgress(p), ".hero");
  }).catch(() => { /* the still image stays */ });
  ("requestIdleCallback" in window) ? requestIdleCallback(go, { timeout: 600 }) : setTimeout(go, 200);
}

// week tray
const rows = document.querySelector("[data-week-rows]");
const sum = document.querySelector("[data-week-sum]");
if (rows && S.habits) {
  rows.innerHTML = S.habits.map((h, r) => `
    <div class="weekrow">
      <p class="weekrow__name"><b>${esc(h.name)}</b><small>${esc(h.when)}</small></p>
      ${h.days.map((d, i) => `<button class="dayslot" type="button" aria-pressed="${d ? "true" : "false"}" aria-label="${esc(h.name)}, ${DAYS[i]}"><span class="pb pb--${esc(h.colour)}"></span></button>`).join("")}
    </div>`).join("");
  const count = () => {
    const all = rows.querySelectorAll(".dayslot");
    const on = rows.querySelectorAll('.dayslot[aria-pressed="true"]');
    if (sum) sum.textContent = `${on.length} of ${all.length} pebbles rolled this week (sample)`;
  };
  rows.addEventListener("click", (e) => {
    const b = e.target.closest(".dayslot");
    if (!b) return;
    b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
    squash(b.querySelector(".pb"));
    count();
  });
  count();
}

// the phone's rough pebble smooths when pressed
const rough = document.querySelector(".phone .tray .is-rough");
if (rough) {
  const item = rough.closest(".tray__item");
  item.setAttribute("tabindex", "0");
  item.setAttribute("role", "button");
  item.setAttribute("aria-label", "Smooth today's Stretch pebble");
  const smooth = () => {
    rough.classList.remove("is-rough");
    item.querySelector("small").textContent = "Day 1";
    squash(rough);
    item.removeAttribute("role"); item.removeAttribute("tabindex"); item.removeAttribute("aria-label");
  };
  item.addEventListener("click", smooth, { once: true });
  item.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); smooth(); } }, { once: true });
}

// steps and widgets: the lumps settle with a small squash as they come into view
if (M && !reduce) {
  M.inView(".step__obj .lump, .cairn .lump", (el) => {
    M.animate(el, { transform: ["translateY(-26px) scale(1,1)", "translateY(0px) scale(1.12,0.86)", "translateY(0px) scale(1,1)"] }, { duration: 0.6, ease: "easeOut", delay: Math.random() * 0.15 });
  });
}

// the hero phone leans a little toward a fine pointer (Motion, transform only)
const phone = document.querySelector(".hero .phone");
if (M && phone && !reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let raf = 0;
  addEventListener("pointermove", (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const rx = (e.clientY / innerHeight - 0.5) * -6, ry = (e.clientX / innerWidth - 0.5) * 8;
      M.animate(phone, { transform: `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)` }, { duration: 0.5, ease: [0.22, 1, 0.36, 1] });
    });
  }, { passive: true });
}

// scroll story: one behaviour per section, never on the [data-rise] cards, the lumps or the hero phone
function scrollStory() {
  rise(".how .center-head, .feature__grid > div:not(.phone), .week .center-head, .widgets .center-head, .pricing .center-head, .faqs .container", { children: true, y: 20, stagger: 0.07 });
  linked(".step__obj", { y: [36, -12] }, { each: true });
  linked(".phone--flat", { y: [56, -24], rotate: [-4, 1] }, { target: ".feature" });
  rise("[data-week-rows]", { children: true, y: 18, stagger: 0.06 });
  linked(".cairn", { rotate: [-5, 4] }, { target: ".widgets" });
  linked(".closing__card", { scale: [0.94, 1], y: [40, 0] }, { target: ".closing", offset: ["start end", "center center"] });
}
scrollStory();
