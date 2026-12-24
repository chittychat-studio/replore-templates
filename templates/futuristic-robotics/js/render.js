/*
  render.js: builds the product's lists from content.js (window.CORVID), so the details live in one file.
    - [data-readouts] the strip under the hero, [data-joints] the joint readouts on the camera
    - [data-hotspots] + [data-parts] the callouts on the cell photo (hover, focus or click to pick one)
    - [data-chart] one night, picks per hour; [data-track] the nine-day install; [data-plans]; [data-qs]
    - specs.html: [data-sheet], [data-options], [data-checks] (site checklist with a ready state)
  Classic script (works from disk).
  Original work for Cardzo. MIT licence.
*/
(function () {
  var C = window.CORVID;
  if (!C) return;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var $ = function (s) { return document.querySelector(s); };

  function hero() {
    var dl = $("[data-readouts]");
    if (dl) dl.innerHTML = C.readouts.map(function (r) { return "<div><dt>" + esc(r.k) + "</dt><dd>" + esc(r.v) + "<small>" + esc(r.u) + "</small></dd></div>"; }).join("");
    var j = $("[data-joints]");
    if (j) j.innerHTML = C.joints.map(function (v, i) { return '<li><span>J' + (i + 1) + '</span><span data-joint="' + i + '">' + v.toFixed(1) + "</span></li>"; }).join("");
  }

  function cell() {
    var hs = $("[data-hotspots]"), ol = $("[data-parts]");
    if (!hs || !ol) return;
    hs.innerHTML = C.callouts.map(function (c, i) {
      return '<button class="hotspot" type="button" style="left:' + c.x + "%;top:" + c.y + '%" data-part="' + i + '" aria-label="' + esc(c.n + ", " + c.name) + '">' + c.n + "</button>";
    }).join("");
    ol.innerHTML = C.callouts.map(function (c, i) {
      return '<li class="part" data-part-row="' + i + '"><button type="button" data-part="' + i + '"><span class="part__n">' + c.n + '</span><span class="part__name">' + esc(c.name) + '</span><span class="part__text">' + esc(c.text) + "</span></button></li>";
    }).join("");
    function pick(i) {
      hs.querySelectorAll("[data-part]").forEach(function (b) { b.setAttribute("aria-current", b.dataset.part === String(i) ? "true" : "false"); });
      ol.querySelectorAll("[data-part-row]").forEach(function (li) { li.setAttribute("aria-current", li.dataset.partRow === String(i) ? "true" : "false"); });
    }
    [hs, ol].forEach(function (box) {
      box.addEventListener("click", function (e) { var b = e.target.closest("[data-part]"); if (b) pick(b.dataset.part); });
      box.addEventListener("pointerover", function (e) { var b = e.target.closest("[data-part]"); if (b && e.pointerType === "mouse") pick(b.dataset.part); });
      box.addEventListener("focusin", function (e) { var b = e.target.closest("[data-part]"); if (b) pick(b.dataset.part); });
    });
    pick(1);
  }

  function chart() {
    var box = $("[data-chart]"), notes = $("[data-chart-notes]");
    if (!box) return;
    var max = Math.max.apply(null, C.night.map(function (h) { return h.picks; }));
    var letter = 0, list = [];
    box.innerHTML = C.night.map(function (h) {
      var pct = max ? Math.round(h.picks / max * 82) : 0, mark = "";
      if (h.note) { var L = String.fromCharCode(65 + letter++); list.push({ L: L, t: h.t, note: h.note }); mark = '<span class="hour__mark" aria-hidden="true">' + L + "</span>"; }
      return '<div class="hour' + (h.picks === max ? " hour--peak" : "") + '" style="--h:' + pct + '%">' +
        '<span class="hour__val">' + mark + h.picks + '</span><span class="hour__bar" data-bar></span><span class="hour__t">' + h.t + "</span></div>";
    }).join("");
    if (notes) notes.innerHTML = list.map(function (n) { return '<li><span class="hour__mark" aria-hidden="true">' + n.L + '</span><span class="chart-notes__t">' + n.t + "</span>" + esc(n.note) + "</li>"; }).join("");
  }

  function track() {
    var box = $("[data-track]");
    if (!box) return;
    var days = "";
    for (var d = 1; d <= 10; d++) days += "<span>D" + d + "</span>";
    var last = 1;
    var pins = C.steps.map(function (s) {
      var n = parseInt(s.day.replace(/\D/g, ""), 10); last = Math.max(last, n);
      return '<span class="stop" style="left:' + ((n - 1) * 10) + '%"><span class="stop__pin" data-pin></span></span>';
    }).join("");
    box.innerHTML = '<div class="ruler" aria-hidden="true"><span class="ruler__fill" style="--to:' + ((last - 1) * 10) + '%" data-fill></span>' + days + '<div class="stops">' + pins + '</div></div><ol class="stops-text" role="list">' +
      C.steps.map(function (s) {
        var n = parseInt(s.day.replace(/\D/g, ""), 10);
        return '<li class="step" style="--col:' + n + '"><p class="step__day">' + esc(s.day) + '</p><p class="step__name">' + esc(s.name) + '</p><p class="step__text">' + esc(s.text) + "</p></li>";
      }).join("") + "</ol>";
  }

  function plans() {
    var box = $("[data-plans]");
    if (!box) return;
    box.innerHTML = C.plans.map(function (p) {
      return '<article class="plan' + (p.featured ? " plan--featured" : "") + '">' + (p.featured ? '<span class="plan__corner" aria-hidden="true"></span>' : "") +
        '<h3 class="plan__name">' + esc(p.name) + (p.featured ? " / most sites" : "") + '</h3><p class="plan__price">' + esc(p.price) + "<small>EUR " + esc(p.unit) + "</small></p><ul>" +
        p.lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + '</ul><a class="btn' + (p.featured ? "" : " btn--line") + '" href="#visit">' + (p.featured ? "Start with a site visit" : "Ask for a quote") + "</a></article>";
    }).join("");
  }

  function qs() {
    var box = $("[data-qs]");
    if (!box) return;
    var plus = '<svg viewBox="0 0 18 18" fill="none" stroke-width="1.6" aria-hidden="true"><path d="M9 2v14M2 9h14"/></svg>';
    box.innerHTML = C.questions.map(function (q, i) { return '<details class="q"' + (i === 0 ? " open" : "") + "><summary>" + esc(q.q) + plus + "</summary><p>" + esc(q.a) + "</p></details>"; }).join("");
  }

  function specs() {
    var sheet = $("[data-sheet]");
    if (sheet) sheet.innerHTML = C.specs.map(function (g) {
      return '<section class="sheet__group"><h2>' + esc(g.group) + "</h2><table><tbody>" + g.rows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table></section>";
    }).join("");
    var opts = $("[data-options]");
    if (opts) opts.innerHTML = C.options.map(function (o) { return '<article class="opt"><h3 class="opt__name">' + esc(o.name) + '</h3><p class="opt__fit">' + esc(o.fit) + '</p><p class="opt__price">' + esc(o.price) + " (sample)</p></article>"; }).join("");
    var list = $("[data-checks]"), state = $("[data-ready]");
    if (!list || !state) return;
    function sync() {
      var all = list.querySelectorAll("input"), on = list.querySelectorAll("input:checked").length;
      var ok = on === all.length;
      state.setAttribute("data-ok", ok ? "true" : "false");
      state.textContent = ok ? "Ready for a survey. Book a visit and mention this checklist." : on + " of " + all.length + " ticked.";
    }
    list.addEventListener("change", sync);
    sync();
  }

  function run() { hero(); cell(); chart(); track(); plans(); qs(); specs(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
