/*
  shop.js: the batch page. Filter by glaze (also from ?glaze= in the link from the glaze chips) and by
  type, add to the sample basket, and an empty state when nothing matches. Pieces settle in (Motion).
  Scroll (Motion scroll, js/scroll-motion.js): each piece turns a little on its shelf as it passes.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { esc, price, presses, wireAdds } from "./site.js";
import { linked } from "./scroll-motion.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const grid = document.getElementById("grid"), count = document.getElementById("count");
const types = [...new Set(S.pieces.map((p) => p.type))];
let glaze = new URLSearchParams(location.search).get("glaze") || "all";
if (glaze !== "all" && !S.glazes.some((g) => g.key === glaze)) glaze = "all";
let type = "all";

const opt = (name, val, label, on, dot) => `<label class="opt"><input type="radio" name="${name}" value="${esc(val)}"${on ? " checked" : ""}><span>${dot ? `<i style="background:var(--g-${esc(val)})"></i>` : ""}${esc(label)}</span></label>`;
document.getElementById("f-glaze").innerHTML = opt("glaze", "all", "All", glaze === "all") + S.glazes.map((g) => opt("glaze", g.key, g.name, glaze === g.key, true)).join("");
document.getElementById("f-type").innerHTML = opt("type", "all", "All", true) + types.map((t) => opt("type", t, t, false)).join("");

function render() {
  const list = S.pieces.filter((p) => (glaze === "all" || p.glaze === glaze) && (type === "all" || p.type === type));
  const gName = glaze === "all" ? "" : ` in ${S.glazes.find((g) => g.key === glaze).name}`;
  count.textContent = `${list.length} piece${list.length === 1 ? "" : "s"}${gName}`;
  grid.innerHTML = list.length ? list.map((p, i) => `
    <article class="card">
      <img src="${esc(p.img)}" width="${p.w}" height="${p.h}" loading="${i < 3 ? "eager" : "lazy"}" alt="${esc(p.name)}" style="clip-path:url(#m${p.mask})">
      <h2 class="piece__name">${esc(p.name)}</h2>
      <p class="piece__meta">${esc(S.glazes.find((g) => g.key === p.glaze).name)} glaze, ${p.left ? `${p.left} left` : "sold out"}</p>
      <div class="piece__buy"><span class="piece__price">${price(p.price)}</span>${p.left ? `<button class="add" type="button" data-add="${esc(p.id)}">Add to basket<span class="sr-only">: ${esc(p.name)}</span></button>` : `<button class="add" type="button" disabled>Gone this batch</button>`}</div>
    </article>`).join("") : `
    <div class="empty"><h2>Nothing in that glaze yet</h2><p class="cap">It comes out of the next firing. Leave your email on the home page to hear first.</p><button class="button" type="button" id="all">Show every piece</button></div>`;
  document.getElementById("all")?.addEventListener("click", () => { glaze = "all"; type = "all"; document.querySelectorAll('#filters input[value="all"]').forEach((i) => (i.checked = true)); sync(); render(); });
  presses(grid);
  linked(".card img", { rotate: [-2.5, 2.5] }, { each: true });
  if (!reduce && window.Motion && list.length) window.Motion.animate(grid.children, { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] }, { duration: 0.5, delay: window.Motion.stagger(0.05), ease: [0.16, 1, 0.3, 1] });
}
function sync() {
  const u = new URL(location.href);
  if (glaze === "all") u.searchParams.delete("glaze"); else u.searchParams.set("glaze", glaze);
  history.replaceState(null, "", u);
}
document.getElementById("filters").addEventListener("change", (e) => {
  if (e.target.name === "glaze") glaze = e.target.value;
  if (e.target.name === "type") type = e.target.value;
  sync();
  render();
});
wireAdds(grid);
render();
