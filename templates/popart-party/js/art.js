/*
  art.js: Big Dot's drawings as inline SVG: the party balloon, starbursts, comic panel art, the dress-code figure and
  the venue map. Flat fills, thick ink outlines, Ben-Day dots as SVG patterns. Colours are fixed artwork colours.
  Original work for Cardzo. MIT licence.
*/
export const COL = { yellow: "#FFD60A", red: "#FF2E3A", cobalt: "#2B4BFF", pink: "#FF8AC8", ink: "#111014", white: "#FFFFFF", deepred: "#C8101C" };
const K = COL.ink;
let uid = 0;

/* A Ben-Day dot pattern definition. */
export function dots(id, colour, size = 10, r = 2.6) {
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="${colour}"/></pattern>`;
}

/* A starburst path centred in a 200 x 200 box. */
export function burstPath(n = 14, r1 = 98, r2 = 72, jitter = 0) {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const r = (i % 2 ? r2 : r1) - (i % 2 ? 0 : (i * 7) % 3 * jitter);
    d += `${i ? "L" : "M"}${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
  }
  return d + "Z";
}
export function burst(fill, n = 14, r1 = 98, r2 = 72, jitter = 6) {
  return `<path d="${burstPath(n, r1, r2, jitter)}" fill="${fill}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
}

/* The party balloon, 300 x 420. Shading is a patch of ink dots on the lower right, the highlight a flat white
   crescent; the string hangs from the knot. */
export function balloon(colour = COL.red) {
  const id = "bd" + ++uid, cl = "bc" + uid;
  const body = "M150 18C70 18 22 92 22 170c0 84 58 160 128 168 70-8 128-84 128-168C278 92 230 18 150 18Z";
  return `<svg viewBox="0 0 300 560" aria-hidden="true" class="balloon__svg"><defs>${dots(id, K, 11, 2.8)}<clipPath id="${cl}"><path d="${body}"/></clipPath></defs>
  <path class="balloon__string" d="M150 352c-18 40 22 70 0 110s20 60 4 98" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
  <path d="${body}" fill="${colour}"/>
  <g clip-path="url(#${cl})"><circle cx="232" cy="250" r="150" fill="url(#${id})"/></g>
  <path d="${body}" fill="none" stroke="${K}" stroke-width="7"/>
  <path d="M72 120c10-40 40-66 74-72-26 20-44 50-50 92z" fill="${COL.white}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="84" cy="172" r="10" fill="${COL.white}" stroke="${K}" stroke-width="4"/>
  <path d="M134 336h32l-6 18h-20z" fill="${colour}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></svg>`;
}

/* Scraps of a popped balloon, for the 404. */
export function scraps(colour = COL.red) {
  const s = `fill="${colour}" stroke="${K}" stroke-width="5" stroke-linejoin="round"`;
  return `<svg viewBox="0 0 420 260" aria-hidden="true"><path d="M30 150c20-40 70-50 90-20s-10 60-50 56-56-14-40-36z" ${s}/><path d="M180 70c30-30 80-20 90 14s-30 40-60 30-44-26-30-44z" ${s}/><path d="M300 170c24-20 70-12 80 18s-36 36-60 26-34-28-20-44z" ${s}/><path d="M200 180l18 30h-30z" ${s}/><path d="M210 210c-14 20 16 26 2 46" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/></svg>`;
}

/* Drawn comic panels for the night (each fills its panel, 400 x 300, sliced). */
const PANEL = {
  door: (bg) => { const id = "pd" + ++uid; return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${dots(id, "#F2B800", 12, 3.2)}</defs><rect width="400" height="300" fill="${bg}"/><rect width="400" height="300" fill="url(#${id})"/><path d="M130 300V70h140v230" fill="${COL.ink}"/><path d="M130 300V70l86 20v210z" fill="${COL.red}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><circle cx="198" cy="196" r="8" fill="${COL.yellow}" stroke="${K}" stroke-width="4"/><path d="M270 300V70H130" fill="none" stroke="${K}" stroke-width="8"/><path d="M226 100l60-30M232 160l78-6M228 230l64 26" stroke="${COL.white}" stroke-width="10" stroke-linecap="round"/></svg>`; },
  frame: (bg) => { const id = "pf" + ++uid; return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${dots(id, "#D9101F", 12, 3.4)}</defs><rect width="400" height="300" fill="${bg}"/><rect width="400" height="300" fill="url(#${id})"/><rect x="110" y="40" width="180" height="220" fill="${COL.yellow}" stroke="${K}" stroke-width="7"/><rect x="138" y="68" width="124" height="164" fill="${COL.white}" stroke="${K}" stroke-width="5"/><path d="${burstPath(5, 50, 22)}" transform="translate(150 100) scale(0.5)" fill="${COL.cobalt}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/><path d="M110 40l28 28M290 40l-28 28M110 260l28-28M290 260l-28-28" stroke="${K}" stroke-width="5"/></svg>`; },
  moon: (bg) => { const id = "pm" + ++uid; return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${dots(id, "#F2B800", 12, 3.2)}</defs><rect width="400" height="300" fill="${bg}"/><rect width="400" height="300" fill="url(#${id})"/><path d="M250 50a100 100 0 1 0 60 180 84 84 0 1 1-60-180z" fill="${COL.white}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><circle cx="110" cy="80" r="9" fill="${COL.ink}"/><circle cx="330" cy="70" r="6" fill="${COL.ink}"/><circle cx="80" cy="220" r="7" fill="${COL.ink}"/><path d="M40 300c40-30 90-30 130 0" fill="${COL.cobalt}" stroke="${K}" stroke-width="6"/></svg>`; }
};
export function panelArt(name, bgName) { return (PANEL[name] || PANEL.moon)(COL[bgName] || COL.yellow); }

/* The dress-code figure: a flat paper-doll silhouette with no face, outfit filled with the chosen pattern. */
export function figure() {
  return `<svg viewBox="0 0 320 520" role="img" aria-labelledby="fig-t" class="fig__svg"><title id="fig-t">A drawn party guest in the chosen look</title>
  <defs>
    <pattern id="look-dots" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" style="fill:var(--look-bg)"/><circle cx="11" cy="11" r="6" style="fill:var(--look-c)"/></pattern>
    <pattern id="look-stripes" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><rect width="40" height="40" style="fill:var(--look-bg)"/><rect width="20" height="40" style="fill:var(--look-c)"/></pattern>
    <pattern id="look-blocks" width="320" height="520" patternUnits="userSpaceOnUse"><rect width="320" height="520" style="fill:var(--look-c)"/><rect x="0" y="0" width="160" height="300" fill="${COL.yellow}"/><rect x="160" y="300" width="160" height="220" fill="${COL.cobalt}"/><rect x="0" y="300" width="160" height="220" fill="${COL.white}"/></pattern>
  </defs>
  <path d="M118 236l-58 120 26 12 58-104M202 236l58 120-26 12-58-104" fill="${COL.white}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M134 400l-10 96h30l10-96M186 400l10 96h-30l-10-96" fill="${COL.white}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M112 496h46v18h-52zM162 496h46l6 18h-52z" fill="${COL.ink}"/>
  <path d="M136 168h48v34h-48z" fill="${COL.white}" stroke="${K}" stroke-width="6"/>
  <path class="fig__outfit" d="M116 196h88l30 46-22 14 4 166H104l4-166-22-14z" fill="url(#look-dots)" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <circle cx="160" cy="112" r="62" fill="${COL.white}" stroke="${K}" stroke-width="7"/>
  <path d="M98 108c0-48 30-70 62-70s62 22 62 70c-14-26-40-38-62-38s-48 12-62 38z" fill="${COL.ink}"/>
  <circle cx="160" cy="40" r="20" style="fill:var(--look-c)" stroke="${K}" stroke-width="6"/>
  </svg>`;
}

/* The venue floor plan for night.html, 900 x 560. Each room is a button-like group with data-room. */
export function venueMap(rooms) {
  const R = {
    hall: { x: 40, y: 40, w: 470, h: 300, c: COL.red },
    booth: { x: 530, y: 40, w: 160, h: 140, c: COL.pink },
    bar: { x: 710, y: 40, w: 150, h: 300, c: COL.yellow },
    dots: { x: 530, y: 200, w: 160, h: 140, c: COL.white },
    yard: { x: 40, y: 360, w: 620, h: 160, c: COL.cobalt },
    cloak: { x: 680, y: 360, w: 180, h: 160, c: COL.white }
  };
  const id = "vm" + ++uid;
  let s = `<svg viewBox="0 0 900 560" class="vmap__svg" role="group" aria-label="Floor plan of the venue"><defs>${dots(id, K, 12, 2.4)}</defs><rect x="20" y="20" width="860" height="520" fill="${COL.white}" stroke="${K}" stroke-width="6"/>`;
  rooms.forEach((r) => {
    const g = R[r.id];
    if (!g) return;
    const dark = g.c === COL.cobalt || g.c === COL.red;
    s += `<g class="vmap__room" data-room="${r.id}" tabindex="0" role="button" aria-pressed="false" aria-label="${r.name}"><rect class="vmap__fill" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" fill="${g.c}" stroke="${K}" stroke-width="5"/><rect class="vmap__dots" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" fill="url(#${id})"/>${(g.w < 200 ? r.name.split(" ") : [r.name]).map((w, i) => `<text x="${g.x + 16}" y="${g.y + 38 + i * 26}" class="vmap__t" fill="${dark ? COL.white : COL.ink}">${w}</text>`).join("")}</g>`;
  });
  s += `<path d="M380 540v-20h80v20" fill="${COL.yellow}" stroke="${K}" stroke-width="5"/><text x="420" y="556" text-anchor="middle" class="vmap__door">Way in</text></svg>`;
  return s;
}
