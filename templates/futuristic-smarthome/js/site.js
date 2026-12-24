/*
  site.js: shared behaviour and the schedule helpers (classic script, every page). Theme toggle (day / night),
  phone menu, and window.AUX: time formats and the state of every room at any minute of the sample day.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var root = document.documentElement, AU = window.AU;
  function isDark() { var t = root.getAttribute("data-theme"); return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  var listeners = [];
  function paint() {
    var d = isDark(); root.classList.toggle("is-dark", d);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) { b.setAttribute("aria-label", d ? "Switch to day theme" : "Switch to night theme"); });
    listeners.forEach(function (fn) { fn(d); });
  }
  paint();
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paint);
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-theme-toggle]")) return;
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("au-theme", next); } catch (err) { /* private mode */ }
    paint();
  });
  var btn = document.querySelector("[data-menu-toggle]"), nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () { var o = !nav.classList.contains("is-open"); nav.classList.toggle("is-open", o); btn.setAttribute("aria-expanded", String(o)); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } });
  }

  function mins(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function hhmm(m) { m = Math.round(m); return String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  // the state of the house at minute m: light level per room, blinds (1 open), away, the index of the last event
  function stateAt(m) {
    var lv = {}, blinds = 0, away = false, idx = -1;
    AU.rooms.forEach(function (r) { lv[r.id] = 0; });
    AU.day.forEach(function (ev, i) {
      if (mins(ev.t) > m) return;
      idx = i;
      for (var k in ev.set) lv[k] = ev.set[k];
      if (ev.blinds != null) blinds = ev.blinds;
      if (ev.away != null) away = ev.away;
    });
    return { levels: lv, blinds: blinds, away: away, idx: idx };
  }
  function outsideAt(m) {
    var o = AU.outside, x = Math.max(0, Math.min(o.length - 1, (m - 360) / 120)), i = Math.floor(x), f = x - i;
    return Math.round(o[i] + ((o[i + 1] != null ? o[i + 1] : o[i]) - o[i]) * f);
  }
  function sunText(m) {
    var r = mins(AU.sunrise), s = mins(AU.sunset);
    if (m < r) return "Before sunrise, " + AU.sunrise;
    if (m < r + 60) return "Sun rising in the east";
    if (m < s - 90) return "Sun up, due south at 13:20";
    if (m < s) return "Low sun from the west";
    return "After sunset, " + AU.sunset;
  }
  window.AUX = { mins: mins, hhmm: hhmm, stateAt: stateAt, outsideAt: outsideAt, sunText: sunText, isDark: isDark, onTheme: function (fn) { listeners.push(fn); } };
})();

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
