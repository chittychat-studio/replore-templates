/*
  menu.js: renders the full menu from content.js and filters it. Classic script.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var rows = document.querySelector("[data-mrows]"), empty = document.querySelector("[data-mempty]");
  var menu = (window.NR && window.NR.menu) || [];
  if (!rows || !menu.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function heat(n) { var h = ""; for (var i = 0; i < 5; i++) h += '<i class="' + (i < n ? "on" : "") + '"></i>'; return '<p class="nr-heat" aria-label="Heat ' + n + ' of 5">' + h + "</p>"; }
  rows.innerHTML = menu.map(function (d) {
    return '<tr data-veg="' + (d.veg ? 1 : 0) + '" data-heat="' + d.heat + '"><td><p class="nr-mname">' + esc(d.name) +
      (d.veg ? ' <span class="nr-mtag nr-mtag--veg">V</span>' : "") + (d.soldOut ? ' <span class="nr-mtag nr-mtag--out">Sold out today</span>' : "") +
      '</p><p class="nr-mdesc">' + esc(d.desc) + "</p></td><td>" + heat(d.heat) + "</td><td>" + esc(d.allergens) + '</td><td class="num">' + d.price.toFixed(2) + "</td></tr>";
  }).join("");
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-mfilter]"); if (!b) return;
    var f = b.getAttribute("data-mfilter"), shown = 0;
    document.querySelectorAll("[data-mfilter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    rows.querySelectorAll("tr").forEach(function (tr) {
      var h = +tr.getAttribute("data-heat"), v = tr.getAttribute("data-veg") === "1";
      var hit = f === "all" || (f === "veg" && v) || (f === "mild" && h <= 1) || (f === "hot" && h >= 3);
      tr.hidden = !hit; if (hit) shown++;
    });
    empty.hidden = shown > 0;
  });
})();
