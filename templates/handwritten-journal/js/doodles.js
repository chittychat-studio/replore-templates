/*
  doodles.js: the pen doodles, made in code (original work, MIT licence). Every stroke is a path with
  pathLength 1 and class "pen" so anime.js can draw it in; colours come from CSS.
*/

/* Marker swipe behind a word (peach highlighter). */
export const SWIPE = `<svg class="swipe" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path class="swipe__ink" d="M6 34C60 22 150 26 294 18L296 46C180 50 80 54 4 52Z"/></svg>`;

/* Curved pencil arrow. dir: "dl" (down-left) or "dr" (down-right) or "r" (right). */
export function arrow(dir = "dl") {
  const d = {
    dl: ["M84 6C70 36 44 50 12 48", "M24 38L10 48l14 9"],
    dr: ["M6 6C20 36 46 50 78 48", "M66 38l14 10-14 9"],
    r: ["M4 30C30 10 60 12 86 26", "M74 16l12 10-15 5"],
  }[dir];
  return `<svg class="arrow arrow--${dir}" viewBox="0 0 90 60" aria-hidden="true"><path class="pen pen--pencil" pathLength="1" d="${d[0]}"/><path class="pen pen--pencil" pathLength="1" d="${d[1]}"/></svg>`;
}

/* A fountain-pen nib, point to the bottom left. viewBox 0 0 40 60. */
export const NIB = `<svg class="nib" viewBox="0 0 40 60" aria-hidden="true"><path class="nib__body" d="M6 56L4 30C4 18 12 6 22 2L36 12C34 24 26 34 14 38Z"/><path class="nib__line" d="M6 56L20 22"/><circle class="nib__hole" cx="21" cy="20" r="3"/></svg>`;

/* Mood doodles: a small drawn sign for each mood, no faces. viewBox 0 0 40 40. */
export function mood(id) {
  const p = {
    bright: "M20 10a10 10 0 1 1-.1 0ZM20 2v4M20 34v4M2 20h4M34 20h4M7 7l3 3M30 30l3 3M7 33l3-3M30 10l3-3",
    calm: "M4 22c6-6 10-6 16 0s10 6 16 0M4 30c6-6 10-6 16 0s10 6 16 0",
    flat: "M4 20h32M8 28h24",
    heavy: "M8 18c0-6 6-10 12-8 3-5 12-4 13 3 5 1 6 9 0 11H10c-4-1-5-5-2-6ZM12 30l-2 6M20 30l-2 6M28 30l-2 6",
  }[id] || "";
  return `<svg class="mood mood--${id}" viewBox="0 0 40 40" aria-hidden="true"><path class="pen" pathLength="1" d="${p}"/></svg>`;
}

/* Padlock doodle. viewBox 0 0 80 90. */
export const LOCK = `<svg class="lock" viewBox="0 0 80 90" aria-hidden="true"><path class="pen" pathLength="1" d="M18 40V26C18 12 28 4 40 4s22 8 22 22v14"/><path class="pen" pathLength="1" d="M10 40h60l-2 44H12Z"/><path class="pen" pathLength="1" d="M40 56v12M36 56a4 4 0 1 1 8 0"/></svg>`;

/* Hand-drawn strike across a line of text. */
export const STRIKE = `<svg class="strike" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path class="pen pen--strike" pathLength="1" d="M2 12C80 6 180 14 298 8"/></svg>`;

/* Hand-drawn ring round a choice. */
export const RING = `<svg class="ring" viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true"><path class="pen pen--teal" pathLength="1" d="M22 50C14 22 72 8 122 10s80 22 70 46-72 30-118 26S8 70 34 26"/></svg>`;

/* Small check for plan lists. */
export const CHECK = `<svg class="check" viewBox="0 0 28 24" aria-hidden="true"><path class="pen pen--teal" pathLength="1" d="M3 13c4 3 6 6 8 8 4-8 9-14 15-18"/></svg>`;
