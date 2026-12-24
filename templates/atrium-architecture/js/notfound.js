/* notfound.js: the 404 page. An empty plot in the model, outlined in the accent. */
(function () {
  "use strict";
  const A = window.Atrium, C = A.C, D = A.D, esc = A.esc, N = C.notFound;
  const main = document.getElementById("main");
  main.innerHTML =
    '<div class="container container--xl notfound">' +
    '<div class="notfound__fig" aria-hidden="true">' + D.axon({ blocks: 5, seed: 12, form: "empty", plot: true, width: 1200, height: 900, pad: 0.04 }) + "</div>" +
    '<div class="notfound__copy"><h1>' + esc(N.title) + "</h1><p>" + esc(N.text) + "</p>" +
    '<div class="notfound__links">' + N.links.map((l, i) => '<a class="button' + (i ? " button--quiet" : "") + '" href="' + l.href + '">' + esc(l.label) + "</a>").join("") + "</div>" +
    '<p class="notfound__code">Error 404: page not found</p></div>' +
    "</div>";
  main.removeAttribute("aria-busy");
})();
