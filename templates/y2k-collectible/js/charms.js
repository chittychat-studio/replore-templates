/*
  charms.js: the twelve charms as flat chrome drawings (original work, MIT licence). Each is one closed shape
  filled with a banded chrome gradient (silver, a black horizon line and faint lime and orange reflections, the
  same studio the 3D star reflects), a dark rim, a hard white highlight and a jump ring. viewBox 0 0 100 110.
*/
let n = 0;
const SHAPES = {
  star: "M50 12C53 34 60 44 78 50C60 56 53 66 50 92C47 66 40 56 22 50C40 44 47 34 50 12Z",
  heart: "M50 90C30 74 14 60 16 42C17 30 27 22 38 24C44 25 48 29 50 34C53 28 58 24 64 24C76 24 85 33 84 45C82 62 68 74 50 90Z",
  flame: "M50 92C32 92 22 80 22 66C22 52 32 46 34 34C40 42 42 48 46 50C46 36 52 24 62 14C62 30 78 40 78 62C78 80 66 92 50 92Z",
  moon: "M60 16C42 18 28 34 28 54C28 74 44 90 64 90C72 90 78 88 84 84C76 84 68 82 62 78C50 70 44 58 44 46C44 34 50 24 60 16Z M74 30L76 38L84 40L76 42L74 50L72 42L64 40L72 38Z",
  bolt: "M58 12L26 58H46L38 94L76 44H55L66 12Z",
  butterfly: "M50 34C40 18 18 14 14 28C10 42 26 50 40 52C26 56 18 68 26 80C34 90 46 78 50 64C54 78 66 90 74 80C82 68 74 56 60 52C74 50 90 42 86 28C82 14 60 18 50 34Z",
  cherry: "M36 58a16 16 0 1 0 .1 0Z M66 64a14 14 0 1 0 .1 0Z M38 58C40 40 50 24 64 16C60 30 62 46 66 64C62 48 56 36 50 30",
  shell: "M50 18C26 18 14 40 18 62L36 86H64L82 62C86 40 74 18 50 18Z",
  key: "M38 16a18 18 0 1 0 .1 0Z M44 50V92H54V84H62V76H54V68H60V60H54V50",
  ring: "M50 36a26 26 0 1 0 .1 0Z M50 46a16 16 0 1 1-.1 0Z M50 18L54 28L64 30L54 32L50 42L46 32L36 30L46 28Z",
  wing: "M18 70C18 40 40 18 78 16C70 24 66 30 64 36C74 34 80 34 86 36C76 42 68 48 62 54C70 54 76 56 80 60C66 64 52 70 40 82C30 90 18 86 18 70Z",
  drop: "M50 12C62 32 76 48 76 66C76 82 64 92 50 92C36 92 24 82 24 66C24 48 38 32 50 12Z",
};
const EXTRA = {
  shell: "M50 22V84M36 26L42 84M64 26L58 84M24 40L36 84M76 40L64 84",
  butterfly: "M50 34V70",
  key: "",
};

export function charm(shape, { label = "" } = {}) {
  const g = `cg${++n}`, h = `ch${n}`;
  const d = SHAPES[shape] || SHAPES.star;
  return `<svg viewBox="0 0 100 110" class="charm charm--${shape}" role="img" aria-label="${label || shape + " charm"}">
    <defs>
      <linearGradient id="${g}" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="0.22" stop-color="#d7dce3"/><stop offset="0.42" stop-color="#eef6c8"/>
        <stop offset="0.5" stop-color="#2a2d33"/><stop offset="0.56" stop-color="#8d96a2"/><stop offset="0.74" stop-color="#f4f6f8"/>
        <stop offset="0.9" stop-color="#ffc4a3"/><stop offset="1" stop-color="#b9c0c9"/>
      </linearGradient>
      <linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>
    <circle class="charm__ring" cx="50" cy="8" r="5.5"/>
    <path class="charm__body" d="${d}" fill="url(#${g})" fill-rule="evenodd"/>
    ${EXTRA[shape] ? `<path class="charm__detail" d="${EXTRA[shape]}"/>` : ""}
    <path class="charm__shine" d="${d}" fill="url(#${h})" fill-rule="evenodd" transform="translate(50 50) scale(0.72 0.5) translate(-50 -64)"/>
  </svg>`;
}

/* The four-point sparkle used around the page. */
export const SPARKLE = `<svg viewBox="0 0 24 24" class="sparkle" aria-hidden="true"><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z"/></svg>`;

/* The wireframe globe behind the hero star. viewBox 0 0 400 400. */
export function globe() {
  const lat = Array.from({ length: 9 }, (_, i) => { const y = 200 + (i - 4) * 40; const rx = Math.sqrt(Math.max(0, 180 * 180 - (y - 200) ** 2)); return `<ellipse cx="200" cy="${y}" rx="${rx.toFixed(1)}" ry="${(rx * 0.16).toFixed(1)}"/>`; }).join("");
  const lon = Array.from({ length: 8 }, (_, i) => `<ellipse cx="200" cy="200" rx="${(180 * Math.abs(Math.cos((i * Math.PI) / 8))).toFixed(1)}" ry="180"/>`).join("");
  return `<svg viewBox="0 0 400 400" class="globe" aria-hidden="true"><g class="globe__lines"><circle cx="200" cy="200" r="180"/>${lat}<g class="globe__spin">${lon}</g></g></svg>`;
}
