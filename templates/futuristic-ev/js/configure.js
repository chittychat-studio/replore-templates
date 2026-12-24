/*
  configure.js: the configurator's price, specs and summary. Classic script; it works without the 3D scene
  (js/enhance.js repaints the car and swaps the wheels when the same radios change). ?model=arc|long|perf
  preselects a version. Every price is sample content. Original work for Cardzo. MIT licence.
*/
(function () {
  var form = document.querySelector("[data-config]");
  if (!form) return;
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  var fmt = function (n) { return n.toLocaleString("en-GB") + " EUR"; };
  var q = new URLSearchParams(location.search).get("model");
  if (q) { var pre = form.querySelector('input[name="model"][value="' + q + '"]'); if (pre) pre.checked = true; }
  function picked(name) { return form.querySelector('input[name="' + name + '"]:checked'); }
  function line(label, value) {
    var p = document.createElement("p"); p.className = "sum__line";
    var b = document.createElement("b"); b.textContent = label;
    var s = document.createElement("span"); s.textContent = value;
    p.append(b, s); return p;
  }
  function update() {
    var total = 0, box = form.querySelector("[data-lines]");
    box.textContent = "";
    ["model", "paint", "wheels", "interior"].forEach(function (n) {
      var r = picked(n); if (!r) return;
      var p = +r.getAttribute("data-price") || 0; total += p;
      box.append(line(r.getAttribute("data-label"), n === "model" ? fmt(p) : (p ? "+ " + fmt(p) : "Included")));
    });
    form.querySelector("[data-total]").textContent = fmt(total);
    var m = picked("model");
    form.querySelector("[data-model-name]").textContent = m.getAttribute("data-label");
    var s = m.getAttribute("data-specs").split("|");
    var set = function (k, v, unit) { var el = form.querySelector('[data-spec="' + k + '"]'); el.textContent = v + " "; if (unit) { var u = document.createElement("small"); u.textContent = unit; el.append(u); } };
    set("range", s[0], "km"); set("accel", s[1], "s"); set("battery", s[2], "kWh"); set("drive", s[3]);
    var paint = picked("paint");
    document.querySelectorAll("[data-paint-name]").forEach(function (el) { el.textContent = paint.getAttribute("data-name"); });
  }
  form.addEventListener("change", update);
  update();
})();
