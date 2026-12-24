/*
  site.js: everything that works without motion. Classic script; reads window.NR from content.js.
    - theme toggle, small-screen menu, sample booking form
    - today's pitch and the open or closed line (from your clock), the day tabs (arrow keys move between them)
    - the bowl builder: choices redraw the bowl and add up the price
  The truck's drive between pitches is in street.js; without it the marker jumps to the pitch.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var root = document.documentElement, NR = window.NR || { spots: [], bowl: null };
  var SVGNS = "http://www.w3.org/2000/svg";
  try { var q = new URLSearchParams(location.search).get("theme"); if (q === "light" || q === "dark") root.setAttribute("data-theme", q); } catch (e) {}
  function theme() { return root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }
  function syncToggles() {
    var d = theme() === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) { b.setAttribute("aria-pressed", d ? "true" : "false"); b.setAttribute("aria-label", d ? "Switch to light theme" : "Switch to dark theme"); });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-theme-toggle]");
    if (t) { var n = theme() === "dark" ? "light" : "dark"; root.setAttribute("data-theme", n); try { localStorage.setItem("nr-theme", n); } catch (er) {} syncToggles(); return; }
    var m = e.target.closest("[data-menu-toggle]");
    if (m) { var nav = document.getElementById(m.getAttribute("aria-controls")), open = m.getAttribute("aria-expanded") !== "true"; m.setAttribute("aria-expanded", open ? "true" : "false"); nav.classList.toggle("is-open", open); return; }
    if (e.target.closest(".nr-nav a")) { var mb = document.querySelector('[data-menu-toggle][aria-expanded="true"]'); if (mb) mb.click(); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { var mb = document.querySelector('[data-menu-toggle][aria-expanded="true"]'); if (mb) { mb.click(); mb.focus(); } } });

  /* ---------- where is the truck ---------- */
  var now = new Date(), todayIdx = now.getDay();
  function mins(hhmm) { var p = hhmm.split(":"); return +p[0] * 60 + +p[1]; }
  function hours(s) { return s.open ? s.open + " to " + s.close : "Closed"; }
  function status(s, isToday) {
    if (!s.open) return { text: "Closed today", open: false };
    if (!isToday) return { text: "Open " + s.day + " " + s.open + " to " + s.close, open: false };
    var m = now.getHours() * 60 + now.getMinutes();
    if (m < mins(s.open)) return { text: "Opens today at " + s.open, open: false };
    if (m < mins(s.close)) return { text: "Open now, until " + s.close, open: true };
    return { text: "Closed for today, see tomorrow", open: false };
  }
  var today = NR.spots[todayIdx];
  if (today) {
    var st = status(today, true);
    document.querySelectorAll("[data-today-name]").forEach(function (el) { el.textContent = today.name; });
    document.querySelectorAll("[data-today-hours]").forEach(function (el) { el.textContent = hours(today); });
    document.querySelectorAll("[data-today-short]").forEach(function (el) { el.textContent = "Today: " + today.name; });
    var pill = document.querySelector("[data-today-pill]"); if (pill) pill.classList.toggle("is-open", st.open);
  }

  var daysEl = document.querySelector("[data-days]"), pinsEl = document.querySelector("[data-pins]"), current = todayIdx;
  function placeMarker(i) {
    var mk = document.querySelector("[data-marker]"), s = NR.spots[i];
    if (mk && s) mk.setAttribute("transform", "translate(" + s.x + " " + s.y + ")");
  }
  function showSpot(i, fromUser) {
    var s = NR.spots[i]; if (!s) return;
    var prev = current; current = i;
    var order = [1, 2, 3, 4, 5, 6, 0];
    document.querySelectorAll("[data-days] button").forEach(function (b, k) { var on = order[k] === i; b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; });
    document.querySelectorAll(".nr-pin").forEach(function (p, k) { p.classList.toggle("is-on", +p.getAttribute("data-i") === i); });
    var st = status(s, i === todayIdx);
    var set = function (sel, v) { var el = document.querySelector(sel); if (el) el.textContent = v; };
    set("[data-spot-name]", s.name); set("[data-spot-street]", s.street); set("[data-spot-hours]", hours(s)); set("[data-spot-note]", s.note);
    var stEl = document.querySelector("[data-spot-status]");
    if (stEl) { stEl.textContent = (i === todayIdx ? "Today. " : "") + st.text; stEl.classList.toggle("is-open", st.open); }
    if (fromUser && typeof window.NR_DRIVE === "function") window.NR_DRIVE(prev, i);
    else placeMarker(i);
  }
  if (daysEl && NR.spots.length) {
    // tabs Mon to Sun (Sunday last, as a week reads here)
    [1, 2, 3, 4, 5, 6, 0].forEach(function (i) {
      var s = NR.spots[i], b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "tab"); b.textContent = s.day; b.setAttribute("aria-label", s.day + ", " + s.name);
      if (i === todayIdx) b.classList.add("is-today");
      b.addEventListener("click", function () { showSpot(i, true); });
      daysEl.appendChild(b);
    });
    daysEl.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var list = Array.prototype.slice.call(daysEl.querySelectorAll("button")), at = list.indexOf(document.activeElement);
      if (at < 0) return;
      var next = list[(at + (e.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
      next.focus(); next.click(); e.preventDefault();
    });
    if (pinsEl) {
      NR.spots.forEach(function (s, i) {
        var g = document.createElementNS(SVGNS, "g"); g.setAttribute("class", "nr-pin"); g.setAttribute("data-i", i);
        g.innerHTML = '<circle cx="' + s.x + '" cy="' + s.y + '" r="11"/><text x="' + (s.x + 16) + '" y="' + (s.y - 14) + '">' + s.day.toUpperCase() + "</text>";
        g.addEventListener("click", function () { showSpot(i, true); });
        pinsEl.appendChild(g);
      });
    }
    showSpot(todayIdx, false);
  }

  /* ---------- build a bowl ---------- */
  var B = NR.bowl, builder = document.querySelector("[data-builder]");
  if (B && builder) {
    function opt(container, name, items, type, checkedId) {
      var el = builder.querySelector(container); if (!el) return;
      items.forEach(function (it) {
        var l = document.createElement("label");
        l.innerHTML = '<input type="' + type + '" name="' + name + '" value="' + it.id + '"' + (it.id === checkedId ? " checked" : "") + '><span>' + it.label + (it.price && type === "checkbox" ? " <small>+" + it.price.toFixed(2) + "</small>" : "") + "</span>";
        el.appendChild(l);
      });
    }
    opt("[data-widths]", "width", B.widths, "radio", "round");
    opt("[data-styles]", "style", B.styles, "radio", "broth");
    opt("[data-toppings]", "top", B.toppings, "checkbox", null);
    var heat = builder.querySelector("[data-heat]");
    var noodles = document.querySelector("[data-noodles]"), tops = document.querySelector("[data-tops]"), broth = document.querySelector("[data-broth]");
    // fixed noodle squiggles so the drawing is the same every visit
    var paths = ["M110 170 C 150 120, 200 230, 250 170 S 300 140, 290 210", "M120 230 C 170 190, 210 290, 270 230 S 310 200, 300 260", "M140 140 C 180 110, 230 180, 270 130", "M100 205 C 140 175, 180 255, 230 205 S 280 180, 300 180", "M150 270 C 190 240, 230 300, 280 270", "M130 190 C 170 160, 220 250, 280 190"];
    paths.forEach(function (d) { var p = document.createElementNS(SVGNS, "path"); p.setAttribute("d", d); noodles.appendChild(p); });
    var topArt = {
      lamb: '<g fill="#7A3B1D" stroke="#141414" stroke-width="3"><rect x="226" y="246" width="34" height="22" rx="6" transform="rotate(14 243 257)"/><rect x="262" y="226" width="30" height="20" rx="6" transform="rotate(-20 277 236)"/><rect x="240" y="276" width="28" height="18" rx="6"/></g>',
      egg: '<g stroke="#141414" stroke-width="3"><ellipse cx="148" cy="248" rx="30" ry="24" fill="#F6F3EC"/><circle cx="148" cy="248" r="13" fill="#E39A1B"/></g>',
      tofu: '<g fill="#C9A15F" stroke="#141414" stroke-width="3"><rect x="160" y="120" width="26" height="26" transform="rotate(12 173 133)"/><rect x="192" y="112" width="26" height="26" transform="rotate(-8 205 125)"/></g>',
      greens: '<g fill="#3E8E3B" stroke="#141414" stroke-width="3"><path d="M260 122 q 30 -6 34 24 q -30 6 -34 -24z"/><path d="M286 160 q 30 4 26 34 q -30 -4 -26 -34z"/></g>',
      peanut: '<g fill="#B5793A" stroke="#141414" stroke-width="2"><circle cx="196" cy="214" r="5"/><circle cx="210" cy="226" r="4"/><circle cx="182" cy="230" r="4"/><circle cx="222" cy="206" r="4"/><circle cx="204" cy="200" r="3"/></g>'
    };
    function render() {
      var w = (builder.querySelector('input[name="width"]:checked') || {}).value || "round";
      var s = (builder.querySelector('input[name="style"]:checked') || {}).value || "broth";
      var h = +heat.value;
      var wi = B.widths.filter(function (x) { return x.id === w; })[0], si = B.styles.filter(function (x) { return x.id === s; })[0];
      var total = si.price, chosen = [];
      builder.querySelectorAll('input[name="top"]:checked').forEach(function (c) { var t = B.toppings.filter(function (x) { return x.id === c.value; })[0]; total += t.price; chosen.push(t); });
      noodles.setAttribute("stroke-width", wi.stroke * 2.2);
      // broth goes from pale gold to chilli red with heat; dry bowls show the bowl's own colour
      var heatCols = ["#E9C27A", "#E8AE6A", "#E58F52", "#DE6B3B", "#D24A26", "#B8321A"];
      broth.setAttribute("fill", s === "dry" ? "#F1E3C4" : heatCols[h]);
      tops.innerHTML = chosen.map(function (t) { return topArt[t.id] || ""; }).join("") + (h >= 3 ? '<g fill="#B8321A">' + '<circle cx="132" cy="160" r="4"/><circle cx="270" cy="190" r="4"/><circle cx="214" cy="290" r="4"/><circle cx="180" cy="178" r="3"/><circle cx="240" cy="150" r="3"/>'.repeat(h >= 4 ? 2 : 1) + "</g>" : "");
      document.querySelector("[data-heat-name]").textContent = B.heatNames[h];
      document.querySelector("[data-total]").textContent = total.toFixed(2);
      document.querySelector("[data-summary]").textContent = wi.label + " noodles " + (s === "dry" ? "dry, tossed" : "in broth") + ", " + B.heatNames[h].toLowerCase() + (chosen.length ? ", with " + chosen.map(function (t) { return t.label.toLowerCase(); }).join(", ") : "") + ".";
      heat.setAttribute("aria-valuetext", B.heatNames[h]);
    }
    builder.addEventListener("input", render); builder.addEventListener("change", render);
    render();
  }

  /* ---------- sample form ---------- */
  document.addEventListener("submit", function (e) {
    var f = e.target.closest("[data-sample-form]"); if (!f) return;
    e.preventDefault();
    var msg = f.querySelector(".nr-form-msg"), bad = null;
    f.querySelectorAll("input[required]").forEach(function (i) {
      var ok = i.value.trim() !== "" && (i.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim())) && (i.type !== "number" || (+i.value >= +i.min && +i.value <= +i.max));
      i.setAttribute("aria-invalid", ok ? "false" : "true"); if (!ok && !bad) bad = i;
    });
    if (bad) {
      var name = bad.closest("label").querySelector("span").textContent.toLowerCase();
      msg.textContent = bad.type === "number" ? "Guests need to be between 40 and 300." : "Check the " + name + " field.";
      msg.className = "nr-form-msg is-error"; bad.focus(); return;
    }
    msg.textContent = "Thanks. We will reply within two days with a quote. (Sample: nothing was sent.)";
    msg.className = "nr-form-msg is-ok"; f.querySelector("button[type=submit]").disabled = true;
  });

  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });
  syncToggles();
})();
