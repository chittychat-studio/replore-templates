/*
  render.js: builds the page's lists from content.js (window.SENTINEL) and runs the working parts.
    - [data-tabs] + [data-inbox]: severity tabs and the findings inbox (open a row for evidence and fix; "Mark fixed"
      strikes it, updates the counts, and tells the radar the door is closed with a "sentinel:fixed" event)
    - [data-nodes] the sweep stages, [data-log] the 03:12 night, [data-checks] the coverage table
    - [data-assets] the pricing slider (price = base + perAsset x assets, sample), [data-includes], [data-never]
    - [data-quick] (hero) and [data-sweep-form]: the free sweep with error, progress and done states; nothing is sent
    - report.html: [data-report] table with search, type filter, severity sort and an empty state
  Classic script (works from disk). Original work for Cardzo. MIT licence.
*/
(function () {
  var S = window.SENTINEL;
  if (!S) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SEV = { critical: "Critical", high: "High", info: "Info", ok: "Clean" };
  var fixed = {};

  function counts() {
    var open = S.findings.filter(function (f) { return !fixed[f.id]; });
    document.querySelectorAll('[data-count="watched"]').forEach(function (el) { el.textContent = String(S.assets.length); });
    document.querySelectorAll('[data-count="open"]').forEach(function (el) {
      var n = open.filter(function (f) { return f.sev === "critical"; }).length;
      el.textContent = String(n); el.classList.toggle("is-hot", n > 0);
    });
    return open;
  }

  function inbox() {
    var tabs = $("[data-tabs]"), box = $("[data-inbox]");
    if (!tabs || !box) return;
    var current = "all";
    function drawTabs() {
      var open = counts();
      var n = function (sev) { return open.filter(function (f) { return sev === "all" || f.sev === sev; }).length; };
      tabs.innerHTML = ["all", "critical", "high", "info"].map(function (k) {
        return '<button type="button" role="tab" data-tab="' + k + '" aria-selected="' + (k === current) + '">' + (k === "all" ? "All" : SEV[k]) + " <b>" + n(k) + "</b></button>";
      }).join("");
    }
    box.innerHTML = S.findings.map(function (f, i) {
      return '<article class="find find--' + f.sev + '" data-find="' + f.id + '" data-sev="' + f.sev + '">' +
        '<button class="find__row" type="button" aria-expanded="' + (i === 0) + '" aria-controls="fb-' + f.id + '">' +
        '<span><span class="chip chip--' + f.sev + '" data-chip>' + SEV[f.sev] + "</span></span>" +
        '<span class="find__title">' + esc(f.title) + '</span><span class="find__asset">' + esc(f.id + " / " + f.asset) + '</span><span class="find__seen">' + esc(f.seen) + "</span></button>" +
        '<div class="find__body" id="fb-' + f.id + '"' + (i === 0 ? "" : " hidden") + '><pre class="evidence">' + esc(f.evidence) + '</pre><p class="fixline"><b>Fix</b>' + esc(f.fix) + "</p>" +
        '<div class="find__actions"><button class="btn" type="button" data-fix="' + f.id + '">Mark fixed</button></div></div></article>';
    }).join("") + '<p class="inbox__empty" data-empty hidden>Nothing open at this level. Quiet night.</p>';
    function filter() {
      var shown = 0;
      box.querySelectorAll("[data-find]").forEach(function (el) {
        var on = (current === "all" || el.dataset.sev === current) && !(fixed[el.dataset.find] && current !== "all");
        el.hidden = !on; if (on) shown++;
      });
      $("[data-empty]", box).hidden = shown > 0;
    }
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab]"); if (!b) return;
      current = b.dataset.tab; drawTabs(); filter();
      var nb = tabs.querySelector('[data-tab="' + current + '"]'); if (nb) nb.focus();
    });
    tabs.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var list = ["all", "critical", "high", "info"], i = list.indexOf(current);
      current = list[(i + (e.key === "ArrowRight" ? 1 : 3)) % 4]; drawTabs(); filter();
      tabs.querySelector('[data-tab="' + current + '"]').focus();
    });
    box.addEventListener("click", function (e) {
      var row = e.target.closest(".find__row");
      if (row) {
        var body = document.getElementById(row.getAttribute("aria-controls"));
        var open = row.getAttribute("aria-expanded") !== "true";
        row.setAttribute("aria-expanded", String(open)); body.hidden = !open;
        return;
      }
      var fx = e.target.closest("[data-fix]");
      if (fx) {
        var id = fx.dataset.fix, art = box.querySelector('[data-find="' + id + '"]');
        fixed[id] = !fixed[id];
        art.classList.toggle("is-fixed", fixed[id]);
        var chip = $("[data-chip]", art), f = S.findings.filter(function (x) { return x.id === id; })[0];
        chip.className = "chip " + (fixed[id] ? "chip--fixed" : "chip--" + f.sev); chip.textContent = fixed[id] ? "Fixed" : SEV[f.sev];
        fx.textContent = fixed[id] ? "Reopen" : "Mark fixed"; fx.classList.toggle("btn--line", fixed[id]);
        drawTabs(); filter();
        var asset = f.asset.split(".")[0];
        document.dispatchEvent(new CustomEvent("sentinel:fixed", { detail: { asset: asset, fixed: !!fixed[id] } }));
      }
    });
    drawTabs(); filter();
  }

  function nodes() {
    var ol = $("[data-nodes]"); if (!ol) return;
    ol.innerHTML = S.pipeline.map(function (p, i) {
      var y = [60, 30, 60, 90][i % 4] - 120 - 7;
      return '<li class="node"><span class="node__dot" style="--dot-y:' + y + 'px" aria-hidden="true" data-node-dot></span><p class="node__n">0' + (i + 1) + " //</p><h3 class=\"node__k\">" + esc(p.k) + '</h3><p class="node__t">' + esc(p.t) + "</p></li>";
    }).join("");
  }
  function log() {
    var ol = $("[data-log]"); if (!ol) return;
    ol.innerHTML = S.night.map(function (n) { return '<li' + (n.hot ? ' class="is-hot"' : "") + "><time>" + esc(n.t) + "</time><b>" + esc(n.k) + "</b><span>" + esc(n.d) + "</span></li>"; }).join("");
  }
  function checks() {
    var tb = $("[data-checks]"); if (!tb) return;
    tb.innerHTML = S.checks.map(function (c, i) { return "<tr><td><span>0" + (i + 1) + "</span>" + esc(c.name) + "</td><td>" + esc(c.what) + "</td><td>" + esc(c.how) + "</td></tr>"; }).join("");
  }
  function pricing() {
    var r = $("[data-assets]"), out = $("[data-assets-out]"), price = $("[data-price]"), inc = $("[data-includes]");
    if (inc) inc.innerHTML = S.includes.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    if (!r) return;
    var P = S.pricing;
    r.min = P.min; r.max = P.max; r.step = P.step; r.value = P.start;
    function sync() {
      var n = +r.value, eur = Math.round(P.base + P.perAsset * n);
      out.textContent = String(n); price.textContent = eur.toLocaleString("en-GB");
      r.style.setProperty("--fill", ((n - P.min) / (P.max - P.min) * 100) + "%");
      r.setAttribute("aria-valuetext", n + " assets, " + eur + " euros a month");
    }
    r.addEventListener("input", sync); sync();
  }
  function never() {
    var ul = $("[data-never]"); if (!ul) return;
    ul.innerHTML = S.never.map(function (t) { return "<li><span>" + esc(t) + "</span></li>"; }).join("");
  }

  var DOMAIN = /^(?!-)[a-z0-9-]{1,63}(\.[a-z0-9-]{1,63})+$/i;
  function sweepForm() {
    var form = $("[data-sweep-form]"); if (!form) return;
    var err = $("[data-err]", form), prog = $("[data-progress]"), res = $("[data-result]");
    var dom = form.elements.domain, mail = form.elements.email;
    function fail(input, msg) { input.setAttribute("aria-invalid", "true"); err.textContent = msg; err.hidden = false; err.id = "sweep-err"; input.setAttribute("aria-describedby", "sweep-err"); input.focus(); }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      [dom, mail].forEach(function (i) { i.removeAttribute("aria-invalid"); i.removeAttribute("aria-describedby"); });
      err.hidden = true;
      var d = dom.value.trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
      if (!DOMAIN.test(d)) return fail(dom, "That does not look like a domain. Try something like yourcompany.example.");
      if (!mail.validity.valid || !mail.value) return fail(mail, "Add a work email so the results have somewhere to go.");
      form.hidden = true; prog.hidden = false; $("[data-progress-domain]").textContent = d;
      var steps = prog.querySelectorAll("[data-steps] li"), bar = $("[data-bar]"), t0 = performance.now(), dur = reduced ? 600 : 4200;
      steps.forEach(function (s) { s.classList.remove("is-done"); });
      (function tick(now) {
        var k = Math.min(1, (now - t0) / dur);
        bar.style.transform = "scaleX(" + k.toFixed(3) + ")";
        steps.forEach(function (s, i) { s.classList.toggle("is-done", k >= (i + 1) / steps.length); });
        if (k < 1) requestAnimationFrame(tick); else { prog.hidden = true; res.hidden = false; res.focus(); }
      })(t0);
    });
    var again = $("[data-again]");
    if (again) again.addEventListener("click", function () { res.hidden = true; form.hidden = false; form.reset(); dom.focus(); });
    var quick = $("[data-quick]");
    if (quick) quick.addEventListener("submit", function (e) {
      e.preventDefault();
      dom.value = quick.elements.domain.value.trim();
      document.getElementById("free-sweep").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      (dom.value ? mail : dom).focus({ preventScroll: true });
    });
  }

  function report() {
    var tb = $("[data-report]"); if (!tb) return;
    var R = S.report, q = $("[data-q]"), type = $("[data-type]"), sortBtn = $("[data-sort]"), empty = $("[data-report-empty]");
    var order = { critical: 0, high: 1, info: 2, ok: 3 }, asc = true;
    var types = R.rows.map(function (r) { return r.type; }).filter(function (t, i, a) { return a.indexOf(t) === i; });
    type.innerHTML = '<option value="">All types</option>' + types.map(function (t) { return "<option>" + esc(t) + "</option>"; }).join("");
    var open = R.rows.filter(function (r) { return r.sev !== "ok" && r.status.indexOf("Fixed") !== 0; }).length;
    var set = function (k, v) { var el = $('[data-sum="' + k + '"]'); if (el) el.textContent = v; };
    set("assets", R.rows.length); set("open", open); set("crit", R.rows.filter(function (r) { return r.sev === "critical" && r.status.indexOf("Fixed") !== 0; }).length);
    set("fixed", R.rows.filter(function (r) { return r.status.indexOf("Fixed") === 0; }).length);
    var d = $("[data-report-date]"); if (d) d.textContent = R.date;
    function draw() {
      var s = (q.value || "").toLowerCase(), t = type.value;
      var rows = R.rows.filter(function (r) { return (!t || r.type === t) && (!s || (r.asset + " " + r.detail + " " + r.status).toLowerCase().indexOf(s) > -1); })
        .sort(function (a, b) { return (order[a.sev] - order[b.sev]) * (asc ? 1 : -1); });
      tb.innerHTML = rows.map(function (r) {
        return "<tr><td>" + esc(r.asset) + ".sample-co.example</td><td>" + esc(r.type) + '</td><td><span class="chip chip--' + r.sev + '">' + SEV[r.sev] + "</span></td><td>" + esc(r.status) + "</td><td>" + esc(r.detail) + "</td></tr>";
      }).join("");
      empty.hidden = rows.length > 0;
      sortBtn.setAttribute("aria-label", "Severity, sorted " + (asc ? "worst first" : "best first") + ". Click to reverse.");
    }
    q.addEventListener("input", draw); type.addEventListener("change", draw);
    sortBtn.addEventListener("click", function () { asc = !asc; draw(); });
    var clear = $("[data-clear]"); if (clear) clear.addEventListener("click", function () { q.value = ""; type.value = ""; draw(); q.focus(); });
    draw();
  }

  function run() { counts(); inbox(); nodes(); log(); checks(); pricing(); never(); sweepForm(); report(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
