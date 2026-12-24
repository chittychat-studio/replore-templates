/*
  piece.js: one window's page. Reads ?n=<number> and fills the page from content.js works (an unknown number shows
  No. 01). Scroll: the sky inside the window drifts against its ground (Motion scroll), the details rise in.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { S, esc, reduce, ready } from "./site.js";
import { art, altText, no } from "./art.js";

const list = S.works || [];
const want = Number(new URLSearchParams(location.search).get("n"));
const i = Math.max(0, list.findIndex((w) => w.n === want));
const w = list[i];
const prev = list[(i - 1 + list.length) % list.length];
const next = list[(i + 1) % list.length];
const q = (k) => document.querySelector(`[data-p="${k}"]`);
if (w) {
  document.title = `${w.title}, ${no(w.n)}: Elsewhere`;
  const box = document.querySelector("[data-art]");
  box.innerHTML = `<div role="img" aria-label="${esc(altText(w))}">${art(w, { eager: true })}</div>`;
  box.classList.toggle("is-wide", w.shape === "wide");
  q("no").textContent = no(w.n);
  q("title").textContent = w.title;
  q("note").textContent = w.note;
  const frame = { white: "Painted white wood", oak: "Oiled oak", charcoal: "Charcoal-painted wood" }[w.frame];
  const shape = { tall: "Tall sash", square: "Square", wide: "Wide casement", arch: "Arched" }[w.shape];
  const rows = [["Sky", w.sky[0].toUpperCase() + w.sky.slice(1)], ["Frame", frame], ["Shape", shape], ["Edition", `1 of 1, number ${w.n} of ${S.drop?.editions || 64}`], ["File", "6000 by 7500 px, plus a screen size"], ["Price", `${S.drop?.samplePrice} ${S.drop?.currency} (sample)`]];
  q("spec").innerHTML = rows.map(([a, b]) => `<dt class="mono">${esc(a)}</dt><dd>${esc(b)}</dd>`).join("");
  q("nav").innerHTML = `
    <a href="piece.html?n=${prev.n}"><span class="mono muted">Previous, ${esc(no(prev.n))}</span><span class="pc__t">${esc(prev.title)}</span></a>
    <a href="piece.html?n=${next.n}"><span class="mono muted">Next, ${esc(no(next.n))}</span><span class="pc__t">${esc(next.title)}</span></a>`;
  const M = window.Motion;
  if (M && !reduce) {
    const sky = box.querySelector("[data-sky]");
    M.scroll((p) => { sky.style.transform = `translateY(${(-8 + p * 16).toFixed(2)}%) scale(1.22)`; }, { target: box, offset: ["start end", "end start"] });
  }
}
ready();
