/*
  site.js: shared behaviour (classic script). Theme toggle, phone menu, and the colour field: one layer of three
  soft blobs per record in content.js; window.DLfield(index) fades to that record's light (opacity only).
  Original work for Cardzo. MIT licence.
*/
(function () {
  var root = document.documentElement, DL = window.DL || { albums: [] };

  function isLight() { var t = root.getAttribute("data-theme"); return t ? t === "light" : matchMedia("(prefers-color-scheme: light)").matches; }
  function paint() {
    var l = isLight(); root.classList.toggle("is-light", l);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) { b.setAttribute("aria-label", l ? "Switch to night theme" : "Switch to day theme"); });
  }
  paint();
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", paint);
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-theme-toggle]")) return;
    var next = isLight() ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("dl-theme", next); } catch (err) { /* private mode */ }
    paint();
  });

  var btn = document.querySelector("[data-menu-toggle]"), nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () { var o = !nav.classList.contains("is-open"); nav.classList.toggle("is-open", o); btn.setAttribute("aria-expanded", String(o)); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } });
  }

  /* colour field */
  var field = document.querySelector("[data-field]");
  var layers = [];
  if (field) {
    DL.albums.forEach(function (a) {
      var L = document.createElement("div"); L.className = "field__layer";
      a.field.forEach(function (c, i) {
        var b = document.createElement("i"); b.className = "blob blob--" + (i + 1);
        b.style.background = "radial-gradient(closest-side, " + c + " 0%, " + c + "99 38%, " + c + "00 100%)";
        L.appendChild(b);
      });
      field.appendChild(L); layers.push(L);
    });
  }
  var start = 0;
  try { var s = +localStorage.getItem("dl-record"); if (s >= 0 && s < layers.length) start = s; } catch (e) { /* none */ }
  if (field && field.hasAttribute("data-field-fixed")) start = +field.getAttribute("data-field-fixed");
  window.DLfield = function (i) {
    layers.forEach(function (L, k) { L.classList.toggle("is-on", k === i); });
    var a = DL.albums[i]; if (a) root.style.setProperty("--glow-c", a.field[0]);
  };
  window.DLstart = start;
  window.DLfield(start);
})();

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
