/*
  site.js: the parts every page needs, with or without motion.
    - theme toggle (light / dark, remembered in localStorage when it is available; ?theme=dark also works)
    - the small-screen menu (a real button, Escape closes it, focus returns)
    - the current year in the footer
    - the sample forms: inline error on a bad email, a thank-you state, nothing sent
    - the hour scrubber: time, temperature, sky and the little sky window follow the slider
    - the radar time slider and its Play button move the rain cells across the map
    - the city tabs (arrow keys move between tabs); store links show a sample note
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
    var store = e.target.closest("[data-store]");
    if (store) {
      e.preventDefault();
      toast(store.getAttribute("data-store") + ": link your store page here. (Sample app.)");
      return;
    }
    var tab = e.target.closest("[data-tab]");
    if (tab) { selectTab(tab); return; }
    var m = e.target.closest("[data-menu-toggle]");
    if (m) {
      var nav = document.getElementById(m.getAttribute("aria-controls"));
      var open = m.getAttribute("aria-expanded") !== "true";
      m.setAttribute("aria-expanded", open ? "true" : "false");
      if (nav) nav.toggleAttribute("data-open", open);
    }
  });

  var toastTimer = null;
  function toast(msg) {
    var t = document.querySelector("[data-toast]");
    if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }
  function selectTab(tab) {
    tab.closest("[role=tablist]").querySelectorAll("[data-tab]").forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls")); if (p) p.hidden = !on;
    });
  }

  // Hour scrubber: reads window.FORECAST.hours = [hour, condition, temp, rain, wind]
  function scrubber() {
    var input = document.querySelector("[data-hour]");
    var F = window.FORECAST;
    if (!input || !F) return;
    var q = function (s) { return document.querySelector(s); };
    var night = q("[data-sw-night]"), glow = q("[data-sw-glow]");
    function darkness(h) { // 0 at 13:00, 1 from 22:00 to 04:00, dusk and dawn in between
      if (h >= 22 || h <= 4) return 1;
      if (h >= 17) return (h - 17) / 5;
      if (h <= 9) return (9 - h) / 5;
      return 0;
    }
    function update() {
      var row = F.hours[+input.value], h = row[0];
      q("[data-s-time]").textContent = (h < 10 ? "0" : "") + h + ":00";
      q("[data-s-deg]").textContent = row[2] + "°";
      q("[data-s-cond]").textContent = row[1] + ", " + row[3].toFixed(1) + " mm/h, wind " + row[4] + " km/h";
      input.setAttribute("aria-valuetext", (h < 10 ? "0" : "") + h + ":00, " + row[2] + " degrees, " + row[1]);
      if (night) night.style.opacity = String(darkness(h));
      if (glow) glow.style.opacity = String((h === 18 || h === 19 || h === 6 || h === 7) ? 0.9 : (h === 17 || h === 20 || h === 8) ? 0.45 : 0);
    }
    input.addEventListener("input", update);
    update();
  }

  // Radar: 13 frames from -60 to +60 minutes; the rain band drifts east and thins
  function radar() {
    var box = document.querySelector("[data-radar]");
    if (!box) return;
    var input = box.querySelector("[data-radar-frame]"), out = box.querySelector("[data-radar-time]");
    var cells = box.querySelector("[data-cells]"), play = box.querySelector("[data-radar-play]"), timer = null;
    function show() {
      var f = +input.value, min = (f - 6) * 10;
      cells.setAttribute("transform", "translate(" + (f * 28 - 60) + " " + (f * -3) + ")");
      cells.style.opacity = String(Math.max(0.15, 1 - Math.max(0, f - 6) * 0.12));
      out.textContent = min === 0 ? "Now" : (min > 0 ? "+" : "") + min + " min";
    }
    function stop() { clearInterval(timer); timer = null; play.textContent = "Play"; play.setAttribute("aria-pressed", "false"); }
    play.addEventListener("click", function () {
      if (timer) { stop(); return; }
      if (+input.value >= 12) input.value = 0;
      play.textContent = "Pause"; play.setAttribute("aria-pressed", "true");
      timer = setInterval(function () { input.value = +input.value + 1; show(); if (+input.value >= 12) stop(); }, 420);
    });
    input.addEventListener("input", function () { stop(); show(); });
    show();
  }

  document.addEventListener("keydown", function (e) {
    var tab = e.target.closest && e.target.closest("[data-tab]");
    if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      var tabs = Array.prototype.slice.call(tab.closest("[role=tablist]").querySelectorAll("[data-tab]"));
      var next = tabs[(tabs.indexOf(tab) + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      selectTab(next); next.focus(); e.preventDefault(); return;
    }
    if (e.key !== "Escape") return;
    var m = document.querySelector('[data-menu-toggle][aria-expanded="true"]');
    if (!m) return;
    m.setAttribute("aria-expanded", "false");
    var nav = document.getElementById(m.getAttribute("aria-controls"));
    if (nav) nav.removeAttribute("data-open");
    m.focus();
  });

  document.addEventListener("DOMContentLoaded", function () {
    syncToggles(); scrubber(); radar();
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
