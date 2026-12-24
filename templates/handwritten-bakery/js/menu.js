/*
  menu.js: the full menu. Renders every group from content.js. The "ring what suits me" choices draw a red ring
  round each item that fits (anime.js line drawing) and fade the rest back; with no choice ticked, nothing is
  ringed. Groups rise in as they arrive (Motion inView: 20 px, about 400 ms, items 50 ms apart).
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const words = { vegan: "no animal things", nuts: "has nuts", dairy: "has dairy" };

function render() {
  const box = document.getElementById("menu");
  if (!box || !S.menu) return;
  box.innerHTML = S.menu.map((g) => `
    <section class="mgroup" aria-labelledby="g-${esc(g.group)}">
      <h2 class="lettered" id="g-${esc(g.group)}">${esc(g.group)}</h2>
      <ul role="list">${g.items.map((it) => `
        <li class="mi" data-tags="${esc(it.tags.join(" "))}">
          <span class="mi__n">${esc(it.name)}</span><span class="mi__p">${esc(it.price)}</span>
          <span class="mi__note">${esc(it.note)}</span>
          <span class="mi__tags">${it.tags.map((t) => esc(words[t] || t)).join(", ")}</span>
          <svg class="mi__ring" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true"><path class="draw" pathLength="1" d="M30 14C120 2 330 4 388 22s-10 50-180 54S4 70 10 40 60 8 120 6"/></svg>
        </li>`).join("")}</ul>
    </section>`).join("");
  box.querySelectorAll(".mi__ring .draw").forEach((p) => { p.style.strokeDashoffset = "1"; });
  const M = window.Motion;
  if (M && !reduce) {
    box.querySelectorAll(".mgroup").forEach((g) => {
      const parts = [g.querySelector("h2"), ...g.querySelectorAll(".mi")];
      parts.forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(20px)"; });
      M.inView(g, () => parts.forEach((el, i) => M.animate(el, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] })), { margin: "0px 0px -10% 0px" });
    });
  }
}

function filters() {
  const boxes = [...document.querySelectorAll(".filters input")];
  const count = document.getElementById("menu-count");
  const apply = () => {
    const want = boxes.filter((b) => b.checked).map((b) => b.value);
    const items = [...document.querySelectorAll(".mi")];
    const fits = (tags) => want.every((w) => (w === "vegan" ? tags.includes("vegan") : w === "nonuts" ? !tags.includes("nuts") : w === "nodairy" ? !tags.includes("dairy") : true));
    const ring = [], unring = [];
    let n = 0;
    items.forEach((li) => {
      const tags = li.dataset.tags.split(" ");
      const ok = want.length > 0 && fits(tags);
      const dim = want.length > 0 && !ok;
      if (ok) n++;
      // inline transform/opacity may be set by the entrance; the dim state uses a class on the item's opacity
      li.classList.toggle("is-dim", dim);
      if (dim) li.style.opacity = "";
      const p = li.querySelector(".draw");
      li.classList.toggle("is-ringed", ok);
      (ok ? ring : unring).push(p);
    });
    count.textContent = !want.length ? "" : n ? `${n} things ringed for you.` : "Nothing fits all of those. Ask at the counter, we can sometimes bake to order.";
    if (reduce) { ring.forEach((p) => { p.style.strokeDashoffset = "0"; }); unring.forEach((p) => { p.style.strokeDashoffset = "1"; }); return; }
    unring.forEach((p) => { p.style.strokeDashoffset = "1"; });
    if (ring.length) animate(ring, { strokeDashoffset: [1, 0], duration: 520, delay: stagger(40), ease: "inOutQuad" });
  };
  boxes.forEach((b) => b.addEventListener("change", apply));
}

render();
filters();
