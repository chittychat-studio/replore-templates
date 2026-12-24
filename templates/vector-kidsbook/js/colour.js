/*
  colour.js (Little Lantern Books): the colouring page. Every shape on the sheet has a data-part; tapping one (or
  pressing Enter on it) fills that part with the chosen crayon, with a small pop (Motion). Undo, start again,
  "colours from the book", a count of coloured shapes with a done state, and print. Colours are kept in this
  browser only (localStorage, wrapped in try/catch). The sheet tilts a little as the page scrolls (Motion scroll).
  Original work for the Cardzo template gallery. MIT licence.
*/
import { pip, kite } from "./art.js";
import { crayonSVG } from "./crayon.js";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
const KEY = "lantern-colouring-v1";
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];

const CRAYONS = [
  { name: "Kite red", hex: "#E4513F" }, { name: "Sun yellow", hex: "#FFC845" }, { name: "Sea teal", hex: "#2E8C86" },
  { name: "Sky blue", hex: "#9FD3E8" }, { name: "Night blue", hex: "#2D3561" }, { name: "Leaf green", hex: "#5FAE85" },
  { name: "Mouse grey", hex: "#B9B2C9" }, { name: "Rose pink", hex: "#F4B7B2" }, { name: "Plum", hex: "#8D5A97" },
  { name: "Toast brown", hex: "#C7895B" }, { name: "Grass green", hex: "#8CCB9B" }, { name: "Paper", hex: "#FFF7E8" }
];
const NAMES = { sky: "the sky", sun: "the sun", cloud: "the cloud", "hill-far": "the far hill", "hill-near": "the near hill", wall: "the house wall", roof: "the roof", door: "the door", fur: "Pip's fur", ears: "Pip's ears and cheeks", nose: "Pip's nose", scarf: "Pip's scarf", kite: "the kite", bows: "the kite's bows" };
const BOOK = { sky: "#FFE1B3", sun: "#FFC845", cloud: "#FFF7E8", "hill-far": "#8CCB9B", "hill-near": "#5FAE85", wall: "#FFF7E8", roof: "#E4513F", door: "#2E8C86", fur: "#B9B2C9", ears: "#F4B7B2", nose: "#EE7F7A", scarf: "#E4513F", kite: "#E4513F", bows: "#FFC845" };

const sheet = $("[data-sheet]");
$("[data-pip]", sheet).innerHTML = pip({ arm: true });
$("[data-kite]", sheet).innerHTML = kite();

// name the drawn parts of Pip and the kite by their fill, then blank them for colouring
const byFill = { "var(--fur)": "fur", "#F4B7B2": "ears", "#EE7F7A": "nose", "var(--kite)": "scarf", "#F07A68": "kite", "var(--sun)": "bows", "var(--sky)": "bows", "#E7E1EF": "fur" };
$$("[data-pip] [fill], [data-kite] [fill]", sheet).forEach((el) => {
  const f = el.getAttribute("fill");
  if (f === "none" || f === "var(--line)") return;
  let part = byFill[f];
  if (el.classList.contains("kite__body") || el.classList.contains("kite__hi")) part = "kite";
  if (!part) return;
  el.dataset.part = part;
  el.setAttribute("fill", "#FFFFFF");
  el.removeAttribute("opacity");
});
const parts = [...new Set($$("[data-part]", sheet).map((el) => el.dataset.part))];
// one focusable element per part, so the sheet works from the keyboard
parts.forEach((p) => {
  const el = $(`[data-part="${p}"]`, sheet);
  el.setAttribute("tabindex", "0");
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", `Colour ${NAMES[p] || p}`);
});

let colours = {};
try { colours = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { colours = {}; }
const history = [];
let pick = CRAYONS[0];

const paint = (part, hex, pop) => {
  const els = $$(`[data-part="${part}"]`, sheet);
  els.forEach((el) => el.setAttribute("fill", hex || "#FFFFFF"));
  if (pop && M && !reduce) {
    const g = els[0];
    g.style.transformBox = "fill-box"; g.style.transformOrigin = "center";
    M.animate(els, { opacity: [0.55, 1] }, { duration: 0.25 });
  }
};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(colours)); } catch (e) { /* ignore */ } };
const count = () => {
  const n = parts.filter((p) => colours[p]).length;
  $("[data-count]").textContent = `${n} of ${parts.length} shapes coloured`;
  $("[data-cp-done]").hidden = n < parts.length;
  $("[data-undo]").disabled = !history.length;
};
parts.forEach((p) => paint(p, colours[p]));

const fill = (part) => {
  history.push([part, colours[part] || null]);
  colours[part] = pick.hex;
  paint(part, pick.hex, true);
  save(); count();
};
sheet.addEventListener("click", (e) => { const el = e.target.closest("[data-part]"); if (el) fill(el.dataset.part); });
sheet.addEventListener("keydown", (e) => {
  const el = e.target.closest("[data-part]");
  if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); fill(el.dataset.part); }
});

const box = $("[data-crayons]");
box.innerHTML = CRAYONS.map((c, i) => `<button type="button" class="crayon" role="radio" aria-checked="${i === 0}" tabindex="${i === 0 ? 0 : -1}" aria-label="${c.name}" data-i="${i}">${crayonSVG(c.hex)}</button>`).join("");
const choose = (b) => {
  pick = CRAYONS[Number(b.dataset.i)];
  $$(".crayon", box).forEach((x) => { x.setAttribute("aria-checked", String(x === b)); x.tabIndex = x === b ? 0 : -1; });
  $("[data-picked]").textContent = `Crayon: ${pick.name}`;
};
choose($(".crayon", box));
box.addEventListener("click", (e) => { const b = e.target.closest(".crayon"); if (b) choose(b); });
box.addEventListener("keydown", (e) => {
  const all = $$(".crayon", box), i = all.indexOf(document.activeElement);
  if (i < 0) return;
  const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
  if (!d) return;
  e.preventDefault();
  const n = all[(i + d + all.length) % all.length]; choose(n); n.focus();
});

$("[data-undo]").addEventListener("click", () => {
  const last = history.pop();
  if (!last) return;
  const [part, prev] = last;
  if (prev) colours[part] = prev; else delete colours[part];
  paint(part, prev); save(); count();
});
$("[data-clear]").addEventListener("click", () => {
  parts.forEach((p) => { if (colours[p]) history.push([p, colours[p]]); paint(p, null); });
  colours = {}; save(); count();
});
$("[data-book]").addEventListener("click", () => {
  parts.forEach((p, i) => {
    history.push([p, colours[p] || null]);
    colours[p] = BOOK[p];
    if (M && !reduce) setTimeout(() => paint(p, BOOK[p], true), i * 60); else paint(p, BOOK[p]);
  });
  save(); count();
});
$("[data-print]").addEventListener("click", () => window.print());
count();

if (M && !reduce) {
  M.scroll(M.animate($(".cp__sheet"), { transform: ["rotate(-1.2deg)", "rotate(0.6deg)"] }, { ease: "linear" }), { target: $(".cp"), offset: ["start end", "end start"] });
}
