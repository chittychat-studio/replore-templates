/*
  trip.js: the sample trip page. Renders each day of content.js (days) with its own drawn map and legs,
  the fares table (sample fares below), and the "save offline" control with idle, saving, saved and
  error states (a demo: nothing is downloaded). Day maps draw their route when they come into view
  (anime.js); reduced motion shows them drawn.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, svg, stagger } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TONE = { Train: "coral", Walk: "palm", Ferry: "sea", Bus: "sun" };
// EDIT: sample fares per mode (one adult). Walking is free.
const FARE = { Train: 14, Ferry: 9, Bus: 4, Walk: 0 };

function smooth(pts) {
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${(p1.x + (p2.x - p0.x) / 6).toFixed(1)} ${(p1.y + (p2.y - p0.y) / 6).toFixed(1)} ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)} ${(p2.y - (p3.y - p1.y) / 6).toFixed(1)} ${p2.x} ${p2.y}`;
  }
  return d;
}
const mapArt = `
  <rect width="600" height="440" class="f-paper"/>
  <path class="f-sea o" d="M380 0h220v440H520c-20-40-60-60-80-100-16-32 10-60 0-100-12-46-60-60-70-110-6-30 10-80 10-130Z"/>
  <path class="wave" d="M470 60h30M530 120h34M500 300h30M560 380h24"/>
  <path class="f-sea2 o" d="M150 80c40-24 120-20 140 6 8 20-40 40-90 36-40-4-64-24-50-42Z"/>
  <path class="f-hill o" d="M0 230c60-30 140-30 200-10 50 16 90 40 120 90 20 34 30 80 30 130H0Z"/>
  <path class="f-palm2 o" d="M40 40c30-20 70-20 90 0 12 14-20 30-50 28-28-2-54-14-40-28Z"/>
  <path class="f-sand o" d="M522 350c14-10 40-10 50 2 4 10-48 12-50-2Z"/>
  <path class="f-palm o" d="M40 300l12-26 12 26ZM70 380l12-26 12 26ZM180 290l12-26 12 26ZM250 400l10-22 10 22ZM110 160l10-22 10 22ZM300 60l10-22 10 22Z"/><path class="f-coral o" d="M420 118h18v16h-18Z"/><path class="f-paper o" d="M442 112h16v22h-16Z"/><path class="f-sun o" d="M408 140h16v14h-16Z"/><path class="f-paper o" d="M548 238h10v30h-10Z"/><path class="f-coral o" d="M546 238h14l-7-12Z"/><path class="o-thin" d="M280 262l40-14M300 236v32M340 226v30"/><path class="rail" d="M90 330C150 300 230 270 300 250s120-60 170-100"/>
  <path class="road" d="M90 330C110 250 160 160 210 110"/>`;

function days() {
  const box = document.getElementById("trip-days");
  if (!box || !S.days) return;
  box.innerHTML = S.days.map((d, i) => `
    <article class="tday" aria-labelledby="tday-${i}">
      <div class="tday__head">
        <p class="tday__n">${esc(d.day)}</p>
        <h2 id="tday-${i}">${esc(d.title)}</h2>
        <p class="muted">${esc(d.sum)}</p>
        <figure class="map card-pop">
          <svg class="map__svg" viewBox="0 0 600 440" role="img" aria-label="Sample map of ${esc(d.title)}">${mapArt}
            <path class="map__route" d="${smooth(d.stops)}"/>
            ${d.stops.map((s) => `<g transform="translate(${s.x} ${s.y})"><g class="mstop"><circle r="17" class="f-sun o"/><text class="svg-num" y="6">${s.n}</text></g></g>`).join("")}
          </svg>
          <figcaption class="map__cap">${d.stops.map((s) => `${s.n}. ${esc(s.name)}`).join(", ")}</figcaption>
        </figure>
      </div>
      <ol class="legs__list">${d.legs.map((l) => `
        <li class="leg"><time class="leg__time">${esc(l.time)}</time><span class="chip chip--${TONE[l.mode] || "sun"}">${esc(l.mode)}</span>
        <div class="leg__body"><p class="leg__what">${esc(l.what)} <span class="leg__dur">${esc(l.dur)}</span></p><p class="leg__note">${esc(l.note)}</p></div></li>`).join("")}
      </ol>
    </article>`).join("");
  if (reduce) return;
  box.querySelectorAll(".tday").forEach((day) => {
    const route = day.querySelector(".map__route");
    const dots = day.querySelectorAll(".mstop");
    dots.forEach((d) => { d.style.opacity = "0"; });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      animate(svg.createDrawable(route), { draw: ["0 0", "0 1"], duration: 1000, ease: "outQuart" });
      animate(dots, { opacity: [0, 1], scale: [0.6, 1], duration: 360, delay: stagger(150, { start: 200 }), ease: "outBack" });
    }, { rootMargin: "0px 0px -25% 0px" });
    io.observe(day);
  });
}

function fares() {
  const rows = document.getElementById("fare-rows");
  if (!rows || !S.days) return;
  let total = 0;
  const paid = S.days.flatMap((d) => d.legs.filter((l) => FARE[l.mode]).map((l) => ({ ...l, day: d.day })));
  rows.innerHTML = paid.map((l) => { total += FARE[l.mode]; return `<tr><td>${esc(l.day)}: ${esc(l.what)}</td><td>${esc(l.mode)}</td><td>$${FARE[l.mode]}</td></tr>`; }).join("");
  document.getElementById("fare-sum").textContent = `$${total}`;
  document.getElementById("fare-total").textContent = `$${total}`;
}

function offline() {
  const go = document.getElementById("off-go"), bar = document.getElementById("off-bar"), state = document.getElementById("off-state");
  if (!go) return;
  let saved = false;
  go.addEventListener("click", () => {
    if (saved) {           // second press: remove again
      saved = false; bar.style.transform = "scaleX(0)"; state.textContent = "Removed from this phone."; go.textContent = "Save the trip offline"; return;
    }
    if (!navigator.onLine) { state.textContent = "No connection right now. Try again when you have signal."; return; }
    go.disabled = true; state.textContent = "Saving maps and tickets..."; go.textContent = "Saving";
    const t0 = performance.now(), dur = reduce ? 0 : 1600;
    const step = (now) => {
      const f = dur ? Math.min(1, (now - t0) / dur) : 1;
      bar.style.transform = `scaleX(${f})`;
      if (f < 1) requestAnimationFrame(step);
      else { saved = true; go.disabled = false; state.textContent = "Saved. All four days work with no signal (demo)."; go.textContent = "Remove from this phone"; }
    };
    requestAnimationFrame(step);
  });
}

days();
fares();
offline();
