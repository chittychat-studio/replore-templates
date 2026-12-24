/*
  home.js: the Ochre and Ash home page.
  - Hero: the cut-paper shapes are laid onto the clay field from the edges, the photos settle inside their
    windows, then everything drifts very slightly with scroll (Motion).
  - Shelves, glaze chips and workshop dates are built from content.js.
  - Making (signature): a pinned section where one clay silhouette is thrown from a lump into a tall vase as
    you scroll: wedge, centre, open, pull. The outline is interpolated between four profiles from the scroll
    position (Motion scroll); the wheel head spins (CSS). On phones and under reduced motion each step simply
    shows its finished shape.
  - Scroll (Motion inView + scroll, js/scroll-motion.js): section heads rise once; the two shelves slide
    past each other like walking along the studio wall; the workshop photo turns a little as if on the
    wheel; the letter arrives line by line.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { esc, price, basket, presses, wireAdds } from "./site.js";
import { rise, linked } from "./scroll-motion.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const glazeName = (k) => (S.glazes.find((g) => g.key === k) || {}).name || k;

/* ---------- hero ---------- */
function hero() {
  if (reduce || !M()) return;
  const from = { "cut--from-l": "translateX(-140px)", "cut--from-r": "translateX(140px)", "cut--from-b": "translateY(120px)", "cut--from-t": "translateY(-100px)" };
  document.querySelectorAll(".hero .cut").forEach((c, i) => {
    const k = Object.keys(from).find((x) => c.classList.contains(x));
    M().animate(c, { opacity: [0, 1], transform: [from[k] + " rotate(-4deg)", "translateX(0px) rotate(0deg)"] }, { duration: 1.1, delay: 0.1 + i * 0.09, ease: [0.16, 1, 0.3, 1] });
  });
  document.querySelectorAll(".hero__tl, .hero__br, .cap--tr, .cap--bl, .hero__cta").forEach((el, i) => {
    M().animate(el, { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.8, delay: 0.7 + i * 0.12, ease: [0.16, 1, 0.3, 1] });
  });
  // a little depth on scroll: near shapes move more than far ones
  const hero = document.querySelector(".hero");
  document.querySelectorAll(".hero .cut").forEach((c, i) => {
    const d = (i % 3) * 18 + 10;
    M().scroll(M().animate(c.querySelector("path, image") || c, { transform: ["translateY(0px)", `translateY(${-d}px)`] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
  });
}

/* ---------- shelves ---------- */
const MASK = (n) => `url(#m${n})`;
function shelves() {
  const pieces = S.pieces || [];
  document.querySelectorAll("[data-shelf]").forEach((shelf) => {
    const n = Number(shelf.dataset.shelf);
    shelf.innerHTML = pieces.filter((p) => p.shelf === n).map((p) => {
      const w = Math.round((p.size * p.w) / p.h);
      return `<div class="piece">
        <div class="frame" style="--w:${w}px;--ar:${p.w}/${p.h};--clip:${MASK(p.mask)}"><img src="${esc(p.img)}" width="${p.w}" height="${p.h}" loading="lazy" alt="${esc(p.name)}, ${esc(glazeName(p.glaze))} glaze"></div>
        <div class="piece__cap">
          <span class="piece__name">${esc(p.name)}</span>
          <span class="piece__meta">${esc(glazeName(p.glaze))} glaze, ${p.left ? `${p.left} left` : "sold out"}</span>
          <span class="piece__buy"><span class="piece__price">${price(p.price)}</span>${p.left ? `<button class="add" type="button" data-add="${esc(p.id)}">Add to basket<span class="sr-only">: ${esc(p.name)}</span></button>` : `<button class="add" type="button" disabled>Gone this batch</button>`}</span>
        </div>
      </div>`;
    }).join("");
    wireAdds(shelf);
  });
  if (reduce || !M()) return;
  document.querySelectorAll(".frame").forEach((f, i) => {
    f.style.opacity = "0";
    M().inView(f, () => { M().animate(f, { opacity: [0, 1], transform: ["translateY(40px) rotate(-2deg)", "translateY(0px) rotate(0deg)"] }, { duration: 0.9, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }); }, { amount: 0.3 });
  });
}

/* ---------- making: the throwing sequence ---------- */
// half-profiles (radius, height) from the foot to the rim, same number of points in every stage
const STAGES = [
  [[150, 0], [166, 16], [172, 38], [170, 60], [162, 80], [148, 98], [126, 114], [98, 126], [62, 134], [0, 138]],   // wedge: a lump
  [[118, 0], [122, 22], [118, 52], [110, 84], [98, 114], [84, 142], [68, 166], [52, 184], [34, 196], [0, 202]],    // centre: a cone
  [[118, 0], [124, 20], [125, 50], [124, 82], [123, 112], [122, 142], [121, 168], [120, 186], [120, 196], [0, 196]], // open: a cylinder
  [[82, 0], [104, 28], [122, 78], [126, 128], [114, 180], [88, 228], [60, 270], [48, 304], [60, 330], [0, 330]]      // pull: a vase
];
const CX = 200, BASE = 384;
function profile(t) {
  const seg = Math.min(STAGES.length - 1.0001, Math.max(0, t * (STAGES.length - 1)));
  const i = Math.floor(seg), f = seg - i;
  const ease = f * f * (3 - 2 * f);
  return STAGES[i].map(([r, h], k) => [r + (STAGES[i + 1][k][0] - r) * ease, h + (STAGES[i + 1][k][1] - h) * ease]);
}
function pathFrom(pts) {
  // right side up, flat rim across, left side down; smoothed with midpoints
  const right = pts.slice(0, -1).map(([r, h]) => [CX + r, BASE - h]);
  const rimH = BASE - pts[pts.length - 1][1];
  const rim = pts[pts.length - 2][0];
  const left = right.slice().reverse().map(([x, y]) => [2 * CX - x, y]);
  const all = [...right, [CX + rim * 0.98, rimH], [CX - rim * 0.98, rimH], ...left];
  let d = `M${all[0][0].toFixed(1)} ${all[0][1].toFixed(1)}`;
  for (let k = 1; k < all.length - 1; k++) {
    const [x, y] = all[k], [nx, ny] = all[k + 1];
    d += `Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`;
  }
  const last = all[all.length - 1];
  return d + `L${last[0].toFixed(1)} ${last[1].toFixed(1)}Z`;
}
function making() {
  const v = document.getElementById("vessel");
  const steps = [...document.querySelectorAll("#steps .step")];
  if (!v) return;
  const set = (t) => {
    v.setAttribute("d", pathFrom(profile(t)));
    const on = Math.min(steps.length - 1, Math.floor(t * steps.length + 0.15));
    steps.forEach((s, i) => s.classList.toggle("is-on", i <= on));
  };
  v.closest(".making").setStage = set;   // lets a static capture show a chosen stage
  const pinned = window.matchMedia("(min-width: 960px)").matches;
  if (reduce || !M() || !pinned) {
    set(1);
    if (!reduce && M() && !pinned) {
      // phones: throw it once when the wheel comes into view
      M().inView(".wheel", () => { const t0 = performance.now(); const tick = (now) => { const t = Math.min(1, (now - t0) / 4200); set(t); if (t < 1) requestAnimationFrame(tick); }; set(0); requestAnimationFrame(tick); }, { amount: 0.5 });
    }
    return;
  }
  set(0);
  M().scroll((p) => set(Math.min(1, Math.max(0, (p - 0.08) / 0.8))), { target: document.querySelector(".making__track"), offset: ["start start", "end end"] });
}

/* ---------- glazes ---------- */
function chips() {
  const ul = document.getElementById("chips");
  if (!ul) return;
  ul.innerHTML = S.glazes.map((g, i) => `<li><a class="chip" href="shop.html?glaze=${encodeURIComponent(g.key)}" data-rise="${i}">
    <span class="chip__dot" style="background:var(--g-${esc(g.key)})"></span>
    <span class="chip__name">${esc(g.name)}</span><p>${esc(g.line)}</p></a></li>`).join("");
}

/* ---------- workshops ---------- */
function dates() {
  const ul = document.getElementById("dates");
  if (!ul) return;
  ul.innerHTML = S.workshops.map((w) => `<li class="date">
    <span class="date__when">${esc(w.date)}</span>
    <span class="date__title">${esc(w.title)}</span>
    <span class="date__meta">${esc(w.time)}, ${price(w.price)}, ${w.seats ? `${w.seats} seat${w.seats === 1 ? "" : "s"} left` : "full"}</span>
    <button class="pill" type="button" ${w.seats ? `aria-pressed="false" data-ws="${esc(w.id)}"` : "disabled"}>${w.seats ? "Hold a seat" : "Full"}</button>
  </li>`).join("");
  ul.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ws]");
    if (!b) return;
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? "Held (sample)" : "Hold a seat";
  });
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
    msg.textContent = !v ? "Add your email address first." : !ok ? "That address looks unfinished. Check the part after the @." : "Thank you. You will hear the day batch 15 comes out of the kiln (sample: nothing was sent).";
    if (ok) input.value = "";
  });
}

/* ---------- scroll story: never on the frames or chips (their own inView), the cuts or the vessel ---------- */
function scrollStory() {
  rise(".shelves .head, .glazes .head, .workshops__grid > div, .letter__grid", { children: true, y: 22, stagger: 0.07 });
  if (innerWidth > 800) linked('.shelf[data-shelf="1"]', { x: [32, -32] }, { target: ".shelves" });
  if (innerWidth > 800) linked(".shelf--2", { x: [-32, 32] }, { target: ".shelves" });
  linked(".workshops__photo img", { rotate: [-4, 2] }, { target: ".workshops" });
}

hero();
shelves();
making();
chips();
dates();
signup();
presses();
scrollStory();
