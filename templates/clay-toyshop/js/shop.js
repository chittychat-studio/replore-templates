/*
  shop.js: the shop page. Age filter (also read from ?age= in the link), sort, add to the sample basket.
  New results drop in with a small clay squash (Motion); an empty state shows when nothing matches.
  Scroll (Motion scroll, js/scroll-motion.js): each toy rocks a little on its tile as it passes.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { esc, price, presses, wireAdds } from "./site.js";
import { linked } from "./scroll-motion.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const shelf = document.getElementById("shelf");
const bar = document.getElementById("filter-age");
const sortSel = document.getElementById("sort");
const count = document.getElementById("shop-count");

let age = new URLSearchParams(location.search).get("age") || "all";
if (age !== "all" && !S.ages.some((a) => a.key === age)) age = "all";
const opts = [{ key: "all", label: "All ages" }, ...S.ages];
bar.innerHTML = opts.map((a) => `<label class="opt"><input type="radio" name="age" value="${esc(a.key)}"${a.key === age ? " checked" : ""}><span data-press>${esc(a.label)}</span></label>`).join("");

function render() {
  let list = S.products.filter((p) => age === "all" || p.age === age);
  const s = sortSel.value;
  if (s === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (s === "high") list = [...list].sort((a, b) => b.price - a.price);
  if (s === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  count.textContent = `${list.length} toy${list.length === 1 ? "" : "s"}${age === "all" ? "" : " for ages " + S.ages.find((a) => a.key === age).label}`;
  shelf.innerHTML = list.length ? list.map((p) => `
    <article class="prod tile--${esc(p.tone)}">
      <img class="prod__img" src="${esc(p.img)}" width="900" height="900" loading="lazy" alt="${esc(p.name)}, a clay render">
      <div class="prod__info">
        <span class="tag">Ages ${esc(p.age.replace("-", " to "))}</span>
        <h2 class="prod__name">${esc(p.name)}</h2>
        <p class="prod__line">${esc(p.line)}</p>
        <div class="prod__buy"><span class="prod__price">${price(p.price)}</span><button class="pill" type="button" data-add="${esc(p.id)}" data-press>Add to basket<span class="sr-only">: ${esc(p.name)}</span></button></div>
      </div>
    </article>`).join("") : `
    <div class="shop-empty"><img src="assets/toys/deco-tri.webp" width="600" height="600" alt=""><h2>No toys here yet</h2><p>Nothing matches that age right now.</p><button class="button" type="button" id="show-all">Show all toys</button></div>`;
  presses(shelf);
  linked(".shelf-grid .prod__img", { rotate: [-4, 4] }, { each: true });
  document.getElementById("show-all")?.addEventListener("click", () => { age = "all"; bar.querySelector('input[value="all"]').checked = true; render(); });
  if (!reduce && window.Motion) {
    window.Motion.animate(shelf.children, { opacity: [0, 1], transform: ["translateY(24px) scale(0.96)", "translateY(0px) scale(1)"] }, { type: "spring", stiffness: 300, damping: 22, delay: window.Motion.stagger(0.04) });
  }
}

bar.addEventListener("change", (e) => {
  age = e.target.value;
  const u = new URL(location.href);
  if (age === "all") u.searchParams.delete("age"); else u.searchParams.set("age", age);
  history.replaceState(null, "", u);
  render();
});
sortSel.addEventListener("change", render);
wireAdds(shelf);
render();
