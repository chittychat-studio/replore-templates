/*
  drawings.js: the template's drawing office. Every drawing on the site is made here, in code,
  from the data in content.js: the axonometric massing (the 3D model's still fallback), plans,
  sections, facades, a wall detail, a site plan, the contact map and the residences stack.

  A classic script (not a module), so drawings also appear when the site is opened from disk.
  Exposes window.AtriumDraw. Each function returns an SVG string. Colours come from CSS classes
  (css/drawings.css), so every drawing follows the theme, light or dark.

  layoutCity() is shared with the three.js scene (js/scenes/atrium-massing.js): the live model
  and its still fallback are built from the same blocks, so the crossfade between them is calm.
*/
(function () {
  "use strict";

  let uid = 0;
  const id = (p) => p + "-" + (++uid).toString(36);
  const n = (v) => Math.round(v * 10) / 10;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pts = (arr) => arr.map((p) => n(p[0]) + "," + n(p[1])).join(" ");
  const fmtArea = (a) => (a >= 100 ? Math.round(a) : a.toFixed(1)) + " m²";

  function svg(w, h, body, label, cls) {
    const a = label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg class="dw ' + (cls || "") + '" viewBox="0 0 ' + n(w) + " " + n(h) + '" preserveAspectRatio="xMidYMid meet"' + a + ">" + body + "</svg>";
  }

  /* Deterministic randomness ------------------------------------------------------------ */

  function rng(seed) {
    let a = (seed * 2654435761) >>> 0 || 1;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function noise(seed) {
    const r = rng(seed + 101);
    const g = [];
    for (let i = 0; i < 256; i++) g.push(r());
    const at = (x, y) => g[((x * 73856093) ^ (y * 19349663)) & 255];
    const f = (t) => t * t * (3 - 2 * t);
    return function (x, y) {
      const xi = Math.floor(x), yi = Math.floor(y), u = f(x - xi), v = f(y - yi);
      const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
      return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v;
    };
  }

  /* The city: shared with the 3D scene -------------------------------------------------- */

  const LOTS = 3, LOT = 0.5, STREET = 0.42, BLOCK = LOTS * LOT;
  const SITE_SLOTS = 9;

  /** The project's own volumes inside one block, in block-local metres (0..BLOCK). */
  function siteForm(form) {
    const L = LOT, B = BLOCK, out = [];
    const lot = (lx, lz, h, s) => out.push({ x: lx * L + L / 2, z: lz * L + L / 2, w: L * (s || 0.96), d: L * (s || 0.96), h: h });
    switch (form) {
      case "courtyard":
        for (let lx = 0; lx < 3; lx++) for (let lz = 0; lz < 3; lz++) if (!(lx === 1 && lz === 1)) lot(lx, lz, 1.05, 0.98);
        break;
      case "slab":
        out.push({ x: B / 2, z: B / 2, w: B * 0.96, d: L * 1.5, h: 1.35 });
        out.push({ x: B * 0.2, z: B * 0.12, w: L * 0.8, d: L * 0.24, h: 0.3 });
        break;
      case "terrace":
        out.push({ x: B / 2, z: L * 2.5, w: B * 0.96, d: L * 0.92, h: 0.42 });
        out.push({ x: B / 2, z: L * 1.5, w: B * 0.96, d: L * 0.92, h: 0.78 });
        out.push({ x: B / 2, z: L * 0.5, w: B * 0.96, d: L * 0.92, h: 1.14 });
        break;
      case "pavilion":
        out.push({ x: B / 2, z: B / 2, w: B * 0.92, d: B * 0.78, h: 0.5 });
        break;
      case "cluster":
        lot(0, 0, 2.5, 0.9); lot(2, 0, 1.55, 0.9); lot(1, 2, 2.0, 0.9); lot(2, 2, 0.35, 0.9); lot(0, 2, 0.35, 0.9);
        break;
      case "empty":
        break;
      case "tower":
      default:
        for (let lx = 0; lx < 3; lx++) for (let lz = 0; lz < 3; lz++) {
          if (lx === 1 && lz === 1) lot(lx, lz, 3.6, 0.98);
          else lot(lx, lz, 0.42, 0.98);
        }
    }
    return out;
  }

  /**
   * Lay out the model: B x B blocks of lots, context heights from noise, the site block in
   * the middle filled with the project's form. Deterministic for a given seed.
   */
  function layoutCity(opts) {
    const o = opts || {};
    const B = o.blocks || 6;
    const seed = o.seed == null ? 3 : o.seed;
    const span = B * BLOCK + (B - 1) * STREET;
    const r = rng(seed), nz = noise(seed);
    const sc = o.site ? o.site[0] : Math.floor(B / 2) - (B % 2 ? 0 : 1);
    const sr = o.site ? o.site[1] : Math.floor(B / 2) - (B % 2 ? 0 : 1);
    const context = [];
    let site = null;
    // Centre of the project's block: neighbours within about two blocks are kept lower, so
    // the project is the tallest, clearest thing on the model at every size.
    const pitch = BLOCK + STREET;
    const scx = -span / 2 + sc * pitch + BLOCK / 2, scz = -span / 2 + sr * pitch + BLOCK / 2;
    for (let bx = 0; bx < B; bx++) for (let bz = 0; bz < B; bz++) {
      const ox = -span / 2 + bx * (BLOCK + STREET);
      const oz = -span / 2 + bz * (BLOCK + STREET);
      if (bx === sc && bz === sr) { site = { x: ox, z: oz, size: BLOCK }; continue; }
      for (let lx = 0; lx < LOTS; lx++) for (let lz = 0; lz < LOTS; lz++) {
        if (lx === 1 && lz === 1 && (bx + bz) % 2 === 0) continue; // courtyard blocks
        const x = ox + lx * LOT + LOT / 2, z = oz + lz * LOT + LOT / 2;
        const d = Math.hypot(x - (site ? 0 : 0), z) / (span / 2);
        const v = nz(x * 0.55 + 2, z * 0.55 + 9);
        const near = Math.min(1, Math.hypot(x - scx, z - scz) / (pitch * 2.2));
        const h = Math.max(0.16, (0.22 + v * v * 2.1 * (1.1 - d * 0.7)) * (0.45 + 0.55 * near));
        context.push({ x: x, z: z, w: LOT * 0.86, d: LOT * 0.86, h: h, site: false, delay: d * 0.55 + r() * 0.22 });
      }
    }
    const siteItems = siteForm(o.form).map((it, i) => ({
      x: site.x + it.x, z: site.z + it.z, w: it.w, d: it.d, h: it.h, site: true, delay: 0.75 + i * 0.05,
    }));
    return { blocks: B, span: span, block: BLOCK, street: STREET, site: site, context: context, siteItems: siteItems, siteSlots: SITE_SLOTS };
  }

  /* Axonometric -------------------------------------------------------------------------- */

  const AZ = Math.PI / 4;
  const EL = Math.atan2(0.62, 0.7); // the scene camera's elevation

  function projector(el) {
    const se = Math.sin(el), ce = Math.cos(el), ca = Math.cos(AZ), sa = Math.sin(AZ);
    return (x, y, z) => [x * ca - z * sa, (x * sa + z * ca) * se - y * ce];
  }

  function boxFaces(P, b, y0) {
    const x0 = b.x - b.w / 2, x1 = b.x + b.w / 2, z0 = b.z - b.d / 2, z1 = b.z + b.d / 2, h = (y0 || 0) + b.h, yb = y0 || 0;
    return {
      top: [P(x0, h, z0), P(x1, h, z0), P(x1, h, z1), P(x0, h, z1)],
      left: [P(x0, yb, z1), P(x1, yb, z1), P(x1, h, z1), P(x0, h, z1)],   // +z face, lit
      right: [P(x1, yb, z0), P(x1, yb, z1), P(x1, h, z1), P(x1, h, z0)],  // +x face, shade
    };
  }

  /**
   * The massing model as a flat-shaded axonometric drawing.
   * opts: blocks, seed, form, width, height, align ("center" | "right"), label, plot (outline
   * the empty site, for the 404 page).
   */
  function axon(opts) {
    const o = opts || {};
    const L = o.layout || layoutCity(o);
    const W = o.width || 1200, H = o.height || 900;
    const P = projector(EL);
    const half = L.span / 2 + 0.6;
    const plate = { x: 0, z: 0, w: half * 2, d: half * 2, h: 0.12 };
    const boxes = L.context.map((b) => Object.assign({ k: "c" }, b)).concat(L.siteItems.map((b) => Object.assign({ k: "s" }, b)));
    boxes.sort((a, b) => (a.x + a.z) - (b.x + b.z) || a.h - b.h);

    // Fit every projected corner into the frame.
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const grow = (p) => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); };
    const pf = boxFaces(P, plate, -0.12);
    pf.top.concat(pf.left, pf.right).forEach(grow);
    boxes.forEach((b) => { const f = boxFaces(P, b); f.top.concat(f.left, f.right).forEach(grow); });
    const pad = o.pad == null ? 0.06 : o.pad;
    const s = Math.min((W * (1 - pad * 2)) / (maxX - minX), (H * (1 - pad * 2)) / (maxY - minY));
    const dw = (maxX - minX) * s, dh = (maxY - minY) * s;
    const ox = o.align === "right" ? W - dw - W * pad - minX * s : (W - dw) / 2 - minX * s;
    const oy = (H - dh) / 2 - minY * s + (o.shiftY || 0) * H;
    const T = (p) => [p[0] * s + ox, p[1] * s + oy];
    const poly = (arr, cls) => '<polygon class="' + cls + '" points="' + pts(arr.map(T)) + '"/>';

    let body = '<g class="ax">';
    body += poly(pf.left, "ax-plate-side") + poly(pf.right, "ax-plate-side ax-r") + poly(pf.top, "ax-plate");
    // Streets: lighter bands are implied by the plate; the site lot is drawn as a pad.
    const st = L.site;
    const sitePad = [P(st.x - 0.05, 0.001, st.z - 0.05), P(st.x + st.size + 0.05, 0.001, st.z - 0.05), P(st.x + st.size + 0.05, 0.001, st.z + st.size + 0.05), P(st.x - 0.05, 0.001, st.z + st.size + 0.05)];
    body += poly(sitePad, o.plot ? "ax-plot ax-plot--empty" : "ax-plot");
    boxes.forEach((b) => {
      const f = boxFaces(P, b);
      const k = b.k === "s" ? "ax-site" : "ax-ctx";
      body += '<g class="' + k + '">' + poly(f.left, "ax-l") + poly(f.right, "ax-r") + poly(f.top, "ax-t") + "</g>";
    });
    body += "</g>";
    return svg(W, H, body, o.label, "dw-axon " + (o.cls || ""));
  }

  /* Shared drawing parts ----------------------------------------------------------------- */

  function defs(prefix) {
    const hatch = id(prefix + "h"), earth = id(prefix + "e"), brick = id(prefix + "b"), ins = id(prefix + "i");
    const d =
      "<defs>" +
      '<pattern id="' + hatch + '" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="dw-hatch"/></pattern>' +
      '<pattern id="' + earth + '" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" class="dw-hatch"/><line x1="5" y1="0" x2="5" y2="4" class="dw-hatch"/></pattern>' +
      '<pattern id="' + brick + '" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" class="dw-hatch"/><line x1="4" y1="0" x2="4" y2="8" class="dw-hatch"/></pattern>' +
      '<pattern id="' + ins + '" width="12" height="8" patternUnits="userSpaceOnUse"><path d="M0 4 Q3 0 6 4 T12 4" class="dw-hatch" fill="none"/></pattern>' +
      "</defs>";
    return { d: d, hatch: "url(#" + hatch + ")", earth: "url(#" + earth + ")", brick: "url(#" + brick + ")", ins: "url(#" + ins + ")" };
  }

  function text(x, y, s, cls, anchor) {
    return '<text x="' + n(x) + '" y="' + n(y) + '" class="' + (cls || "dw-t") + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + esc(s) + "</text>";
  }
  const line = (x1, y1, x2, y2, cls) => '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" class="' + (cls || "dw-l") + '"/>';
  const rect = (x, y, w, h, cls, fill) => '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(Math.max(0, w)) + '" height="' + n(Math.max(0, h)) + '" class="' + (cls || "") + '"' + (fill ? ' fill="' + fill + '"' : "") + "/>";

  function niceStep(m) {
    const c = [1, 2, 5, 10, 20, 50, 100];
    for (const v of c) if (v >= m) return v;
    return 100;
  }

  function scaleBar(x, y, s, maxM) {
    const m = niceStep(maxM);
    const w = m * s;
    let g = '<g class="dw-scale">';
    g += rect(x, y, w / 2, 5, "dw-fill-ink") + rect(x + w / 2, y, w / 2, 5, "dw-fill-none");
    g += text(x, y + 20, "0", "dw-t dw-t--s") + text(x + w, y + 20, m + " m", "dw-t dw-t--s", "end");
    return g + "</g>";
  }

  function northArrow(x, y, r) {
    return '<g class="dw-north" transform="translate(' + n(x) + " " + n(y) + ')">' +
      '<circle r="' + r + '" class="dw-l"/><polygon points="0,' + (-r + 3) + " " + r * 0.42 + "," + r * 0.55 + " 0," + r * 0.25 + " " + -r * 0.42 + "," + r * 0.55 + '" class="dw-fill-ink"/>' +
      text(0, -r - 6, "N", "dw-t dw-t--s", "middle") + "</g>";
  }

  /* Plan ----------------------------------------------------------------------------------- */

  /**
   * A floor plan from room rectangles. p: { w, h, rooms: [[x, y, w, h, name, kind]], doors,
   * windows, outdoor, columns, title }. Kinds: "core" (hatched), "court" (garden), "circ".
   */
  function plan(p, o) {
    o = o || {};
    const W = o.width || 900;
    const unit = p.w < 20; // a home, not a building
    const padX = 44, padTop = (p.outdoor ? -p.outdoor[1] : 0), padB = 70;
    const s = (W - padX * 2) / p.w;
    const top = 30 + padTop * s;
    const H = top + p.h * s + padB;
    const X = (v) => padX + v * s, Y = (v) => top + v * s;
    const D = defs("pl");
    const wall = Math.max(unit ? 0.28 * s : 0.42 * s, 4);
    const inner = Math.max(unit ? 0.1 * s : 0.14 * s, 1.4);
    let b = D.d;

    // Outdoor space (loggia or balcony)
    if (p.outdoor) {
      const q = p.outdoor;
      b += rect(X(q[0]), Y(q[1]), q[2] * s, q[3] * s, "dw-outdoor");
      b += '<text x="' + n(X(q[0] + q[2] / 2)) + '" y="' + n(Y(q[1] + q[3] / 2) + 4) + '" class="dw-t dw-t--muted" text-anchor="middle" style="font-size:' + n(12.5 * (o.text || 1)) + 'px">' + esc(o.outdoorLabel || "Loggia") + "</text>";
    }

    // Room fills
    p.rooms.forEach((r) => {
      const k = r[5] || "";
      if (k === "core") b += rect(X(r[0]), Y(r[1]), r[2] * s, r[3] * s, "dw-core", D.hatch);
      else if (k === "court") {
        b += rect(X(r[0]), Y(r[1]), r[2] * s, r[3] * s, "dw-court");
        const rr = rng(Math.round(r[0] * 7 + r[1] * 13));
        const cnt = Math.max(2, Math.round((r[2] * r[3]) / 40));
        for (let i = 0; i < cnt; i++) {
          const cx = X(r[0] + 1.6 + rr() * (r[2] - 3.2)), cy = Y(r[1] + 1.6 + rr() * (r[3] - 3.2));
          b += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(Math.min(1.4 + rr() * 1.2, r[2] / 4) * s) + '" class="dw-tree"/>';
        }
      } else if (k === "circ") b += rect(X(r[0]), Y(r[1]), r[2] * s, r[3] * s, "dw-circ");
    });

    // Columns on a grid
    if (p.columns) {
      const c = p.columns, sz = Math.max(0.45 * s, 3);
      for (let x = c; x < p.w - 0.1; x += c) for (let y = p.h / 2 - c / 2; y < p.h; y += c) if (y > 0.5) b += rect(X(x) - sz / 2, Y(y) - sz / 2, sz, sz, "dw-fill-ink");
    }

    // Interior walls: each room's outline
    p.rooms.forEach((r) => {
      if (r[5] === "court") return;
      b += '<rect x="' + n(X(r[0])) + '" y="' + n(Y(r[1])) + '" width="' + n(r[2] * s) + '" height="' + n(r[3] * s) + '" class="dw-wall-in" style="stroke-width:' + n(inner) + 'px"/>';
    });

    // Exterior wall as a poche ring
    const x0 = X(0), y0 = Y(0), x1 = X(p.w), y1 = Y(p.h), t = wall / 2;
    b += '<path class="dw-fill-ink" fill-rule="evenodd" d="M' + n(x0 - t) + " " + n(y0 - t) + "H" + n(x1 + t) + "V" + n(y1 + t) + "H" + n(x0 - t) + "Z M" + n(x0 + t) + " " + n(y0 + t) + "V" + n(y1 - t) + "H" + n(x1 - t) + "V" + n(y0 + t) + 'Z"/>';

    // Windows: authored for homes, a regular rhythm for buildings
    const wins = p.windows || autoWindows(p);
    wins.forEach((w) => {
      if (w[2] === "top" || w[2] === "bottom") {
        const yy = w[2] === "top" ? y0 : y1;
        b += rect(X(w[0]), yy - t - 0.5, w[1] * s, wall + 1, "dw-gap");
        b += line(X(w[0]), yy - t * 0.35, X(w[0] + w[1]), yy - t * 0.35, "dw-glass") + line(X(w[0]), yy + t * 0.35, X(w[0] + w[1]), yy + t * 0.35, "dw-glass");
      } else {
        const xx = w[2] === "right" ? x1 : x0;
        b += rect(xx - t - 0.5, Y(w[0]), wall + 1, w[1] * s, "dw-gap");
        b += line(xx - t * 0.35, Y(w[0]), xx - t * 0.35, Y(w[0] + w[1]), "dw-glass") + line(xx + t * 0.35, Y(w[0]), xx + t * 0.35, Y(w[0] + w[1]), "dw-glass");
      }
    });

    // Doors: a gap in the wall, a leaf and its swing
    (p.doors || []).forEach((d) => {
      const dx = d[0], dy = d[1], dw = d[2], dir = d[3], sw = d[4];
      const ext = (dir === "h" && (Math.abs(dy) < 0.01 || Math.abs(dy - p.h) < 0.01)) || (dir === "v" && (Math.abs(dx) < 0.01 || Math.abs(dx - p.w) < 0.01));
      const th = ext ? wall + 1 : inner + 2;
      if (dir === "h") {
        b += rect(X(dx), Y(dy) - th / 2, dw * s, th, "dw-gap");
        if (sw) {
          const hx = X(dx), hy = Y(dy), r = dw * s, ey = hy + sw * r;
          b += line(hx, hy, hx, ey, "dw-leaf");
          b += '<path class="dw-swing" d="M' + n(hx + r) + " " + n(hy) + " A" + n(r) + " " + n(r) + " 0 0 " + (sw > 0 ? 1 : 0) + " " + n(hx) + " " + n(ey) + '"/>';
        }
      } else {
        b += rect(X(dx) - th / 2, Y(dy), th, dw * s, "dw-gap");
        if (sw) {
          const hx = X(dx), hy = Y(dy), r = dw * s, ex = hx + sw * r;
          b += line(hx, hy, ex, hy, "dw-leaf");
          b += '<path class="dw-swing" d="M' + n(ex) + " " + n(hy) + " A" + n(r) + " " + n(r) + " 0 0 " + (sw > 0 ? 1 : 0) + " " + n(hx) + " " + n(hy + r) + '"/>';
        }
      }
    });

    // Labels. o.text scales the type for the size the plan is shown at (1 = 14 and 12 user
    // units). Pass roughly viewBox width / rendered width so labels read at 11px or more.
    const ts = o.text || 1;
    const fsL = 14 * ts, fsA = 12.5 * ts;
    const lab = (x, y, str, cls, size) => '<text x="' + n(x) + '" y="' + n(y) + '" class="' + cls + '" text-anchor="middle" style="font-size:' + n(size) + 'px">' + esc(str) + "</text>";
    p.rooms.forEach((r) => {
      const cx = X(r[0] + r[2] / 2), cy = Y(r[1] + r[3] / 2);
      const wpx = r[2] * s, hpx = r[3] * s;
      const area = fmtArea(r[2] * r[3]);
      const fitsName = wpx > r[4].length * fsL * 0.56 + 8;
      if (r[5] === "court" || r[5] === "core" || r[5] === "circ") {
        if (fitsName && hpx > fsA * 1.6) b += lab(cx, cy + fsA * 0.35, r[4], "dw-t dw-t--label", fsA);
        return;
      }
      if (fitsName && hpx > fsL + fsA + 14) {
        b += lab(cx, cy - fsA * 0.15, r[4], "dw-t dw-t--label", fsL);
        b += lab(cx, cy + fsA * 1.15, area, "dw-t dw-t--muted", fsA);
      } else if (wpx > area.length * fsA * 0.55 + 6 && hpx > fsA * 1.6) {
        b += lab(cx, cy + fsA * 0.35, area, "dw-t dw-t--muted", fsA);
      }
    });

    // Overall dimensions
    const dimY = y1 + 26;
    b += line(x0, dimY, x1, dimY, "dw-dim") + line(x0, dimY - 5, x0, dimY + 5, "dw-dim") + line(x1, dimY - 5, x1, dimY + 5, "dw-dim");
    b += lab((x0 + x1) / 2, dimY - 7, n(p.w).toFixed(1) + " m", "dw-t", 12 * ts);
    b += scaleBar(x0, H - 30, s, p.w / 5);
    b += northArrow(x1 - 12, H - 30, 11);
    return svg(W, H, b, o.label || (p.title ? "Plan: " + p.title : "Floor plan"), "dw-plan");
  }

  function autoWindows(p) {
    const out = [], bay = p.w > 30 ? 4.8 : 3.6, gw = bay * 0.55;
    const blocked = (x, y) => p.rooms.some((r) => (r[5] === "core" || r[5] === "court") && x >= r[0] && x <= r[0] + r[2] && y >= r[1] - 0.01 && y <= r[1] + r[3] + 0.01);
    for (let x = bay / 2 - gw / 2; x + gw < p.w - 0.3; x += bay) {
      if (!blocked(x + gw / 2, 0)) out.push([x, gw, "top"]);
      if (!blocked(x + gw / 2, p.h)) out.push([x, gw, "bottom"]);
    }
    for (let y = bay / 2 - gw / 2; y + gw < p.h - 0.3; y += bay) {
      if (!blocked(0, y + gw / 2)) out.push([y, gw, "left"]);
      if (!blocked(p.w, y + gw / 2)) out.push([y, gw, "right"]);
    }
    return out;
  }

  /* Section ------------------------------------------------------------------------------ */

  /**
   * A building section. sec: { floors, fh, gh, depth, basement, podium, roof ("flat" |
   * "pitched" | "sawtooth"), atrium, terrace, court }.
   */
  function section(sec, o) {
    o = o || {};
    const W = o.width || 900;
    const F = sec.floors, fh = sec.fh || 3.1, gh = sec.gh || fh, depth = sec.depth || 16;
    const levelY = (i) => (i === 0 ? 0 : gh + (i - 1) * fh);
    const top = levelY(F);
    const roofH = sec.roof === "pitched" ? Math.min(depth * 0.3, 5) : sec.roof === "sawtooth" ? 2.4 : 0.9;
    const totalH = top + roofH;
    const below = sec.basement ? 4.6 : 2.2;
    const extra = depth * 0.22;
    const s = Math.min((W - 120) / (depth + extra * 2), 520 / (totalH + below));
    const Hpx = (totalH + below) * s + 70;
    const gx = (W - (depth + extra * 2) * s) / 2 + extra * s;
    const X = (v) => gx + v * s, Y = (v) => 24 + (totalH - v) * s;
    const D = defs("se");
    const slabT = Math.max(0.32 * s, 3), wallT = Math.max(0.3 * s, 3);

    function segs(i) {
      if (sec.court) { const w = Math.min(8, depth * 0.3); return [[0, w], [depth - w, depth]]; }
      if (sec.podium && i >= sec.podium) return [[0, depth * 0.62]];
      if (sec.terrace) { const k = Math.min(i, F - 1); return [[0, depth * (1 - k * (0.55 / Math.max(1, F - 1)))]]; }
      return [[0, depth]];
    }

    let b = D.d;
    // Earth and basement
    b += rect(X(-extra), Y(0), (depth + extra * 2) * s, below * s, "", D.earth);
    if (sec.basement) {
      b += rect(X(0), Y(0), depth * s, 3.6 * s, "dw-room");
      b += rect(X(0) - wallT, Y(0), wallT, 3.9 * s, "dw-fill-ink") + rect(X(depth), Y(0), wallT, 3.9 * s, "dw-fill-ink");
      b += rect(X(0) - wallT, Y(-3.6), depth * s + wallT * 2, slabT, "dw-fill-ink");
      b += text(X(depth / 2), Y(-1.9), "Basement", "dw-t dw-t--s dw-t--muted", "middle");
    }
    b += line(X(-extra), Y(0), X(depth + extra), Y(0), "dw-ground");

    // Floors: rooms, slabs, facades
    for (let i = 0; i < F; i++) {
      const y0 = levelY(i), y1 = levelY(i + 1), hh = y1 - y0;
      segs(i).forEach((sg) => {
        b += rect(X(sg[0]), Y(y1), (sg[1] - sg[0]) * s, hh * s, "dw-room");
        [sg[0], sg[1]].forEach((ex, k) => {
          const xw = k === 0 ? X(ex) - wallT / 2 : X(ex) - wallT / 2;
          // Wall below and above the window, glass between
          b += rect(xw, Y(y0 + 0.95), wallT, 0.95 * s, "dw-fill-ink");
          b += rect(xw, Y(y1), wallT, 0.55 * s, "dw-fill-ink");
          b += line(X(ex), Y(y1 - 0.55), X(ex), Y(y0 + 0.95), "dw-glass");
        });
      });
      // Slab over this floor
      const above = i + 1 < F ? segs(i + 1) : segs(i);
      const cur = segs(i);
      const slabSegs = i + 1 < F ? cur : cur;
      slabSegs.forEach((sg) => {
        let a = sg[0], z = sg[1];
        if (sec.atrium && i + 1 < F && i > 0) {
          const v0 = depth * 0.42, v1 = depth * 0.58;
          b += rect(X(a), Y(y1), (v0 - a) * s, slabT, "dw-fill-ink") + rect(X(v1), Y(y1), (z - v1) * s, slabT, "dw-fill-ink");
        } else b += rect(X(a) - wallT / 2, Y(y1), (z - a) * s + wallT, slabT, "dw-fill-ink");
      });
      void above;
    }
    // Ground slab
    segs(0).forEach((sg) => { b += rect(X(sg[0]) - wallT / 2, Y(0), (sg[1] - sg[0]) * s + wallT, slabT * 1.3, "dw-fill-ink"); });

    // Roof
    segs(F - 1).forEach((sg) => {
      const a = sg[0], z = sg[1], w = z - a;
      if (sec.roof === "pitched") {
        const peak = Math.min(w * 0.32, 5);
        b += '<polygon class="dw-roof" points="' + pts([[X(a) - wallT, Y(top)], [X(a + w / 2), Y(top + peak)], [X(z) + wallT, Y(top)]]) + '"/>';
      } else if (sec.roof === "sawtooth") {
        const teeth = Math.max(2, Math.round(w / 6)), tw = w / teeth;
        const arr = [[X(a), Y(top)]];
        for (let k = 0; k < teeth; k++) { arr.push([X(a + k * tw), Y(top + 2.2)]); arr.push([X(a + (k + 1) * tw), Y(top)]); }
        b += '<polyline class="dw-roof-line" points="' + pts(arr) + '"/>';
      } else {
        b += rect(X(a) - wallT / 2, Y(top + 0.7), wallT, 0.7 * s, "dw-fill-ink") + rect(X(z) - wallT / 2, Y(top + 0.7), wallT, 0.7 * s, "dw-fill-ink");
      }
    });

    // Court garden and a tree for scale
    if (sec.court) {
      const w = Math.min(8, depth * 0.3);
      b += tree(X(depth / 2), Y(0), s * 0.9);
      b += text(X(depth / 2), Y(-1.3), "Garden court", "dw-t dw-t--s dw-t--muted", "middle");
      void w;
    }
    b += tree(X(depth + extra * 0.55), Y(0), s * 0.8);

    // Levels
    const every = F > 7 ? 2 : 1;
    for (let i = 0; i <= F; i++) {
      if (i % every && i !== F) continue;
      const yy = Y(levelY(i));
      const lx = X(depth + extra * 0.12);
      b += '<polygon class="dw-fill-ink" points="' + pts([[lx, yy], [lx + 5, yy - 7], [lx - 5, yy - 7]]) + '"/>';
      b += text(lx + 9, yy - 1, "+" + levelY(i).toFixed(2), "dw-t dw-t--s");
    }
    // Overall height
    const hx = X(-extra * 0.55);
    b += line(hx, Y(0), hx, Y(top), "dw-dim") + line(hx - 5, Y(0), hx + 5, Y(0), "dw-dim") + line(hx - 5, Y(top), hx + 5, Y(top), "dw-dim");
    b += '<text class="dw-t dw-t--s" text-anchor="middle" transform="translate(' + n(hx - 8) + " " + n((Y(0) + Y(top)) / 2) + ') rotate(-90)">' + top.toFixed(1) + " m</text>";
    b += scaleBar(X(depth) - niceStep(depth / 4) * s, Hpx - 30, s, depth / 4);
    return svg(W, Hpx, b, o.label || "Section through the building", "dw-section");
  }

  function tree(x, y, s) {
    return '<g class="dw-treeg"><line x1="' + n(x) + '" y1="' + n(y) + '" x2="' + n(x) + '" y2="' + n(y - 3 * s) + '" class="dw-l"/>' +
      '<circle cx="' + n(x) + '" cy="' + n(y - 4.6 * s) + '" r="' + n(2.4 * s) + '" class="dw-tree"/></g>';
  }

  /* Elevation ---------------------------------------------------------------------------- */

  /** A facade. e: { floors, bays, rhythm ("punched" | "grid" | "band" | "glazed" | "loggia"), podium }. */
  function elevation(e, o) {
    o = o || {};
    const W = o.width || 900, Hmax = o.height || 600;
    const F = e.floors, bays = e.bays, bw = 3.6, fh = 3.1, gh = e.podium ? 4.2 : 3.6;
    const wdt = bays * bw, hgt = gh + (F - 1) * fh + 0.9;
    const margin = wdt * 0.12;
    const s = Math.min((W - 60) / (wdt + margin * 2), (Hmax - 70) / (hgt + 1.2));
    const Hpx = o.height || (hgt + 1.2) * s + 70;
    const gx = (W - wdt * s) / 2, gy = Hpx - 34;
    const X = (v) => gx + v * s, Y = (v) => gy - v * s;
    const levelY = (i) => (i === 0 ? 0 : gh + (i - 1) * fh);
    let b = "";
    b += rect(X(0), Y(hgt), wdt * s, hgt * s, "dw-facade");
    for (let i = 0; i < F; i++) {
      const y0 = levelY(i), h = i === 0 ? gh : fh, isPodium = e.podium && i < e.podium;
      for (let k = 0; k < bays; k++) {
        const bx = k * bw;
        const r = e.rhythm;
        if (i === 0 && r !== "glazed" && k % 3 === 1) { b += rect(X(bx + 0.7), Y(y0 + 2.6), 2.2 * s, 2.6 * s, "dw-glass-f") + line(X(bx + 1.8), Y(y0 + 2.6), X(bx + 1.8), Y(y0), "dw-l"); continue; }
        if (isPodium) { b += '<path class="dw-glass-f" d="M' + n(X(bx + 0.5)) + " " + n(Y(y0 + 0.2)) + "V" + n(Y(y0 + h - 1.6)) + "A" + n(1.3 * s) + " " + n(1.3 * s) + " 0 0 1 " + n(X(bx + 3.1)) + " " + n(Y(y0 + h - 1.6)) + "V" + n(Y(y0 + 0.2)) + 'Z"/>'; continue; }
        if (r === "grid" || r === "glazed") {
          b += rect(X(bx + 0.15), Y(y0 + h - 0.35), (bw - 0.3) * s, (h - (r === "glazed" ? 0.5 : 1.05)) * s, "dw-glass-f");
          if (r === "grid") b += line(X(bx + bw / 2), Y(y0 + h - 0.35), X(bx + bw / 2), Y(y0 + 0.7), "dw-l dw-l--thin");
        } else if (r === "band") {
          b += rect(X(bx), Y(y0 + h - 0.6), bw * s, (h - 1.5) * s, "dw-glass-f");
        } else if (r === "loggia") {
          if ((k + i) % 2 === 0) {
            b += rect(X(bx + 0.2), Y(y0 + h - 0.3), (bw - 0.4) * s, (h - 0.3) * s, "dw-loggia");
            b += line(X(bx + 0.2), Y(y0 + 1.05), X(bx + bw - 0.2), Y(y0 + 1.05), "dw-l");
            for (let q = 1; q < 6; q++) b += line(X(bx + 0.2 + q * (bw - 0.4) / 6), Y(y0 + 1.05), X(bx + 0.2 + q * (bw - 0.4) / 6), Y(y0), "dw-l dw-l--thin");
          } else b += rect(X(bx + 0.9), Y(y0 + h - 0.6), 1.8 * s, 1.9 * s, "dw-glass-f");
        } else {
          b += rect(X(bx + 1.1), Y(y0 + h - 0.7), 1.4 * s, 1.75 * s, "dw-glass-f");
        }
      }
      if (i > 0) b += line(X(0), Y(y0), X(wdt), Y(y0), "dw-l dw-l--thin");
    }
    b += rect(X(-0.15), Y(hgt), (wdt + 0.3) * s, 0.5 * s, "dw-fill-ink");
    b += line(X(-margin), Y(0), X(wdt + margin), Y(0), "dw-ground");
    b += tree(X(wdt + margin * 0.55), Y(0), s * 0.75);
    return svg(W, Hpx, b, o.label || "Facade", "dw-elevation");
  }

  /* Interior: a one-point perspective of a hall ----------------------------------------- */

  function interior(o) {
    o = o || {};
    const W = o.width || 900, H = o.height || 600, r = rng(o.seed || 4);
    const vx = W * (0.42 + r() * 0.16), vy = H * 0.52;
    const bw = W * 0.34, bh = H * 0.36;
    const bx = vx - bw / 2, by = vy - bh * 0.55;
    let b = "";
    // Back wall and its window
    b += rect(bx, by, bw, bh, "dw-facade");
    b += rect(bx + bw * 0.12, by + bh * 0.18, bw * 0.76, bh * 0.6, "dw-glass-f");
    for (let k = 1; k < 4; k++) b += line(bx + bw * 0.12 + (bw * 0.76 * k) / 4, by + bh * 0.18, bx + bw * 0.12 + (bw * 0.76 * k) / 4, by + bh * 0.78, "dw-l dw-l--thin");
    // Room edges to the corners
    [[0, 0, bx, by], [W, 0, bx + bw, by], [0, H, bx, by + bh], [W, H, bx + bw, by + bh]].forEach((q) => { b += line(q[0], q[1], q[2], q[3], "dw-l"); });
    // Ceiling beams and floor joints converging on the vanishing point
    for (let k = 1; k < 7; k++) {
      const t = k / 7;
      b += line(t * W, 0, bx + t * bw, by, "dw-l dw-l--thin");
      b += line(t * W, H, bx + t * bw, by + bh, "dw-l dw-l--thin");
    }
    // Columns receding
    for (let k = 0; k < 4; k++) {
      const t = Math.pow(0.62, k);
      const cxL = vx - (vx - W * 0.12) * t, cxR = vx + (W * 0.88 - vx) * t;
      const yt = vy - (vy - 0) * t * 0.98, yb = vy + (H - vy) * t * 0.98;
      const cw = 14 * t + 3;
      b += rect(cxL - cw / 2, yt, cw, yb - yt, "dw-fill-ink") + rect(cxR - cw / 2, yt, cw, yb - yt, "dw-fill-ink");
    }
    // Long table
    const ty = vy + bh * 0.42;
    b += '<polygon class="dw-room" points="' + pts([[vx - W * 0.2, H * 0.92], [vx + W * 0.2, H * 0.92], [vx + bw * 0.18, ty], [vx - bw * 0.18, ty]]) + '"/>';
    return svg(W, H, b, o.label, "dw-interior");
  }

  /* Wall detail at 1:5 ------------------------------------------------------------------- */

  function detail(o) {
    o = o || {};
    const W = o.width || 900, H = o.height || 640;
    const D = defs("dt");
    const layers = [
      { w: 102, fill: D.brick, label: "Brick, 102 mm, laid in lime mortar" },
      { w: 40, fill: null, label: "Ventilated cavity, 40 mm" },
      { w: 160, fill: D.ins, label: "Wood fibre insulation, 160 mm" },
      { w: 120, fill: "wood", label: "Cross-laminated timber wall, 120 mm" },
      { w: 15, fill: "plaster", label: "Clay plaster, 15 mm" },
    ];
    const total = layers.reduce((a, l) => a + l.w, 0);
    const s = (W * 0.42) / total;
    let x = 60, b = D.d;
    const y0 = 40, y1 = H - 40;
    layers.forEach((l, i) => {
      const w = l.w * s;
      if (l.fill === "wood") {
        b += rect(x, y0, w, y1 - y0, "dw-room");
        for (let k = 1; k < 5; k++) b += line(x + (w * k) / 5, y0, x + (w * k) / 5, y1, "dw-l dw-l--thin");
      } else if (l.fill === "plaster") b += rect(x, y0, w, y1 - y0, "dw-circ");
      else if (l.fill) b += rect(x, y0, w, y1 - y0, "dw-room", l.fill);
      b += line(x, y0, x, y1, "dw-l");
      // Leader to the label column
      const ly = 80 + i * ((H - 160) / (layers.length - 1));
      const lxEnd = W * 0.6;
      b += '<polyline class="dw-leader" points="' + pts([[x + w / 2, ly], [lxEnd - 14, ly]]) + '"/>';
      b += '<circle cx="' + n(x + w / 2) + '" cy="' + n(ly) + '" r="3" class="dw-fill-ink"/>';
      b += text(lxEnd, ly + 5, l.label, "dw-t");
      x += w;
    });
    b += line(x, y0, x, y1, "dw-l");
    // Window head: a lintel cutting through
    const lt = (y0 + y1) / 2;
    b += rect(60, lt, 102 * s, 22 * s, "dw-fill-ink");
    b += text(W * 0.6, H - 26, "Wall detail at window head, scale 1:5", "dw-t dw-t--s dw-t--muted");
    return svg(W, H, b, o.label || "Wall detail: brick, cavity, wood fibre insulation, timber wall and clay plaster", "dw-detail");
  }

  /* Site plan and map -------------------------------------------------------------------- */

  /** Top view of the same city, footprints only, the site in the accent. */
  function sitePlan(opts) {
    const o = opts || {};
    const L = o.layout || layoutCity(o);
    const W = o.width || 900, H = o.height || 640;
    const half = L.span / 2 + 0.9;
    const water = o.water !== false;
    const streetAt = (k) => -L.span / 2 + k * (L.block + L.street) - L.street / 2;
    // fill: a map crop that runs edge to edge; otherwise the whole plate, with water below.
    const s = o.fill ? W / (half * 2) : Math.min(W / (half * 2), H / (half * 2 + (water ? 1.2 : 0)));
    const ox = W / 2, oy = o.fill ? H * 0.42 : H / 2 - (water ? 0.6 * s : 0);
    const X = (v) => ox + v * s, Y = (v) => oy + v * s;
    const waterTop = o.fill ? Y(streetAt(o.waterAt || L.blocks - 2)) + 6 : Y(half);
    let b = "";
    b += rect(X(-half), Y(-half), half * 2 * s, half * 2 * s, "dw-plate");
    if (water) {
      b += rect(0, waterTop, W, Math.max(0, H - waterTop) + 2, "dw-water");
      if (o.waterLabel) b += text(W * 0.06, waterTop + Math.min(H - waterTop, 120) / 2 + 6, o.waterLabel, "dw-t dw-t--label dw-t--water");
    }
    L.context.forEach((c) => {
      if (water && Y(c.z + c.d / 2) > waterTop) return;
      b += rect(X(c.x - c.w / 2), Y(c.z - c.d / 2), c.w * s, c.d * s, c.h > 1.2 ? "dw-fp dw-fp--tall" : "dw-fp");
    });
    const st = L.site;
    b += rect(X(st.x - 0.04), Y(st.z - 0.04), (st.size + 0.08) * s, (st.size + 0.08) * s, "dw-site-pad");
    L.siteItems.forEach((c) => { b += rect(X(c.x - c.w / 2), Y(c.z - c.d / 2), c.w * s, c.d * s, "dw-fp-site"); });
    (o.streets || []).forEach((sn) => {
      const pos = streetAt(sn.at);
      if (sn.dir === "h") b += text(Math.max(X(-half + 0.3), 16), Y(pos) + 4, sn.name, "dw-t dw-t--s dw-t--street");
      else {
        const y = o.fill ? waterTop - 14 : Y(half - 0.3);
        b += '<text class="dw-t dw-t--s dw-t--street" transform="translate(' + n(X(pos) + 4) + " " + n(y) + ') rotate(-90)">' + esc(sn.name) + "</text>";
      }
    });
    if (o.pin) {
      const px = X(st.x + st.size / 2), py = Y(st.z + st.size / 2);
      b += '<g class="dw-pin"><circle cx="' + n(px) + '" cy="' + n(py) + '" r="10" class="dw-pin-dot"/><circle cx="' + n(px) + '" cy="' + n(py) + '" r="3.5" class="dw-pin-core"/></g>';
      const lx = px + 18, ly = py - 20;
      b += rect(lx - 8, ly - 17, o.pin.length * 7.3 + 16, 26, "dw-pin-label");
      b += text(lx, ly + 1, o.pin, "dw-t dw-t--pin");
    }
    b += northArrow(W - 34, 40, 12);
    return svg(W, H, b, o.label || "Site plan", "dw-siteplan" + (o.fill ? " dw-clip" : ""));
  }

  /* Residences stack --------------------------------------------------------------------- */

  /**
   * The tower's front elevation with every home as a cell. units: rows from content.js.
   * opts: { width, selected, visible: Set of ids, label }.
   */
  function stack(units, opts) {
    const o = opts || {};
    const W = o.width || 640;
    const floors = {};
    units.forEach((u) => { (floors[u[1]] = floors[u[1]] || []).push(u); });
    const levels = Object.keys(floors).map(Number).sort((a, b) => a - b);
    const top = levels[levels.length - 1];
    const rowH = 30, podH = 34, gap = 4;
    const bodyW = W * 0.62, x0 = (W - bodyW) / 2;
    const H = 40 + (top - 1) * (rowH + gap) + podH * 2 + 60;
    const yOf = (f) => 40 + (top - f) * (rowH + gap);
    let b = "";
    const tw = bodyW + 24;
    b += rect(x0 - 12, 32, tw, yOf(1) - 32 + 2, "dw-facade");
    levels.forEach((f) => {
      const row = floors[f];
      const sum = row.reduce((a, u) => a + u[3], 0);
      let x = x0;
      row.forEach((u) => {
        const w = (u[3] / sum) * bodyW;
        const vis = !o.visible || o.visible.has(u[0]);
        const cls = "stack-unit is-" + u[7] + (o.selected === u[0] ? " is-selected" : "") + (vis ? "" : " is-muted");
        b += '<g class="' + cls + '" data-unit="' + esc(u[0]) + '">';
        b += rect(x + gap / 2, yOf(f), w - gap, rowH, "stack-cell");
        if (u[7] === "reserved") b += line(x + gap / 2 + 4, yOf(f) + rowH - 5, x + w - gap / 2 - 4, yOf(f) + rowH - 5, "stack-mark");
        if (u[7] === "sold") b += line(x + gap / 2 + 6, yOf(f) + rowH / 2, x + w - gap / 2 - 6, yOf(f) + rowH / 2, "stack-mark stack-mark--sold");
        b += text(x + 8, yOf(f) + rowH / 2 + 4.5, u[0], "dw-t dw-t--s stack-id");
        b += "</g>";
        x += w;
      });
      b += text(x0 - 22, yOf(f) + rowH / 2 + 4.5, String(f), "dw-t dw-t--s dw-t--muted", "end");
    });
    // Podium: two storeys of shops and entrance, not for sale
    const py = yOf(1);
    b += rect(x0 - 12, py, tw, podH * 2, "dw-podium");
    for (let k = 0; k < 6; k++) {
      const ax = x0 - 4 + k * (tw / 6);
      b += '<path class="dw-glass-f" d="M' + n(ax + 6) + " " + n(py + podH * 2 - 2) + "V" + n(py + 24) + "A" + n(tw / 12 - 10) + " " + n(tw / 12 - 10) + " 0 0 1 " + n(ax + tw / 6 - 14) + " " + n(py + 24) + "V" + n(py + podH * 2 - 2) + 'Z"/>';
    }
    b += line(0, py + podH * 2, W, py + podH * 2, "dw-ground");
    b += text(W / 2, py + podH * 2 + 22, "Shops, entrance and bike store on the two podium floors", "dw-t dw-t--s dw-t--muted", "middle");
    return svg(W, H, b, o.label || "Elevation of the tower showing every home by floor", "dw-stack");
  }

  /* Placeholders for photograph slots ---------------------------------------------------- */

  /** Draw the stand-in for a photograph from the project's own data. */
  function placeholder(project, slot, o) {
    o = o || {};
    const W = o.width || 900, H = o.height || 600;
    switch (slot.view) {
      case "section": return section(project.section, { width: W, label: slot.alt });
      case "loggia": return elevation({ floors: 3, bays: 3, rhythm: "loggia" }, { width: W, height: H, label: slot.alt });
      case "court": return axon({ blocks: 3, seed: project.massing.seed, form: project.massing.form, width: W, height: H, label: slot.alt, pad: 0.04 });
      case "hall": return interior({ width: W, height: H, seed: project.massing.seed, label: slot.alt });
      case "detail": return detail({ width: W, height: H, label: slot.alt });
      case "elevation":
      default: return elevation(project.elevation, { width: W, height: H, label: slot.alt });
    }
  }

  window.AtriumDraw = {
    layoutCity: layoutCity,
    siteForm: siteForm,
    axon: axon,
    plan: plan,
    section: section,
    elevation: elevation,
    interior: interior,
    detail: detail,
    sitePlan: sitePlan,
    stack: stack,
    placeholder: placeholder,
    fmtArea: fmtArea,
    esc: esc,
    LOT: LOT,
    BLOCK: BLOCK,
    SITE_SLOTS: SITE_SLOTS,
  };
})();
