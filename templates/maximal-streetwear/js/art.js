/*
  art.js: the drawn garments and stickers for Loudmouth, as SVG strings (our own art).
  Every piece is flat colour with a 3px ink keyline and a hard ink shadow, and takes a colourway:
    { body, trim, print, pat: "checker" | "stripe" | "dots", patA, patB }
  Original work for Cardzo. MIT licence.
*/
export const INK = "#15121A";
export const C = { chalk: "#F4EFE6", ink: INK, yellow: "#FFD21F", tomato: "#FF5233", lilac: "#B9A4FF", emerald: "#0FA36B" };

export const COLOURWAYS = {
  lilac: { name: "Lilac", body: C.lilac, trim: C.ink, print: C.tomato, pat: "checker", patA: C.ink, patB: C.chalk, ground: C.lilac, blob: C.yellow, words: [C.tomato, C.ink] },
  tomato: { name: "Tomato", body: C.tomato, trim: C.ink, print: C.lilac, pat: "stripe", patA: C.yellow, patB: C.ink, ground: C.yellow, blob: C.lilac, words: [C.ink, C.tomato] },
  yellow: { name: "Yellow", body: C.yellow, trim: C.ink, print: C.ink, pat: "dots", patA: C.emerald, patB: C.yellow, ground: C.tomato, blob: C.chalk, words: [C.yellow, C.ink] },
  ink: { name: "Ink", body: "#2A2530", trim: C.ink, print: C.yellow, pat: "checker", patA: C.lilac, patB: "#2A2530", ground: C.emerald, blob: C.yellow, words: [C.chalk, C.ink] },
};

let uid = typeof window === "undefined" ? 0 : 1000;
function pattern(id, cw) {
  const { pat, patA, patB } = cw;
  if (pat === "stripe") return `<pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="16" height="16" fill="${patB}"/><rect width="8" height="16" fill="${patA}"/></pattern>`;
  if (pat === "dots") return `<pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${patB}"/><circle cx="7" cy="7" r="3.4" fill="${patA}"/></pattern>`;
  return `<pattern id="${id}" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="${patB}"/><rect width="10" height="10" fill="${patA}"/><rect x="10" y="10" width="10" height="10" fill="${patA}"/></pattern>`;
}
const K = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

/* A seven-point star, used as a print and as stickers */
export function starPath(cx, cy, r, n = 7, inner = 0.48) {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const rr = i % 2 ? r * inner : r;
    d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1);
  }
  return d + "Z";
}

export function hoodie(cw, { label = "Static Bloom hoodie" } = {}) {
  const p = "p" + uid++;
  const shape = `
    <path d="M140 122 Q146 40 200 36 Q254 40 260 122 Q200 138 140 122Z"/>
    <path d="M108 124 L68 152 L36 332 L80 346 L104 224Z"/>
    <path d="M292 124 L332 152 L364 332 L320 346 L296 224Z"/>
    <path d="M102 126 Q200 98 298 126 L302 402 Q200 416 98 402Z"/>
    <path d="M98 402 Q200 416 302 402 L302 428 Q200 442 98 428Z"/>`;
  return `<svg viewBox="0 0 400 460" role="img" aria-label="${label}, drawn" xmlns="http://www.w3.org/2000/svg">
  <defs>${pattern(p, cw)}</defs>
  <g transform="translate(9 10)" fill="${INK}">${shape}</g>
  <g ${K}>
    <path d="M140 122 Q146 40 200 36 Q254 40 260 122 Q200 138 140 122Z" fill="${cw.body}"/>
    <path d="M164 120 Q168 70 200 64 Q232 70 236 120 Q200 130 164 120Z" fill="${INK}"/>
    <path d="M108 124 L68 152 L36 332 L80 346 L104 224Z" fill="url(#${p})"/>
    <path d="M292 124 L332 152 L364 332 L320 346 L296 224Z" fill="url(#${p})"/>
    <path d="M36 332 L80 346 L77 366 L33 352Z" fill="${cw.trim}"/>
    <path d="M364 332 L320 346 L323 366 L367 352Z" fill="${cw.trim}"/>
    <path d="M102 126 Q200 98 298 126 L302 402 Q200 416 98 402Z" fill="${cw.body}"/>
    <path d="M98 402 Q200 416 302 402 L302 428 Q200 442 98 428Z" fill="${cw.trim}"/>
    <path d="M136 300 L264 300 L280 372 L120 372Z" fill="${cw.body}"/>
    <path d="M186 128 L182 196 M214 128 L218 196" fill="none"/>
    <path d="${starPath(200, 214, 46)}" fill="${cw.print}"/>
  </g>
  <rect x="176" y="194" width="12" height="16" rx="3" fill="${C.chalk}" ${K}/>
  <rect x="212" y="194" width="12" height="16" rx="3" fill="${C.chalk}" ${K}/>
</svg>`;
}

export function tee(cw) {
  const p = "p" + uid++;
  return `<svg viewBox="0 0 400 400" role="img" aria-label="Tee, drawn" xmlns="http://www.w3.org/2000/svg"><defs>${pattern(p, cw)}</defs>
  <g transform="translate(9 10)" fill="${INK}"><path d="M130 60 L60 100 L30 180 L90 200 L104 160 L104 350 L296 350 L296 160 L310 200 L370 180 L340 100 L270 60 Q200 96 130 60Z"/></g>
  <g ${K}>
    <path d="M130 60 L60 100 L30 180 L90 200 L104 160 L104 350 L296 350 L296 160 L310 200 L370 180 L340 100 L270 60 Q200 96 130 60Z" fill="${cw.body}"/>
    <path d="M60 100 L30 180 L90 200 L104 160Z M340 100 L370 180 L310 200 L296 160Z" fill="url(#${p})"/>
    <path d="M150 64 Q200 98 250 64" fill="none"/>
    <rect x="150" y="150" width="100" height="120" fill="${cw.print}"/>
    <path d="${starPath(200, 210, 34, 5, 0.5)}" fill="${C.chalk}"/>
  </g></svg>`;
}

export function cargo(cw) {
  const p = "p" + uid++;
  return `<svg viewBox="0 0 300 460" role="img" aria-label="Cargo trousers, drawn" xmlns="http://www.w3.org/2000/svg"><defs>${pattern(p, cw)}</defs>
  <g transform="translate(9 10)" fill="${INK}"><path d="M70 30 L230 30 L250 430 L170 430 L150 170 L130 430 L50 430Z"/></g>
  <g ${K}>
    <path d="M70 30 L230 30 L250 430 L170 430 L150 170 L130 430 L50 430Z" fill="${cw.body}"/>
    <rect x="70" y="30" width="160" height="28" fill="${cw.trim}"/>
    <rect x="44" y="210" width="62" height="78" fill="url(#${p})"/>
    <rect x="194" y="210" width="62" height="78" fill="url(#${p})"/>
    <path d="M44 226 L106 226 M194 226 L256 226" fill="none"/>
    <path d="M150 58 L150 170" fill="none"/>
    <rect x="52" y="404" width="78" height="26" fill="${cw.print}"/><rect x="170" y="404" width="80" height="26" fill="${cw.print}"/>
  </g></svg>`;
}

export function cap(cw) {
  const p = "p" + uid++;
  return `<svg viewBox="0 0 400 300" role="img" aria-label="Cap, drawn" xmlns="http://www.w3.org/2000/svg"><defs>${pattern(p, cw)}</defs>
  <g transform="translate(9 10)" fill="${INK}"><path d="M70 190 Q70 70 200 66 Q320 70 324 190Z"/><path d="M60 190 L380 200 Q360 240 250 236 L60 214Z"/></g>
  <g ${K}>
    <path d="M70 190 Q70 70 200 66 Q320 70 324 190Z" fill="${cw.body}"/>
    <path d="M200 66 Q160 120 168 190 M200 66 Q240 120 232 190" fill="none"/>
    <path d="M60 190 L380 200 Q360 240 250 236 L60 214Z" fill="url(#${p})"/>
    <circle cx="200" cy="66" r="9" fill="${cw.trim}"/>
    <path d="${starPath(200, 140, 30)}" fill="${cw.print}"/>
  </g></svg>`;
}

export function tote(cw) {
  const p = "p" + uid++;
  return `<svg viewBox="0 0 320 400" role="img" aria-label="Tote bag, drawn" xmlns="http://www.w3.org/2000/svg"><defs>${pattern(p, cw)}</defs>
  <g transform="translate(9 10)" fill="${INK}"><rect x="40" y="130" width="240" height="250"/></g>
  <g ${K}>
    <path d="M100 132 Q100 30 160 30 Q220 30 220 132" fill="none" stroke-width="14" stroke="${INK}"/>
    <path d="M100 132 Q100 30 160 30 Q220 30 220 132" fill="none" stroke-width="8" stroke="${cw.trim === INK ? C.chalk : cw.trim}"/>
    <rect x="40" y="130" width="240" height="250" fill="url(#${p})"/>
    <rect x="80" y="190" width="160" height="130" fill="${cw.body}"/>
    <text x="160" y="268" text-anchor="middle" font-family="Young Serif, Georgia, serif" font-size="34" fill="${INK}" stroke="none">loud</text>
  </g></svg>`;
}

export function socks(cw) {
  const p = "p" + uid++;
  const sock = (x, rot) => `<g transform="rotate(${rot} ${x + 60} 200)"><path d="M${x} 40 L${x + 80} 40 L${x + 80} 250 Q${x + 80} 330 ${x + 10} 330 L${x - 20} 330 Q${x - 50} 330 ${x - 50} 300 Q${x - 50} 270 ${x} 250Z" fill="${cw.body}" ${K}/><rect x="${x}" y="40" width="80" height="60" fill="url(#${p})" ${K}/><path d="M${x - 50} 300 Q${x - 50} 330 ${x - 20} 330 L${x + 10} 330 Q${x + 40} 330 ${x + 40} 300Z" fill="${cw.print}" ${K}/></g>`;
  return `<svg viewBox="0 0 360 380" role="img" aria-label="Socks, drawn" xmlns="http://www.w3.org/2000/svg"><defs>${pattern(p, cw)}</defs>${sock(110, -6)}${sock(230, 8)}</svg>`;
}

export function sticker(fill, { n = 7, label = "" } = {}) {
  return `<svg viewBox="0 0 120 120" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <path d="${starPath(64, 64, 52, n)}" fill="${INK}"/>
  <path d="${starPath(58, 58, 52, n)}" fill="${fill}" ${K}/>
  ${label ? `<text x="58" y="64" text-anchor="middle" font-family="Young Serif, Georgia, serif" font-size="17" fill="${INK}">${label}</text>` : ""}
</svg>`;
}

export const DRAW = { hoodie, tee, cargo, cap, tote, socks };
