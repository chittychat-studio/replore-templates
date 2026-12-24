/*
  render.js: the lamp's light, the lists and the small tools, from js/content.js. Classic script, so it runs from disk
  too. Motion is added on top by js/enhance.js.
    - SUNDIAL.setHour(h): sets --lamp to the black-body colour of the lamp's kelvin at that hour, weights the four
      light fields, and updates every readout, the slider and the hero caption
    - the page starts at the visitor's own hour (night hours show the lamp's night light)
    - the countdown to launch day, ticking every second
    - waitlist and reservation forms (sample: they validate and show a done state; nothing is sent)
    - the launch plan (today's step lit), finishes, quantity and totals
    - specs.html: the day curve chart, drawn from the same data
  Original work for Cardzo. MIT licence.
*/
(function () {
  var S = window.SUNDIAL;
  if (!S) return;
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return S.currency + n.toLocaleString("en-US"); };
  var set = function (sel, v) { $$(sel).forEach(function (el) { el.textContent = v; }); };

  // How much each light field shows at an hour: smooth bumps centred on dawn, noon, golden hour and night.
  function bump(h, c, w) { var x = (h - c) / w; return Math.max(0, 1 - x * x); }
  var pending = null;
  S.setHour = function (h) {
    pending = h;
    if (S._raf) return;
    S._raf = requestAnimationFrame(function () {
      S._raf = 0;
      var v = S.at(pending), c = S.rgb(v.k);
      root.style.setProperty("--lamp", "rgb(" + c.join(",") + ")");
      root.style.setProperty("--w-dawn", bump(v.h, 7.5, 3).toFixed(3));
      root.style.setProperty("--w-noon", bump(v.h, 12.5, 3.5).toFixed(3));
      root.style.setProperty("--w-gold", bump(v.h, 18, 2.8).toFixed(3));
      root.style.setProperty("--w-night", bump(v.h, 22.5, 3).toFixed(3));
      set("[data-day-clock]", S.clock(v.h));
      set("[data-day-k]", String(v.k));
      set("[data-day-b]", String(v.b));
      set("[data-day-name]", v.name);
      var r = $("[data-day-range]");
      if (r) {
        if (Math.abs(parseFloat(r.value) - v.h) > 0.01) r.value = String(v.h);
        r.setAttribute("aria-valuetext", S.clock(v.h) + ", " + v.k + " kelvin, " + v.name);
      }
      $$("[data-day-hours] li").forEach(function (li) { li.classList.toggle("is-near", Math.abs(parseFloat(li.getAttribute("data-h")) - v.h) < 1); });
    });
  };

  function nowHour() {
    var d = new Date(), h = d.getHours() + d.getMinutes() / 60;
    return { real: h, lamp: h < 7 || h >= 23 ? 23 : h };
  }

  function hero() {
    var n = nowHour(), v = S.at(n.lamp);
    var clock = S.clock(n.real).replace(/^24/, "00");
    set("[data-now-clock]", clock);
    set("[data-now-k]", String(v.k));
    set("[data-now-name]", (n.real < 7 || n.real >= 23 ? "night light" : v.name.toLowerCase()));
    S.setHour(n.lamp);
    S.startHour = n.lamp;
  }

  function hours() {
    var ol = $("[data-day-hours]");
    if (!ol) return;
    ol.innerHTML = S.day.map(function (d) {
      return '<li data-h="' + d.t + '" style="--at:' + ((d.t - 7) / 16).toFixed(4) + '"><span>' + S.clock(d.t) + '</span><span>' + d.k + 'K</span></li>';
    }).join("");
    var r = $("[data-day-range]");
    if (r) r.addEventListener("input", function () { S.userDragged = true; S.setHour(parseFloat(r.value)); });
  }

  function countdown() {
    var els = $$("[data-countdown]"), short = $$("[data-countdown-short]");
    if (!els.length && !short.length) return;
    var target = new Date(S.launch).getTime();
    function tick() {
      var ms = Math.max(0, target - Date.now());
      var d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
      var p = function (x) { return String(x).padStart(2, "0"); };
      set('[data-cd="d"]', String(d)); set('[data-cd="h"]', p(h)); set('[data-cd="m"]', p(m)); set('[data-cd="s"]', p(s));
      short.forEach(function (el) { el.textContent = ms ? d + "d " + p(h) + "h" : "today"; });
    }
    tick();
    setInterval(tick, 1000);
  }

  function emailForm(form, onOk) {
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var err = form.querySelector("[data-wait-err], [data-err]");
      var bad = !input.value || !input.checkValidity();
      input.setAttribute("aria-invalid", bad ? "true" : "false");
      if (err) { err.hidden = !bad; err.id = err.id || "err-" + Math.random().toString(36).slice(2, 7); input.setAttribute("aria-describedby", err.id); }
      if (bad) { input.focus(); return; }
      onOk(form);
    });
  }

  function forms() {
    emailForm($("[data-wait]"), function (form) {
      form.classList.add("is-done");
      form.querySelectorAll("input, button").forEach(function (x) { x.disabled = true; });
      var done = form.querySelector("[data-wait-done]"); done.hidden = false; done.focus();
    });
  }

  function plan() {
    var ol = $("[data-plan]");
    if (!ol) return;
    var now = Date.now(), idx = -1;
    S.plan.forEach(function (p, i) { if (new Date(p.date + "T00:00:00").getTime() <= now) idx = i; });
    var fmt = function (iso) { var d = new Date(iso + "T00:00:00"); return d.getDate() + " " + d.toLocaleString("en-GB", { month: "short" }) + " " + d.getFullYear(); };
    ol.innerHTML = '<span class="plan__line" aria-hidden="true"></span>' + S.plan.map(function (p, i) {
      var cls = i < idx ? "is-done" : i === idx ? "is-now" : "";
      var state = i === idx ? '<span class="plan__state">Now</span>' : i < idx ? '<span class="plan__state">Done</span>' : "";
      return '<li class="' + cls + '"><p class="plan__date mono">' + String(i + 1).padStart(2, "0") + " / " + fmt(p.date) + state + '</p><h3>' + p.title + '</h3><p>' + p.text + '</p></li>';
    }).join("");
    ol.style.setProperty("--plan-p", String(Math.max(0, idx) / (S.plan.length - 1) + 0.04));
  }

  function reserve() {
    var form = $("[data-reserve]");
    if (!form) return;
    var row = $("[data-finishes]"), qty = 1;
    row.innerHTML = S.finishes.map(function (f, i) {
      return '<label class="fin"><input type="radio" name="finish" value="' + f.id + '"' + (i ? "" : " checked") + '><span><i style="background:' + f.swatch + '" aria-hidden="true"></i><b>' + f.name + '</b><small>' + f.note + '</small></span></label>';
    }).join("");
    set("[data-price-now]", money(S.earlyPrice));
    set("[data-price-later]", money(S.laterPrice));
    function update() {
      var f = S.finishes.filter(function (x) { return x.id === (form.querySelector('input[name="finish"]:checked') || {}).value; })[0] || S.finishes[0];
      set("[data-qty-out]", String(qty));
      set("[data-total]", money(S.earlyPrice * qty));
      set("[data-save]", money((S.laterPrice - S.earlyPrice) * qty));
      set("[data-reserve-go]", "Reserve " + qty + " " + f.name + " Sundial" + (qty > 1 ? "s" : ""));
      $$("[data-qty]").forEach(function (b) { var d = parseInt(b.getAttribute("data-qty"), 10); b.disabled = (d < 0 && qty <= 1) || (d > 0 && qty >= S.maxQty); });
      var mini = $("[data-mini]");
      if (mini) mini.style.setProperty("--mini-arm", f.arm);
    }
    form.addEventListener("change", update);
    form.addEventListener("click", function (e) {
      var b = e.target.closest("[data-qty]");
      if (!b) return;
      qty = Math.min(S.maxQty, Math.max(1, qty + parseInt(b.getAttribute("data-qty"), 10)));
      update();
    });
    emailForm(form, function () {
      form.querySelectorAll("input, button").forEach(function (x) { x.disabled = true; });
      var done = form.querySelector("[data-form-done]"); done.hidden = false; done.focus();
    });
    update();
  }

  function chart() {
    var host = $("[data-chart]");
    if (!host) return;
    var W = 960, H = 340, L = 56, R = 48, T = 20, B = 44;
    var x = function (h) { return L + (h - 7) / 16 * (W - L - R); };
    var yk = function (k) { return T + (1 - (k - 2000) / 4800) * (H - T - B); };
    var yb = function (b) { return T + (1 - b / 100) * (H - T - B); };
    var pts = [], bpts = [];
    for (var h = 7; h <= 23.001; h += 0.25) { var v = S.at(h); pts.push(x(h).toFixed(1) + "," + yk(v.k).toFixed(1)); bpts.push(x(h).toFixed(1) + "," + yb(v.b).toFixed(1)); }
    var grid = "", axis = "";
    [2000, 3000, 4000, 5000, 6000].forEach(function (k) { grid += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + yk(k) + '" y2="' + yk(k) + '"/>'; axis += '<text x="' + (L - 10) + '" y="' + (yk(k) + 4) + '" text-anchor="end">' + k + 'K</text>'; });
    [0, 50, 100].forEach(function (b) { axis += '<text x="' + (W - R + 8) + '" y="' + (yb(b) + 4) + '">' + b + '%</text>'; });
    [7, 9, 11, 13, 15, 17, 19, 21, 23].forEach(function (t) { axis += '<text x="' + x(t) + '" y="' + (H - 14) + '" text-anchor="middle">' + S.clock(t) + '</text>'; });
    var dots = S.day.map(function (d) { var c = S.rgb(d.k); return '<circle class="chart__dot" cx="' + x(d.t) + '" cy="' + yk(d.k) + '" r="7" fill="rgb(' + c.join(",") + ')"><title>' + S.clock(d.t) + ": " + d.k + "K, " + d.b + "% (" + d.name + ")</title></circle>"; }).join("");
    host.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="The day curve: colour temperature rises from 5000K at 07:00 to 6500K at noon, then falls to 2200K at 23:00; brightness follows it from 100 percent at noon down to 18 percent at night.">' +
      '<g class="chart__grid">' + grid + '</g><g class="chart__axis">' + axis + '</g>' +
      '<polyline class="chart__b" points="' + bpts.join(" ") + '"/><polyline class="chart__k" points="' + pts.join(" ") + '"/>' + dots + "</svg>";
    var tb = $("[data-chart-table]");
    if (tb) tb.innerHTML = S.day.map(function (d) { return "<tr><th scope=\"row\">" + S.clock(d.t) + "</th><td>" + d.k + "K</td><td>" + d.b + "%</td><td>" + d.name + "</td></tr>"; }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    hours(); hero(); countdown(); forms(); plan(); reserve(); chart();
    root.setAttribute("data-rendered", "");
    document.dispatchEvent(new CustomEvent("sundial:rendered"));
  });
})();
