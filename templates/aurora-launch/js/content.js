/*
  content.js: everything about the launch in one place. Both pages read it (js/render.js and js/light.js).
  Every name, date, price and spec here is SAMPLE content: replace it with your own.
  Original work for Cardzo. MIT licence.
*/
window.SUNDIAL = {
  product: "Sundial",
  currency: "$",
  launch: "2027-03-03T10:00:00",       // launch day (local time): the countdown runs to this
  earlyPrice: 289,
  laterPrice: 349,
  maxQty: 4,

  // The lamp's day: colour temperature (kelvin) and brightness (percent) at each hour. Sample curve.
  day: [
    { t: 7, k: 5000, b: 60, name: "Dawn daylight" },
    { t: 9, k: 5800, b: 85, name: "Focus morning" },
    { t: 12, k: 6500, b: 100, name: "Clear noon" },
    { t: 15, k: 5600, b: 90, name: "Long afternoon" },
    { t: 17, k: 4500, b: 80, name: "Golden hour" },
    { t: 19, k: 3500, b: 65, name: "Sunset" },
    { t: 21, k: 2700, b: 45, name: "Wind down" },
    { t: 22, k: 2400, b: 30, name: "Low amber" },
    { t: 23, k: 2200, b: 18, name: "Night light" }
  ],

  finishes: [
    { id: "bone", name: "Bone", note: "Matte powder coat", swatch: "#E9E2D3", arm: "#CFC6B4" },
    { id: "graphite", name: "Graphite", note: "Anodised dark", swatch: "#3A3D44", arm: "#575B64" },
    { id: "sage", name: "Sage", note: "Soft green", swatch: "#93B5A1", arm: "#7FA08D" }
  ],

  plan: [
    { date: "2026-10-01", title: "Waitlist opens", text: "Leave an email. No deposit, no card." },
    { date: "2027-03-03", title: "Early-bird reservations", text: "The waitlist gets the early price for the first batch." },
    { date: "2027-05-17", title: "First batch ships", text: "Lamps leave in the order they were reserved." },
    { date: "2027-08-02", title: "General sale", text: "Sundial at the full price, here and in a few small shops." }
  ]
};

/* Shared helpers: the day curve and real colour temperature maths. */
(function (S) {
  // Interpolate the day curve at an hour (7..23, decimals allowed).
  S.at = function (h) {
    var d = S.day, i = 0;
    if (h <= d[0].t) return { k: d[0].k, b: d[0].b, name: d[0].name, h: h };
    if (h >= d[d.length - 1].t) { var z = d[d.length - 1]; return { k: z.k, b: z.b, name: z.name, h: h }; }
    while (d[i + 1].t < h) i++;
    var a = d[i], c = d[i + 1], f = (h - a.t) / (c.t - a.t);
    return { k: Math.round((a.k + (c.k - a.k) * f) / 50) * 50, b: Math.round(a.b + (c.b - a.b) * f), name: f < 0.5 ? a.name : c.name, h: h };
  };
  // Black-body colour for a temperature in kelvin (Tanner Helland's fit), as [r, g, b].
  S.rgb = function (k) {
    var t = k / 100, r, g, b;
    r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
    g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
    return [r, g, b].map(function (v) { return Math.max(0, Math.min(255, Math.round(v))); });
  };
  S.clock = function (h) {
    var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    if (mm === 60) { hh++; mm = 0; }
    return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
  };
})(window.SUNDIAL);
