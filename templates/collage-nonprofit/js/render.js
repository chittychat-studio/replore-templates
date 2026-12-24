/*
  render.js: builds the lists from js/content.js and wires the small tools. Classic script, so it also runs
  from disk. Motion is added on top by js/enhance.js, which listens for the events this file sends.
    - next cafe: date, weekday, ticket number, countdown, "Add to my calendar" (.ics download)
    - What we fix board, and the "Will we take it?" checker
    - the tool-fund amounts and tags (sends "mend:gift" when the chosen tag changes)
    - the volunteer form's month list
    - cafes.html: the calendar with series filters and an empty state
  Original work for Cardzo. MIT licence.
*/
(function () {
  var M = window.MEND;
  if (!M) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var series = function (id) { return M.series.filter(function (s) { return s.id === id; })[0]; };

  function download(s, d) {
    var blob = new Blob([M.ics(s, d)], { type: "text/calendar" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "mend-club-" + s.id + "-" + d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + ".ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  function nextCafe() {
    var s = series("cafe"), d = M.upcoming(s, 1)[0];
    if (!d) return;
    $$("[data-next-date]").forEach(function (el) { el.textContent = M.fmt.long(d); });
    $$("[data-next-day]").forEach(function (el) { el.textContent = M.fmt.day(d); });
    $$("[data-next-month]").forEach(function (el) { el.textContent = M.fmt.mon(d); });
    $$("[data-next-weekday]").forEach(function (el) { el.textContent = M.fmt.weekday(d); });
    $$("[data-ticket-no]").forEach(function (el) { el.textContent = M.ticketNo(d); });
    var n = M.daysUntil(d);
    $$("[data-next-countdown]").forEach(function (el) {
      el.textContent = n <= 0 ? "Today. Doors are open until 14:00." : n === 1 ? "Tomorrow, from 10:00." : "In " + n + " days, on the third Saturday.";
    });
    $$('[data-ics="next"]').forEach(function (b) { b.addEventListener("click", function () { download(s, d); }); });
  }

  function board() {
    var el = $("[data-board]");
    if (!el) return;
    el.innerHTML = M.fixes.map(function (f, i) {
      return '<article class="piece piece--' + f.size + '" data-piece style="--r:' + [-1.6, 1.2, -0.8, 1.6, -1.2, 0.9][i % 6] + 'deg">' +
        '<div class="piece__photo"><img class="torn-all' + (i % 3 + 1) + '" src="assets/img/' + f.img + '.webp" width="' + f.w + '" height="' + f.h + '" alt="' + esc(f.alt) + '" loading="lazy" decoding="async">' +
        '<span class="tape tape--s" style="--r:' + (i % 2 ? 5 : -6) + 'deg" aria-hidden="true"></span></div>' +
        '<div class="rt"><span class="rt__hole" aria-hidden="true"></span>' +
        '<p class="rt__top"><span>' + esc(f.cat) + '</span><span class="rt__n">No. ' + f.n + '</span></p>' +
        '<h3 class="rt__title">' + esc(f.title) + '</h3>' +
        '<p class="rt__row"><b>Fault</b> ' + esc(f.fault) + '</p>' +
        '<p class="rt__row rt__row--fix"><b>Fix</b> ' + esc(f.fix) + '</p>' +
        '<p class="rt__time">' + esc(f.time) + '</p></div></article>';
    }).join("");
  }

  function canFix() {
    var form = $("[data-canfix]");
    if (!form) return;
    var list = $("#canfix-list"), out = $("[data-canfix-answer]"), input = form.querySelector("input");
    var words = [];
    M.canFix.forEach(function (c) { c.words.forEach(function (w) { if (words.indexOf(w) < 0) words.push(w); }); });
    list.innerHTML = words.sort().map(function (w) { return '<option value="' + esc(w) + '">'; }).join("");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim().toLowerCase();
      if (!q) { input.focus(); return; }
      var hit = null;
      M.canFix.forEach(function (c) {
        c.words.forEach(function (w) { if (!hit && (q.indexOf(w) >= 0 || (q.length > 3 && w.indexOf(q) >= 0))) hit = c; });
      });
      var v = hit ? hit.verdict : "ask";
      var stamp = { yes: "Yes, bring it", maybe: "Maybe", no: "Not this one", ask: "Ask us" }[v];
      out.hidden = false;
      out.setAttribute("data-verdict", v);
      out.innerHTML = '<span class="check__stamp">' + stamp + '</span> <span>' + esc(hit ? hit.say : M.canFixUnknown) + '</span>';
      document.dispatchEvent(new CustomEvent("mend:verdict", { detail: { el: out } }));
    });
  }

  function gifts() {
    var grid = $("[data-give-amounts]"), tags = $("[data-tags]"), form = $("[data-give]");
    if (!grid || !tags) return;
    var cur = M.currency;
    grid.innerHTML = M.gifts.map(function (g) {
      return '<label class="amt"><input type="radio" name="amount" value="' + g.amount + '"' + (g.amount === M.defaultGift ? " checked" : "") + '><span>' + cur + g.amount + '</span></label>';
    }).join("");
    tags.insertAdjacentHTML("beforeend", M.gifts.map(function (g, i) {
      return '<article class="tag tag--' + g.tone + '" data-tag="' + g.amount + '" style="--i:' + i + '">' +
        '<span class="tag__string" aria-hidden="true"></span><span class="tag__hole" aria-hidden="true"></span>' +
        '<p class="tag__amt">' + cur + g.amount + '</p><p class="tag__label">' + esc(g.label) + '</p>' +
        '<h3 class="tag__title">' + esc(g.title) + '</h3><p class="tag__buys">' + esc(g.buys) + '</p></article>';
    }).join(""));
    var label = $("[data-give-label]");
    function pick(fromUser) {
      var a = parseInt((form.querySelector('input[name="amount"]:checked') || {}).value || M.defaultGift, 10);
      var monthly = (form.querySelector('input[name="freq"]:checked') || {}).value === "monthly";
      $$("[data-tag]", tags).forEach(function (t) { t.classList.toggle("is-on", parseInt(t.getAttribute("data-tag"), 10) === a); });
      if (label) label.textContent = "Give " + cur + a + (monthly ? " a month" : "") + " to the tool fund";
      $$('.topbar__cta').forEach(function (b) { b.textContent = "Give " + cur + a; });
      if (fromUser) document.dispatchEvent(new CustomEvent("mend:gift", { detail: { tag: tags.querySelector('[data-tag="' + a + '"]') } }));
    }
    form.addEventListener("change", function () { pick(true); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var done = $("[data-give-done]");
      done.hidden = false; done.focus();
    });
    pick(false);
  }

  function volMonths() {
    var sel = $("[data-vol-months]");
    if (!sel) return;
    var s = series("cafe");
    sel.innerHTML = M.upcoming(s, 4).map(function (d) { return "<option>" + M.fmt.long(d) + "</option>"; }).join("") + "<option>Not sure yet</option>";
  }

  function calendar() {
    var list = $("[data-cal]");
    if (!list) return;
    var empty = $("[data-cal-empty]"), count = $("[data-cal-count]");
    var all = [];
    M.series.forEach(function (s) { M.upcoming(s, s.id === "cafe" ? 6 : 4).forEach(function (d) { all.push({ s: s, d: d }); }); });
    var horizon = new Date(); horizon.setMonth(horizon.getMonth() + 6);
    all = all.filter(function (x) { return x.d <= horizon; }).sort(function (a, b) { return a.d - b.d; });
    list.innerHTML = all.map(function (x, i) {
      var n = M.daysUntil(x.d);
      var soon = n <= 0 ? "Today" : n === 1 ? "Tomorrow" : "In " + n + " days";
      return '<li class="cal-row cal-row--' + x.s.id + '" data-series="' + x.s.id + '" style="--r:' + [-0.5, 0.4, -0.3, 0.6][i % 4] + 'deg">' +
        '<div class="cal-row__date"><span class="d">' + M.fmt.day(x.d) + '</span><span class="m">' + M.fmt.mon(x.d) + '</span><span class="w mono">' + M.fmt.weekday(x.d).slice(0, 3) + '</span></div>' +
        '<div class="cal-row__main"><p class="cal-row__series">' + esc(x.s.name) + '</p>' +
        '<p class="cal-row__place">' + esc(x.s.place) + ', <span class="mono">' + esc(x.s.address) + '</span></p>' +
        '<p class="cal-row__takes mono">Takes: ' + esc(x.s.takes) + '</p></div>' +
        '<div class="cal-row__time"><p class="mono">' + x.s.start + ' to ' + x.s.end + '</p><p class="cal-row__soon">' + soon + '</p></div>' +
        '<div class="cal-row__act"><button class="btn btn--line" type="button" data-cal-ics="' + i + '">Add to calendar</button></div></li>';
    }).join("");
    list.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cal-ics]");
      if (!b) return;
      var x = all[parseInt(b.getAttribute("data-cal-ics"), 10)];
      download(x.s, x.d);
    });
    var filters = $$("[data-cal-filter]");
    function apply(id) {
      var shown = 0;
      $$("[data-series]", list).forEach(function (row) {
        var on = id === "all" || row.getAttribute("data-series") === id;
        row.hidden = !on; if (on) shown++;
      });
      filters.forEach(function (f) { f.setAttribute("aria-pressed", f.getAttribute("data-cal-filter") === id ? "true" : "false"); });
      empty.hidden = shown > 0;
      if (count) count.textContent = shown === 1 ? "1 date" : shown + " dates";
      document.dispatchEvent(new CustomEvent("mend:filter"));
    }
    filters.forEach(function (f) { f.addEventListener("click", function () { apply(f.getAttribute("data-cal-filter")); }); });
    apply("all");
  }

  document.addEventListener("DOMContentLoaded", function () {
    nextCafe(); board(); canFix(); gifts(); volMonths(); calendar();
    document.documentElement.setAttribute("data-rendered", "");
    document.dispatchEvent(new CustomEvent("mend:rendered"));
  });
})();
