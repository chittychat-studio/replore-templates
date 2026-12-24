/*
  notes.js: the liner notes page. Renders the track-by-track notes and the credits from content.js, keeps the
  side list in step with the song you are reading (aria-current), and lets each song's lines rise in once
  (anime.js stagger, transform and opacity only; reduced motion shows them as they are).
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (n) => String(n).padStart(2, "0");

function songs() {
  const nav = document.getElementById("tbt-nav"), box = document.getElementById("tbt-songs");
  if (!nav || !box || !S.tracks) return;
  nav.innerHTML = S.tracks.map((t) => `<li><a href="#song-${t.n}"><span class="mono">${pad(t.n)}</span><span>${esc(t.title)}</span></a></li>`).join("");
  box.innerHTML = S.tracks.map((t) => `
    <article class="song" id="song-${t.n}" aria-labelledby="song-${t.n}-t">
      <div class="song__head">
        <span class="mono">${pad(t.n)}</span>
        <h3 id="song-${t.n}-t">${esc(t.title)}</h3>
        <span class="mono song__time">Side ${esc(t.side)}, ${esc(t.time)}</span>
      </div>
      <blockquote class="song__lines">${(t.lines || []).map((l) => `<p>${esc(l)}</p>`).join("")}</blockquote>
      <div>
        <p class="mono song__place">${esc(t.place)}</p>
        <p class="song__note">${esc(t.note)}</p>
      </div>
    </article>`).join("");

  const links = [...nav.querySelectorAll("a")];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.setAttribute("aria-current", String(a.hash === "#" + e.target.id)));
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  box.querySelectorAll(".song").forEach((s) => io.observe(s));
  links[0]?.setAttribute("aria-current", "true");

  if (reduce) return;
  box.querySelectorAll(".song").forEach((s) => {
    const lines = s.querySelectorAll(".song__lines p");
    lines.forEach((l) => { l.style.opacity = "0"; });
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      animate(lines, { opacity: [0, 1], translateY: [18, 0], duration: 900, delay: stagger(140), ease: "outQuart" });
    }, { rootMargin: "0px 0px -20% 0px" });
    o.observe(s);
  });
}

function credits() {
  const dl = document.getElementById("credits");
  if (!dl || !S.credits) return;
  dl.innerHTML = S.credits.map((c) => `<div><dt>${esc(c.role)}</dt><dd>${esc(c.who)}</dd></div>`).join("");
}

songs();
credits();
