/*
  home.js: the Casa Anil home page.
  - Hero (signature): the indigo cloth unrolls from the rail under the header, its kilim bands are woven in from
    the left, the fringe settles with a small swing, then the booking strip rises and its own band weaves across
    (anime.js timeline; transform and opacity only, wall-clock timing). Reduced motion shows it all at rest.
  - Rooms: the list from content.js; choosing a room crossfades the photograph (Motion); the guest switch dims
    rooms that are too small.
  - A day here: pinned while you scroll (CSS sticky, progress from Motion scroll()); the sun crosses the arc from 07:00 to 20:00, sinks, and the indigo
    night rises behind the last moment. Each moment lights as the clock passes it.
  - Scroll-linked depth (Motion scroll): the hero photograph drifts behind the cloth, the facts settle in line
    by line, the room photograph drifts against the list, the house photographs sit at three depths, the bread
    basket moves slower than the menu, the rates table slides in, the sun climbs over the hill on the map.
    Every section also reveals on entry (site.js).
  - Breakfast, rates (this month's season marked) and the facts list.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { createTimeline, stagger } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (n) => String(n).padStart(2, "0");

/* ---------- hero ---------- */
function hero() {
  const strip = document.getElementById("strip");
  const date = document.getElementById("strip-arrive");
  if (date) {
    const d = new Date(); d.setDate(d.getDate() + 14);
    date.value = d.toISOString().slice(0, 10);
    date.min = new Date().toISOString().slice(0, 10);
  }
  if (strip) strip.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(strip);
    location.href = `rooms.html?arrive=${encodeURIComponent(f.get("arrive") || "")}&nights=${f.get("nights")}&guests=${f.get("guests")}#request`;
  });
  if (reduce) return;
  const tl = createTimeline({ defaults: { ease: "outQuart" } });
  tl.add(".cloth__body", { scaleY: [0, 1], duration: 1200, ease: "inOutQuart" }, 200)
    .add(".cloth__band", { scaleX: [0, 1], duration: 900, delay: stagger(220) }, 700)
    .add(".cloth__body > :not(.cloth__band)", { opacity: [0, 1], translateY: [14, 0], duration: 800, delay: stagger(110) }, 900)
    .add(".cloth__fringe", { opacity: [0, 1], scaleY: [0.2, 1], rotate: [3, -1.5, 0.8, 0], duration: 1600, ease: "outElastic(1, .5)" }, 1250)
    .add(".strip", { opacity: [0, 1], translateY: [30, 0], duration: 900 }, 1500)
    .add(".strip__weave", { scaleX: [0, 1], duration: 1100, ease: "inOutQuart" }, 1700);
}

/* ---------- facts ---------- */
function facts() {
  const dl = document.getElementById("facts");
  if (dl && S.facts) dl.innerHTML = S.facts.map((f) => `<div><dt class="caps">${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join("");
}

/* ---------- rooms ---------- */
function rooms() {
  const list = document.getElementById("room-list"), img = document.getElementById("room-img"), cap = document.getElementById("room-cap");
  if (!list || !S.rooms) return;
  list.innerHTML = S.rooms.map((r, i) => `
    <li class="room${i === 0 ? " is-on" : ""}" data-id="${esc(r.id)}" data-g="${r.guests}">
      <button type="button" class="room__btn" aria-pressed="${i === 0}">
        <span class="caps room__n">${pad(i + 1)}</span>
        <span class="room__name">${esc(r.name)}</span>
        <span class="room__price">from ${r.price}</span>
        <span class="caps room__meta">${esc(r.bed)}, ${r.size} m², up to ${r.guests}</span>
      </button>
    </li>`).join("");
  const show = (r, animate = true) => {
    list.querySelectorAll(".room").forEach((li) => {
      const on = li.dataset.id === r.id;
      li.classList.toggle("is-on", on);
      li.querySelector("button").setAttribute("aria-pressed", String(on));
    });
    cap.innerHTML = `<p>${esc(r.note)}</p><p class="caps">${esc(r.view)}</p>`;
    img.alt = `${r.name}: ${r.note}`;
    if (img.getAttribute("src") === r.img) return;
    if (!animate || reduce || !M()) { img.src = r.img; return; }
    const next = img.cloneNode();
    next.src = r.img; next.removeAttribute("id"); next.style.opacity = "0";
    img.parentNode.appendChild(next);
    const go = () => M().animate(next, { opacity: [0, 1], transform: ["scale(1.04)", "scale(1)"] }, { duration: 0.6, ease: [0.22, 1, 0.36, 1] }).then(() => {
      img.src = r.img; next.remove();
    });
    next.decode ? next.decode().then(go, go) : go();
  };
  list.addEventListener("click", (e) => {
    const li = e.target.closest(".room");
    if (!li || li.classList.contains("is-out")) return;
    show(S.rooms.find((r) => r.id === li.dataset.id));
  });
  show(S.rooms[0], false);
  // guest switch
  const seg = document.querySelector(".seg");
  seg?.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    seg.querySelectorAll("button").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    const g = Number(b.dataset.g);
    list.querySelectorAll(".room").forEach((li) => {
      const out = g > 0 && Number(li.dataset.g) < g;
      li.classList.toggle("is-out", out);
      li.querySelector("button").disabled = out;
    });
    const cur = list.querySelector(".room.is-on");
    if (cur?.classList.contains("is-out")) show(S.rooms.find((r) => r.guests >= g));
  });
  const all = document.createElement("a");
  all.href = "rooms.html"; all.className = "caps link-slide rooms__all"; all.textContent = "Every room, with photographs and a request form";
  list.parentNode.appendChild(all);
}

/* ---------- a day here ---------- */
function day() {
  const sec = document.getElementById("day"), sun = document.getElementById("sun"), box = document.getElementById("moments");
  if (!sec || !S.day) return;
  box.innerHTML = S.day.map((m) => `<li class="moment" data-h="${m.hour}"><time>${esc(m.time)}</time><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></li>`).join("");
  const ticks = sec.querySelector(".day__ticks");
  ticks.innerHTML = [7, 12, 17, 20].map((h) => {
    const p = place(h);
    return `<text x="${p.x}" y="300" text-anchor="middle">${pad(h)}:00</text>`;
  }).join("");
  const night = sec.querySelector(".day__night"), sky = sec.querySelector(".day__sky"), items = [...box.children];
  function place(h) {
    const t = (h - 7) / 13;                             // 07:00 at the left end, 20:00 at the right
    const a = Math.PI * Math.min(1.15, Math.max(-0.05, t));
    return { x: 500 - 460 * Math.cos(a), y: 280 - 250 * Math.sin(a) };
  }
  function set(h) {
    const p = place(h), r = sky.getBoundingClientRect();
    // the SVG is drawn "meet": find its scale and offset inside the box
    const k = Math.min(r.width / 1000, r.height / 300), ox = (r.width - 1000 * k) / 2, oy = r.height - 300 * k;
    const y = h > 20 ? 280 + (h - 20) * 40 : p.y;       // after eight it sinks below the line and fades
    sun.style.transform = `translate(${ox + p.x * k}px, ${oy + y * k}px)`;
    sun.style.opacity = String(h > 20 ? Math.max(0, 1 - (h - 20) / 0.5) : 1);
    const n = Math.min(1, Math.max(0, (h - 19.7) / 0.8));
    night.style.opacity = String(n);
    sec.classList.toggle("is-night", n > 0.5);
    let on = 0;
    items.forEach((li, i) => { if (h >= Number(li.dataset.h) - 0.6) on = i; });
    items.forEach((li, i) => li.classList.toggle("is-on", i === on));
  }
  if (reduce) { sec.classList.add("no-pin"); sec.style.height = "auto"; sec.querySelector(".day__pin").style.position = "relative"; sec.querySelector(".day__pin").style.height = "auto"; set(12.5); return; }
  // pinned (CSS sticky); Motion's scroll() reads how far through the section you are: 07:00 to 22:00
  set(7);
  if (M()) M().scroll((f) => set(7 + f * 15), { target: sec, offset: ["start start", "end end"] });
}

/* ---------- scroll-linked depth (Motion scroll): one behaviour per section ---------- */
function depth() {
  const m = M();
  if (!m || reduce) return;
  const lin = (el, from, to, target, offset = ["start end", "end start"]) => {
    if (!el) return;
    m.scroll(m.animate(el, { transform: [from, to] }, { ease: "linear" }), { target: target || el, offset });
  };
  // hero: the courtyard photograph drifts down behind the cloth as you leave it
  const hero = document.querySelector(".hero");
  lin(document.querySelector(".hero__photo"), "translateY(0px) scale(1.06)", "translateY(90px) scale(1.06)", hero, ["start start", "end start"]);
  // the house: three photographs at three depths, like looking across the courtyard
  lin(document.querySelector(".house__a"), "translateY(40px)", "translateY(-40px)", document.querySelector(".house"));
  lin(document.querySelector(".house__b"), "translateY(70px)", "translateY(-30px)", document.querySelector(".house"));
  lin(document.querySelector(".house__c"), "translateY(110px)", "translateY(-60px)", document.querySelector(".house"));
  // the table: the bread basket rises a little slower than the menu
  lin(document.querySelector(".table__photo img"), "translateY(-24px) scale(1.08)", "translateY(24px) scale(1.08)", document.querySelector(".table"));
  // the house in facts: each line settles in from the right as it reaches the middle of the screen
  document.querySelectorAll("#facts > div").forEach((el) => lin(el, "translateX(36px)", "translateX(0px)", el, ["start end", "center center"]));
  // the rooms: the photograph's frame drifts up against the list as you read down it
  lin(document.querySelector(".rooms__frame"), "translateY(40px)", "translateY(-40px)", document.querySelector(".rooms"));
  // rates: the table slides into its column like a ledger page turned in
  lin(document.getElementById("rate"), "translateX(48px)", "translateX(0px)", document.querySelector(".rates"), ["start end", "center center"]);
  // getting here: the sun climbs over the hill on the map
  lin(document.querySelector(".map__sun"), "translateY(70px)", "translateY(0px)", document.querySelector(".map"), ["start end", "center center"]);
}

/* ---------- breakfast ---------- */
function menu() {
  const ul = document.getElementById("menu");
  if (ul && S.breakfast) ul.innerHTML = S.breakfast.map((b) => `<li><span>${esc(b.item)}</span><i aria-hidden="true"></i><span>${esc(b.note)}</span></li>`).join("");
}

/* ---------- rates ---------- */
function rates() {
  const t = document.getElementById("rate");
  if (!t || !S.seasons) return;
  const m = new Date().getMonth() + 1;
  const now = m >= 7 && m <= 9 ? "high" : (m >= 4 && m <= 6) || m === 10 ? "mid" : "low";
  const head = `<thead><tr><th scope="col"><span class="caps">Room</span></th>${S.seasons.map((s) => `<th scope="col"${s.id === now ? ' class="is-now"' : ""}><span class="caps">${esc(s.when)}${s.id === now ? '<span class="now-tag">Now</span>' : ""}</span><strong>${esc(s.name)}</strong></th>`).join("")}</tr></thead>`;
  const body = `<tbody>${S.rooms.map((r) => `<tr><th scope="row">${esc(r.name)}</th>${(S.rates[r.id] || []).map((p, i) => `<td${S.seasons[i].id === now ? ' class="is-now"' : ""}>${p}</td>`).join("")}</tr>`).join("")}</tbody>`;
  t.innerHTML = head + body;
}

facts();
rooms();
day();
menu();
rates();
hero();
depth();
