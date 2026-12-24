/* lost.js: the 404 waveform with a gap where the song never finished. Original work for Cardzo. MIT licence. */
(function () {
  var g = document.querySelector("[data-lost]"), ns = "http://www.w3.org/2000/svg", s = 7;
  if (!g) return;
  function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  for (var i = 0; i < 100; i++) {
    var h = i > 46 && i < 58 ? 2 : Math.max(3, (0.3 + 0.7 * r()) * 64), e = document.createElementNS(ns, "rect");
    e.setAttribute("x", i * 6); e.setAttribute("width", 3); e.setAttribute("y", 40 - h / 2); e.setAttribute("height", h); e.setAttribute("rx", 1.5);
    g.appendChild(e);
  }
})();
