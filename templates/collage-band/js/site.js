/*
  site.js: the parts every page needs, with or without motion.
    - theme toggle (light / dark, remembered in localStorage when it is available; ?theme=dark also works)
    - the small-screen menu (a real button, Escape closes it, focus returns)
    - the current year in the footer
    - the sample forms: inline error on a bad email, a thank-you state, nothing sent
    - the live clip's play / pause button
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
  function syncFilm(v, b) {
    var playing = !v.paused;
    b.setAttribute("aria-pressed", playing ? "true" : "false");
    b.textContent = playing ? "Pause the clip" : "Play the clip";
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
      return;
    }
    if (e.target.closest("#site-nav a")) {
      var mb = document.querySelector("[data-menu-toggle]");
      var n2 = document.getElementById("site-nav");
      if (mb) mb.setAttribute("aria-expanded", "false");
      if (n2) n2.removeAttribute("data-open");
    }
    var f = e.target.closest("[data-film-toggle]");
    if (f) {
      var v = f.parentElement.querySelector("video");
      if (!v) return;
      v.dataset.userPaused = v.paused ? "" : "1";
      if (v.paused) { v.play().catch(function () {}); } else { v.pause(); }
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
    document.querySelectorAll("[data-film]").forEach(function (v) {
      var b = v.parentElement.querySelector("[data-film-toggle]");
      if (!b) return;
      ["play", "pause"].forEach(function (ev) { v.addEventListener(ev, function () { syncFilm(v, b); }); });
    });
    // Forms in the sample site go nowhere: show the success state instead of posting.
    document.querySelectorAll("form[data-sample-form]").forEach(function (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var bad = form.querySelector("input:invalid");
        var err = form.querySelector("[data-err]");
        form.querySelectorAll("input[type=email]").forEach(function (i) { i.removeAttribute("aria-invalid"); });
        if (bad) {
          bad.setAttribute("aria-invalid", "true");
          if (err) { err.hidden = false; err.id = err.id || "form-err"; bad.setAttribute("aria-describedby", err.id); }
          bad.focus();
          return;
        }
        if (err) err.hidden = true;
        var ok = form.querySelector("[data-form-done]");
        if (ok) { ok.hidden = false; ok.focus(); }
        form.querySelectorAll("input, textarea, select, button[type=submit]").forEach(function (i) { i.disabled = true; });
      });
    });
  });
})();
