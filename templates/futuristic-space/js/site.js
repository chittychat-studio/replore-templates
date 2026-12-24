/*
  site.js: shared page behaviour (classic script, works without modules).
  Theme toggle, phone menu, UTC clock, launch countdown, manifest rows, the reserve form.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var root = document.documentElement;
  var PG = window.PG || { rides: [] };

  /* theme */
  function isLight() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "light";
    return matchMedia("(prefers-color-scheme: light)").matches;
  }
  function paintToggle() {
    var light = isLight();
    root.classList.toggle("is-light", light);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    });
  }
  paintToggle();
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", paintToggle);
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-theme-toggle]");
    if (!b) return;
    var next = isLight() ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("pg-theme", next); } catch (err) { /* private mode */ }
    paintToggle();
  });

  /* phone menu */
  var menuBtn = document.querySelector("[data-menu-toggle]"), nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  /* clock and countdown */
  var pad = function (n, l) { n = String(n); while (n.length < (l || 2)) n = "0" + n; return n; };
  var target = PG.nextWindow ? Date.parse(PG.nextWindow) : NaN;
  var utc = document.querySelector("[data-utc]");
  var parts = { d: document.querySelector('[data-count="d"]'), h: document.querySelector('[data-count="h"]'), m: document.querySelector('[data-count="m"]'), s: document.querySelector('[data-count="s"]') };
  var short = document.querySelector("[data-count-short]");
  function tick() {
    var now = new Date();
    if (utc) utc.textContent = pad(now.getUTCHours()) + ":" + pad(now.getUTCMinutes()) + ":" + pad(now.getUTCSeconds());
    if (isNaN(target)) return;
    var left = Math.max(0, Math.floor((target - now.getTime()) / 1000));
    var d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
    if (parts.d) { parts.d.textContent = pad(d, 3); parts.h.textContent = pad(h); parts.m.textContent = pad(m); parts.s.textContent = pad(s); }
    if (short) short.textContent = left > 0 ? d + " d " + pad(h) + " h" : "now";
  }
  tick();
  setInterval(tick, 1000);

  /* manifest rows (home shows all five) */
  function ports(open, total) {
    var h = '<span class="ports" aria-hidden="true">';
    for (var i = 0; i < total; i++) h += '<i class="' + (i < open ? "on" : "") + '"></i>';
    return h + "</span>";
  }
  var label = { open: "Open", filling: "Filling", closed: "Closed" };
  window.PGrow = function (r) {
    return '<tr class="' + (r.id === PG.nextRide ? "is-next" : "") + '"><td>' + r.id + "</td><td>" + r.name + "</td><td>" + r.alt + " km</td><td>" + r.inc.toFixed(1) + " deg</td><td>" + r.windowLabel +
      "</td><td>" + ports(r.open, r.ports) + r.open + " of " + r.ports + '</td><td><span class="pill pill--' + r.status + '"><b class="dot" aria-hidden="true"></b>' + label[r.status] + "</span></td></tr>";
  };
  var tb = document.querySelector("[data-manifest]");
  if (tb) tb.innerHTML = PG.rides.map(window.PGrow).join("");

  /* reserve form */
  var sizes = document.querySelector("[data-sizes]"), rides = document.querySelector("[data-rides]");
  if (sizes) (PG.sizes || []).forEach(function (s) { var o = document.createElement("option"); o.value = s.id; o.textContent = s.label; sizes.appendChild(o); });
  if (rides) PG.rides.forEach(function (r) {
    var o = document.createElement("option"); o.value = r.id;
    o.textContent = "Ride " + r.id + ", " + r.name + ", " + r.windowLabel + (r.open ? "" : " (full)");
    if (!r.open) o.disabled = true;
    rides.appendChild(o);
  });
  var form = document.querySelector("[data-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      function check(name, good) {
        var row = form.querySelector('[data-err="' + name + '"]').parentNode;
        row.classList.toggle("is-bad", !good);
        var field = row.querySelector("input, select");
        field.setAttribute("aria-invalid", good ? "false" : "true");
        if (!good && ok) { field.focus(); }
        if (!good) ok = false;
      }
      var mass = parseFloat(form.mass.value);
      check("mass", mass >= 1 && mass <= 150);
      check("size", !!form.size.value);
      check("ride", !!form.ride.value);
      check("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value));
      var done = form.querySelector("[data-done]");
      if (!ok) { done.hidden = true; return; }
      done.hidden = false;
      done.textContent = "Port held on Ride " + form.ride.value + " for 14 days (sample). Your mission engineer will write to " + form.email.value + ".";
    });
  }
})();

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
