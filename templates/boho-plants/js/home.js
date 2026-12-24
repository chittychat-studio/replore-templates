/*
  home.js: the Fern and Clay home page.
    hero      anime.js sets three potted plants onto the arched shelf one by one (they drop, land with a small
              squash) and their string price tags swing and settle; Motion scroll() then lifts the three arches
              at different speeds as the hero leaves.
    light     the signature: a drawn room with a window. Drag the pot (or pick a zone) away from the window;
              the sunbeam on the floor shortens, the zone lights and the shelf below swaps to plants happy there
              (Motion layout-style fades). Scroll-linked: the beam swings in from the window as the room arrives.
    featured  staggered shelf grid; cards rise in (inView) and each photo drifts inside its arch (scroll).
    pots      the pot redraws to the chosen size and glaze (Motion animates the scale), price updates.
    care      dot scales fill in as the table arrives (inView).
    visit     photograph drifts in its frame; today's hours marked from the visitor's clock.
  Reduced motion: everything in its final state; the pot still moves when dragged (that is the control).
  Original work for the Cardzo template gallery. MIT licence.
*/
import { S, esc, reduce, ready, addToBasket, money } from "./site.js";
import { animate as aAnimate, stagger } from "../vendor/anime/anime.esm.min.js";

const M = window.Motion;
const P = Object.fromEntries((S.plants || []).map((p) => [p.id, p]));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function card(p, i, opts = {}) {
  return `
    <li class="card${p.wide && opts.wide ? " card--wide" : ""}" data-id="${esc(p.id)}" style="--i:${i}">
      <div class="card__arch"><img src="assets/img/${esc(p.img)}.webp" width="900" height="1125" alt="${esc(p.name)} in a terracotta pot" loading="lazy"><span class="card__size label">${esc(p.size)}</span></div>
      <div class="card__body">
        <h3 class="card__name">${esc(p.name)}</h3>
        <p class="card__latin">${esc(p.latin)}</p>
        ${opts.wide && p.wide ? `<p class="card__note muted">${esc(p.note)}</p>` : ""}
        <div class="card__foot"><span class="card__price">${money(p.price)}</span><button class="add" type="button" data-add="${esc(p.id)}" aria-label="Add ${esc(p.name)} to basket">Add</button></div>
      </div>
    </li>`;
}

function wireAdds(root) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const p = P[b.dataset.add];
    if (p) addToBasket({ id: p.id, name: p.name, price: p.price, img: p.img });
  });
}

/* Hero shelf --------------------------------------------------------------------------------- */
function hero() {
  const shelf = document.querySelector("[data-shelf]");
  if (!shelf) return;
  const three = [P.monstera, P.snake, P.aloe];
  shelf.innerHTML = three.map((p, i) => `
    <figure class="nook nook--${i + 1}">
      <div class="nook__arch"><img src="assets/img/${esc(p.img)}.webp" width="900" height="1125" alt="${esc(p.name)} in a terracotta pot" ${i === 0 ? 'fetchpriority="high"' : ""}></div>
      <figcaption class="tag"><span class="tag__string" aria-hidden="true"></span><span class="tag__card"><span class="tag__latin">${esc(p.latin.split(" ")[0])}</span><span class="tag__price">${money(p.price)}</span></span></figcaption>
    </figure>`).join("") + '<p class="shelf__cap label">Thrown on Kiln Lane, potted this morning</p>';
  const nooks = [...shelf.querySelectorAll(".nook__arch img")];
  const tags = [...shelf.querySelectorAll(".tag")];
  if (reduce) return;
  nooks.forEach((n) => { n.style.transform = "translateY(-40%)"; n.style.opacity = "0"; });
  tags.forEach((t) => { t.style.transform = "rotate(0deg)"; t.style.opacity = "0"; });
  aAnimate(nooks, { translateY: ["-40%", "0%"], opacity: [0, 1], duration: 700, delay: stagger(220, { start: 250 }), ease: "outBounce" });
  aAnimate(tags, { opacity: [0, 1], duration: 200, delay: stagger(220, { start: 750 }) });
  tags.forEach((t, i) => aAnimate(t, { rotate: [-26, 16, -9, 5, -2, 0], duration: 1800, delay: 780 + i * 220, ease: "outSine" }));
  if (!M) return;
  const arches = [...shelf.querySelectorAll(".nook")];
  M.scroll((p) => {
    arches.forEach((a, i) => { a.style.transform = `translateY(${(-p * [60, 120, 30][i]).toFixed(1)}px)`; });
  }, { target: document.querySelector(".hero"), offset: ["start start", "end start"] });
}

/* Light finder ------------------------------------------------------------------------------- */
function light() {
  const room = document.querySelector("[data-room]");
  if (!room) return;
  const range = room.querySelector("[data-range]");
  const pot = room.querySelector("[data-pot]");
  const zonesEl = room.querySelector("[data-zones]");
  const note = document.querySelector("[data-zone-note]");
  const picks = document.querySelector("[data-picks]");
  const beams = room.querySelectorAll("[data-beam]");
  const L = S.lights;
  zonesEl.innerHTML = L.map((z, i) => `<button type="button" role="radio" class="zone" data-z="${i}" aria-checked="false"><span class="zone__n label">${String(i + 1).padStart(2, "0")}</span><span class="zone__t">${esc(z.label)}</span></button>`).join("");
  const zoneBtns = [...zonesEl.children];
  let current = -1;
  const render = (zi) => {
    if (zi === current) return;
    current = zi;
    zoneBtns.forEach((b, i) => { b.setAttribute("aria-checked", String(i === zi)); b.tabIndex = i === zi ? 0 : -1; });
    room.dataset.zone = String(zi);
    note.textContent = `${L[zi].label}: ${L[zi].note}`;
    const list = S.plants.filter((p) => p.light.includes(L[zi].id)).slice(0, 4);
    picks.innerHTML = list.map((p, i) => card(p, i)).join("");
    if (M && !reduce) [...picks.children].forEach((c, i) => M.animate(c, { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.32, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }));
  };
  const place = () => {
    const v = Number(range.value);
    pot.style.left = `calc(${(v / 300) * 100}% - ${(v / 300) * 3.2}rem)`;
    render(Math.min(3, Math.floor(v / 75)));
  };
  range.addEventListener("input", place);
  zoneBtns.forEach((b, i) => {
    b.addEventListener("click", () => { range.value = String(i * 75 + 37); place(); });
    b.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
      e.preventDefault();
      const n = clamp(i + (e.key === "ArrowRight" ? 1 : -1), 0, 3);
      range.value = String(n * 75 + 37); place(); zoneBtns[n].focus();
    });
  });
  place();
  wireAdds(picks);
  if (!M || reduce) return;
  beams.forEach((b) => { b.style.transformOrigin = "172px 86px"; b.style.transform = "scaleX(0.1)"; });
  M.scroll((p) => {
    const e = clamp(p * 2.2);
    beams.forEach((b, i) => { b.style.transform = `scaleX(${(0.1 + 0.9 * clamp(e * (i ? 0.9 : 1.15))).toFixed(3)})`; });
  }, { target: room, offset: ["start end", "end center"] });
}

/* Featured grid ------------------------------------------------------------------------------- */
function featured() {
  const grid = document.querySelector("[data-grid]");
  if (!grid) return;
  const list = ["monstera", "fern", "zz", "echeveria", "maidenhair", "snake2", "bunny", "succulent", "basket"].map((id) => P[id]);
  grid.innerHTML = list.map((p, i) => card(p, i, { wide: true })).join("");
  wireAdds(grid);
  if (!M || reduce) return;
  const cards = [...grid.children];
  cards.forEach((c) => { c.style.opacity = "0"; c.style.transform = "translateY(24px)"; });
  M.inView(cards, (el) => { M.animate(el, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.45, delay: (Number(el.style.getPropertyValue("--i")) % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }); }, { margin: "0px 0px -8% 0px" });
  cards.forEach((c) => {
    const img = c.querySelector("img");
    M.scroll((p) => { img.style.transform = `translateY(${(-6 + p * 12).toFixed(2)}%) scale(1.12)`; }, { target: c, offset: ["start end", "end start"] });
  });
}

/* Pots ------------------------------------------------------------------------------------------ */
function pots() {
  const D = S.pots;
  const sizesEl = document.querySelector("[data-sizes]");
  if (!D || !sizesEl) return;
  const glazesEl = document.querySelector("[data-glazes]");
  sizesEl.innerHTML = D.sizes.map((s, i) => `<label class="pill"><input type="radio" name="size" value="${s.id}"${i === 1 ? " checked" : ""}><span>${esc(s.label)} <small>${s.cm} cm</small></span></label>`).join("");
  glazesEl.innerHTML = D.glazes.map((g, i) => `<label class="swatch"><input type="radio" name="glaze" value="${g.id}"${i === 0 ? " checked" : ""}><span style="--c:${g.body};--r:${g.rim}" title="${esc(g.label)}"></span><b>${esc(g.label)}</b></label>`).join("");
  const body = document.querySelector("[data-pot-body]");
  const dip = document.querySelector("[data-pot-dip]");
  const rim = document.querySelector("[data-pot-rim]");
  const gEl = document.querySelector("[data-pot-g]");
  const cm = document.querySelector("[data-pot-cm]");
  const cap = document.querySelector("[data-pot-caption]");
  const price = document.querySelector("[data-pot-price]");
  const svg = document.querySelector("[data-potsvg]");
  // One pot drawn at floor size; smaller sizes are the same drawing scaled from its foot.
  const top = 70, base = 330, wTop = 260, wBot = 190, cx = 200;
  body.setAttribute("d", `M${cx - wTop / 2 + 8} ${top + 30} L${cx + wTop / 2 - 8} ${top + 30} L${cx + wBot / 2} ${base} L${cx - wBot / 2} ${base} Z`);
  dip.setAttribute("d", `M${cx - wTop / 2 + 8} ${top + 30} L${cx + wTop / 2 - 8} ${top + 30} L${cx + wTop / 2 - 22} ${top + 120} C${cx + 60} ${top + 140} ${cx - 60} ${top + 104} ${cx - wTop / 2 + 22} ${top + 128} Z`);
  Object.entries({ x: cx - wTop / 2, y: top, width: wTop, height: 34 }).forEach(([k, v]) => rim.setAttribute(k, v));
  gEl.style.transformOrigin = `${cx}px ${base}px`;
  gEl.style.transformBox = "view-box";
  let shown = null;
  const update = () => {
    const sz = D.sizes.find((s) => s.id === document.querySelector('input[name="size"]:checked').value);
    const gl = D.glazes.find((g) => g.id === document.querySelector('input[name="glaze"]:checked').value);
    const scale = sz.cm / 30;
    rim.setAttribute("fill", gl.rim);
    dip.setAttribute("fill", gl.id === "natural" || gl.id === "soil" ? "transparent" : gl.body);
    body.setAttribute("fill", gl.id === "cream" || gl.id === "olive" ? "#B85C38" : gl.body);
    cm.textContent = `${sz.cm} cm`;
    cm.setAttribute("y", String(base - (base - top) * scale + 4));
    price.textContent = money(sz.price);
    cap.textContent = `${sz.label} pot, ${gl.label.toLowerCase()}, ${sz.cm} cm across`;
    svg.setAttribute("aria-label", `A terracotta pot, ${sz.label.toLowerCase()}, ${gl.label.toLowerCase()} glaze`);
    if (M && !reduce && shown !== null) M.animate(gEl, { transform: [`scale(${shown})`, `scale(${scale})`] }, { duration: 0.42, ease: [0.34, 1.4, 0.64, 1] });
    else gEl.style.transform = `scale(${scale})`;
    shown = scale;
    return { sz, gl };
  };
  document.querySelector(".pots__copy").addEventListener("change", update);
  update();
  document.querySelector("[data-pot-add]").addEventListener("click", () => {
    const { sz, gl } = update();
    addToBasket({ id: `pot-${sz.id}-${gl.id}`, name: `${sz.label} pot, ${gl.label.toLowerCase()}`, price: sz.price, img: "" });
  });
}

/* Care table ------------------------------------------------------------------------------------ */
function care() {
  const t = document.querySelector("[data-care]");
  if (!t) return;
  const dots = (n, what) => `<span class="dots" role="img" aria-label="${what} ${["", "rarely", "sometimes", "often"][n]}">${[1, 2, 3].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;
  const lightText = (p) => p.light.map((id) => S.lights.find((l) => l.id === id).label).join(", ");
  t.innerHTML = `<caption class="sr-only">How much water, light and humidity six plants want</caption>
    <thead><tr><th scope="col">Plant</th><th scope="col">Light</th><th scope="col">Water</th><th scope="col">Humidity</th><th scope="col">Safe with pets</th></tr></thead>
    <tbody>${S.care.map((id) => P[id]).map((p) => `<tr><th scope="row"><span class="care__name">${esc(p.name)}</span><span class="care__latin">${esc(p.latin)}</span></th><td>${esc(lightText(p))}</td><td>${dots(p.water, "Water")}</td><td>${dots(p.humidity, "Humidity")}</td><td>${p.pet ? "Yes" : "No, keep out of reach"}</td></tr>`).join("")}</tbody>`;
  if (!M || reduce) return;
  const on = [...t.querySelectorAll(".dots i.on")];
  on.forEach((d) => { d.style.transform = "scale(0)"; });
  M.inView(t, () => on.forEach((d, i) => M.animate(d, { transform: "scale(1)" }, { duration: 0.28, delay: 0.1 + i * 0.03, ease: [0.34, 1.56, 0.64, 1] })), { margin: "0px 0px -20% 0px" });
}

/* Visit ------------------------------------------------------------------------------------------ */
function visit() {
  const ul = document.querySelector("[data-hours]");
  if (!ul) return;
  const today = new Date().getDay();
  ul.innerHTML = S.visit.hours.map((h) => `<li class="${h.day === today ? "is-today" : ""}${h.hours ? "" : " is-closed"}"${h.day === today ? ' aria-current="date"' : ""}><span>${esc(h.label)}${h.day === today ? " (today)" : ""}</span><span>${h.hours ? esc(h.hours) : "Closed"}</span></li>`).join("");
}

/* Newsletter ------------------------------------------------------------------------------------- */
function news() {
  const form = document.getElementById("news-form");
  if (!form) return;
  const status = form.querySelector(".news__status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { status.textContent = "That email address does not look complete."; form.classList.add("is-bad"); form.email.focus(); return; }
    form.classList.remove("is-bad");
    form.querySelector("button").disabled = true;
    form.querySelector("[data-send]").textContent = "Saving";
    // Replace this timeout with a fetch() to your email service (README, "The letter").
    setTimeout(() => { form.querySelector("[data-send]").textContent = "Signed up"; status.textContent = "Thank you. The next letter goes out at the start of the season."; }, 800);
  });
}

hero();
light();
featured();
pots();
care();
visit();
news();
ready();
