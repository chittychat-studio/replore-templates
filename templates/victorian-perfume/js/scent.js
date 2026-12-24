/*
  scent.js: the Night Rose page. Shares the header, bag, ornaments and reveals with site.js; adds the size picker,
  the wear guide, the formula and the comparison table, and one scroll link per section (Motion scroll()).
*/
import { $, $$, esc, money, addToBag, sizesHTML, watch, drawIn, reduced } from "./site.js";
import { SCENTS, NIGHT_ROSE } from "./content.js";
import { bottle } from "./engraving.js";

const M = window.Motion;
const s = SCENTS.find((x) => x.house);
const sizes = $("[data-sp-sizes]");
sizes.innerHTML = sizesHTML(s, "sp-size");
const ml = () => ($("input:checked", sizes) || {}).value || "50";
sizes.addEventListener("change", () => {
  const p = $("[data-sp-price]");
  p.textContent = money(s.prices[ml()]);
  if (M && !reduced) M.animate(p, { opacity: [0.2, 1], y: [-6, 0] }, { duration: 0.22 });
});
$("[data-sp-add]").addEventListener("click", () => addToBag({ key: `${s.id}-${ml()}`, name: s.name, detail: `Eau de parfum, ${ml()} ml`, price: s.prices[ml()] }));

const b = $("[data-sp-bottle]");
b.innerHTML = bottle(s.kind);
drawIn(b, { duration: 1100, each: 14, start: 300 });

$("[data-wear]").innerHTML = NIGHT_ROSE.wear.map(([k, v]) => `<div data-reveal><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
$("[data-formula]").innerHTML = NIGHT_ROSE.formula.map(([k, v]) => `<div data-reveal><dt>${esc(k)}</dt><span class="dots" aria-hidden="true"></span><dd>${esc(v)}</dd></div>`).join("");
$("[data-compare]").innerHTML = `<caption class="visually-hidden">The three scents compared</caption>
  <thead><tr><th scope="col">Scent</th><th scope="col">Top</th><th scope="col">Heart</th><th scope="col">Base</th><th scope="col">30 ml</th><th scope="col">50 ml</th><th scope="col">100 ml</th></tr></thead>
  <tbody>${SCENTS.map((x) => `<tr${x.house ? ' class="is-this"' : ""}><th scope="row">${esc(x.name)}</th>${x.notes.map((n) => `<td>${esc(n)}</td>`).join("")}${[30, 50, 100].map((m) => `<td><span class="compare__ml">${m} ml</span> ${money(x.prices[m])}</td>`).join("")}</tr>`).join("")}</tbody>`;

watch();

/* Scroll links: the photograph drifts in its frame, the engraved bottle rises past it, the table slides in. */
if (!reduced && M && M.scroll) {
  const img = $("[data-sp-photo]");
  img.style.scale = "1.12";
  M.scroll(M.animate(img, { y: ["-5%", "5%"] }, { ease: "linear" }), { target: $(".sp-photo"), offset: ["start end", "end start"] });
  M.scroll(M.animate(b, { y: [30, -40] }, { ease: "linear" }), { target: $(".sp-photo"), offset: ["start end", "end start"] });
  $$(".sp-section").forEach((sec) => {
    const h = $("h2", sec);
    if (h) M.scroll(M.animate(h, { x: [-24, 0] }, { ease: "linear" }), { target: sec, offset: ["start end", "start 45%"] });
  });
}
