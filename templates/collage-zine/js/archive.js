/*
  archive.js: the in-stock / sold-out filter on the archive page, with an empty state.
  Classic script; without it every issue shows. Original work for Cardzo. MIT licence.
*/
(function () {
  var chips = document.querySelectorAll("[data-filter]");
  var issues = document.querySelectorAll("[data-stock]");
  var empty = document.querySelector("[data-empty]");
  var status = document.querySelector("[data-filter-status]");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var f = c.getAttribute("data-filter"), shown = 0;
      chips.forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); });
      issues.forEach(function (i) {
        var on = f === "all" || i.getAttribute("data-stock") === f;
        i.hidden = !on; if (on) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      if (status) status.textContent = shown + (shown === 1 ? " issue" : " issues") + " shown";
    });
  });
  if (location.hash) { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }
})();
