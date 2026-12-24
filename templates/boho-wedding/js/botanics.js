/*
  botanics.js: the cut-paper stems around the hero arch, drawn as flat SVG shapes (no images): pampas plumes,
  eucalyptus rounds, a dried palm fan, grass blades and seed heads. Every stem is a path that can be drawn on, and
  every leaf is a separate shape with its base marked, so home.js can grow the arrangement (anime.js).
  Colours come from CSS custom properties (--b-sage, --b-sage-2, --b-sand, --b-rose, --b-stem).
  Original work for the Cardzo template gallery. MIT licence.
*/
const f = (n) => n.toFixed(1);

// Quadratic bezier helpers: point and tangent at t.
const qp = (a, c, b, t) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t * t * b.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t * t * b.y });
const qt = (a, c, b, t) => {
  const x = 2 * (1 - t) * (c.x - a.x) + 2 * t * (b.x - c.x), y = 2 * (1 - t) * (c.y - a.y) + 2 * t * (b.y - c.y);
  const l = Math.hypot(x, y) || 1;
  return { x: x / l, y: y / l };
};
const deg = (r) => (r * 180) / Math.PI;

function stem(a, c, b, w = 2.4) {
  return `<path class="b-stem" d="M${f(a.x)} ${f(a.y)} Q${f(c.x)} ${f(c.y)} ${f(b.x)} ${f(b.y)}" stroke-width="${w}" pathLength="1"/>`;
}

// A leaf shape pointing up from (0,0), length L, width W; rotated and placed by transform.
function leafPath(L, W) {
  return `M0 0 C${f(W)} ${f(-L * 0.25)} ${f(W * 0.8)} ${f(-L * 0.8)} 0 ${f(-L)} C${f(-W * 0.8)} ${f(-L * 0.8)} ${f(-W)} ${f(-L * 0.25)} 0 0Z`;
}

export function eucalyptus(a, c, b, { n = 9, r = 17, seed = 1 } = {}) {
  let out = stem(a, c, b, 2.2);
  for (let i = 1; i <= n; i++) {
    const t = 0.18 + (i / (n + 1)) * 0.82;
    const p = qp(a, c, b, t), d = qt(a, c, b, t);
    const side = i % 2 ? 1 : -1;
    const nx = -d.y * side, ny = d.x * side;
    const rr = r * (1 - t * 0.38) * (0.9 + ((i * 37 + seed * 11) % 10) / 50);
    const cx = p.x + nx * (rr + 3), cy = p.y + ny * (rr + 3);
    const cls = (i + seed) % 3 ? "b-sage" : "b-sage2";
    out += `<g class="b-leaf" style="--o:${f(p.x)}px ${f(p.y)}px" data-t="${t.toFixed(3)}"><circle class="${cls}" cx="${f(cx)}" cy="${f(cy)}" r="${f(rr)}"/></g>`;
  }
  return `<g class="b-plant">${out}</g>`;
}

export function pampas(a, c, b, { feathers = 26, len = 34, cls = "b-sand", seed = 2 } = {}) {
  let out = stem(a, c, b, 2);
  for (let i = 0; i < feathers; i++) {
    const t = 0.52 + (i / feathers) * 0.48;
    const p = qp(a, c, b, t), d = qt(a, c, b, t);
    const side = i % 2 ? 1 : -1;
    const ang = deg(Math.atan2(d.y, d.x)) + 90 + side * (28 + ((i * 13 + seed) % 9));
    const L = len * (0.55 + Math.sin(Math.PI * (i / feathers)) * 0.6);
    const W = 4.2 + ((i + seed) % 3);
    out += `<g class="b-leaf" style="--o:${f(p.x)}px ${f(p.y)}px" data-t="${t.toFixed(3)}"><path class="${(i + seed) % 4 ? cls : "b-sand2"}" transform="translate(${f(p.x)} ${f(p.y)}) rotate(${f(ang)})" d="${leafPath(L, W)}"/></g>`;
  }
  return `<g class="b-plant">${out}</g>`;
}

export function palmFan(o, { rays = 11, len = 150, spread = 110, turn = -20, cls = "b-sand" } = {}) {
  let out = `<path class="b-stem" d="M${f(o.x)} ${f(o.y + 230)} L${f(o.x)} ${f(o.y)}" stroke-width="3" pathLength="1"/>`;
  for (let i = 0; i < rays; i++) {
    const ang = turn - spread / 2 + (spread / (rays - 1)) * i;
    const L = len * (0.78 + Math.sin(Math.PI * (i / (rays - 1))) * 0.3);
    out += `<g class="b-leaf" style="--o:${f(o.x)}px ${f(o.y)}px" data-t="${(0.6 + i / rays / 3).toFixed(3)}"><path class="${i % 3 === 1 ? "b-sand2" : cls}" transform="translate(${f(o.x)} ${f(o.y)}) rotate(${f(ang)})" d="${leafPath(L, 9)}"/></g>`;
  }
  return `<g class="b-plant">${out}</g>`;
}

export function grass(a, lean, h, { cls = "b-rose", w = 7 } = {}) {
  const tip = { x: a.x + lean, y: a.y - h };
  const c = { x: a.x + lean * 0.15, y: a.y - h * 0.6 };
  const d = `M${f(a.x - w)} ${f(a.y)} Q${f(c.x - w * 0.6)} ${f(c.y)} ${f(tip.x)} ${f(tip.y)} Q${f(c.x + w * 0.4)} ${f(c.y)} ${f(a.x + w)} ${f(a.y)}Z`;
  return `<g class="b-plant"><g class="b-leaf b-blade" style="--o:${f(a.x)}px ${f(a.y)}px" data-t="0.4"><path class="${cls}" d="${d}"/></g></g>`;
}

export function seeds(o, { n = 7, r = 9, cls = "b-rose" } = {}) {
  let out = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.3;
    const rr = r * (0.7 + (i % 3) * 0.18);
    const x = o.x + Math.cos(a) * r * 1.9 * (i % 2 ? 1 : 0.55), y = o.y + Math.sin(a) * r * 1.6 * (i % 2 ? 1 : 0.55);
    out += `<line class="b-stem" x1="${f(o.x)}" y1="${f(o.y + 40)}" x2="${f(x)}" y2="${f(y)}" stroke-width="1.4" pathLength="1"/>`;
    out += `<g class="b-leaf" style="--o:${f(x)}px ${f(y)}px" data-t="0.8"><circle class="${cls}" cx="${f(x)}" cy="${f(y)}" r="${f(rr)}"/></g>`;
  }
  return `<g class="b-plant">${out}</g>`;
}

/** The whole hero arrangement in a 1000 x 800 box; the arch sits at x 240..760, y 60..800. */
export function heroArrangement() {
  const L = [
    pampas({ x: 236, y: 800 }, { x: 214, y: 470 }, { x: 120, y: 160 }, { feathers: 34, len: 40, seed: 3 }),
    pampas({ x: 250, y: 800 }, { x: 236, y: 560 }, { x: 186, y: 300 }, { feathers: 24, len: 30, cls: "b-rose", seed: 5 }),
    eucalyptus({ x: 262, y: 800 }, { x: 196, y: 600 }, { x: 214, y: 330 }, { n: 11, r: 19, seed: 1 }),
    grass({ x: 228, y: 800 }, -130, 330, { cls: "b-sage2", w: 6 }),
    seeds({ x: 168, y: 612 }, { n: 7, r: 9 }),
  ];
  const R = [
    palmFan({ x: 818, y: 330 }, { rays: 12, len: 168, spread: 120, turn: 18 }),
    eucalyptus({ x: 742, y: 800 }, { x: 830, y: 620 }, { x: 806, y: 420 }, { n: 9, r: 17, seed: 2 }),
    grass({ x: 770, y: 800 }, 150, 380, { cls: "b-rose" }),
    grass({ x: 782, y: 800 }, 70, 300, { cls: "b-sand", w: 5 }),
    pampas({ x: 760, y: 800 }, { x: 790, y: 560 }, { x: 900, y: 360 }, { feathers: 22, len: 30, cls: "b-rose", seed: 7 }),
  ];
  return `<g class="b-side b-side--l">${L.join("")}</g><g class="b-side b-side--r">${R.join("")}</g>`;
}

/** A small sprig for dividers and the 404 page. */
export function sprig() {
  return eucalyptus({ x: 60, y: 190 }, { x: 40, y: 110 }, { x: 70, y: 20 }, { n: 7, r: 12, seed: 4 });
}
