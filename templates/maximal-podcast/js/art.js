/*
  art.js: Tangent's drawn objects (episode covers, host mugs, stickers), as inline SVG with thick ink outlines
  and flat fills. Each thing() fits a 200 x 200 box. Colours are fixed artwork colours.
  Original work for Cardzo. MIT licence.
*/
export const COL = { pink: "#FF4F9A", lime: "#C8F53A", tangerine: "#FF8A1F", sky: "#3EC5FF", cream: "#FFF4E0", ink: "#1C1512" };
const K = COL.ink;
const S = `stroke="${K}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;

const THINGS = {
  eel: (c) => `<path d="M20 120c30-60 50 20 80-30s50 20 80-20" fill="none" ${S} stroke-width="30"/><path d="M20 120c30-60 50 20 80-30s50 20 80-20" fill="none" stroke="${c}" stroke-width="18" stroke-linecap="round"/><circle cx="176" cy="72" r="4" fill="${K}"/>`,
  bread: (c) => `<path d="M30 100c0-40 140-40 140 0v60H30z" fill="${c}" ${S}/><path d="M60 90l14 16M95 84l14 16M130 90l14 16" ${S} fill="none"/>`,
  seven: (c) => `<path d="M40 40h120l-60 130" fill="none" ${S} stroke-width="30"/><path d="M40 40h120l-60 130" fill="none" stroke="${c}" stroke-width="18" stroke-linejoin="round"/>`,
  lighthouse: (c) => `<path d="M80 60h40l12 110H68z" fill="${c}" ${S}/><path d="M74 110h52M70 140h60" ${S}/><rect x="78" y="34" width="44" height="26" fill="${COL.cream}" ${S}/><path d="M72 34l28-18 28 18z" fill="${K}"/><path d="M122 46l60-20M122 48l60 16" ${S} fill="none"/>`,
  pigeon: (c) => `<path d="M40 130c0-50 40-70 80-60l20-20 20 10-14 16c20 20 20 54-6 70H60c-12 0-20-6-20-16z" fill="${c}" ${S}/><circle cx="146" cy="62" r="4" fill="${K}"/><path d="M90 168v14M110 168v14" ${S}/>`,
  jelly: (c) => `<path d="M50 160h100l-10-90c-20-20-60-20-80 0z" fill="${c}" ${S}/><path d="M66 120h68M60 140h80" ${S} fill="none"/><path d="M40 170h120" ${S}/>`,
  spoon: (c) => `<ellipse cx="100" cy="66" rx="30" ry="40" fill="${c}" ${S}/><path d="M100 106v76" ${S} stroke-width="14"/><path d="M100 106v76" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  calendar: (c) => `<rect x="40" y="46" width="120" height="120" fill="${COL.cream}" ${S}/><rect x="40" y="46" width="120" height="32" fill="${c}" ${S}/><text x="100" y="146" text-anchor="middle" font-family="Geologica, sans-serif" font-weight="900" font-size="64" fill="${K}">10</text>`,
  mic: (c) => `<rect x="76" y="30" width="48" height="76" rx="24" fill="${c}" ${S}/><path d="M60 90c0 30 80 30 80 0M100 122v40M74 166h52" fill="none" ${S}/>`,
  bowl: (c) => `<path d="M34 96h132c0 44-30 70-66 70s-66-26-66-70z" fill="${c}" ${S}/><path d="M74 80c-8-14 8-22 0-36M104 80c-8-14 8-22 0-36" fill="none" ${S}/>`
};

export function thing(name, colour) { return (THINGS[name] || THINGS.mic)(colour); }

export function cover(ep) {
  const bg = COL[ep.colour] || COL.pink;
  const fg = ep.colour === "cream" ? COL.pink : ep.colour === "pink" ? COL.lime : ep.colour === "sky" ? COL.tangerine : COL.cream;
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${bg}"/><g transform="translate(20 22) scale(0.8)">${thing(ep.thing, fg)}</g></svg>`;
}

export function mug(colour, label) {
  const c = COL[colour] || COL.pink;
  return `<svg viewBox="0 0 240 240" role="img" aria-label="${label}"><path d="M60 70h110v110c0 18-14 30-30 30H90c-16 0-30-12-30-30z" fill="${c}" ${S}/><path d="M170 96h18c18 0 26 12 26 28s-8 28-26 28h-18" fill="none" ${S} stroke-width="14"/><path d="M170 96h18c18 0 26 12 26 28s-8 28-26 28h-18" fill="none" stroke="${c}" stroke-width="4"/><ellipse cx="115" cy="70" rx="55" ry="10" fill="${K}"/><path d="M95 50c-8-12 8-18 0-32M125 50c-8-12 8-18 0-32" fill="none" stroke="${COL.cream}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="130" r="6" fill="${K}"/><circle cx="134" cy="130" r="6" fill="${K}"/><path d="M98 156c10 10 24 10 34 0" fill="none" ${S}/></svg>`;
}

/* A seven-point star and a scalloped badge, for stickers. */
export function burst(fill, n = 14, r1 = 100, r2 = 74) {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2, r = i % 2 ? r2 : r1;
    d += `${i ? "L" : "M"}${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
  }
  return `<path d="${d}Z" fill="${fill}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
}
export function scallop(fill, n = 16, r = 84, bump = 14) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n, am = (a0 + a1) / 2;
    const p0 = [100 + r * Math.cos(a0), 100 + r * Math.sin(a0)], p1 = [100 + r * Math.cos(a1), 100 + r * Math.sin(a1)];
    const c = [100 + (r + bump * 2) * Math.cos(am), 100 + (r + bump * 2) * Math.sin(am)];
    d += `${i ? "" : `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}`}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
  }
  return `<path d="${d}Z" fill="${fill}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
}
