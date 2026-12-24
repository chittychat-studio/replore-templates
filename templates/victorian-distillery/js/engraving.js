/*
  engraving.js: every drawing on the site, made in code as line engraving (original work, MIT licence).
  Strokes carry class "ln" so anime.js can draw them in; hatching is clipped to each shape for shade; copper and
  green are flat inks set in CSS.
*/
let uid = 0;
const id = (p) => `${p}${++uid}`;
export function hatch(x0, y0, x1, y1, gap = 5, angle = -35) {
  const t = Math.tan((angle * Math.PI) / 180), w = x1 - x0, h = y1 - y0;
  let d = "";
  for (let s = -Math.abs(t * w) - h; s < h + Math.abs(t * w) + gap; s += gap) d += `M${x0} ${(y0 + s).toFixed(1)}L${x1} ${(y0 + s + t * w).toFixed(1)}`;
  return d;
}
function shade(shape, box, side, gap = 4.5, angle = -35) {
  const c = id("c");
  const [x0, y0, x1, y1] = box;
  return `<clipPath id="${c}"><path d="${shape}"/></clipPath><clipPath id="${c}s"><rect x="${side[0]}" y="${y0}" width="${side[1] - side[0]}" height="${y1 - y0}"/></clipPath>
    <g clip-path="url(#${c})"><path class="ln ln--hatch" clip-path="url(#${c}s)" d="${hatch(x0, y0, x1, y1, gap, angle)}"/></g>`;
}

/* The pot still. section=true shows it cut open: wash, vapour path, the worm's coil, the spirit safe and the three
   receivers. viewBox 0 0 640 580. */
const POT = "M130 470C108 420 118 342 170 312C198 296 242 296 270 312C322 342 332 420 310 470Z";
const WORM = "M450 190H566V440H450Z";
export const VAPOUR_PATH = "M220 360C220 320 220 250 220 205C226 160 280 128 352 140C400 150 440 168 470 196C520 205 548 214 548 222C548 232 470 236 468 246C468 258 548 262 548 272C548 284 470 288 468 298C468 310 548 314 548 324C548 336 470 340 468 350C468 362 548 366 548 376C548 388 470 392 468 402C468 414 520 420 520 440V470";
export function still({ section = false } = {}) {
  const coil = Array.from({ length: 5 }, (_, i) => { const y = 222 + i * 52; return `M470 ${y - 26}C470 ${y - 18} 548 ${y - 14} 548 ${y}C548 ${y + 12} 470 ${y + 16} 468 ${y + 26}`; }).join("");
  const bricks = Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => `M${110 + c * 40 + (r % 2 ? 20 : 0)} ${484 + r * 16}v16`).join("") + `M100 ${484 + r * 16}H340`).join("");
  return `<svg viewBox="0 0 640 580" class="art art--still${section ? " art--section" : ""}" role="img" aria-label="${section ? "Engraving of the copper pot still in section: the wash in the pot, vapour rising through the swan neck, the coiled worm in its tub, the spirit safe and three receivers" : "Engraving of a copper pot still with a swan neck, a worm tub and a spirit safe"}">
  <g class="still__fire">
    <path class="ln" d="M100 474H340V548H100Z"/><path class="ln ln--fine" d="${bricks}"/>
    <path class="ln" d="M180 548V512C180 500 260 500 260 512V548"/>
    <g class="flame"><path class="ln ln--copper" d="M196 546C192 530 204 524 202 512C212 522 214 534 210 546M218 546C212 524 228 518 224 500C238 516 240 532 232 546M240 546C238 532 248 528 246 516C254 528 254 538 250 546"/></g>
  </g>
  <g class="still__pot">
    <path class="ln copper-fill" d="${POT}"/>
    ${shade(POT, [104, 296, 336, 474], [262, 336], 4.2)}
    <path class="ln ln--fine" d="M150 360C190 350 250 350 292 360M136 420C190 410 250 410 306 420"/>
    ${section ? `<clipPath id="potin"><path d="${POT}"/></clipPath><g clip-path="url(#potin)"><path class="wash" d="M100 400C150 394 260 406 340 398V480H100Z"/><g class="bubbles">${Array.from({ length: 9 }, (_, i) => `<circle class="ln ln--fine bubble" cx="${150 + i * 18}" cy="${430 + (i % 3) * 12}" r="${2 + (i % 3)}"/>`).join("")}</g></g>` : ""}
    <path class="ln" d="M200 304C200 270 206 240 210 210H230C234 240 240 270 240 304"/>
    <path class="ln copper-fill" d="M206 214C206 196 234 196 234 214Z"/>
  </g>
  <g class="still__lyne">
    <path class="ln" d="M214 206C218 162 276 124 352 134C404 142 446 162 474 188"/>
    <path class="ln" d="M226 206C232 172 282 142 350 150C398 156 434 172 462 196"/>
  </g>
  <g class="still__worm">
    <path class="ln" d="${WORM}"/>
    ${section ? `<path class="water" d="M452 210H564V438H452Z"/><path class="ln ln--copper coil" d="${coil}"/>` : `<path class="ln ln--fine" d="M450 230H566M450 400H566"/>${shade(WORM, [446, 186, 570, 444], [520, 570], 4.5)}`}
    <path class="ln ln--fine" d="M458 440V452M558 440V452"/>
  </g>
  <g class="still__safe">
    <path class="ln" d="M486 452H556V500H486Z"/><path class="ln ln--fine" d="M492 458H550V494H492Z"/>
    <path class="ln" d="M520 500V516"/>
    ${section ? `<g class="receivers">${["I", "II", "III"].map((n, i) => `<g class="rcv rcv--${i}" data-rcv="${i}"><path class="ln" d="M${452 + i * 50} 532h36v40h-36Z"/><rect class="rcv__fill" x="${453 + i * 50}" y="533" width="34" height="38"/><text class="etch" x="${470 + i * 50}" y="566" text-anchor="middle">${n}</text></g>`).join("")}</g>
      <g class="drip"><circle class="drip__drop" cx="520" cy="520" r="3"/></g>` : ""}
  </g>
  ${section ? `<path class="vapour-path" d="${VAPOUR_PATH}"/><g class="vapour" data-vapour></g>` : `
  <g class="callouts">
    ${[[220, 400, 70, 340, 1], [300, 136, 300, 70, 2], [508, 300, 600, 250, 3], [521, 476, 610, 470, 4]].map(([x, y, tx, ty, n]) => `<path class="ln ln--fine" d="M${x} ${y}L${tx} ${ty}"/><circle class="ln callout" cx="${tx}" cy="${ty}" r="13"/><text class="etch" x="${tx}" y="${ty + 5}" text-anchor="middle">${n}</text>`).join("")}
  </g>`}
  <path class="ln ln--hatch" d="${hatch(80, 548, 600, 560, 3, 0)}"/>
</svg>`;
}

/* Botanical engravings for the cabinet. viewBox 0 0 160 160. */
export function botanical(kind) {
  const P = {
    berry: `<path class="ln" d="M20 140C50 110 80 70 110 30"/><path class="ln ln--fine" d="M40 118l-22-6M56 98l-24-10M70 80l-20-14M84 62l-16-18M96 46l-10-20M54 104l10 18M70 86l16 12M86 66l20 6"/>${[[96, 96], [116, 84], [106, 114], [124, 104], [88, 120]].map(([x, y]) => `<circle class="ln" cx="${x}" cy="${y}" r="11"/><path class="ln ln--fine" d="M${x - 3} ${y - 6}l3 3 3-3"/>`).join("")}`,
    seed: `${[[50, 60], [90, 50], [70, 92], [110, 88], [46, 110], [92, 124], [126, 56]].map(([x, y]) => `<circle class="ln" cx="${x}" cy="${y}" r="14"/><path class="ln ln--fine" d="M${x - 10} ${y}C${x - 4} ${y - 6} ${x + 4} ${y - 6} ${x + 10} ${y}M${x} ${y - 14}v4"/>`).join("")}`,
    root: `<path class="ln" d="M80 12C74 40 86 60 78 84C72 104 60 120 40 146M78 84C90 100 104 116 126 142M80 60C66 72 48 76 24 92M80 50C96 58 116 60 138 74"/><path class="ln ln--fine" d="M60 110l-14 2M98 108l16-4M50 82l-6 12M112 66l6 12M40 146l-8 6M126 142l8 6"/>`,
    peel: `<path class="ln" d="M24 40C50 20 90 22 110 44C128 64 120 92 98 100C78 108 60 96 64 80C68 66 86 64 92 74"/><path class="ln" d="M30 52C54 34 88 36 104 54C118 70 112 88 96 92"/><path class="ln ln--fine" d="M98 100C110 120 128 132 146 138M92 92C102 112 118 126 140 136"/>`,
    bark: `<path class="ln" d="M30 120L118 32C130 20 146 36 134 48L46 136C34 148 18 132 30 120Z"/><path class="ln ln--fine" d="M40 112L120 32M50 118L128 40M38 128C30 124 30 116 36 112M60 108l50-50"/>`,
    flower: `<path class="ln" d="M80 150V70M80 110C66 104 54 106 44 116M80 96C94 90 106 92 116 102"/>${[[80, 40], [62, 50], [98, 50], [70, 30], [92, 28], [80, 58], [60, 34], [100, 36]].map(([x, y]) => `<circle class="ln ln--fine" cx="${x}" cy="${y}" r="7"/>`).join("")}`,
  }[kind] || "";
  return `<svg viewBox="0 0 160 160" class="art art--bot" aria-hidden="true">${P}</svg>`;
}

/* A gin bottle with a Victorian paper label. viewBox 0 0 160 320. */
export function bottle(b) {
  const body = "M40 120C40 104 60 96 64 84V40H96V84C100 96 120 104 120 120V300C120 308 112 312 104 312H56C48 312 40 308 40 300Z";
  return `<svg viewBox="0 0 160 320" class="art art--bottle ink--${b.ink}" role="img" aria-label="Engraving of a bottle of ${b.name}">
    <path class="ln glass" d="${body}"/>${shade(body, [36, 36, 124, 316], [98, 124], 4)}
    <path class="ln ln--fine" d="M64 52H96M62 40H98V30H62Z"/>
    <path class="label" d="M46 156H114V262H46Z"/><path class="label__rule" d="M50 160H110V258H50Z"/>
    <text class="label__n" x="80" y="180" text-anchor="middle">${b.label}</text>
    <text class="label__name" x="80" y="206" text-anchor="middle">${b.name.split(" ")[0].toUpperCase()}</text>
    <text class="label__name label__name--2" x="80" y="224" text-anchor="middle">${b.name.split(" ").slice(1).join(" ").toUpperCase()}</text>
    <text class="label__small" x="80" y="246" text-anchor="middle">${b.abv}% vol  ${b.cl} cl</text>
    <path class="ln ln--hatch" d="${hatch(30, 312, 130, 318, 3, 0)}"/>
  </svg>`;
}

export function corner() { return `<svg viewBox="0 0 60 60" aria-hidden="true"><path class="ln" d="M2 58V2H58"/><path class="ln ln--fine" d="M8 58V8H58M8 26C18 26 26 18 26 8"/><circle class="bead" cx="16" cy="16" r="2"/></svg>`; }
export function rule() { return `<svg viewBox="0 0 400 20" class="rule" aria-hidden="true"><path class="ln ln--fine" d="M6 8H180M6 12H180M220 8H394M220 12H394"/><path class="ln" d="M200 2L210 10 200 18 190 10Z"/><circle class="bead" cx="200" cy="10" r="2"/></svg>`; }

/* A thermometer dial for the run. viewBox 0 0 140 140; the needle turns from 70 to 100 degrees C. */
export function thermo() {
  const ticks = Array.from({ length: 13 }, (_, i) => { const a = (-210 + i * 20) * Math.PI / 180; const r1 = i % 2 ? 50 : 44; return `M${(70 + Math.cos(a) * r1).toFixed(1)} ${(70 + Math.sin(a) * r1).toFixed(1)}L${(70 + Math.cos(a) * 56).toFixed(1)} ${(70 + Math.sin(a) * 56).toFixed(1)}`; }).join("");
  return `<svg viewBox="0 0 140 140" class="thermo" aria-hidden="true"><circle class="ln" cx="70" cy="70" r="64"/><circle class="ln ln--fine" cx="70" cy="70" r="58"/><path class="ln ln--fine" d="${ticks}"/>
    <text class="etch etch--s" x="30" y="112" text-anchor="middle">70</text><text class="etch etch--s" x="110" y="112" text-anchor="middle">100</text><text class="etch etch--s" x="70" y="100" text-anchor="middle">deg C</text>
    <g class="thermo__needle"><path class="ln ln--copper" d="M70 70L70 22"/><circle class="bead" cx="70" cy="70" r="4"/></g></svg>`;
}
