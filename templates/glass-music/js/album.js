/*
  album.js: the album page. Picks the record from ?id= (or the last one played), fades the colour field to it,
  lists the tracks (each plays its own variation of the record's generated loop), credits and more records.
  Motion: the page parts reveal once with inView (rise and fade, children staggered); scroll() turns the sticky cover
  slightly as the tracklist passes under it.
  Original work for Cardzo. MIT licence.
*/
import "../engine/vendor/motion/motion.js";
import { createPlayer } from "./synth.js";

const M = globalThis.Motion;
const DL = window.DL;
const motionOk = document.documentElement.classList.contains("motion-ok");
const player = createPlayer(DL.eq.bands);
const q = (s) => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

let idx = DL.albums.findIndex((a) => a.id === new URLSearchParams(location.search).get("id"));
if (idx < 0) idx = window.DLstart || 0;
let playingTrack = -1;

function render() {
  const a = DL.albums[idx];
  window.DLfield(idx);
  try { localStorage.setItem("dl-record", String(idx)); } catch { /* private mode */ }
  q("[data-a-cover]").src = a.cover;
  q("[data-a-cover]").alt = `Cover of ${a.title}: abstract paint`;
  q("[data-a-title]").textContent = a.title;
  q("[data-a-artist]").textContent = a.artist;
  q("[data-a-year]").textContent = a.year;
  q("[data-a-count]").textContent = `${a.tracks.length} songs`;
  q("[data-a-credits]").textContent = a.credits;
  document.title = `${a.title} by ${a.artist}, in Driftline (sample site)`;
  q("[data-a-tracks]").replaceChildren(...a.tracks.map(([t, d], i) => {
    const li = el("li");
    const b = el("button", "trk"); b.type = "button"; b.setAttribute("aria-pressed", "false");
    b.append(el("span", "trk__n", String(i + 1).padStart(2, "0")), el("span", "trk__t", t), el("span", "trk__d", d));
    b.setAttribute("aria-label", `Play ${t}, ${d}`);
    b.addEventListener("click", () => toggle(i));
    li.append(b); return li;
  }));
  q("[data-a-pick]").querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-pressed", String(k === idx)));
  q("[data-a-more]").replaceChildren(...DL.shelf.filter((s) => s.title !== a.title).slice(0, 4).map((s) => {
    const li = el("li"), link = el("a");
    const match = DL.albums.find((x) => x.title === s.title);
    link.href = match ? `album.html?id=${match.id}` : "album.html";
    const img = el("img"); img.src = s.cover; img.width = 720; img.height = 720; img.alt = `Cover of ${s.title}`; img.loading = "lazy";
    link.append(img, el("p", null, s.title), el("span", null, s.artist)); li.append(link); return li;
  }));
}
function mark() {
  q("[data-a-tracks]").querySelectorAll(".trk").forEach((b, i) => b.setAttribute("aria-pressed", String(i === playingTrack && player.playing)));
  const all = q("[data-a-playall]");
  all.textContent = player.playing ? "Pause" : "Play the album";
  all.setAttribute("aria-pressed", String(player.playing));
}
function toggle(i) {
  if (player.playing && playingTrack === i) { player.stop(); return; }
  playingTrack = i; player.play(DL.albums[idx], i);
}
player.onChange(mark);
q("[data-a-playall]").addEventListener("click", () => { if (player.playing) player.stop(); else toggle(Math.max(0, playingTrack)); });
DL.albums.forEach((a, k) => {
  const b = el("button"); b.type = "button"; b.setAttribute("aria-label", `Open ${a.title}`);
  const img = el("img"); img.src = a.cover; img.width = 120; img.height = 120; img.alt = "";
  b.append(img);
  b.addEventListener("click", () => { player.stop(); playingTrack = -1; idx = k; history.replaceState(null, "", `album.html?id=${a.id}`); render(); mark(); });
  q("[data-a-pick]").append(b);
});
render();
mark();

if (motionOk) {
  const parts = [q(".alb__art"), ...document.querySelectorAll(".alb__main > *")];
  parts.forEach((p) => { p.style.opacity = "0"; });
  M.animate(parts, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0)"] }, { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: M.stagger(0.06) });
  const more = q("[data-a-more]").closest(".sec");
  const kids = [...more.querySelectorAll(".sec__head > *, .more > li")];
  kids.forEach((k) => { k.style.opacity = "0"; });
  M.inView(more, () => { M.animate(kids, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0)"] }, { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: M.stagger(0.06) }); }, { amount: 0.15 });
  // scroll-linked: the sticky cover turns slightly and sinks back as the tracklist passes under it
  const cover = q(".alb__cover");
  M.scroll((p) => {
    cover.style.transform = `perspective(900px) rotateY(${(p * -9).toFixed(2)}deg) scale(${(1 - p * 0.06).toFixed(3)})`;
  }, { target: q(".alb"), offset: ["start start", "end start"] });
}
