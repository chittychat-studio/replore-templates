/*
  tour.js: the region filter on the tour page, with an empty state. Classic script; without it every
  date shows. Original work for Cardzo. MIT licence.
*/
(function () {
  var chips = document.querySelectorAll("[data-region-filter]");
  var dates = document.querySelectorAll("[data-region]");
  var empty = document.querySelector("[data-empty]");
  var status = document.querySelector("[data-filter-status]");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var f = c.getAttribute("data-region-filter"), shown = 0;
      chips.forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); });
      dates.forEach(function (d) { var on = f === "all" || d.getAttribute("data-region") === f; d.hidden = !on; if (on) shown++; });
      if (empty) empty.hidden = shown > 0;
      if (status) status.textContent = shown + (shown === 1 ? " date" : " dates") + " shown";
    });
  });
})();
