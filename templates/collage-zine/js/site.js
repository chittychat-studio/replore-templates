/*
  site.js: the parts every page needs, with or without motion.
    - theme toggle (light / dark, remembered in localStorage when it is available; ?theme=dark also works)
    - the small-screen menu (a real button, Escape closes it, focus returns)
    - the current year in the footer
    - the sample forms: inline error on a bad email, a thank-you state, nothing sent
    - the plan slips pick the matching radio in the subscribe form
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
    var plan = e.target.closest("[data-plan]");
    if (plan) {
      var r = document.querySelector('input[name="plan"][value="' + plan.getAttribute("data-plan") + '"]');
      if (r) r.checked = true;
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

  document.addEventListener("DOMContentLoaded", function () {
    syncToggles();
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
    // Forms in the sample site go nowhere: show the success state instead of posting.
    document.querySelectorAll("form[data-sample-form]").forEach(function (f) {
      f.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var bad = f.querySelector("input:invalid");
        var err = f.querySelector("[data-err]");
        f.querySelectorAll("input[type=email]").forEach(function (i) { i.removeAttribute("aria-invalid"); });
        if (bad) {
          bad.setAttribute("aria-invalid", "true");
          if (err) { err.hidden = false; bad.setAttribute("aria-describedby", "sub-err"); err.id = "sub-err"; }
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
