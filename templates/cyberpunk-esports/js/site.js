/*
  site.js: shared behaviour (classic script). Phone menu, results ticker, match countdown, fixtures,
  the fan-club form. Reads window.NV from content.js.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var NV = window.NV || {};
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  /* phone menu */
  var btn = document.querySelector("[data-menu-toggle]"), nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } });
  }

  /* results ticker: built from content, doubled so the loop is seamless */
  var tk = document.querySelector("[data-ticker]");
  if (tk && NV.results) {
    var make = function () {
      var frag = document.createDocumentFragment();
      NV.results.forEach(function (r) {
        var s = document.createElement("span");
        var c = document.createElement("i"); c.className = "chip chip--" + (r.win ? "w" : "l"); c.textContent = r.win ? "W" : "L";
        var b = document.createElement("b"); b.textContent = "NV " + r.score + " " + r.opp;
        s.append(c, b, document.createTextNode(r.stage));
        frag.append(s);
      });
      return frag;
    };
    tk.append(make());
    var copy = make();
    Array.prototype.forEach.call(copy.childNodes, function (n) { n.setAttribute("aria-hidden", "true"); });
    tk.append(copy);
  }

  /* countdown to the next match */
  var parts = { d: document.querySelector('[data-c="d"]'), h: document.querySelector('[data-c="h"]'), m: document.querySelector('[data-c="m"]'), s: document.querySelector('[data-c="s"]') };
  var state = document.querySelector("[data-match-state]");
  var target = NV.next ? Date.parse(NV.next.when) : NaN;
  function tick() {
    if (!parts.d || isNaN(target)) return;
    var left = Math.floor((target - Date.now()) / 1000);
    if (left <= 0) {
      parts.d.textContent = parts.h.textContent = parts.m.textContent = parts.s.textContent = "00";
      if (state) state.textContent = left > -3 * 3600 ? "Live now" : "Played, see the schedule";
      return;
    }
    parts.d.textContent = pad(Math.floor(left / 86400)); parts.h.textContent = pad(Math.floor(left % 86400 / 3600));
    parts.m.textContent = pad(Math.floor(left % 3600 / 60)); parts.s.textContent = pad(left % 60);
  }
  var nextLabel = document.querySelector("[data-next-label]");
  if (nextLabel && NV.next) nextLabel.textContent = NV.next.label;
  tick(); setInterval(tick, 1000);

  /* the final's date in the bracket */
  var fin = document.querySelector("[data-final-label]"), last = (NV.matches || []).filter(function (m) { return m.status === "upcoming"; })[0];
  if (fin && last) fin.textContent = (last.label.replace(/^\w+ /, "") + ", " + last.format).toUpperCase();

  /* fixtures on the home page: the next and upcoming matches */
  var fx = document.querySelector("[data-fixtures]");
  if (fx && NV.matches) {
    NV.matches.filter(function (m) { return m.status !== "done"; }).concat(NV.matches.filter(function (m) { return m.status === "done"; }).slice(0, 2)).forEach(function (m) {
      var tr = document.createElement("tr");
      var tag = m.status === "next" ? '<span class="tag tag--next">Next</span>' : m.status === "upcoming" ? '<span class="tag tag--up">Upcoming</span>' : '<span class="tag tag--' + (m.win ? "w" : "l") + '">' + (m.win ? "W " : "L ") + m.score + "</span>";
      tr.innerHTML = "<td></td><td></td><td></td><td></td><td>" + tag + "</td>";
      tr.children[0].textContent = m.label; tr.children[1].textContent = m.opp; tr.children[2].textContent = m.stage; tr.children[3].textContent = m.format;
      fx.append(tr);
    });
  }

  /* fan club form */
  var ff = document.querySelector("[data-fform]");
  if (ff) ff.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true, first = null;
    [["city", !!ff.city.value], ["email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ff.email.value)]].forEach(function (p) {
      var f = ff[p[0]], row = f.closest(".fld");
      row.classList.toggle("is-bad", !p[1]); f.setAttribute("aria-invalid", String(!p[1]));
      if (!p[1]) { ok = false; first = first || f; }
    });
    var done = ff.querySelector("[data-f-done]");
    if (!ok) { done.hidden = true; first.focus(); return; }
    done.hidden = false;
    done.textContent = "You are in (sample). We will send the " + ff.city.value + " screening details to " + ff.email.value + ".";
  });
})();

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
