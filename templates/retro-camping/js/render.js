/*
  render.js: the lists and small tools, from js/content.js. Classic script, so it runs from disk too. Motion is added
  on top by js/enhance.js.
    - the three ranges, the tent callouts, the pack list that adds up grams, the recipes, the map and its sites
    - the sample bag (remembered in this browser when storage works; nothing is charged)
    - gear.html: the shop grid with range filters, sort, an empty state and the bag list
  Original work for Cardzo. MIT licence.
*/
(function () {
  var F = window.FERNWOOD;
  if (!F) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return F.currency + n.toLocaleString("en-US"); };
  var grams = function (n) { return n.toLocaleString("en-US"); };
  var byId = function (id) { return F.gear.filter(function (g) { return g.id === id; })[0]; };
  var fire = function (name, detail) { document.dispatchEvent(new CustomEvent(name, { detail: detail })); };

  /* our own flat drawings for the shop tiles (oat, pine, rust, mustard, dusk) */
  var ART = {
    tent: '<path d="M10 92 L60 14 L110 92Z" fill="#F3E6CC" stroke="#3A2418" stroke-width="4" stroke-linejoin="round"/><path d="M60 14 L60 92" stroke="#3A2418" stroke-width="3"/><path d="M48 92 L60 58 L72 92Z" fill="#3A2418"/><path d="M4 92 H116" stroke="#3A2418" stroke-width="4" stroke-linecap="round"/>',
    ridge: '<path d="M14 88 L44 26 L104 26 L110 88Z" fill="#E4A92F" stroke="#3A2418" stroke-width="4" stroke-linejoin="round"/><path d="M14 88 L44 26 L74 88Z" fill="#C2562B" stroke="#3A2418" stroke-width="4" stroke-linejoin="round"/><path d="M36 88 L44 62 L52 88Z" fill="#3A2418"/><path d="M6 88 H116" stroke="#F3E6CC" stroke-width="4" stroke-linecap="round"/>',
    tarp: '<path d="M8 40 L60 22 L112 40 L100 70 L20 70Z" fill="#F3E6CC" stroke="#3A2418" stroke-width="4" stroke-linejoin="round"/><path d="M20 70 L14 96 M100 70 L106 96" stroke="#3A2418" stroke-width="4" stroke-linecap="round"/><path d="M60 22 V 40" stroke="#3A2418" stroke-width="3"/>',
    stripe: '<rect x="12" y="20" width="96" height="70" rx="6" fill="#F3E6CC" stroke="#3A2418" stroke-width="4"/><rect x="12" y="38" width="96" height="9" fill="#C2562B"/><rect x="12" y="50" width="96" height="9" fill="#1F4A3A"/><rect x="12" y="62" width="96" height="9" fill="#C2562B"/><path d="M18 90 v8 M30 90 v8 M42 90 v8 M54 90 v8 M66 90 v8 M78 90 v8 M90 90 v8 M102 90 v8" stroke="#3A2418" stroke-width="3"/>',
    check: '<rect x="14" y="16" width="92" height="80" rx="6" fill="#F3E6CC" stroke="#3A2418" stroke-width="4"/><path d="M14 40 H106 M14 64 H106 M38 16 V96 M62 16 V96 M86 16 V96" stroke="#1F4A3A" stroke-width="7" opacity=".85"/>',
    roll: '<rect x="14" y="34" width="92" height="46" rx="23" fill="#E4A92F" stroke="#3A2418" stroke-width="4"/><circle cx="37" cy="57" r="16" fill="#C2562B" stroke="#3A2418" stroke-width="4"/><circle cx="37" cy="57" r="7" fill="#F3E6CC"/><path d="M60 32 V82 M84 32 V82" stroke="#3A2418" stroke-width="6"/>',
    kettle: '<path d="M30 92 L36 46 Q60 34 84 46 L90 92Z" fill="#F3E6CC" stroke="#3A2418" stroke-width="4" stroke-linejoin="round"/><path d="M84 54 Q104 48 110 30" fill="none" stroke="#3A2418" stroke-width="5" stroke-linecap="round"/><path d="M44 42 Q60 10 76 42" fill="none" stroke="#3A2418" stroke-width="4"/><circle cx="60" cy="38" r="5" fill="#3A2418"/><path d="M36 70 H86" stroke="#C2562B" stroke-width="5"/>',
    mug: '<path d="M30 30 H82 V84 Q82 94 72 94 H40 Q30 94 30 84Z" fill="#F3E6CC" stroke="#3A2418" stroke-width="4"/><path d="M82 44 Q102 44 102 60 Q102 76 82 76" fill="none" stroke="#3A2418" stroke-width="5"/><circle cx="44" cy="50" r="2.5" fill="#1F4A3A"/><circle cx="62" cy="62" r="2.5" fill="#1F4A3A"/><circle cx="50" cy="76" r="2.5" fill="#1F4A3A"/><circle cx="70" cy="44" r="2.5" fill="#1F4A3A"/><path d="M30 34 H82" stroke="#1F4A3A" stroke-width="4"/>',
    pan: '<ellipse cx="50" cy="62" rx="40" ry="26" fill="#3A2418"/><ellipse cx="50" cy="58" rx="32" ry="19" fill="#F3E6CC"/><ellipse cx="44" cy="58" rx="9" ry="7" fill="#E4A92F"/><path d="M88 54 L116 40" stroke="#3A2418" stroke-width="8" stroke-linecap="round"/>'
  };
  F.art = function (k) { return '<svg viewBox="0 0 120 110" aria-hidden="true">' + (ART[k] || "") + "</svg>"; };

  /* the bag */
  var KEY = "fernwood-bag";
  var bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY) || "[]") || []; } catch (e) { bag = []; }
  function saveBag() { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} paintBag(); }
  function paintBag() {
    $$("[data-bag-count]").forEach(function (el) { el.textContent = String(bag.length); });
    var list = $("[data-baglist]");
    if (!list) return;
    var total = 0;
    list.innerHTML = bag.map(function (id, i) {
      var g = byId(id); if (!g) return ""; total += g.price;
      return '<li><span>' + g.name + '</span><span class="g">' + money(g.price) + '</span><button type="button" data-remove="' + i + '">Remove</button></li>';
    }).join("");
    $$("[data-bag-total]").forEach(function (el) { el.textContent = money(total); });
    var empty = $("[data-bag-empty]"); if (empty) empty.hidden = bag.length > 0;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]");
    if (a) {
      var g = byId(a.getAttribute("data-add"));
      if (!g) return;
      bag.push(g.id); saveBag();
      var old = a.textContent; a.textContent = "Added to bag"; a.disabled = true;
      setTimeout(function () { a.textContent = old; a.disabled = false; }, 1400);
      fire("camp:added", { button: a });
      return;
    }
    var r = e.target.closest("[data-remove]");
    if (r) { bag.splice(parseInt(r.getAttribute("data-remove"), 10), 1); saveBag(); }
  });

  function ranges() {
    var el = $("[data-ranges]");
    if (!el) return;
    el.innerHTML = Object.keys(F.ranges).map(function (k) {
      var r = F.ranges[k];
      return '<article class="range"><figure class="frame"><div class="frame__in"><img src="assets/img/' + r.img + '.webp" width="640" height="800" alt="" loading="lazy" decoding="async" data-range-img></div></figure>' +
        '<div class="range__body"><div class="range__top"><h3>' + r.name + '</h3><span class="range__from">from ' + money(r.from) + '</span></div><p>' + r.line + '</p>' +
        '<a class="range__link" href="gear.html#' + k + '">See the ' + r.name.toLowerCase() + '</a></div></article>';
    }).join("");
  }

  var CALLOUTS = {
    1: "<b>01 Canvas.</b> 360 g cotton canvas, proofed against rain, breathes so the inside stays dry overnight.",
    2: "<b>02 Centre pole.</b> One steel pole in two sections, with a cap that spreads the load at the crown.",
    3: "<b>03 Pegs and guys.</b> Twenty forged pegs and wooden runners you can adjust with cold hands.",
    4: "<b>04 Door and porch.</b> A zipped door with a storm flap that ties back as a porch for boots."
  };
  function callouts() {
    var host = $("[data-callouts]"), text = $("[data-callout-text]");
    if (!host) return;
    host.addEventListener("click", function (e) {
      var p = e.target.closest("[data-pin]");
      if (!p) return;
      $$("[data-pin]", host).forEach(function (b) { b.setAttribute("aria-pressed", b === p ? "true" : "false"); });
      text.innerHTML = CALLOUTS[p.getAttribute("data-pin")];
      fire("camp:callout", { pin: p });
    });
  }

  function pack() {
    var ul = $("[data-pack]");
    if (!ul) return;
    ul.innerHTML = F.pack.map(function (p, i) {
      return '<li class="pack__item"><label><input type="checkbox" data-g="' + p.grams + '"' + (p.checked ? " checked" : "") + '><span class="n">' + p.name + '</span><span class="g">' + grams(p.grams) + ' g</span></label></li>';
    }).join("");
    var max = F.pack.reduce(function (s, p) { return s + p.grams; }, 0);
    function sum() {
      var t = 0;
      $$("input", ul).forEach(function (c) { if (c.checked) t += parseInt(c.getAttribute("data-g"), 10); });
      var band = F.packBands.filter(function (b) { return t <= b.upTo; })[0];
      $("[data-pack-total]").textContent = grams(t);
      $("[data-pack-kg]").textContent = (t / 1000).toFixed(2) + " kg";
      $("[data-pack-band]").textContent = band.label;
      $("[data-pack-note]").textContent = band.note;
      var f = $("[data-bag-fill]"); if (f) f.style.setProperty("--fill", String(Math.max(0.06, t / max)));
    }
    ul.addEventListener("change", function () { sum(); fire("camp:pack"); });
    sum();
  }

  function recipes() {
    var ol = $("[data-recipes]");
    if (!ol) return;
    ol.innerHTML = F.recipes.map(function (r) {
      var g = F.gear.filter(function (x) { return x.name.indexOf(r.gear) >= 0 || r.gear.indexOf(x.name) >= 0; })[0];
      return '<li class="recipe"><div class="recipe__top"><h3>' + r.title + '</h3><span class="recipe__meta">' + r.time + ' · serves ' + r.serves + '</span></div><p>' + r.text + '</p>' +
        '<p class="recipe__gear">Cooked in: ' + (g ? '<a href="gear.html#enamel">' + r.gear + '</a>' : r.gear) + '</p></li>';
    }).join("");
  }

  function map() {
    var pins = $("[data-map-pins]"), list = $("[data-sites]");
    if (!pins || !list) return;
    var cols = ["#C2562B", "#1F4A3A", "#E4A92F", "#C2562B", "#1F4A3A"];
    pins.innerHTML = F.sites.map(function (s, i) {
      return '<g class="map__pin" data-site="' + s.n + '" transform="translate(' + s.x + " " + s.y + ')"><circle r="15" fill="' + cols[i] + '"/><text text-anchor="middle" y="5">' + s.n + "</text></g>";
    }).join("");
    list.innerHTML = F.sites.map(function (s, i) {
      return '<li class="site"><button type="button" data-site-btn="' + s.n + '" aria-pressed="false"><span class="site__n" style="background:' + cols[i] + '">' + String(s.n).padStart(2, "0") + '</span><span class="site__name">' + s.name + '</span><span class="site__elev">' + s.elev + '</span><span class="site__note">' + s.note + "</span></button></li>";
    }).join("");
    function pick(n) {
      $$("[data-site-btn]", list).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-site-btn") === String(n) ? "true" : "false"); });
      $$("[data-site]", pins).forEach(function (g) { g.classList.toggle("is-on", g.getAttribute("data-site") === String(n)); });
      fire("camp:site", { pin: pins.querySelector('[data-site="' + n + '"]') });
    }
    list.addEventListener("click", function (e) { var b = e.target.closest("[data-site-btn]"); if (b) pick(b.getAttribute("data-site-btn")); });
    pins.addEventListener("click", function (e) { var g = e.target.closest("[data-site]"); if (g) pick(g.getAttribute("data-site")); });
  }

  function shop() {
    var grid = $("[data-grid]");
    if (!grid) return;
    var empty = $("[data-empty]"), count = $("[data-count]"), sortSel = $("[data-sort]");
    var state = { range: "all", max: 0 };
    var h = (location.hash || "").slice(1);
    if (F.ranges[h]) state.range = h;
    function paint() {
      var items = F.gear.filter(function (g) { return (state.range === "all" || g.range === state.range) && (!state.max || g.price <= state.max); });
      var s = sortSel ? sortSel.value : "range";
      if (s === "low") items.sort(function (a, b) { return a.price - b.price; });
      if (s === "high") items.sort(function (a, b) { return b.price - a.price; });
      if (s === "light") items.sort(function (a, b) { return a.grams - b.grams; });
      grid.innerHTML = items.map(function (g) {
        return '<li class="card" data-card><div class="card__art card__art--' + g.colour + '">' + F.art(g.art) + '</div><div class="card__top"><h3>' + g.name + '</h3><span class="card__price">' + money(g.price) + '</span></div><p>' + g.note + '</p><p class="card__meta">' + F.ranges[g.range].name + " · " + grams(g.grams) + ' g</p><button class="btn btn--pine" type="button" data-add="' + g.id + '">Add to bag</button></li>';
      }).join("");
      empty.hidden = items.length > 0;
      count.textContent = items.length === 1 ? "1 piece" : items.length + " pieces";
      $$("[data-range]").forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-range") === state.range ? "true" : "false"); });
      $$("[data-max]").forEach(function (c) { c.setAttribute("aria-pressed", String(parseInt(c.getAttribute("data-max"), 10) === state.max)); });
      fire("camp:grid");
    }
    document.addEventListener("click", function (e) {
      var c = e.target.closest("[data-range]");
      if (c) { state.range = c.getAttribute("data-range"); paint(); return; }
      var m = e.target.closest("[data-max]");
      if (m) { var v = parseInt(m.getAttribute("data-max"), 10); state.max = state.max === v ? 0 : v; paint(); return; }
      if (e.target.closest("[data-reset]")) { state.range = "all"; state.max = 0; paint(); }
    });
    if (sortSel) sortSel.addEventListener("change", paint);
    paint();
  }

  document.addEventListener("DOMContentLoaded", function () {
    ranges(); callouts(); pack(); recipes(); map(); shop(); paintBag();
    document.documentElement.setAttribute("data-rendered", "");
    fire("camp:rendered");
  });
})();
