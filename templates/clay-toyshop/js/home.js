/*
  home.js: the home page.
  - Hero: the clay ring stacker (js/stacker-scene.js, three.js) is imported only when the hero is near; the
    still render shows until the scene is live and stays if WebGL is missing. "Stack it again" replays the drop.
  - Age stairs, bestseller bento and gift finder are built from content.js; tiles squash when pressed (site.js).
  - The letter sign-up checks the address and shows a thank-you (no data is sent in the template).
  - Scroll (Motion inView + scroll, js/scroll-motion.js): the ring stacker turns as the hero leaves (the
    three.js scene reads the scroll progress); section heads rise once; each age label climbs its step;
    the bestsellers tumble upright as they arrive; the gift pick rises to meet its choices; the workbench
    photo levels out; the closing triangle rolls in.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { esc, price, presses, entrances, wireAdds } from "./site.js";
import { rise, linked, sceneProgress } from "./scroll-motion.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;

/* ---------- hero ---------- */
function hero() {
  const stage = document.getElementById("stage");
  if (!stage) return;
  let handle = null;
  const start = () => import("./stacker-scene.js").then(({ mountStacker }) => {
    handle = mountStacker(stage);
    if (handle) sceneProgress((p) => handle.setProgress(p), ".hero");
  }).catch(() => {});
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start(); } }, { rootMargin: "200px" });
  io.observe(stage);
  document.getElementById("restack")?.addEventListener("click", () => handle?.replay());
  if (reduce) document.getElementById("restack")?.setAttribute("hidden", "");
  // the loose clay shapes drift slowly (Motion), never under reduced motion
  if (!reduce && M()) {
    document.querySelectorAll(".deco--ring, .deco--tri").forEach((d, i) => {
      M().animate(d, { transform: [`translateY(0px) rotate(0deg)`, `translateY(${i ? -14 : 12}px) rotate(${i ? 6 : -5}deg)`] }, { duration: 5 + i, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" });
    });
  }
}

/* ---------- age stairs ---------- */
function stairs() {
  const ol = document.getElementById("stairs");
  if (!ol || !S.ages) return;
  ol.innerHTML = S.ages.map((a, i) => `
    <li class="stair stair--${esc(a.tone)}" style="--step:${i}" data-rise="${i}">
      <a class="stair__in" href="shop.html?age=${encodeURIComponent(a.key)}" data-press>
        <span class="stair__age">${esc(a.label)}</span>
        <span class="stair__note">${esc(a.note)}</span>
        <span class="stair__go">Shop ${esc(a.label)}</span>
      </a>
    </li>`).join("");
}

/* ---------- bestsellers ---------- */
function bento() {
  const box = document.getElementById("bento");
  if (!box || !S.products) return;
  const best = S.products.filter((p) => p.best);
  box.innerHTML = best.map((p, i) => `
    <article class="prod tile--${esc(p.tone)}${i === 0 ? " prod--lead" : ""}" data-rise="${i}">
      <img class="prod__img" src="${esc(p.img)}" width="900" height="900" loading="lazy" alt="${esc(p.name)}, a clay render">
      <div class="prod__info">
        <span class="tag">Ages ${esc(p.age.replace("-", " to "))}</span>
        <h3 class="prod__name">${esc(p.name)}</h3>
        ${i === 0 ? `<p class="prod__line">${esc(p.line)}</p>` : ""}
        <div class="prod__buy"><span class="prod__price">${price(p.price)}</span><button class="pill" type="button" data-add="${esc(p.id)}" data-press>Add to basket<span class="sr-only">: ${esc(p.name)}</span></button></div>
      </div>
    </article>`).join("");
  wireAdds(box);
}

/* ---------- gift finder ---------- */
function finder() {
  const ages = document.getElementById("pick-age"), buds = document.getElementById("pick-budget"), out = document.getElementById("finder-result");
  if (!ages || !buds || !out) return;
  let age = "1-3", bud = "mid";
  const pill = (name, val, label, on) => `<label class="opt"><input type="radio" name="${name}" value="${esc(val)}"${on ? " checked" : ""}><span data-press>${esc(label)}</span></label>`;
  ages.innerHTML = S.ages.map((a) => pill("age", a.key, a.label, a.key === age)).join("");
  buds.innerHTML = S.budgets.map((b) => pill("budget", b.key, b.label, b.key === bud)).join("");
  function show(first) {
    const B = S.budgets.find((b) => b.key === bud);
    const hits = S.products.filter((p) => p.age === age && p.price >= B.min && p.price <= B.max);
    const p = hits[0];
    out.innerHTML = p ? `
      <article class="pick tile--${esc(p.tone)}">
        <img src="${esc(p.img)}" width="900" height="900" alt="${esc(p.name)}, a clay render">
        <div class="pick__info">
          <p class="small">Our pick for ages ${esc(p.age.replace("-", " to "))}</p>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.line)}</p>
          <div class="prod__buy"><span class="prod__price">${price(p.price)}</span><button class="pill" type="button" data-add="${esc(p.id)}" data-press>Add to basket</button></div>
          ${hits.length > 1 ? `<p class="small">Also fits: ${hits.slice(1).map((h) => esc(h.name)).join(", ")}</p>` : ""}
        </div>
      </article>` : `
      <div class="pick pick--empty">
        <img src="assets/toys/deco-tri.webp" width="160" height="160" alt="">
        <h3>Nothing in that range yet</h3>
        <p>We keep the shop small. Try the next budget up, or browse everything for this age.</p>
        <a class="button" href="shop.html?age=${encodeURIComponent(age)}">See toys for ${esc(S.ages.find((a) => a.key === age).label)}</a>
      </div>`;
    presses(out);
    if (!first && !reduce && M()) M().animate(out.firstElementChild, { opacity: [0, 1], transform: ["translateY(14px) scale(0.97)", "translateY(0px) scale(1)"] }, { type: "spring", stiffness: 320, damping: 22 });
  }
  document.getElementById("finder").addEventListener("change", (e) => {
    if (e.target.name === "age") age = e.target.value;
    if (e.target.name === "budget") bud = e.target.value;
    show(false);
  });
  wireAdds(out);
  show(true);
}

/* ---------- scroll story: one behaviour per section, never on the [data-rise] tiles, the press targets or
   the drifting hero shapes ---------- */
function scrollStory() {
  rise(".head, .finder .choice, .workshop__copy, .closer__card > div", { children: true, y: 20, stagger: 0.07 });
  linked(".stair__age", { y: [28, 0] }, { each: true, offset: ["start end", "center center"] });
  linked("#bento .prod__img", { rotate: [-8, 0], scale: [0.9, 1] }, { each: true, offset: ["start end", "center center"] });
  linked(".finder__result", { y: [44, 0] }, { target: ".finder", offset: ["start end", "center center"] });
  linked(".workshop__photo img", { rotate: [-2.5, 0] }, { target: ".workshop", offset: ["start end", "center center"] });
  linked(".deco--closer", { x: [70, 0], rotate: [60, 0] }, { target: ".closer", offset: ["start end", "center center"] });
}

/* ---------- sign-up ---------- */
function signup() {
  const f = document.getElementById("signup");
  if (!f) return;
  const msg = document.getElementById("signup-msg"), input = f.querySelector("input");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    input.setAttribute("aria-invalid", String(!ok));
    f.classList.toggle("is-error", !ok);
    msg.textContent = !v ? "Add your email address first." : !ok ? "That address looks incomplete. Check the part after the @." : "Thank you. Your first letter arrives with the next season's toys (sample: nothing was sent).";
    if (ok) { f.classList.add("is-done"); input.value = ""; }
  });
}

hero();
stairs();
bento();
finder();
signup();
presses();
entrances();
scrollStory();
