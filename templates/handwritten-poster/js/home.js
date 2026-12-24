/*
  home.js: the poster comes alive.
  - Signature (anime.js): every marker and pencil mark is drawn on by hand the first time it
    reaches the screen (stroke drawing, once each): the underline under the title, the circle
    around the ticket button, the arrows, the crossings-out, the map. The title words are slapped
    on first, each with a small overshoot.
  - Motion: sheets, stubs and sticky notes settle in as they arrive; section heads rise once.
  - Scroll (Motion scroll, js/scroll-motion.js): the polaroids lift off as the hero leaves; each set time slides
    into the margin; the margin notes drift down beside the card; the stubs slide up onto the table; the map
    settles flat; the sticky notes are pressed onto the wall; the signature slides under the sign-off.
  - The line-up, the ticket stubs and the sticky notes are built from content.js.
  Reduced motion: every mark is simply there.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, stagger, svg } from "../vendor/anime/anime.esm.min.js";
import { rise, linked } from "./scroll-motion.js";

const S = window.SITE || {};
const M = window.Motion;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const star = '<svg class="mark set__star" viewBox="0 0 40 40" aria-hidden="true"><path class="ink ink--red ink--thin" d="M20 4l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/></svg>';
const strike = '<svg class="mark mark--strike" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path class="ink ink--red ink--thin" d="M2 14c60-10 130-12 196-6"/></svg>';

const lu = document.querySelector("[data-lineup]");
if (lu && S.lineup) {
  lu.innerHTML = S.lineup.map((s) => `
    <div class="set${s.headline ? " set--head" : ""}">
      <span class="set__t">${esc(s.t)}</span>
      <div><p class="set__band">${s.headline ? "<span>" + esc(s.band) + "</span>" : esc(s.band)}</p><p class="set__note">${esc(s.note)}</p></div>
      <span class="set__aside">${esc(s.aside)}</span>
      ${s.headline ? star : ""}
    </div>`).join("");
}

const st = document.querySelector("[data-stubs]");
if (st && S.tickets) {
  st.innerHTML = S.tickets.map((t, i) => `
    <article class="stub${i ? " stub--sup" : ""} taped">
      <div class="stub__head">
        <div><p class="stub__k">Admit one, stub ${String.fromCharCode(65 + i)}</p><h3 class="stub__name">${esc(t.name)}</h3></div>
        <p class="stub__price">${t.was ? `<span class="stub__was">£${t.was}${strike}</span>` : ""}£${t.price}</p>
      </div>
      <ul role="list">${t.perks.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="stub__foot"><span class="stub__serial">LH-${String(14).padStart(2, "0")}-${esc(t.id.slice(0, 3).toUpperCase())}</span><a class="button${i ? "" : " button--quiet"}" href="tickets.html?t=${esc(t.id)}">Choose ${esc(t.name)}</a></div>
    </article>`).join("");
}

const nt = document.querySelector("[data-notes]");
if (nt && S.notes) {
  nt.innerHTML = S.notes.map((n) => `<div class="sticky"><p class="sticky__q">${esc(n.title)}</p><p class="sticky__a">${esc(n.text)}</p><span class="sticky__aside">${esc(n.aside)}</span></div>`).join("");
}

// title words slap on
if (!reduce) {
  animate(".hero__word", { scale: [1.35, 1], opacity: [0, 1], rotate: [(el, i) => (i ? 6 : -6), 0], duration: 520, delay: stagger(180, { start: 120 }), ease: "outBack(2)" });
}

// marks draw on, once, when they reach the screen
const marks = [...document.querySelectorAll(".mark .ink, .map .ink")];
if (!reduce && marks.length) {
  const drawn = new Map();
  marks.forEach((p) => {
    const [d] = svg.createDrawable(p);
    animate(d, { draw: "0 0", duration: 0 }); // hidden until its turn
    drawn.set(p, d);
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const base = en.target.closest(".hero") ? 650 : 120;
      en.target.querySelectorAll(".ink").forEach((p, i) => {
        const len = p.getTotalLength ? p.getTotalLength() : 300;
        animate(drawn.get(p), { draw: ["0 0", "0 1"], duration: 600 + Math.min(900, len * 0.6), delay: base + i * 160, ease: "inOut(2)" });
      });
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  new Set(marks.map((p) => p.ownerSVGElement)).forEach((s) => io.observe(s));
}

// paper things settle in (Motion)
if (M && !reduce) {
  const items = document.querySelectorAll(".sheet, .stub, .sticky, .card, .polaroid");
  items.forEach((el) => { el.style.opacity = "0"; });
  M.inView(items, (el) => {
    M.animate(el, { opacity: [0, 1] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1] }); // opacity only: the paper keeps its tilt
  }, { margin: "0px 0px -8% 0px" });
}

// scroll story (Motion): one behaviour per section, never on a tilted paper itself (an inline transform would
// straighten it) and never on an anime.js ink stroke; their containers or children move instead
const settle = { offset: ["start end", "center center"] };
rise(".head", { y: 20 });
linked(".hero__side", { y: [0, -70] }, { target: ".hero", offset: ["start start", "end start"] });
linked(".set__t", { x: [-28, 0] }, { each: true, ...settle });
linked(".night .margin", { y: [64, 0] }, { target: "#night", ...settle });
linked(".stubs", { y: [56, 0] }, { target: "#tickets", ...settle });
linked(".map svg", { scale: [0.92, 1] }, { target: ".map", ...settle });
linked(".stickies", { y: [48, 0], scale: [0.97, 1] }, { target: "#notes", ...settle });
linked(".mark--sign", { x: [-60, 0] }, { target: ".signoff", offset: ["start end", "end end"] });
