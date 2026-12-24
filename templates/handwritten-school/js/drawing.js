/*
  drawing.js: every drawing on the site, made in code (original work, MIT licence). Children's crayon drawings use
  class "cr" (thick, waxy, filtered through #crayon); the teacher's felt-tip marks use class "ft". Each stroke is a
  path so anime.js can draw it in. Colours come from CSS custom properties.
*/

/* The hero: a child's crayon drawing of the school. viewBox 0 0 640 520. */
/* A crayon scribble: a zigzag back and forth across a box, clipped to a shape by the caller. */
function scribble(x0, y0, x1, y1, gap = 9, tilt = 10) {
  let d = `M${x0} ${y0}`, y = y0, left = true;
  while (y < y1) { y += gap; d += `L${left ? x1 : x0} ${y - (left ? tilt : 0)}`; left = !left; }
  return d;
}

export function schoolDrawing() {
  return `<svg viewBox="0 0 640 520" class="kid" role="img" aria-labelledby="kid-t">
  <title id="kid-t">A child's crayon drawing of Wren Lane School: a red brick school with a bell tower, a big tree, the sun, a path and flowers</title>
  <defs>
    <clipPath id="kid-wall"><path d="M170 410V250L300 170 430 250V410Z"/></clipPath>
    <clipPath id="kid-roof"><path d="M150 258L300 160 450 258 430 250 300 170 170 250Z"/></clipPath>
    <clipPath id="kid-tower"><path d="M276 172V112H324V172Z"/></clipPath>
    <clipPath id="kid-door"><path d="M276 410V340c0-16 10-26 24-26s24 10 24 26V410Z"/></clipPath>
    <clipPath id="kid-grass"><path d="M0 418C120 402 260 410 360 404S560 396 640 408V440H0Z"/></clipPath>
  </defs>
  <g filter="url(#crayon)">
    <path class="cr cr--scrib cr--brick" clip-path="url(#kid-wall)" d="${scribble(170, 176, 430, 412, 10, 14)}"/>
    <path class="cr cr--scrib cr--ink" clip-path="url(#kid-tower)" d="${scribble(276, 110, 324, 174, 8, 6)}"/>
    <path class="cr cr--scrib cr--blue" clip-path="url(#kid-door)" d="${scribble(276, 312, 324, 412, 8, 6)}"/>
    <path class="cr cr--scrib cr--grass" clip-path="url(#kid-grass)" d="${scribble(0, 398, 640, 444, 7, 4)}"/>
    <g class="kid__sun">
      <path class="cr cr--sun cr--fill" d="M548 96a38 38 0 1 1-1-0.5Z"/>
      <path class="cr cr--sun" d="M548 30v-18M548 180v-18M482 96h-18M632 96h-18M502 50l-12-12M606 154l-12-12M502 142l-12 12M606 38l-12 12"/>
    </g>
    <path class="cr cr--sky" d="M60 70c20-14 50-14 64 0 16-12 44-8 50 8 18 2 22 22 8 30H64c-22-4-24-30-4-38Z"/>
    <path class="cr cr--grass" d="M10 420C120 404 260 412 360 406S560 398 630 410"/>
    <path class="cr cr--grass" d="M30 432l6-14 6 14M90 428l6-16 6 16M500 424l6-14 6 14M580 426l6-16 6 16"/>
    <path class="cr cr--brick" d="M170 410V250L300 170 430 250V410Z"/>
    <path class="cr cr--brick cr--thin" d="M186 280h40M250 300h44M320 286h40M200 350h36M372 340h40M300 380h40"/>
    <path class="cr cr--ink" d="M150 258L300 160 450 258"/>
    <path class="cr cr--ink" d="M276 172V112H324V172"/>
    <path class="cr cr--ink" d="M266 112L300 78 334 112Z"/>
    <path class="cr cr--sun" d="M300 128c-8 0-12 6-12 14h24c0-8-4-14-12-14Z"/>
    <path class="cr cr--ink cr--thin" d="M300 78V60M292 64h16"/>
    <path class="cr cr--blue" d="M276 410V340c0-16 10-26 24-26s24 10 24 26V410"/>
    <path class="cr cr--sun cr--thin" d="M312 372h2"/>
    <path class="cr cr--blue" d="M196 296h48v44h-48ZM220 296v44M196 318h48"/>
    <path class="cr cr--blue" d="M356 296h48v44h-48ZM380 296v44M356 318h48"/>
    <path class="cr cr--ink" d="M300 410C300 440 288 470 268 510M300 410C306 440 330 470 360 510"/>
    <path class="cr cr--trunk" d="M500 412V290M520 412V290M510 330l-30-30M510 312l28-26"/>
    <path class="cr cr--leaf cr--fill" d="M510 300c-56 0-80-30-70-66 6-26 30-34 44-30 4-30 44-40 62-18 30-6 52 22 42 48 20 22 6 66-38 66Z"/>
    <path class="cr cr--tomato cr--fill" d="M472 250a7 7 0 1 1-.1 0ZM540 236a7 7 0 1 1-.1 0ZM520 276a7 7 0 1 1-.1 0Z"/>
    <path class="cr cr--tomato" d="M90 410v-40M90 370c-12-6-12-20 0-22 12 2 12 16 0 22ZM130 412v-34M130 378c-10-6-10-18 0-20 10 2 10 14 0 20Z"/>
    <path class="cr cr--leaf cr--thin" d="M90 396c-10-4-14-10-14-16M130 398c10-4 14-10 14-16"/>
  </g>
  <text class="kid__label" x="96" y="478" text-anchor="middle">my scool</text>
</svg>`;
}

/* A paper aeroplane. viewBox 0 0 60 40, nose to the right. */
export function plane() {
  return `<svg viewBox="0 0 60 40" class="plane" aria-hidden="true"><g filter="url(#wobble)">
    <path class="ft ft--fill" d="M2 20L58 4 22 24Z"/><path class="ft ft--fill2" d="M22 24L58 4 30 36Z"/><path class="ft" d="M2 20L58 4 30 36 22 24Z"/><path class="ft" d="M22 24l8 12"/></g></svg>`;
}

/* A coat on a peg. viewBox 0 0 120 190. */
export function coat() {
  return `<svg viewBox="0 0 120 190" class="coat" aria-hidden="true"><g filter="url(#wobble)">
    <path class="peg" d="M54 6h12v16H54Z"/><circle class="peg" cx="60" cy="26" r="9"/>
    <path class="coat__body" d="M60 30C48 30 40 38 30 44L10 64 18 128 30 122 32 178H88L90 122 102 128 110 64 90 44C80 38 72 30 60 30Z"/>
    <path class="coat__line" d="M60 40V178M50 34L60 56 70 34M40 120h12M68 120h12"/>
    <circle class="coat__btn" cx="60" cy="86" r="3"/><circle class="coat__btn" cx="60" cy="110" r="3"/><circle class="coat__btn" cx="60" cy="134" r="3"/></g></svg>`;
}

/* Felt-tip ring round a word (stretched to the word). */
export const RING = `<svg class="ring" viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true"><path class="ft ft--blue draw" pathLength="1" d="M22 50C14 22 72 8 122 10s80 22 70 46-72 30-118 26S8 70 34 26"/></svg>`;
/* Ruler line under a title. */
export const RULER = `<svg class="ruler" viewBox="0 0 400 14" preserveAspectRatio="none" aria-hidden="true"><path class="ft draw" pathLength="1" d="M2 8C120 5 280 10 398 6"/></svg>`;
/* A small curved arrow for margin notes, pointing down-left. */
export const ARROW = `<svg class="arrow" viewBox="0 0 90 60" aria-hidden="true"><path class="ft ft--blue draw" pathLength="1" d="M86 6C70 40 40 52 10 46"/><path class="ft ft--blue draw" pathLength="1" d="M22 36L8 46l14 8"/></svg>`;
/* Tick for checklists. */
export const TICK = `<svg class="tick" viewBox="0 0 28 24" aria-hidden="true"><path class="ft ft--green draw" pathLength="1" d="M3 13c4 3 6 6 8 8 4-8 9-14 15-18"/></svg>`;
