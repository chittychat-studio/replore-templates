/*
  data.js: works out the numbers the dashboard shows from content.js, so nothing on screen is typed in twice.
    SF.day()          hour by hour for today: made, used, and where it went (arrays to homes, to battery, to grid,
                      battery to homes, grid to homes) with the battery's charge after each hour
    SF.totals(range)  the four tiles for "today", "week" or "month"
    SF.series(range)  the chart's points and labels
    SF.now()          the dashboard's clock: SUNFIELD.clock ("13:20" by default, so the sample reads as a sunny
                      afternoon) or the visitor's real time when SUNFIELD.clock is "live"
  Classic script (works from disk). Original work for Cardzo. MIT licence.
*/
(function () {
  var S = window.SUNFIELD;
  if (!S) return;
  var r2 = function (n) { return Math.round(n * 100) / 100; };

  function day() {
    var b = S.battery, soc = b.start, out = [];
    for (var h = 0; h < 24; h++) {
      var g = S.today.gen[h], u = S.today.use[h];
      var f = { h: h, gen: g, use: u, ah: Math.min(g, u), ab: 0, ag: 0, bh: 0, gh: 0 };
      if (g > u) {
        var sur = g - u;
        f.ab = Math.min(sur, b.maxRate, b.capacity - soc);
        soc += f.ab; f.ag = sur - f.ab;
      } else if (u > g) {
        var def = u - g;
        f.bh = Math.min(def, b.maxRate, soc);
        soc -= f.bh; f.gh = def - f.bh;
      }
      f.soc = soc; f.socPct = Math.round(soc / b.capacity * 100);
      ["ah", "ab", "ag", "bh", "gh"].forEach(function (k) { f[k] = r2(f[k]); });
      out.push(f);
    }
    return out;
  }

  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }

  function totals(range) {
    if (range === "today") {
      // so far today: whole hours before the clock plus the part of the current hour
      var n = now(), d = day(), k = n.h + n.m / 60;
      var upTo = function (arr) { return arr.reduce(function (s, v, i) { return s + v * Math.max(0, Math.min(1, k - i)); }, 0); };
      var gen = upTo(S.today.gen);
      d = { ab: upTo(d.map(function (x) { return x.ab; })), ag: upTo(d.map(function (x) { return x.ag; })) };
      return [
        { k: "Made so far", v: gen.toFixed(1), u: "MWh", tone: "sun" },
        { k: "Into the battery", v: d.ab.toFixed(1), u: "MWh", tone: "lake" },
        { k: "Sold to the grid", v: d.ag.toFixed(1), u: "MWh" },
        { k: "Carbon avoided", v: (gen * S.carbonFactor).toFixed(1), u: "t CO2" }
      ];
    }
    var src = S[range], g = sum(src.gen), u = sum(src.use), best = Math.max.apply(null, src.gen);
    return [
      { k: "Made", v: g.toFixed(0), u: "MWh", tone: "sun" },
      { k: "Used", v: u.toFixed(0), u: "MWh", tone: "lake" },
      { k: "Best day", v: best.toFixed(1), u: "MWh" },
      { k: "Carbon avoided", v: (g * S.carbonFactor).toFixed(1), u: "t CO2" }
    ];
  }

  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function series(range) {
    if (range === "today") {
      return { gen: S.today.gen, use: S.today.use, unit: "MW", labels: S.today.gen.map(function (_, h) { return String(h).padStart(2, "0") + ":00"; }), tick: innerWidth < 600 ? 6 : 3 };
    }
    var src = S[range], n = src.gen.length, now = new Date();
    var labels = src.gen.map(function (_, i) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (n - 1 - i));
      return range === "week" ? DAYS[d.getDay()] + " " + d.getDate() : d.getDate() + "/" + (d.getMonth() + 1);
    });
    return { gen: src.gen, use: src.use, unit: "MWh", labels: labels, tick: range === "week" ? (innerWidth < 600 ? 2 : 1) : (innerWidth < 600 ? 10 : 5) };
  }

  function now() {
    var c = S.clock || "13:20", h, m;
    if (c === "live") { var d = new Date(); h = d.getHours(); m = d.getMinutes(); }
    else { var p = c.split(":"); h = +p[0]; m = +p[1]; }
    var t = h + m / 60, i = Math.min(22, Math.floor(t)), k = t - i;
    var lerp = function (a) { return a[i] + (a[i + 1] - a[i]) * k; };
    return { h: h, m: m, label: String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"), gen: lerp(S.today.gen), use: lerp(S.today.use), hour: Math.min(23, h) };
  }

  window.SF = { day: day, totals: totals, series: series, now: now, installed: S.arrays.reduce(function (s, a) { return s + a.kwp; }, 0) / 1000 };
})();
