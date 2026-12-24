/*
  art.js: one painted window, built from layers so every work in content.js is made the same way:
  a ground photograph, the frame's shadow on the sand, the frame (white, oak or charcoal; tall, square, wide or
  arched) and, inside it, a sky photograph from somewhere else. The sky sits in its own layer so it can drift
  against the ground when the page scrolls (data-sky).
  Original work for the Cardzo template gallery. MIT licence.
*/
import { esc } from "./site.js";

const pad = (n) => String(n).padStart(2, "0");
export const no = (n, total = 64) => `No. ${pad(n)} of ${total}`;

export function art(w, { eager = false } = {}) {
  const lazy = eager ? "" : ' loading="lazy"';
  return `
    <div class="art art--${esc(w.shape)} art--${esc(w.frame)}">
      <img class="art__ground" src="assets/img/${esc(w.ground)}.webp" alt=""${lazy}>
      <div class="art__win">
        <span class="art__shadow"></span>
        <span class="art__frame"><span class="art__pane"><img class="art__sky" data-sky src="assets/img/${esc(w.skyImg)}.webp" alt=""${lazy}></span></span>
      </div>
    </div>`;
}

export function altText(w) {
  const frame = { white: "white", oak: "oak", charcoal: "charcoal" }[w.frame] || "";
  return `${w.title}: a ${frame} window frame standing on open ground, with a ${w.sky} sky inside it. ${w.note}`;
}
