/*
  site.js: the parts every page needs, with or without motion.
    - the sample bag: Add to bag counts up and shows a short note (no checkout)
    - the video play and pause button (the loop never starts on its own)
    - the small-screen menu (a real button, Escape closes it, focus returns)
    - the current year in the footer
    - the sample forms: inline error on a bad email, a thank-you state, nothing sent
  Classic script, no modules, so it also works when a page is opened from disk.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var root = document.documentElement;
  var bag = 0, toastTimer = null;
  document.addEventListener("click", function (e) {
    var add = e.target.closest("[data-add]");
    if (add) {
      bag++;
      document.querySelectorAll("[data-bag-count]").forEach(function (c) { c.textContent = String(bag); });
      var t = document.querySelector("[data-toast]");
      if (t) {
        t.textContent = add.getAttribute("data-add") + " added to the bag (" + bag + "). Sample shop: no checkout.";
        t.hidden = false; clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.hidden = true; }, 3200);
      }
      return;
    }
    var vt = e.target.closest("[data-video-toggle]");
    if (vt) {
      var fig = vt.closest("[data-video]"), v = fig && fig.querySelector("video"), lbl = vt.querySelector("[data-video-label]");
      if (!v) return;
      if (v.paused) { v.play().catch(function () {}); fig.setAttribute("data-playing", ""); vt.setAttribute("aria-pressed", "true"); if (lbl) lbl.textContent = "Pause"; }
      else { v.pause(); fig.removeAttribute("data-playing"); vt.setAttribute("aria-pressed", "false"); if (lbl) lbl.textContent = "Play the loop"; }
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

  document.addEventListener("DOMContentLoaded", function () {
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
