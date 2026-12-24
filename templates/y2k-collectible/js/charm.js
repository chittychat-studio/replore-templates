/*
  charm.js: one charm up close. Chips choose the charm (the address hash follows, so the twelve on the home page
  link straight here); the big chrome drawing swaps with a spring and a half turn (Motion); a 250-cell grid shows
  which numbers are spoken for (sample) and looks one up. As you scroll, the charm tilts and the globe turns.
*/
import { M, reduced, EASE, $, $$, esc, watch } from "./site.js";
import { DROP, CHARMS } from "./content.js";
import { charm } from "./charms.js";

const chips = $("[data-chips]"), big = $("[data-big-charm]");
chips.innerHTML = CHARMS.map((c) => `<button class="chip" type="button" aria-pressed="false" data-id="${c.id}">${esc(c.name)}</button>`).join("");
// sample: which numbers are spoken for, seeded per charm so it never changes between visits
const taken = (id) => { let s = [...id].reduce((a, ch) => a + ch.charCodeAt(0), 7); const set = new Set(); for (let i = 1; i <= DROP.edition; i++) { s = (s * 16807) % 2147483647; if (s / 2147483647 < 0.38) set.add(i); } return set; };
let current = null, takenSet = new Set();
const grid = $("[data-numgrid]");
const drawGrid = (mine) => { grid.innerHTML = Array.from({ length: DROP.edition }, (_, i) => `<span class="${takenSet.has(i + 1) ? "is-taken" : ""}${i + 1 === mine ? " is-mine" : ""}"></span>`).join(""); };
const look = () => {
  const n = Math.max(1, Math.min(DROP.edition, Number($("[data-num]").value) || 1));
  drawGrid(n);
  $("[data-num-msg]").textContent = `${current.name} ${String(n).padStart(3, "0")} / ${DROP.edition}: ${takenSet.has(n) ? "spoken for (sample)" : "still free in the draw (sample)"}`;
};
const show = (id, anim) => {
  const c = CHARMS.find((x) => x.id === id) || CHARMS[0];
  current = c; takenSet = taken(c.id);
  $$(".chip", chips).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === c.id)));
  big.innerHTML = charm(c.shape, { label: c.name + " charm" });
  $("[data-ch-name]").textContent = c.name;
  $("[data-ch-line]").textContent = c.line;
  $("[data-ch-no]").textContent = `No. ${c.no}`;
  $("[data-ch-price]").textContent = DROP.currency + DROP.price;
  document.title = `${c.name}: Starcharm`;
  if (location.hash !== "#" + c.id) history.replaceState(null, "", "#" + c.id);
  look();
  if (anim && M && !reduced) M.animate($(".charm", big), { scale: [0.6, 1], rotate: [-180, 0], opacity: [0, 1] }, { type: "spring", stiffness: 180, damping: 14 });
};
chips.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) show(b.dataset.id, true); });
$("[data-num]").addEventListener("input", look);
show(location.hash.slice(1), false);

const rise = $$("[data-rise]");
if (reduced || !M) rise.forEach((el) => (el.style.opacity = 1));
else rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.4, delay: 0.05 + i * 0.07, ease: EASE }));
if (M && M.scroll && !reduced) {
  M.scroll(M.animate(big, { rotate: [0, 12], y: [0, 30] }, { ease: "linear" }), { target: $(".chero"), offset: ["start start", "end start"] });
  M.scroll(M.animate($(".chero .poster__globe"), { scale: [1, 1.15] }, { ease: "linear" }), { target: $(".chero"), offset: ["start start", "end start"] });
}
watch();
