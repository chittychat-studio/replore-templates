/*
  engraving.js: Hollowmere Hall's line drawings, made in code as SVG strokes so they can draw themselves.
  glasshouse() is the hero elevation (iron and glass wings, a domed pavilion with a lantern, climbing roses);
  the rest are the one ornament system used across the site: corner pieces, a rule with a rosette, a fern spray,
  and the wax seal. Original art for this template.
*/

const f = (n) => Math.round(n * 10) / 10;
const P = (d, cls = "ln") => `<path class="${cls}" d="${d}"/>`;

/* Cubic bezier point. */
function bez(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}

function rose(cx, cy, r = 9) {
  let d = "";
  for (let i = 0; i <= 46; i++) {
    const a = i * 0.42, rr = (r * i) / 46;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.86;
    d += (i ? " L" : "M") + f(x) + " " + f(y);
  }
  return P(d, "ln ln--rose");
}
function leaf(x, y, ang, len = 16) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const tip = [x + c * len, y + s * len];
  const n = [-s * len * 0.32, c * len * 0.32];
  const m = [x + c * len * 0.5, y + s * len * 0.5];
  return P(`M${f(x)} ${f(y)} Q${f(m[0] + n[0])} ${f(m[1] + n[1])} ${f(tip[0])} ${f(tip[1])} Q${f(m[0] - n[0])} ${f(m[1] - n[1])} ${f(x)} ${f(y)} M${f(x)} ${f(y)} L${f(m[0])} ${f(m[1])}`, "ln ln--leaf");
}

function climber(x, dir) {
  // a sinuous stem up the plinth end, roses and leaves along it
  let out = P(`M${x} 420 C${x - 22 * dir} 380 ${x + 24 * dir} 345 ${x} 305 S${x - 20 * dir} 255 ${x + 8 * dir} 232 S${x + 34 * dir} 214 ${x + 52 * dir} 220`, "ln ln--stem");
  const pts = [[x - 8 * dir, 392, 9], [x + 10 * dir, 350, 11], [x - 6 * dir, 300, 8], [x - 4 * dir, 262, 10], [x + 30 * dir, 222, 8]];
  pts.forEach(([px, py, r], i) => {
    out += rose(px, py, r);
    out += leaf(px + 6 * dir, py + 10, (dir > 0 ? 0.5 : Math.PI - 0.5) + (i % 2 ? 0.6 : -0.3), 15);
    out += leaf(px - 8 * dir, py - 4, (dir > 0 ? Math.PI + 0.4 : -0.4), 13);
  });
  return out;
}

export function glasshouse() {
  let s = "";
  // ground and plinth
  s += P("M20 420 H1180");
  for (let x = 40; x < 1160; x += 46) s += P(`M${x} 428 h${18 + (x % 3) * 6}`, "ln ln--fine");
  s += P("M100 420 V372 H1100 V420");
  for (let y = 382; y < 420; y += 10) s += P(`M100 ${y} H530 M670 ${y} H1100`, "ln ln--fine");
  // steps to the door
  s += P("M548 372 V384 H652 V372 M536 384 V396 H664 V384 M524 396 V408 H676 V396 M512 408 V420 H688 V408");

  // the two wings: seven arched bays, glazing bars, eave, sloped glass roof with cresting
  [[120, 460, 1], [740, 1080, -1]].forEach(([x0, x1, side]) => {
    const n = 7, w = (x1 - x0) / n, r = w / 2;
    s += P(`M${x0} 372 V232 H${x1}`);
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w;
      s += P(`M${f(b)} 372 V256`, "ln");
      s += P(`M${f(a)} 256 A${f(r)} ${f(r)} 0 0 1 ${f(b)} 256`, "ln ln--arch");
      s += P(`M${f(a)} 300 H${f(b)} M${f(a)} 336 H${f(b)}`, "ln ln--fine");
      s += P(`M${f(a + r)} 372 V${f(256 - r + 2)}`, "ln ln--fine");
    }
    // roof: hipped at the outer end
    const outer = side > 0 ? x0 : x1, inner = side > 0 ? x1 : x0;
    const outerTop = outer + 24 * side;
    s += P(`M${outer} 232 L${outerTop} 184 H${inner}`);
    for (let x = outerTop + 22 * side; side > 0 ? x < inner : x > inner; x += 22 * side) s += P(`M${f(x - 6 * side)} 232 L${f(x)} 184`, "ln ln--fine");
    // cresting along the ridge
    for (let x = outerTop + 14 * side; side > 0 ? x < inner - 6 : x > inner + 6; x += 20 * side) {
      s += P(`M${x} 184 v-9 M${x - 4} 177 q4 -6 8 0`, "ln ln--fine");
    }
  });

  // central pavilion: three tall arched bays, the middle one the door
  s += P("M460 372 V196 H740 V372");
  s += P("M452 196 H748 M456 188 H744 M462 180 H738");
  const bw = 280 / 3;
  for (let i = 0; i < 3; i++) {
    const a = 460 + i * bw + 12, b = 460 + (i + 1) * bw - 12, r = (b - a) / 2, mid = (a + b) / 2;
    const spring = i === 1 ? 286 : 250;
    s += P(`M${f(a)} 372 V${spring} A${f(r)} ${f(r)} 0 0 1 ${f(b)} ${spring} V372`, "ln ln--arch");
    if (i === 1) s += P(`M${f(mid)} 372 V${f(spring - r)} M${f(a + 8)} 330 h10 M${f(b - 18)} 330 h10`, "ln ln--fine");
    else {
      s += P(`M${f(mid)} 372 V${f(spring - r)}`, "ln ln--fine");
      for (let y = 280; y < 372; y += 30) s += P(`M${f(a)} ${y} H${f(b)}`, "ln ln--fine");
      // fanlight spokes
      for (let k = 1; k < 6; k++) { const ang = Math.PI + (k * Math.PI) / 6; s += P(`M${f(mid)} ${spring} L${f(mid + Math.cos(ang) * r)} ${f(spring + Math.sin(ang) * r)}`, "ln ln--fine"); }
    }
  }
  // drum
  s += P("M482 180 V164 H718 V180");
  for (let x = 494; x < 712; x += 14) s += P(`M${x} 168 v8`, "ln ln--fine");

  // dome: outline, meridians, rings, hatching on the shaded side
  const L = [[490, 164], [490, 100], [560, 66], [600, 60]], R = [[710, 164], [710, 100], [640, 66], [600, 60]];
  s += P("M490 164 C490 100 560 66 600 60 C640 66 710 100 710 164");
  for (let k = -3; k <= 3; k++) {
    if (k === 0) { s += P("M600 164 V60", "ln ln--fine"); continue; }
    const bx = 600 + k * 30;
    s += P(`M${bx} 164 C${bx} 110 ${600 + k * 12} 70 600 60`, "ln ln--fine");
  }
  [0.28, 0.52, 0.74].forEach((t) => {
    const l = bez(...L, t), r = bez(...R, t);
    s += P(`M${f(l[0])} ${f(l[1])} Q600 ${f(l[1] + 7)} ${f(r[0])} ${f(r[1])}`, "ln ln--fine");
  });
  for (let t = 0.06; t < 0.86; t += 0.045) {
    const r = bez(...R, t);
    s += P(`M${f(r[0] - 3)} ${f(r[1])} l-13 ${f(9 - t * 4)}`, "ln ln--hatch");
  }
  // lantern and finial
  s += P("M586 60 V40 H614 V60 M593 60 V44 M600 60 V44 M607 60 V44");
  s += P("M582 40 Q600 22 618 40");
  s += P("M600 28 V8 M596 14 H604");
  s += P("M600 2 a3 3 0 1 0 0.1 0", "ln ln--fine");

  // climbing roses at both ends, grass tufts
  s += climber(110, 1) + climber(1090, -1);
  [180, 320, 410, 790, 880, 1020].forEach((x) => { s += P(`M${x} 420 q2 -10 -4 -16 M${x + 4} 420 q1 -12 6 -18 M${x + 8} 420 q-1 -8 4 -11`, "ln ln--fine"); });
  return `<svg class="engraving" viewBox="0 0 1200 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${s}</svg>`;
}

/* A corner piece; flip with CSS transforms for the other three corners. */
export function corner(cls = "corner") {
  return `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">
    ${P("M4 60 V22 Q4 4 22 4 H60")}${P("M11 60 V26 Q11 11 26 11 H60", "ln ln--fine")}
    ${P("M22 4 C32 14 15 24 24 30 C30 34 36 27 31 23", "ln ln--fine")}
    ${P("M4 22 C14 32 24 15 30 24", "ln ln--fine")}
    ${P("M26 26 a3 3 0 1 0 0.1 0", "ln")}</svg>`;
}

/* A double rule with a rosette in the middle. */
export function rule(cls = "rule") {
  let petals = "";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, x = 120 + Math.cos(a) * 7, y = 12 + Math.sin(a) * 7;
    petals += P(`M120 12 Q${f(120 + Math.cos(a - 0.5) * 9)} ${f(12 + Math.sin(a - 0.5) * 9)} ${f(x)} ${f(y)} Q${f(120 + Math.cos(a + 0.5) * 9)} ${f(12 + Math.sin(a + 0.5) * 9)} 120 12`, "ln ln--fine");
  }
  return `<svg class="${cls}" viewBox="0 0 240 24" aria-hidden="true">${P("M0 10 H98 M0 14 H98 M142 10 H240 M142 14 H240", "ln ln--fine")}${petals}${P("M120 10 a2 2 0 1 0 0.1 0")}</svg>`;
}

/* A fern spray: a curved stem with alternating leaflets that shrink towards the tip. */
export function fern(cls = "fern") {
  const C = [[20, 150], [40, 110], [62, 64], [118, 18]];
  let s = P("M20 150 C40 110 62 64 118 18", "ln ln--stem");
  for (let i = 1; i < 13; i++) {
    const t = i / 13, p = bez(...C, t), q = bez(...C, Math.min(1, t + 0.01));
    const th = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const len = 34 * (1 - t) + 7;
    s += leaf(p[0], p[1], th - 1.05, len);
    s += leaf(p[0], p[1], th + 1.05, len * 0.92);
  }
  return `<svg class="${cls}" viewBox="0 0 150 160" aria-hidden="true">${s}</svg>`;
}

/* The wax seal: an uneven round with a ring and the couple's initials. */
export function seal(a = "A", b = "B") {
  let d = "";
  for (let i = 0; i <= 40; i++) {
    const ang = (i / 40) * Math.PI * 2, r = 46 + Math.sin(i * 2.7) * 2.6 + Math.cos(i * 1.3) * 1.8;
    d += (i ? " L" : "M") + f(50 + Math.cos(ang) * r) + " " + f(50 + Math.sin(ang) * r);
  }
  return `<svg class="seal" viewBox="0 0 100 100" aria-hidden="true"><path d="${d} Z" class="seal__wax"/>
    <circle cx="50" cy="50" r="33" class="seal__ring"/><circle cx="50" cy="50" r="29" class="seal__ring seal__ring--fine"/>
    <text x="50" y="57" text-anchor="middle" class="seal__text">${a}&amp;${b}</text></svg>`;
}
