/*
  render.js: builds the gym's lists from content.js (window.GYM), so the details live in one file.
    - [data-rig] the bar loader: plate buttons, both sleeves, the total, undo and strip
    - [data-week] the painted timetable with its filter chips
    - [data-coaches], [data-plans] (with the monthly / yearly switch), [data-pbs], [data-hours], the map's arches
    - [data-types] the class cards on classes.html
  Classic script (works from disk). enhance.js adds the motion through window.Arch hooks; without it, plates and
  numbers change instantly.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var G = window.GYM;
  if (!G) return;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var typeOf = {};
  G.types.forEach(function (t) { typeOf[t.key] = t; });
  var fmt = function (n) { return (Math.round(n * 10) / 10).toString(); };
  var hook = function (name) { return window.Arch && window.Arch[name]; };

  // ---- load the bar ----
  function rig() {
    var box = document.querySelector("[data-rig]");
    if (!box) return;
    var L = box.querySelector('[data-side="l"]'), R = box.querySelector('[data-side="r"]');
    var total = box.querySelector("[data-total]"), per = box.querySelector("[data-per]"), msg = box.querySelector("[data-plate-msg]");
    var btns = box.querySelector("[data-plate-buttons]");
    var stack = [];
    var used = function () { return stack.reduce(function (a, p) { return a + p.w; }, 0); };
    btns.innerHTML = G.plates.map(function (p, i) {
      return '<button class="plate-btn" type="button" data-plate="' + i + '" style="--c:' + p.color + '"><i aria-hidden="true"></i>' + fmt(p.kg) + ' kg</button>';
    }).join("");
    function plateEl(p) {
      var d = document.createElement("div");
      d.className = "plate";
      d.style.cssText = "background:" + p.color + ";color:" + p.ink + ";height:" + p.h + "%;width:" + (p.w * 2) + "px";
      d.innerHTML = "<span>" + fmt(p.kg) + "</span>";
      return d;
    }
    function sync(changed) {
      var kg = G.bar + 2 * stack.reduce(function (a, p) { return a + p.kg; }, 0);
      var setNum = hook("count");
      if (setNum && changed) setNum(total, kg); else total.textContent = fmt(kg);
      per.textContent = stack.length ? "Each side: " + stack.map(function (p) { return fmt(p.kg); }).join(" + ") + " kg" : "Empty bar. Each side: nothing yet.";
      box.setAttribute("aria-label", "Bar loaded to " + fmt(kg) + " kilograms");
      btns.querySelectorAll("[data-plate]").forEach(function (b) {
        var p = G.plates[+b.dataset.plate];
        b.disabled = used() + p.w > G.sleeve;
        b.setAttribute("aria-label", "Add a " + fmt(p.kg) + " kilogram plate to each side" + (b.disabled ? ", no room left on the sleeve" : ""));
      });
    }
    btns.addEventListener("click", function (e) {
      var b = e.target.closest("[data-plate]");
      if (!b || b.disabled) return;
      var p = G.plates[+b.dataset.plate];
      if (used() + p.w > G.sleeve) { msg.textContent = "That sleeve is full. Take a plate off first."; return; }
      stack.push(p);
      var a = plateEl(p), c = plateEl(p);
      L.appendChild(a); R.appendChild(c);
      var anim = hook("plateIn"); if (anim) anim(a, c);
      msg.textContent = used() >= G.sleeve - 10 ? "Nearly full. That is a serious bar." : "";
      sync(true);
    });
    box.querySelector("[data-plate-undo]").addEventListener("click", function () {
      if (!stack.length) { msg.textContent = "Nothing on the bar to take off."; return; }
      stack.pop();
      var a = L.lastElementChild, c = R.lastElementChild;
      var anim = hook("plateOut");
      if (anim) anim(a, c); else { a.remove(); c.remove(); }
      msg.textContent = "";
      sync(true);
    });
    box.querySelector("[data-plate-clear]").addEventListener("click", function () {
      stack = []; L.innerHTML = ""; R.innerHTML = ""; msg.textContent = "Bar stripped. 20 kg, like your first session.";
      sync(true);
    });
    sync(false);
  }

  // ---- timetable ----
  function week() {
    var grid = document.querySelector("[data-week]");
    if (!grid) return;
    grid.innerHTML = G.days.map(function (d, i) {
      var list = G.week.filter(function (c) { return c.day === i; }).sort(function (a, b) { return a.time < b.time ? -1 : 1; });
      return '<div class="day"><p class="day__name">' + d + '</p><ul class="day__list" role="list">' + list.map(function (c) {
        var t = typeOf[c.type];
        return '<li class="slot slot--' + c.type + '" data-type="' + c.type + '"><span class="slot__time">' + c.time + '</span><span class="slot__name">' + esc(t.name) + '</span><span class="slot__coach">with ' + esc(t.coach) + '</span></li>';
      }).join("") + "</ul></div>";
    }).join("");
    var bar = document.querySelector("[data-week-filter]");
    if (!bar) return;
    bar.insertAdjacentHTML("beforeend", G.types.map(function (t) { return '<button type="button" data-filter="' + t.key + '" aria-pressed="false">' + esc(t.name) + "</button>"; }).join(""));
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]");
      if (!b) return;
      var f = b.dataset.filter;
      bar.querySelectorAll("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      grid.querySelectorAll(".day").forEach(function (day) {
        var shown = 0;
        day.querySelectorAll(".slot").forEach(function (s) { var ok = f === "all" || s.dataset.type === f; s.hidden = !ok; if (ok) shown++; });
        day.classList.toggle("day--empty", shown === 0);
      });
    });
  }

  function coaches() {
    var ul = document.querySelector("[data-coaches]");
    if (!ul) return;
    ul.innerHTML = G.coaches.map(function (c, i) {
      return '<li class="coach" style="--reveal-i:' + i + '"><figure class="coach__photo"><img src="assets/img/' + c.img + '.webp" width="640" height="760" loading="lazy" alt="Halftone photo: ' + esc(c.role.toLowerCase()) + ' kit, close up"></figure>' +
        '<p class="coach__name">' + esc(c.name) + '</p><p class="coach__role">' + esc(c.role) + '</p><p class="coach__note">' + esc(c.note) + "</p></li>";
    }).join("");
  }

  function plans() {
    var box = document.querySelector("[data-plans]");
    if (!box) return;
    box.innerHTML = G.plans.map(function (p) {
      return '<article class="plan' + (p.featured ? " plan--featured" : "") + '" data-plan="' + p.id + '">' + (p.featured ? '<p class="plan__flag">Most of us</p>' : "") +
        '<h3 class="plan__name">' + esc(p.name) + '</h3><p class="plan__price"><span class="plan__amt" data-amt>' + p.monthly + '</span><span class="plan__unit">GBP ' + esc(p.unit) + "</span></p>" +
        '<p class="plan__save" data-save></p><ul>' + p.lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" +
        '<a class="btn" href="#visit">' + (p.featured ? "Start with a free week" : "Choose " + esc(p.name.toLowerCase())) + "</a></article>";
    }).join("");
    var sw = document.querySelector(".switch");
    function bill(mode) {
      sw.querySelectorAll("[data-bill]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.bill === mode ? "true" : "false"); });
      G.plans.forEach(function (p) {
        var el = box.querySelector('[data-plan="' + p.id + '"]');
        var amt = el.querySelector("[data-amt]"), save = el.querySelector("[data-save]");
        var v = mode === "yearly" ? p.yearly : p.monthly;
        var c = hook("count");
        if (c && amt.textContent !== String(v)) c(amt, v); else amt.textContent = String(v);
        save.textContent = mode === "yearly" && p.yearly < p.monthly ? "Paid yearly, " + (p.yearly * 12) + " GBP. Two months free." : (mode === "yearly" ? "Same price either way." : "");
      });
    }
    if (sw) sw.addEventListener("click", function (e) { var b = e.target.closest("[data-bill]"); if (b) bill(b.dataset.bill); });
  }

  function pbs() {
    var ol = document.querySelector("[data-pbs]");
    if (!ol) return;
    ol.innerHTML = G.pbs.map(function (p) {
      return '<li class="pb"><span class="pb__name">' + esc(p.name) + '</span><span class="pb__lift">' + esc(p.lift) + "<small>" + esc(p.note) + ' (sample)</small></span><span class="pb__kg">' + p.kg + " kg</span></li>";
    }).join("");
  }

  function hours() {
    var dl = document.querySelector("[data-hours]");
    if (dl) dl.innerHTML = G.hours.map(function (h) { return "<dt>" + esc(h.days) + "</dt><dd>" + esc(h.open) + "</dd>"; }).join("");
    var g = document.querySelector(".map__arches");
    if (!g) return;
    var out = "", w = 48, gap = 3, x0 = 4;
    for (var i = 1; i <= 14; i++) {
      var x = x0 + (i - 1) * (w + gap), us = i === 9;
      out += '<path class="map__arch' + (us ? " map__arch--us" : "") + '" d="M' + x + " 290 V160 A" + (w / 2) + " " + (w / 2) + " 0 0 1 " + (x + w) + " 160 V290 Z\"/>";
      out += '<text class="map__num' + (us ? " map__num--us" : "") + '" x="' + (x + w / 2) + '" y="' + (us ? 240 : 236) + '">' + i + "</text>";
      if (i === 8) out += '<text class="map__shop" x="' + (x + w / 2) + '" y="132">BIKES</text>';
      if (i === 10) out += '<text class="map__shop" x="' + (x + w / 2) + '" y="132">BAKERY</text>';
    }
    g.innerHTML = out;
  }

  function types() {
    var box = document.querySelector("[data-types]");
    if (!box) return;
    var sw = { strength: "var(--cobalt)", olympic: "var(--rubber)", conditioning: "var(--pink)", boxing: "var(--sticker)", mobility: "#B9B6AE" };
    box.innerHTML = G.types.map(function (t) {
      var when = G.week.filter(function (c) { return c.type === t.key; }).map(function (c) { return G.days[c.day] + " " + c.time; });
      return '<article class="type" id="' + t.key + '"><div><h2 class="type__name">' + esc(t.name) + '</h2><span class="type__swatch" style="--sw:' + sw[t.key] + '"></span></div>' +
        '<div><p class="type__what">' + esc(t.what) + '</p><p class="type__bring"><strong>Bring:</strong> ' + esc(t.bring) + "</p>" +
        '<p class="type__when">' + when.join(" &middot; ") + "</p></div>" +
        '<dl class="type__facts"><div><dt>Level</dt><dd>' + esc(t.level) + "</dd></div><div><dt>Length</dt><dd>" + esc(t.length) + "</dd></div><div><dt>Coach</dt><dd>" + esc(t.coach) + "</dd></div><div><dt>Per week</dt><dd>" + when.length + "</dd></div></dl></article>";
    }).join("");
  }

  function run() { rig(); week(); coaches(); plans(); pbs(); hours(); types(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
