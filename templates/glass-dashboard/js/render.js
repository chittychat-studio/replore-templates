/*
  render.js: draws the dashboard from content.js (window.SUNFIELD) and data.js (window.SF), and runs its controls.
    - [data-range]: Today / 7 days / 30 days; redraws the tiles and the chart and fires "sunfield:range"
    - [data-greeting], [data-live], [data-spark]: the headline, output now and the last twelve hours
    - [data-chart]: area chart of made against used; drag, hover or use the arrow keys to pick an hour (or a day);
      fires "sunfield:hour" so the energy flow map follows
    - [data-flow]: line weights and the readout for the picked hour (the moving dots are added by enhance.js)
    - [data-ring], [data-arrays], [data-queue] (done toggles), [data-members]
    - arrays.html: [data-alist] + [data-adetail]: pick an array; string heat map; schedule a visit
  Classic script (works from disk). Original work for Cardzo. MIT licence.
*/
(function () {
  var S = window.SUNFIELD, F = window.SF;
  if (!S || !F) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var NS = "http://www.w3.org/2000/svg";
  var range = "today";
  var DAY = F.day(), NOW = F.now();

  // ---------- header numbers ----------
  function greeting() {
    var g = NOW.gen, u = NOW.use, soc = DAY[NOW.hour].socPct, line;
    if (g > u * 1.05) line = "The arrays are making more than the village uses.";
    else if (g > 0.05) line = "The sun is covering " + Math.round(g / u * 100) + " percent of what the village uses.";
    else if (soc > 5) line = "The sun is down. The battery is carrying the village.";
    else line = "Night. The village runs on the grid until morning.";
    var el = $("[data-greeting]"); if (el) el.textContent = line;
    var lab = $("[data-today-label]");
    if (lab) lab.textContent = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) + ", " + NOW.label;
    var live = $("[data-live]"); if (live) live.textContent = NOW.gen.toFixed(2);
    var sub = $("[data-live-sub]"); if (sub) sub.textContent = "of " + F.installed.toFixed(2) + " MW installed, " + Math.round(NOW.gen / F.installed * 100) + " percent";
    spark();
  }
  function spark() {
    var line = $("[data-spark]"), area = $("[data-spark-area]");
    if (!line) return;
    var pts = [], h0 = Math.max(0, NOW.h - 11);
    for (var h = h0; h <= NOW.h; h++) pts.push(h === NOW.h ? NOW.gen : S.today.gen[h]);
    var max = 2.5, n = pts.length - 1 || 1;
    var d = pts.map(function (v, i) { return (i ? "L" : "M") + (i / n * 240).toFixed(1) + " " + (52 - v / max * 46).toFixed(1); }).join(" ");
    line.setAttribute("d", d); area.setAttribute("d", d + " L240 56 L0 56 Z");
  }
  function tiles() {
    var dl = $("[data-tiles]"); if (!dl) return;
    dl.innerHTML = F.totals(range).map(function (t) {
      return '<div class="tile' + (t.tone ? " tile--" + t.tone : "") + '"><dt>' + esc(t.k) + '</dt><dd><span data-tile-v>' + esc(t.v) + "</span><small>" + esc(t.u) + "</small></dd></div>";
    }).join("");
  }

  // ---------- chart ----------
  var chartState = { idx: 0, n: 24, series: null };
  function chart() {
    var box = $("[data-chart]"), svg = $("[data-chart-svg]");
    if (!box || !svg) return;
    var s = F.series(range), n = s.gen.length, W = 800, H = 280, top = 14, max = range === "today" ? 2.5 : 20;
    chartState.n = n; chartState.series = s;
    var X = function (i) { return i / (n - 1) * W; }, Y = function (v) { return H - v / max * (H - top); };
    var path = function (a) { return a.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); }).join(" "); };
    var gridY = [0.25, 0.5, 0.75, 1].map(function (k) { return '<line class="grid" x1="0" x2="' + W + '" y1="' + Y(max * k).toFixed(1) + '" y2="' + Y(max * k).toFixed(1) + '"/>'; }).join("");
    var nowX = range === "today" ? X(NOW.h + NOW.m / 60) : W;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.innerHTML = '<defs><linearGradient id="gGen" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--sun)" stop-opacity="0.55"/><stop offset="1" stop-color="var(--sun)" stop-opacity="0.02"/></linearGradient>' +
      '<clipPath id="past"><rect x="0" y="0" width="' + nowX.toFixed(1) + '" height="' + H + '"/></clipPath><clipPath id="future"><rect x="' + nowX.toFixed(1) + '" y="0" width="' + (W - nowX).toFixed(1) + '" height="' + H + '"/></clipPath></defs>' +
      gridY +
      '<g clip-path="url(#past)"><path class="area" data-area d="' + path(s.gen) + " L" + W + " " + H + " L0 " + H + ' Z"/><path class="gen" data-gen d="' + path(s.gen) + '"/><path class="use" d="' + path(s.use) + '"/></g>' +
      '<g clip-path="url(#future)" class="future"><path class="area" d="' + path(s.gen) + " L" + W + " " + H + " L0 " + H + ' Z"/><path class="gen" d="' + path(s.gen) + '"/><path class="use" d="' + path(s.use) + '"/></g>';
    // axis labels and the cursor are HTML so the text never stretches
    var old = box.querySelectorAll(".axis, .cursor, .nowmark"); old.forEach(function (e) { e.remove(); });
    var axis = document.createElement("div"); axis.className = "axis"; axis.setAttribute("aria-hidden", "true");
    axis.innerHTML = s.labels.map(function (l, i) { return i % s.tick === 0 ? '<span style="left:' + (i / (n - 1) * 100) + '%">' + esc(l) + "</span>" : ""; }).join("");
    var yax = document.createElement("div"); yax.className = "axis axis--y"; yax.setAttribute("aria-hidden", "true");
    yax.innerHTML = [0.5, 1].map(function (k) { return '<span style="top:' + ((1 - k) * (1 - top / H) * 100 + top / H * 100) + '%">' + (max * k) + " " + s.unit + "</span>"; }).join("");
    var cur = document.createElement("div"); cur.className = "cursor"; cur.setAttribute("aria-hidden", "true"); cur.innerHTML = '<span class="cursor__dot cursor__dot--gen"></span><span class="cursor__dot cursor__dot--use"></span>';
    box.append(axis, yax, cur);
    if (range === "today") { var nm = document.createElement("div"); nm.className = "nowmark"; nm.style.left = (nowX / W * 100) + "%"; nm.innerHTML = "<span>Now</span>"; nm.setAttribute("aria-hidden", "true"); box.appendChild(nm); }
    box.setAttribute("tabindex", "0"); box.setAttribute("role", "slider");
    box.setAttribute("aria-label", range === "today" ? "Hour of the day" : "Day");
    box.setAttribute("aria-valuemin", "0"); box.setAttribute("aria-valuemax", String(n - 1));
    var title = $("[data-curve-title]"); if (title) title.textContent = range === "today" ? "Today, hour by hour" : range === "week" ? "The last 7 days" : "The last 30 days";
    var hint = $("[data-hint]"); if (hint) hint.textContent = range === "today" ? "Drag or hover across the day to see where the energy went at each hour. Arrow keys work too. After the Now line it is the forecast." : "Daily totals. Switch to Today to replay a single day on the flow map.";
    pick(range === "today" ? NOW.hour : n - 1, true);
  }
  function pick(i, quiet) {
    var box = $("[data-chart]"), s = chartState.series; if (!box || !s) return;
    i = Math.max(0, Math.min(chartState.n - 1, i)); chartState.idx = i;
    var max = range === "today" ? 2.5 : 20, x = i / (chartState.n - 1) * 100;
    var cur = $(".cursor", box); cur.style.transform = "translateX(" + x.toFixed(2) + "cqw)";
    cur.style.left = "0";
    var dots = cur.querySelectorAll(".cursor__dot");
    dots[0].style.top = (100 - s.gen[i] / max * 95) + "%"; dots[1].style.top = (100 - s.use[i] / max * 95) + "%";
    var tip = $("[data-tip]");
    var future = range === "today" && (i > NOW.h);
    tip.hidden = false;
    tip.innerHTML = "<b>" + esc(s.labels[i]) + (future ? " <em>forecast</em>" : "") + '</b><span class="t-gen">Made ' + s.gen[i].toFixed(2) + " " + s.unit + '</span><span class="t-use">Used ' + s.use[i].toFixed(2) + " " + s.unit + "</span>";
    tip.style.left = Math.min(78, Math.max(2, x - 9)) + "%";
    box.setAttribute("aria-valuenow", String(i)); box.setAttribute("aria-valuetext", s.labels[i] + ": made " + s.gen[i] + ", used " + s.use[i] + " " + s.unit);
    if (range === "today") flow(i);
    if (!quiet || range === "today") document.dispatchEvent(new CustomEvent("sunfield:hour", { detail: { h: range === "today" ? i : NOW.hour } }));
  }
  function chartEvents() {
    var box = $("[data-chart]"); if (!box) return;
    var fromX = function (e) { var r = box.getBoundingClientRect(); return Math.round((e.clientX - r.left) / r.width * (chartState.n - 1)); };
    var down = false;
    box.addEventListener("pointerdown", function (e) { down = true; box.setPointerCapture(e.pointerId); pick(fromX(e)); });
    box.addEventListener("pointermove", function (e) { if (down || e.pointerType === "mouse") pick(fromX(e)); });
    box.addEventListener("pointerup", function () { down = false; });
    box.addEventListener("keydown", function (e) {
      var k = { ArrowLeft: -1, ArrowRight: 1, Home: -999, End: 999 }[e.key];
      if (k === undefined) return; e.preventDefault(); pick(chartState.idx + k);
    });
  }

  // ---------- flow map ----------
  var LABEL = { ah: "Arrays to homes", ab: "Arrays to battery", ag: "Arrays to grid", bh: "Battery to homes", gh: "Grid to homes" };
  function flow(h) {
    var svg = $("[data-flow]"); if (!svg) return;
    var f = DAY[h];
    svg.querySelectorAll("[data-fp]").forEach(function (p) {
      var v = f[p.dataset.fp];
      p.style.strokeWidth = (1 + Math.min(2.2, v) * 3).toFixed(2);
      p.classList.toggle("is-on", v > 0.005);
    });
    var t = $("[data-flow-time]"); if (t) t.textContent = String(h).padStart(2, "0") + ":00" + (h > NOW.h ? " (forecast)" : "");
    var soc = $("[data-flow-soc]"); if (soc) soc.textContent = f.socPct + "%";
    var rd = $("[data-flow-read]");
    if (rd) {
      var rows = ["ah", "ab", "ag", "bh", "gh"].filter(function (k) { return f[k] > 0.005; });
      rd.innerHTML = rows.length ? rows.map(function (k) { return '<div class="fr fr--' + k + '"><dt>' + LABEL[k] + "</dt><dd>" + f[k].toFixed(2) + " MW</dd></div>"; }).join("")
        : '<div class="fr"><dt>Nothing moving</dt><dd>0 MW</dd></div>';
    }
  }

  // ---------- battery ----------
  function battery() {
    var b = S.battery, f = DAY[NOW.hour], fg = $("[data-ring-fg]");
    if (fg) fg.style.strokeDasharray = f.socPct + " 100";
    var v = $("[data-soc]"); if (v) v.textContent = String(f.socPct);
    var evening = S.today.use.slice(18, 23).reduce(function (s, x) { return s + x; }, 0) / 5;
    var full = DAY.findIndex(function (x) { return x.socPct >= 100; });
    var dl = $("[data-bat]");
    if (dl) dl.innerHTML = [
      ["Stored now", f.soc.toFixed(2) + " of " + b.capacity.toFixed(1) + " MWh"],
      ["Evening use it covers", (f.soc / evening).toFixed(1) + " hours"],
      ["Full", full < 0 ? "Not today" : full <= NOW.hour ? "Since " + String(full).padStart(2, "0") + ":00" : "By " + String(full).padStart(2, "0") + ":00 (forecast)"],
      ["Charging at", (f.ab || 0).toFixed(2) + " MW"]
    ].map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");
  }

  // ---------- arrays ----------
  var STATUS = { online: "Online", cleaning: "Cleaning", fault: "Check" };
  function arrays() {
    var ul = $("[data-arrays]"); if (!ul) return;
    ul.innerHTML = S.arrays.map(function (a) {
      return '<li class="arr arr--' + a.status + '"><a href="arrays.html#' + a.id + '"><span class="arr__top"><span class="arr__id">' + a.id + '</span><span class="pill pill--' + a.status + '">' + STATUS[a.status] + '</span></span><span class="arr__name">' + esc(a.name) + '</span><span class="arr__bar" aria-hidden="true"><span style="--w:' + Math.round(a.now * 100) + '%" data-bar></span></span><span class="arr__meta"><b>' + Math.round(a.kwp * a.now) + " kW</b> of " + a.kwp + " kWp <span>Checked " + esc(a.checked) + "</span></span></a></li>";
    }).join("");
  }

  // ---------- queue ----------
  function queue() {
    var ul = $("[data-queue]"); if (!ul) return;
    var P = { high: "High", mid: "Medium", low: "Low" };
    ul.innerHTML = S.maintenance.map(function (q, i) {
      return '<li class="q' + (q.done ? " is-done" : "") + '"><input type="checkbox" id="q' + i + '"' + (q.done ? " checked" : "") + '><label for="q' + i + '"><span class="q__t">' + esc(q.t) + '</span><span class="q__m"><span class="prio prio--' + q.p + '">' + P[q.p] + "</span>" + esc(q.who) + " / " + esc(q.due) + "</span></label></li>";
    }).join("");
    function count() { var c = $("[data-q-count]"), n = ul.querySelectorAll("input:not(:checked)").length; if (c) c.textContent = n ? n + " open" : "All done"; }
    ul.addEventListener("change", function (e) { e.target.closest(".q").classList.toggle("is-done", e.target.checked); count(); });
    count();
  }

  // ---------- members ----------
  function members() {
    var tb = $("[data-members]"); if (!tb) return;
    var total = S.members.reduce(function (s, m) { return s + m.kwh; }, 0);
    tb.innerHTML = S.members.map(function (m) {
      var p = m.kwh / total * 100;
      return "<tr><td>" + esc(m.group) + "</td><td>" + esc(m.count) + '</td><td class="num">' + m.kwh.toLocaleString("en-GB") + '</td><td><span class="share"><span class="share__bar" aria-hidden="true"><span style="--w:' + p.toFixed(1) + '%"></span></span>' + p.toFixed(0) + "%</span></td></tr>";
    }).join("") + '<tr class="total"><td>All members</td><td></td><td class="num">' + total.toLocaleString("en-GB") + "</td><td>100%</td></tr>";
  }

  // ---------- range switch ----------
  function rangeSwitch() {
    var g = $("[data-range]"); if (!g) return;
    g.addEventListener("click", function (e) {
      var b = e.target.closest("[data-r]"); if (!b || b.dataset.r === range) return;
      range = b.dataset.r;
      g.querySelectorAll("[data-r]").forEach(function (x) { x.setAttribute("aria-checked", String(x === b)); });
      tiles(); chart();
      document.dispatchEvent(new CustomEvent("sunfield:range", { detail: { range: range } }));
    });
    g.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var bs = [].slice.call(g.querySelectorAll("[data-r]")), i = bs.findIndex(function (x) { return x.dataset.r === range; });
      var nb = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length]; nb.click(); nb.focus();
    });
  }

  // ---------- arrays page ----------
  function arraysPage() {
    var list = $("[data-alist]"), det = $("[data-adetail]"); if (!list || !det) return;
    list.innerHTML = S.arrays.map(function (a) {
      return '<li><button type="button" class="alist__b" data-a="' + a.id + '" aria-pressed="false"><span class="arr__id">' + a.id + '</span><span class="alist__name">' + esc(a.name) + '</span><span class="pill pill--' + a.status + '">' + STATUS[a.status] + '</span><span class="alist__kw">' + Math.round(a.kwp * a.now) + " kW</span></button></li>";
    }).join("");
    function show(id) {
      var a = S.arrays.filter(function (x) { return x.id === id; })[0] || S.arrays[0];
      list.querySelectorAll("[data-a]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.a === a.id)); });
      var cells = "", seed = a.kwp;
      for (var s = 0; s < a.strings; s++) for (var c = 0; c < 14; c++) {
        seed = (seed * 9301 + 49297) % 233280;
        var v = 0.84 + (seed / 233280) * 0.16;
        if (a.weak && a.weak.indexOf(s) > -1) v = 0.04;
        if (a.status === "cleaning" && s < 4) v = 0;
        cells += '<span class="cell" style="--v:' + v.toFixed(2) + '" title="String ' + (s + 1) + ", panel " + (c + 1) + '"></span>';
      }
      var hours = S.today.gen.map(function (g) { return g * a.kwp / (F.installed * 1000) * a.now / 0.85; });
      var mx = Math.max.apply(null, hours) || 1;
      det.innerHTML = '<div class="adet__photo"><img src="assets/img/array-dusk.webp" width="1600" height="1066" alt="Rows of solar panels at dusk, close up"><span class="pill pill--' + a.status + '">' + STATUS[a.status] + "</span></div>" +
        '<div class="adet__head"><p class="eyebrow">' + a.id + " / " + a.kwp + ' kWp / sample</p><h2>' + esc(a.name) + "</h2>" + (a.note ? '<p class="adet__note">' + esc(a.note) + "</p>" : '<p class="adet__note adet__note--ok">All strings reporting. Last check ' + esc(a.checked) + ".</p>") + "</div>" +
        '<dl class="mini mini--row"><div><dt>Output now</dt><dd>' + Math.round(a.kwp * a.now) + ' kW</dd></div><div><dt>Of capacity</dt><dd>' + Math.round(a.now * 100) + '%</dd></div><div><dt>Strings</dt><dd>' + a.strings + " x 14</dd></div><div><dt>Last check</dt><dd>" + esc(a.checked) + "</dd></div></dl>" +
        '<div class="heat-wrap"><p class="eyebrow">Each panel, now</p><div class="heat" style="--cols:14" role="img" aria-label="Heat map of ' + a.strings + ' strings of 14 panels' + (a.weak ? ", string " + (a.weak[0] + 1) + " near zero" : "") + (a.status === "cleaning" ? ", strings 1 to 4 off for cleaning" : "") + '">' + cells + '</div><p class="heat__key"><span>0%</span><span class="heat__grad" aria-hidden="true"></span><span>Best panel in this array</span></p></div>' +
        '<div class="aday"><p class="eyebrow">Today, kW per hour</p><div class="aday__bars" aria-hidden="true">' + hours.map(function (v, i) { return '<span style="--h:' + (v / mx * 100).toFixed(0) + '%" class="' + (i > NOW.h ? "is-f" : "") + '"></span>'; }).join("") + '</div></div>' +
        '<div class="adet__act"><button class="btn" type="button" data-visit>Schedule a field visit</button><p class="adet__ok" data-visit-ok hidden tabindex="-1">Visit requested for tomorrow morning. (Sample: nothing was sent.)</p></div>';
      var vb = $("[data-visit]", det);
      vb.addEventListener("click", function () { vb.disabled = true; vb.textContent = "Visit requested"; var ok = $("[data-visit-ok]", det); ok.hidden = false; ok.focus(); });
      if (history.replaceState) history.replaceState(null, "", "#" + a.id);
      document.dispatchEvent(new CustomEvent("sunfield:array", { detail: { id: a.id } }));
    }
    list.addEventListener("click", function (e) { var b = e.target.closest("[data-a]"); if (b) show(b.dataset.a); });
    show((location.hash || "").slice(1) || "A5");
  }

  function run() {
    greeting(); tiles(); chart(); chartEvents(); battery(); arrays(); queue(); members(); rangeSwitch(); arraysPage();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
