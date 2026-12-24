/*
  sprites.js: every piece of art on the site, drawn in code at low resolution and scaled up with
  crisp pixels (CSS image-rendering: pixelated). Original pixel art for this template.

  window.PIX.sprite(name, frame)  -> a <canvas> of that sprite (1 canvas pixel = 1 art pixel)
  window.PIX.hero(canvas)         -> paints the hero night scene (320 x 120)
  window.PIX.shot(canvas, name)   -> paints a snapshot scene (160 x 90): pond, kitchen, bridge, glade
  window.PIX.LAYOUT               -> where the hero's lanterns, window and path sit, in art pixels

  A sprite is rows of characters; each character is a palette key, "." is transparent.
  To change a character, edit its rows below (keep every row the same length).
*/
(function () {
  var P = {
    k: "#0E1022", n: "#1B1F3B", N: "#252A4E", s: "#3B4170", S: "#565C92", t: "#2E5E6E", T: "#3F7F8C",
    g: "#F2C14E", G: "#FFE29A", o: "#E07A3F", m: "#7BA05B", M: "#4E7340", p: "#F4E9D0", r: "#9E3B2E",
    w: "#6B4A35", W: "#8C6646", c: "#F2D2A9", h: "#8A8FA8", H: "#C9CBD8", l: "#E8B4C0", b: "#2A2F55", y: "#9FC4D6",
  };

  var S = {
    pip: [
      [
        ".....kk.....",
        "....krrk....",
        "...krrrrk...",
        "..krrrrrrk..",
        "..krcccccrk.",
        "..krckcckrk.",
        "..krcccccrk.",
        "...krrrrrk..",
        "..kttttttk..",
        ".ktTttttttk.",
        ".ktTtttttkgk",
        ".ktttttttkGk",
        "..kttttttkgk",
        "..kttttttk..",
        "...kw..wk...",
        "...kk..kk...",
      ],
      [
        ".....kk.....",
        "....krrk....",
        "...krrrrk...",
        "..krrrrrrk..",
        "..krcccccrk.",
        "..krckcckrk.",
        "..krcccccrk.",
        "...krrrrrk..",
        "..kttttttk..",
        ".ktTttttttk.",
        ".ktTtttttkgk",
        ".ktttttttkGk",
        "..kttttttkgk",
        "..kttttttk..",
        "..kw....wk..",
        "..kk....kk..",
      ],
    ],
    barnaby: [[
      "..kk......kk..",
      ".khhk....khhk.",
      ".khHHkkkkHHhk.",
      "..kHHHHHHHHk..",
      ".kHkkHHHHkkHk.",
      ".kHkpkHHkpkHk.",
      ".kHHkkHHkkHHk.",
      "..kHHHkkHHHk..",
      "...kHHHHHHk...",
      "..kwwwwwwwwk..",
      ".kwwwgwwgwwwk.",
      ".kwwwwwwwwwwk.",
      "..kwwwwwwwwk..",
      "...kk....kk...",
    ]],
    mallow: [[
      "...k......k...",
      "....k....k....",
      ".kkk.kkkk.kkk.",
      "kllkkppppkkllk",
      "kllllkppkllllk",
      "kllpllkkllpllk",
      "kllllkppkllllk",
      ".kllkppppkllk.",
      "..kk.kppk.kk..",
      ".....kkkk.....",
    ]],
    sylvan: [[
      "....kkkkkk....",
      "..kkmmmmmmkk..",
      ".kmmMmmmmMmmk.",
      "kmmmmmMmmmmmmk",
      "kmMmmmmmmmMmmk",
      "kmmmkkmmkkmmmk",
      "kmmmkGmmkGmmmk",
      "kmmmmmmmmmmmmk",
      "kMmmmmkkmmmmMk",
      ".kmmmmmmmmmmk.",
      ".kmMmmmmmmMmk.",
      "..kmmmmmmmmk..",
      "..kMmk..kmMk..",
      "..kkk....kkk..",
    ]],
    corvus: [[
      "...kkkkk....",
      "..kbbbbbk...",
      ".kbbbbbbbk..",
      ".kbpkbbbbk..",
      ".kbbbbbbbkoo",
      ".kbbbbbbbkk.",
      "..kbbbbbbk..",
      "..kbsbbsbk..",
      "...kbbbbk...",
      "...ko..ok...",
    ]],
    flame: [[
      "..G..",
      ".GgG.",
      ".ggg.",
      "..o..",
    ]],
    lamp: [[
      ".kkkkk.",
      "kSnnnSk",
      "kSnnnSk",
      "kSnnnSk",
      ".kkkkk.",
      "...w...",
      "...w...",
      "...w...",
      "...w...",
      "...w...",
      "..www..",
    ]],
    lampLit: [[
      ".kkkkk.",
      "kSGgGSk",
      "kSgogSk",
      "kSGgGSk",
      ".kkkkk.",
      "...w...",
      "...w...",
      "...w...",
      "...w...",
      "...w...",
      "..www..",
    ]],
    heart: [[
      ".kk.kk.",
      "kgGkgGk",
      "kggggGk",
      ".kgggk.",
      "..kgk..",
      "...k...",
    ]],
  };

  function sprite(name, frame) {
    var rows = S[name][frame || 0];
    var c = document.createElement("canvas");
    c.width = rows[0].length; c.height = rows.length;
    var x = c.getContext("2d");
    rows.forEach(function (row, j) {
      for (var i = 0; i < row.length; i++) {
        var ch = row[i];
        if (ch === "." || !P[ch]) continue;
        x.fillStyle = P[ch]; x.fillRect(i, j, 1, 1);
      }
    });
    c.className = "px sprite sprite--" + name;
    return c;
  }

  /* A seeded random, so the scenes look the same on every load. */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  function rect(x, c, a, b, w, h) { x.fillStyle = c; x.fillRect(a, b, w, h); }
  function dither(x, c, a, b, w, h, phase) {
    x.fillStyle = c;
    for (var j = b; j < b + h; j++) for (var i = a + ((j + (phase || 0)) % 2); i < a + w; i += 2) x.fillRect(i, j, 1, 1);
  }
  function bands(x, W, colors, top, bottom) {
    var h = (bottom - top) / colors.length;
    colors.forEach(function (c, i) {
      rect(x, c, 0, Math.round(top + i * h), W, Math.ceil(h));
      if (i > 0) dither(x, c, 0, Math.round(top + i * h) - 2, W, 2, i);
    });
  }
  function stars(x, W, H, n, seed) {
    var r = rng(seed);
    for (var i = 0; i < n; i++) {
      var a = Math.floor(r() * W), b = Math.floor(r() * H);
      rect(x, r() > 0.8 ? P.G : P.H, a, b, 1, 1);
    }
  }
  function ridge(x, W, base, amp, step, color, seed) {
    var r = rng(seed), h = base;
    for (var i = 0; i < W; i += step) {
      h += Math.round((r() - 0.5) * amp);
      h = Math.max(base - amp * 2, Math.min(base + 4, h));
      rect(x, color, i, h, step, 200);
    }
  }
  function pine(x, a, base, height, c1, c2) {
    for (var j = 0; j < height; j++) {
      var half = Math.floor((j % 6) / 2) + Math.floor(j / 6) + 1;
      rect(x, c1, a - half, base - height + j, half * 2 + 1, 1);
      rect(x, c2, a - half, base - height + j, 1, 1);
    }
    rect(x, P.w, a, base, 1, 3);
  }
  function circle(x, cx, cy, r, c) {
    for (var j = -r; j <= r; j++) for (var i = -r; i <= r; i++) if (i * i + j * j <= r * r) rect(x, c, cx + i, cy + j, 1, 1);
  }

  var LAYOUT = {
    W: 360, H: 200,
    path: 168,               /* y where Pip's feet touch the path */
    lanterns: [96, 150, 204, 258],
    window: { x: 314, y: 140, w: 9, h: 8 },
    start: 30, end: 296,
  };

  function prep(canvas) { canvas.width = LAYOUT.W; canvas.height = LAYOUT.H; return canvas.getContext("2d"); }

  /* The hero scene in four layers (sky, far woods, near woods, ground) so they can move at
     different speeds. Each layer is transparent where the layer behind shows through. */
  function heroLayers(c) {
    var W = LAYOUT.W, H = LAYOUT.H, x, r, i;
    x = prep(c.sky);
    bands(x, W, [P.k, "#101330", "#141838", P.n, "#20264A", "#2A3060"], 0, 150);
    stars(x, W, 110, 120, 7);
    circle(x, 334, 26, 9, P.G); circle(x, 338, 23, 8, "#101330");
    x = prep(c.far);
    ridge(x, W, 118, 7, 4, "#2B3768", 11);
    r = rng(3);
    for (i = 2; i < W; i += 6 + Math.floor(r() * 5)) pine(x, i, 142 - Math.floor(r() * 6), 22 + Math.floor(r() * 18), "#2F5468", "#3C6A7C");
    x = prep(c.mid);
    r = rng(5);
    for (i = 0; i < W; i += 11 + Math.floor(r() * 8)) {
      if (i > 296) continue;
      pine(x, i, 156 - Math.floor(r() * 4), 30 + Math.floor(r() * 26), "#173440", "#21495A");
    }
    x = prep(c.ground);
    rect(x, P.k, 0, 158, W, 42);
    var q = rng(9);
    for (i = 0; i < W; i += 1) { var h = Math.floor(q() * 3); rect(x, P.k, i, 158 - h, 1, h); if (q() > 0.86) rect(x, P.k, i, 153 - Math.floor(q() * 4), 1, 6); }
    dither(x, "#14172C", 0, 170, W, 2, 0);
    for (i = 0; i < 70; i++) rect(x, q() > 0.5 ? "#1C2238" : "#232A44", Math.floor(q() * W), 174 + Math.floor(q() * 24), 2, 1);
    /* the cottage, far right */
    var cx = 302;
    rect(x, P.k, cx - 1, 133, 44, 26); rect(x, "#2A2030", cx, 134, 42, 25);
    for (var j = 0; j < 14; j++) rect(x, P.k, cx - 4 + j, 134 - j, 50 - j * 2, 1);
    rect(x, P.k, cx + 32, 112, 6, 12);
    rect(x, P.k, LAYOUT.window.x - 1, LAYOUT.window.y - 1, LAYOUT.window.w + 2, LAYOUT.window.h + 2);
    rect(x, "#1A1F3A", LAYOUT.window.x, LAYOUT.window.y, LAYOUT.window.w, LAYOUT.window.h);
    rect(x, P.k, LAYOUT.window.x + 4, LAYOUT.window.y, 1, LAYOUT.window.h);
    /* lantern posts */
    LAYOUT.lanterns.forEach(function (lx) {
      rect(x, P.k, lx, 146, 2, 13); rect(x, P.k, lx - 3, 140, 8, 7); rect(x, "#20264A", lx - 2, 141, 6, 5);
    });
  }

  function shot(canvas, name) {
    var W = 160, H = 90;
    canvas.width = W; canvas.height = H;
    var x = canvas.getContext("2d"), r = rng(name.length * 31);
    if (name === "pond") {
      bands(x, W, ["#2E3460", "#5A4A6E", "#B0605A", P.o], 0, 48);
      circle(x, 118, 40, 7, P.G);
      ridge(x, W, 46, 4, 3, "#30366A", 3);
      rect(x, P.t, 0, 50, W, 40);
      for (var i = 0; i < 26; i++) rect(x, i % 3 ? P.T : P.o, Math.floor(r() * W), 54 + Math.floor(r() * 34), 3 + Math.floor(r() * 9), 1);
      rect(x, P.w, 14, 26, 30, 26); dither(x, P.W, 14, 26, 30, 26, 0);
      for (var j = 0; j < 9; j++) rect(x, P.r, 10 + j, 26 - j, 38 - j * 2, 1);
      circle(x, 48, 46, 9, P.k); circle(x, 48, 46, 7, P.w); circle(x, 48, 46, 2, P.k);
      for (var s = 0; s < 8; s++) rect(x, P.k, 48 - 7 + s * 2, 46, 1, 1);
      for (var e = 0; e < 14; e++) { var rx = 70 + Math.floor(r() * 80); rect(x, P.M, rx, 44 - Math.floor(r() * 6), 1, 12); }
    } else if (name === "kitchen") {
      rect(x, P.s, 0, 0, W, H); dither(x, "#30366A", 0, 0, W, H, 0);
      rect(x, P.w, 0, 64, W, 26); dither(x, P.W, 0, 64, W, 4, 1);
      rect(x, P.k, 96, 12, 40, 30); rect(x, P.n, 98, 14, 36, 26); stars(x, 36, 20, 6, 4);
      rect(x, P.k, 115, 14, 2, 26); rect(x, P.k, 98, 26, 36, 2);
      rect(x, P.W, 10, 20, 70, 3);
      var jars = [P.m, P.o, P.l, P.g, P.T, P.r];
      for (var a = 0; a < 6; a++) { rect(x, P.k, 12 + a * 11, 10, 8, 10); rect(x, jars[a], 13 + a * 11, 12, 6, 8); }
      rect(x, P.k, 20, 46, 50, 18); rect(x, "#2A2F55", 22, 48, 46, 16); rect(x, P.o, 30, 56, 6, 4); rect(x, P.g, 31, 57, 4, 2);
      circle(x, 46, 40, 7, P.k); rect(x, P.k, 52, 36, 7, 2); rect(x, P.k, 42, 31, 8, 2);
      for (var st = 0; st < 3; st++) rect(x, P.H, 58 + st * 2, 30 - st * 5, 2, 3);
      for (var hb = 0; hb < 5; hb++) rect(x, P.m, 140 + (hb % 2) * 4, 8 + hb * 4, 3, 2);
    } else if (name === "bridge") {
      bands(x, W, [P.k, "#13162E", P.n], 0, 50); stars(x, W, 40, 30, 12);
      ridge(x, W, 44, 4, 3, "#30366A", 8);
      rect(x, P.t, 0, 56, W, 34);
      for (var w = 0; w < 18; w++) rect(x, P.T, Math.floor(r() * W), 60 + Math.floor(r() * 28), 4 + Math.floor(r() * 8), 1);
      rect(x, P.s, 0, 48, W, 8); dither(x, P.S, 0, 48, W, 1, 0);
      rect(x, P.s, 46, 44, 68, 18); dither(x, P.S, 46, 44, 68, 2, 0); rect(x, P.k, 46, 43, 68, 1);
      circle(x, 80, 66, 13, P.k); circle(x, 80, 66, 12, P.t);
      for (var bw = 0; bw < 5; bw++) rect(x, P.T, 72 + bw * 3, 62 + (bw % 2) * 3, 2, 1);
      [40, 120].forEach(function (lx) { rect(x, P.w, lx, 30, 2, 18); rect(x, P.k, lx - 3, 24, 8, 7); rect(x, P.g, lx - 2, 25, 6, 5); rect(x, P.G, lx - 1, 26, 4, 3); dither(x, P.g, lx - 6, 21, 14, 13, 0); rect(x, P.k, lx - 3, 24, 8, 1); });
    } else {
      bands(x, W, [P.k, "#13162E", P.n, P.N], 0, 70); stars(x, W, 30, 20, 21);
      var rr = rng(17);
      for (var p = 0; p < W; p += 8 + Math.floor(rr() * 5)) pine(x, p, 70, 20 + Math.floor(rr() * 18), P.t, P.T);
      rect(x, P.M, 0, 70, W, 20); dither(x, P.m, 0, 70, W, 2, 0);
      rect(x, P.r, 70, 74, 10, 4); rect(x, P.p, 72, 75, 2, 1); rect(x, P.p, 76, 76, 1, 1); rect(x, P.p, 74, 78, 2, 5);
      for (var f = 0; f < 22; f++) { var fx = Math.floor(rr() * W), fy = 20 + Math.floor(rr() * 50); rect(x, P.G, fx, fy, 1, 1); dither(x, P.g, fx - 1, fy - 1, 3, 3, 1); }
    }
  }

  window.PIX = { sprite: sprite, heroLayers: heroLayers, shot: shot, LAYOUT: LAYOUT, palette: P };
})();
