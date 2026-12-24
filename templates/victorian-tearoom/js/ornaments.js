/*
  ornaments.js: the engravings, drawn as SVG line art (original work for this template).
  window.ORN.corner(cls), .teapot(cls), .fleuron(cls), .leaf(cls), .cup(cls), .monogram(text)
  Every stroke has class "eng" so js/motion.js can draw it in like an engraver's line.
*/
(function () {
  function svg(viewBox, cls, body, label) {
    return '<svg class="orn ' + (cls || "") + '" viewBox="' + viewBox + '"' + (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + ">" + body + "</svg>";
  }
  var CORNER =
    '<path class="eng" d="M4 92 C4 52 18 26 44 16 C60 10 74 14 74 28 C74 38 64 44 56 38 C50 33 53 25 59 26"/>' +
    '<path class="eng" d="M92 4 C52 4 26 18 16 44 C10 60 14 74 28 74 C38 74 44 64 38 56 C33 50 25 53 26 59"/>' +
    '<path class="eng" d="M10 10 C24 14 32 22 38 38 C22 32 14 24 10 10Z"/>' +
    '<path class="eng" d="M30 46 C36 52 38 58 36 66 M46 30 C52 36 58 38 66 36"/>' +
    '<circle class="eng" cx="47" cy="47" r="3"/>';
  var TEAPOT =
    '<path class="eng" d="M62 64 C60 42 140 42 138 64 C150 92 132 122 100 122 C68 122 50 92 62 64Z"/>' +
    '<path class="eng" d="M64 70 C82 78 118 78 136 70"/>' +
    '<path class="eng" d="M66 80 C84 88 116 88 134 80"/>' +
    '<path class="eng" d="M80 50 C84 38 116 38 120 50"/>' +
    '<path class="eng" d="M92 40 C92 33 108 33 108 40"/>' +
    '<circle class="eng" cx="100" cy="29" r="5"/>' +
    '<path class="eng" d="M139 74 C156 70 166 58 176 46 C179 44 182 46 180 49 C172 62 166 80 146 96"/>' +
    '<path class="eng" d="M61 70 C36 64 30 100 60 108"/>' +
    '<path class="eng" d="M62 78 C46 78 46 98 64 100"/>' +
    '<path class="eng" d="M74 92 C78 104 88 114 100 116 M86 92 C90 104 96 110 104 112 M126 92 C122 104 114 112 104 114"/>' +
    '<path class="eng" d="M100 90 C94 96 94 104 100 108 C106 104 106 96 100 90Z"/>' +
    '<path class="eng" d="M78 122 L122 122 L118 130 L82 130Z"/>' +
    '<path class="eng" d="M40 132 H160"/>' +
    '<path class="steam" d="M182 38 C176 30 188 24 182 14"/>' +
    '<path class="steam" d="M190 40 C186 32 196 26 192 16"/>' +
    '<path class="steam" d="M174 36 C170 28 178 22 174 12"/>';
  var FLEURON =
    '<path class="eng" d="M0 14 H92"/><path class="eng" d="M148 14 H240"/>' +
    '<path class="eng" d="M92 14 C102 4 110 6 114 14 C110 22 102 24 92 14Z"/>' +
    '<path class="eng" d="M148 14 C138 4 130 6 126 14 C130 22 138 24 148 14Z"/>' +
    '<path class="eng" d="M120 2 C127 8 127 20 120 26 C113 20 113 8 120 2Z"/>';
  var LEAF =
    '<path class="eng" d="M20 37 C7 27 7 10 20 3 C33 10 33 27 20 37Z"/>' +
    '<path class="eng" d="M20 37 V8 M20 15 L14 11 M20 21 L13 17 M20 27 L14 23 M20 15 L26 11 M20 21 L27 17 M20 27 L26 23"/>';
  var CUP =
    '<path class="eng" d="M30 40 H130 C130 80 110 100 80 100 C50 100 30 80 30 40Z"/>' +
    '<path class="eng" d="M130 52 C156 50 156 84 124 82"/>' +
    '<path class="eng" d="M14 104 C40 118 120 118 146 104"/>' +
    '<path class="eng" d="M44 52 C48 72 60 86 76 92 M60 52 C62 70 70 82 82 88"/>' +
    '<path class="steam" d="M66 32 C60 24 72 18 66 8"/><path class="steam" d="M90 32 C84 24 96 18 90 8"/>';

  /* A tea branch (Camellia sinensis): stem, serrated leaves with midribs, one open flower. */
  function leafPath(x, y, a, len) {
    var r = a * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r), w = len * 0.32;
    function P(u, v) { return (x + u * c - v * sn).toFixed(1) + " " + (y + u * sn + v * c).toFixed(1); }
    var d = "M" + P(0, 0) + " C" + P(len * 0.3, -w) + " " + P(len * 0.75, -w * 0.9) + " " + P(len, 0) + " C" + P(len * 0.75, w * 0.9) + " " + P(len * 0.3, w) + " " + P(0, 0) + "Z";
    var rib = "M" + P(0, 0) + " L" + P(len * 0.95, 0);
    var veins = "";
    for (var i = 1; i < 5; i++) { var u = len * i / 5; veins += " M" + P(u, 0) + " L" + P(u + len * 0.1, -w * 0.6) + " M" + P(u, 0) + " L" + P(u + len * 0.1, w * 0.6); }
    return '<path class="eng" d="' + d + '"/><path class="eng eng--fine" d="' + rib + veins + '"/>';
  }
  var SPRIG = '<path class="eng" d="M60 258 C58 210 66 170 58 130 C52 98 62 70 70 40"/>' +
    leafPath(60, 230, -150, 58) + leafPath(61, 205, -20, 62) + leafPath(60, 172, -160, 56) + leafPath(59, 140, -25, 54) +
    leafPath(57, 112, -150, 46) + leafPath(64, 80, -35, 40) +
    '<path class="eng" d="M70 40 C60 30 62 16 72 14 C76 4 90 6 90 16 C100 16 102 30 92 34 C94 46 80 50 74 42 C66 48 58 44 70 40Z"/>' +
    '<circle class="eng" cx="80" cy="28" r="5"/><path class="eng eng--fine" d="M80 23 L78 17 M84 25 L89 21 M85 30 L91 31 M80 33 L80 38 M75 30 L70 33 M75 25 L71 21"/>' +
    '<circle class="eng" cx="46" cy="96" r="4"/><path class="eng" d="M52 104 C50 100 48 98 46 100"/>';

  window.ORN = {
    sprig: function (cls) { return svg("0 0 120 260", "orn--sprig " + (cls || ""), SPRIG); },
    corner: function (cls) { return svg("0 0 96 96", "orn--corner " + (cls || ""), CORNER); },
    teapot: function (cls, label) { return svg("0 0 200 140", "orn--teapot " + (cls || ""), TEAPOT, label); },
    fleuron: function (cls) { return svg("0 0 240 28", "orn--fleuron " + (cls || ""), FLEURON); },
    leaf: function (cls) { return svg("0 0 40 40", "orn--leaf " + (cls || ""), LEAF); },
    cup: function (cls, label) { return svg("0 0 160 120", "orn--cup " + (cls || ""), CUP, label); },
    monogram: function (text) {
      return svg("0 0 48 48", "orn--mono", '<circle class="eng" cx="24" cy="24" r="22"/><circle class="eng" cx="24" cy="24" r="18.5"/><text x="24" y="30.5" text-anchor="middle">' + text + "</text>");
    },
  };
})();
