/*
  site.js: shared behaviour on every page (classic script): the UTC clock in the header and the phone menu.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var clock = document.querySelector("[data-clock]");
  function tick() { if (clock) clock.textContent = new Date().toISOString().slice(11, 19); }
  tick(); setInterval(tick, 1000);
  var btn = document.querySelector("[data-menu-toggle]"), nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () { var o = !nav.classList.contains("is-open"); nav.classList.toggle("is-open", o); btn.setAttribute("aria-expanded", String(o)); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } });
  }
})();
