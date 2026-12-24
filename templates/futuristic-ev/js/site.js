/*
  site.js: the parts every page needs, with or without motion.
    - theme toggle (light / dark, remembered in localStorage when it is available; ?theme=dark also works)
    - the small-screen menu (a real button, Escape closes it, focus returns)
    - the current year in the footer
    - the sample forms: inline error on a bad email, a thank-you state, nothing sent
    - the range slider: kilometres, charge time and the other read-outs follow the battery level
  Classic script, no modules, so it also works when a page is opened from disk.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var root = document.documentElement;
  try {
    var q = new URLSearchParams(location.search).get("theme");
    if (q === "light" || q === "dark") root.setAttribute("data-theme", q);
  } catch (e) {}

  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function syncToggles() {
    var dark = currentTheme() === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", dark ? "true" : "false");
      b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-theme-toggle]");
    if (b) {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (err) {}
      syncToggles();
      return;
    }
    var m = e.target.closest("[data-menu-toggle]");
    if (m) {
      var nav = document.getElementById(m.getAttribute("aria-controls"));
      var open = m.getAttribute("aria-expanded") !== "true";
      m.setAttribute("aria-expanded", open ? "true" : "false");
      if (nav) nav.toggleAttribute("data-open", open);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var m = document.querySelector('[data-menu-toggle][aria-expanded="true"]');
    if (!m) return;
    m.setAttribute("aria-expanded", "false");
    var nav = document.getElementById(m.getAttribute("aria-controls"));
    if (nav) nav.removeAttribute("data-open");
    m.focus();
  });

  // Range read-outs (sample model: Arc Long Range, 610 km at 100 percent, mixed driving)
  function range() {
    var input = document.querySelector("[data-battery]");
    if (!input) return;
    var set = function (sel, v) { document.querySelectorAll(sel).forEach(function (el) { el.textContent = v; }); };
    function update() {
      var p = +input.value;
      var km = Math.round(610 * p / 100);
      set("[data-pct]", p);
      set("[data-km]", km);
      set("[data-days]", Math.floor(km / 30));
      set("[data-mway]", Math.round(km * 0.72));
      set("[data-city]", Math.round(km * 1.16));
      // 10 to 80 percent takes 18 minutes; above 80 it is already there
      set("[data-charge]", p >= 80 ? 0 : Math.max(1, Math.round((80 - p) / 70 * 18)));
      input.style.setProperty("--p", ((p - 10) / 90 * 100) + "%");
      input.setAttribute("aria-valuetext", p + " percent, about " + km + " kilometres");
    }
    input.addEventListener("input", update);
    update();
  }

  document.addEventListener("DOMContentLoaded", function () {
    range();
    syncToggles();
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
    // Forms in the sample site go nowhere: show the success state instead of posting.
    document.querySelectorAll("form[data-sample-form]").forEach(function (f) {
      f.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var bad = f.querySelector("input:invalid, select:invalid");
        var err = f.querySelector("[data-err]");
        f.querySelectorAll("input, select").forEach(function (i) { i.removeAttribute("aria-invalid"); });
        if (bad) {
          bad.setAttribute("aria-invalid", "true");
          if (err) { err.hidden = false; bad.setAttribute("aria-describedby", "form-err"); err.id = "form-err"; }
          bad.focus();
          return;
        }
        if (err) err.hidden = true;
        var ok = f.querySelector("[data-form-done]");
        if (ok) { ok.hidden = false; ok.focus(); }
        f.querySelectorAll("input, textarea, select, button[type=submit]").forEach(function (i) { i.disabled = true; });
      });
    });
  });
})();
