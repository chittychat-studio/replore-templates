/*
  works.js: the year filter on the archive page. Plain buttons with aria-pressed; the count is
  announced politely. Works without motion; no library needed.
  Original work for Cardzo. MIT licence.
*/
document.addEventListener("DOMContentLoaded", function () {
  var buttons = document.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("[data-archive] .work");
  var empty = document.querySelector("[data-archive-empty]");
  var status = document.querySelector("[data-filter-status]");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var y = b.getAttribute("data-filter");
      var shown = 0;
      buttons.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
      cards.forEach(function (c) {
        var on = y === "all" || c.getAttribute("data-work-year") === y;
        c.hidden = !on;
        if (on) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      if (status) status.textContent = shown + (shown === 1 ? " piece" : " pieces") + " shown";
    });
  });
});
