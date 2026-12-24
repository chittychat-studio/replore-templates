/*
  beads.js: Signal Candy's drawn art as SVG strings: the phone in its jelly case, the charm strap, every bead
  and the small product drawings. All original vector art; colours come from js/content.js.
  The shared gloss gradients live once in the hidden <svg> at the top of each page (#gloss, #gloss-soft).
*/
const NAVY = "#0B2340";

/** Height each bead takes on the strap, in strap units. */
export const BEAD_H = { round: 20, pearl: 23, star: 30, heart: 27, flower: 29, drop: 31, cube: 25 };

/** One bead centred on 0,0. */
export function bead(b) {
  const c = b.color, s = `stroke="${NAVY}" stroke-width="1.6" stroke-linejoin="round"`;
  const shine = (rx, ry, x = -3, y = -4) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#gloss)"/>`;
  switch (b.shape) {
    case "pearl": return `<circle r="11" fill="${c}" ${s}/><circle r="11" fill="url(#gloss-soft)"/>${shine(5, 3.5)}`;
    case "round": return `<circle r="9.5" fill="${c}" ${s}/>${shine(4.5, 3)}`;
    case "star": return `<path d="M0-15C2-5 5-2 15 0 5 2 2 5 0 15-2 5-5 2-15 0-5-2-2-5 0-15Z" fill="${c}" ${s}/>${shine(3.5, 2.5, -2, -5)}`;
    case "heart": return `<path d="M0 12C-14 3-15-6-9-10c4-2.6 7-1 9 2 2-3 5-4.6 9-2 6 4 5 13-9 22Z" fill="${c}" ${s}/>${shine(4, 2.6, -5, -5)}`;
    case "flower": return `${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="6" ry="7.5" transform="rotate(${a})" fill="${c}" ${s}/>`).join("")}<circle r="5" fill="#FFD23F" ${s}/>${shine(3, 2, -5, -8)}`;
    case "drop": return `<path d="M0-15C5-7 11-1 11 5a11 11 0 0 1-22 0c0-6 6-12 11-20Z" fill="${c}" fill-opacity=".85" ${s}/>${shine(3, 5, -4, 2)}`;
    case "cube": return `<rect x="-11.5" y="-11.5" width="23" height="23" rx="5" fill="${c}" ${s}/>${shine(6, 2.5, -2, -7)}<text y="5.5" text-anchor="middle" font-family="Rubik, sans-serif" font-weight="800" font-size="15" fill="#fff">${b.letter}</text>`;
    default: return `<circle r="9" fill="${c}" ${s}/>`;
  }
}

/** The strap: a cord with beads stacked from the anchor (0,0) downward. Returns { svg, length }. */
export function strap(beads) {
  let y = 22, out = "";
  for (const b of beads) {
    const h = BEAD_H[b.shape] || 22;
    out += `<g class="bead" transform="translate(0 ${y + h / 2})">${bead(b)}</g>`;
    y += h + 2;
  }
  const len = Math.max(y + 10, 40);
  const cord = `<path d="M0 0V${len}" stroke="${NAVY}" stroke-width="2.2"/><circle cy="${len}" r="3.2" fill="${NAVY}"/>`;
  const ring = `<circle r="7" fill="none" stroke="#C9D3DE" stroke-width="3.5"/><circle r="7" fill="none" stroke="${NAVY}" stroke-width="1.2"/>`;
  return { svg: ring + cord + out, length: len };
}

/** The phone seen from the back, in a translucent jelly case. Anchor for the strap: (64, 586). */
export function phoneBack(tone) {
  return `
  <g class="phone">
    <rect x="40" y="20" width="280" height="580" rx="46" fill="#E9EEF5" stroke="${NAVY}" stroke-width="2"/>
    <rect x="58" y="40" width="112" height="112" rx="30" fill="#CBD5E1" stroke="${NAVY}" stroke-width="2"/>
    <circle cx="90" cy="72" r="20" fill="${NAVY}"/><circle cx="90" cy="72" r="10" fill="#2F6BFF"/><circle cx="85" cy="67" r="4" fill="#fff" opacity=".8"/>
    <circle cx="138" cy="120" r="20" fill="${NAVY}"/><circle cx="138" cy="120" r="10" fill="#2F6BFF"/><circle cx="133" cy="115" r="4" fill="#fff" opacity=".8"/>
    <circle cx="140" cy="68" r="7" fill="#FFF7D6" stroke="${NAVY}" stroke-width="1.5"/>
    <g transform="translate(212 330) rotate(-12)">
      <path d="M0-58C7-18 18-7 58 0 18 7 7 18 0 58-7 18-18 7-58 0-18-7-7-18 0-58Z" fill="#FFD23F" stroke="${NAVY}" stroke-width="2.4"/>
      <path d="M0-30C3-9 9-3 30 0 9 3 3 9 0 30-3 9-9 3-30 0-9-3-3-9 0-30Z" fill="#fff" opacity=".55"/>
    </g>
    <text x="180" y="520" text-anchor="middle" font-family="Share Tech Mono, monospace" font-size="15" fill="${NAVY}" opacity=".55" letter-spacing="3">SIGNAL CANDY</text>
  </g>
  <g class="case" data-case>
    <path d="M28 70a62 62 0 0 1 62-62h180a62 62 0 0 1 62 62v480a62 62 0 0 1-62 62H90a62 62 0 0 1-62-62Z" fill="${tone.fill}" fill-opacity=".52" stroke="${tone.ink}" stroke-width="3" data-case-fill/>
    <rect x="50" y="32" width="128" height="128" rx="36" fill="none" stroke="${tone.ink}" stroke-width="3" opacity=".9" data-case-ink/>
    <path d="M44 120c0-40 14-82 52-96" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>
    <path d="M42 170v330" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>
    <path d="M318 140v140" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>
    <circle cx="64" cy="586" r="9" fill="${tone.fill}" stroke="${tone.ink}" stroke-width="3" data-case-lug/>
  </g>`;
}

/** Small product drawings for the shop tiles (viewBox 0 0 200 200). */
export function productArt(p, tones, beads) {
  const t = tones.find((x) => x.id === p.tone) || tones[0];
  const gloss = `<path d="M60 40c-10 10-14 30-14 60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".65" fill="none"/>`;
  if (p.art === "case") {
    return `<g transform="translate(55 18)"><rect x="0" y="0" width="90" height="164" rx="22" fill="${t.fill}" fill-opacity=".6" stroke="${t.ink}" stroke-width="3"/><rect x="10" y="10" width="38" height="38" rx="12" fill="none" stroke="${t.ink}" stroke-width="3"/><circle cx="22" cy="22" r="6" fill="${NAVY}"/><circle cx="36" cy="36" r="6" fill="${NAVY}"/><path d="M8 60v86" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`;
  }
  if (p.art === "strap") {
    const pick = p.id === "strap-daisy" ? ["flower", "round-lime", "flower", "round-lime", "flower"] : p.id === "strap-pearl" ? ["pearl", "pearl", "pearl", "pearl", "pearl", "pearl"] : ["cube-s", "cube-k", "cube-y", "pearl", "star"];
    const list = pick.map((id) => beads.find((b) => b.id === id || b.shape === id)).filter(Boolean);
    const s = strap(list);
    return `<g transform="translate(100 14) scale(${Math.min(1.25, 160 / s.length)})">${s.svg}</g>`;
  }
  if (p.art === "grip") {
    const shape = p.id === "grip-heart" ? "heart" : "star";
    const b = beads.find((x) => x.shape === shape);
    return `<circle cx="100" cy="100" r="58" fill="none" stroke="#C9D3DE" stroke-width="14"/><circle cx="100" cy="100" r="58" fill="none" stroke="${NAVY}" stroke-width="2"/><circle cx="100" cy="100" r="65" fill="none" stroke="${NAVY}" stroke-width="2"/><circle cx="100" cy="100" r="51" fill="none" stroke="${NAVY}" stroke-width="2"/><g transform="translate(100 100) scale(3)">${bead({ ...b, color: t.fill })}</g>`;
  }
  if (p.art === "wallet") {
    return `<rect x="38" y="44" width="124" height="112" rx="20" fill="${t.fill}" fill-opacity=".7" stroke="${t.ink}" stroke-width="3"/><rect x="52" y="30" width="96" height="62" rx="8" fill="#fff" stroke="${NAVY}" stroke-width="2"/><rect x="62" y="44" width="40" height="8" rx="4" fill="#2F6BFF"/><rect x="62" y="58" width="60" height="6" rx="3" fill="#CBD5E1"/>${gloss}`;
  }
  return "";
}
