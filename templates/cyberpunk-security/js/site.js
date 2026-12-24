/*
  site.js: the parts every page needs, with or without motion.
    - the small-screen menu (a real button, Escape closes it, focus returns)
    - [data-clock]: the visitor's own time, rounded down to the last quarter hour ("last sweep"), so nothing is invented
    - [data-year] in the footer
  Classic script, so it also works when a page is opened from disk. One theme by design: no theme switch.
  Original work for Cardzo. MIT licence.
*/
(function () {
  function clock() {
    var d = new Date();
    var m = Math.floor(d.getMinutes() / 15) * 15;
    var s = String(d.getHours()).padStart(2, "0") + ":" + String(m).padStart(2, "0");
    document.querySelectorAll("[data-clock]").forEach(function (el) { el.textContent = s; });
  }

  document.addEventListener("click", function (e) {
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
    clock();
    setInterval(clock, 60000);
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  });
})();
