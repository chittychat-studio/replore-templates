/*
  render.js: builds every page from content.js (classic deferred script, works from disk too).
  Every string from content.js is escaped before it is placed in the page. Cans, bursts and bubbles are
  drawn here as SVG from the flavour colours.
  Original work for Cardzo. MIT licence.
*/
(function () {
  "use strict";
  var C = window.CONTENT;
  if (!C) return;
  var page = document.body.getAttribute("data-page");
  var home = page === "home";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(s) { return document.querySelector(s); }
  function href(h) { return home ? h.replace(/^index\.html/, "") : h; }
  function flavour(id) { return C.flavours.filter(function (f) { return f.id === id; })[0] || C.flavours[0]; }

  /* Drawn art ------------------------------------------------------------------------------- */
  var uid = 0;
  function can(f, cls) {
    var k = "c" + (++uid), c = f.can;
    return '<svg class="can ' + (cls || "") + '" viewBox="0 0 160 300" role="img" aria-label="A can of ' + esc(f.name) + '" data-can="' + esc(f.id) + '">' +
      '<defs><pattern id="' + k + '" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="4.5" cy="4.5" r="2.1" fill="#111"/></pattern></defs>' +
      '<rect x="14" y="22" width="132" height="258" rx="16" class="can__body" fill="' + c.body + '" stroke="#111" stroke-width="6"/>' +
      '<rect x="14" y="22" width="34" height="258" rx="16" fill="url(#' + k + ')" opacity="0.35"/>' +
      '<rect x="14" y="196" width="132" height="44" class="can__band" fill="' + c.band + '" stroke="#111" stroke-width="6"/>' +
      '<ellipse cx="80" cy="22" rx="62" ry="12" fill="#D9D9D9" stroke="#111" stroke-width="6"/>' +
      '<ellipse cx="80" cy="20" rx="20" ry="5" fill="#111"/>' +
      '<rect x="24" y="270" width="112" height="14" rx="7" fill="#D9D9D9" stroke="#111" stroke-width="5"/>' +
      '<text x="80" y="104" text-anchor="middle" class="can__word" fill="' + c.ink + '">POP</text>' +
      '<text x="80" y="160" text-anchor="middle" class="can__word" fill="' + c.ink + '">SHOT</text>' +
      '<text x="80" y="225" text-anchor="middle" class="can__name" fill="' + (c.band === "#FFD400" ? "#111" : "#FFF") + '">' + esc(f.name.toUpperCase()) + "</text>" +
      "</svg>";
  }
  function burst(text, cls, fill) {
    var pts = [], n = 14;
    for (var i = 0; i < n * 2; i++) {
      var r = i % 2 ? 62 : 100, a = (Math.PI * i) / n - Math.PI / 2;
      pts.push((100 + r * Math.cos(a)).toFixed(1) + "," + (100 + r * Math.sin(a)).toFixed(1));
    }
    return '<div class="burst ' + (cls || "") + '" aria-hidden="true"><svg viewBox="0 0 200 200"><polygon points="' + pts.join(" ") + '" fill="' + (fill || "#FFD400") + '" stroke="#111" stroke-width="5" stroke-linejoin="round"/></svg><span>' + esc(text) + "</span></div>";
  }
  function bubbles() {
    var out = "";
    for (var i = 0; i < 9; i++) out += '<span class="fizz" style="--x:' + (8 + ((i * 37) % 84)) + "%;--s:" + (0.5 + ((i * 13) % 10) / 10) + ";--d:" + i + '"></span>';
    return '<div class="fizzes" aria-hidden="true">' + out + "</div>";
  }

  /* Shell ----------------------------------------------------------------------------------- */
  function header() {
    $("#masthead").innerHTML = '<div class="bar wrap"><a class="logo" href="index.html" aria-label="' + esc(C.site.name) + ' home"><span>Pop</span><span>shot</span></a>' +
      '<nav aria-label="Main"><ul class="nav" role="list">' + C.nav.map(function (n) { return '<li><a href="' + esc(href(n.href)) + '">' + esc(n.label) + "</a></li>"; }).join("") + "</ul></nav>" +
      '<div class="bar__end"><button class="iconbtn" type="button" data-theme-toggle aria-label="Dark theme" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>' +
      '<a class="basketlink" href="' + esc(href("index.html#shop")) + '"><span>' + esc(C.shop.basket) + '</span> <span class="basket__n" aria-live="polite">0</span></a>' +
      '<a class="btn btn--red" href="' + esc(href(C.cta.href)) + '">' + esc(C.cta.label) + "</a></div></div>";
    var tb = $("[data-theme-toggle]");
    function sync() {
      var t = document.documentElement.getAttribute("data-theme");
      tb.setAttribute("aria-pressed", (t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches) ? "true" : "false");
    }
    sync();
    if (location.protocol === "file:") tb.addEventListener("click", function () {
      var dark = tb.getAttribute("aria-pressed") === "true";
      document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
      try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch (e) {}
      sync();
    });
    basketCount(readBasket());
  }

  function footer() {
    var S = C.signup;
    $("#footer").innerHTML = '<div class="wrap foot">' +
      '<div class="foot__drop panel panel--blue"><h2 class="foot__t">' + esc(S.title) + "</h2><p>" + esc(S.text) + "</p>" +
      '<form class="signup" novalidate><label class="sr-only" for="email">' + esc(S.placeholder) + '</label><input id="email" type="email" autocomplete="email" placeholder="' + esc(S.placeholder) + '" required aria-describedby="signup-msg"><button class="btn btn--yellow" type="submit">' + esc(S.button) + "</button></form>" +
      '<p id="signup-msg" class="signup__msg" role="status" aria-live="polite"></p></div>' +
      '<div class="foot__row"><a class="logo logo--big" href="index.html" aria-label="' + esc(C.site.name) + ' home"><span>Pop</span><span>shot</span></a>' +
      '<ul class="foot__links" role="list">' + C.footer.links.map(function (l) { return '<li><a href="' + esc(href(l[1])) + '">' + esc(l[0]) + "</a></li>"; }).join("") + "</ul></div>" +
      '<p class="foot__legal">' + esc(C.footer.legal) + "</p></div>";
    var form = $(".signup"), msg = $("#signup-msg"), input = $("#email");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      input.setAttribute("aria-invalid", String(!ok));
      msg.textContent = ok ? S.success : S.error;
      if (ok) form.reset();
    });
  }

  /* Basket (kept in this browser only) ------------------------------------------------------- */
  function readBasket() { try { return JSON.parse(localStorage.getItem("popshot-basket") || "[]"); } catch (e) { return []; } }
  function writeBasket(b) { try { localStorage.setItem("popshot-basket", JSON.stringify(b)); } catch (e) {} }
  function basketCount(b) { var n = $(".basket__n"); if (n) n.textContent = String(b.length); }
  function wireAdd() {
    document.querySelectorAll("[data-add]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var b = readBasket(); b.push(btn.getAttribute("data-add")); writeBasket(b); basketCount(b);
        btn.textContent = C.shop.added; btn.setAttribute("data-done", "");
        setTimeout(function () { btn.textContent = C.shop.add; btn.removeAttribute("data-done"); }, 1600);
        document.dispatchEvent(new CustomEvent("pop:added", { detail: btn }));
      });
    });
  }

  /* Home ------------------------------------------------------------------------------------- */
  function hero() {
    var h = C.hero, f = C.flavours[0];
    var picks = C.flavours.map(function (x, i) {
      return '<button type="button" class="pick" style="--pick:' + x.can.body + '" aria-pressed="' + (i === 0) + '" data-pick="' + esc(x.id) + '"><span class="sr-only">' + esc(x.name) + "</span></button>";
    }).join("");
    return '<section class="hero wrap" aria-labelledby="hero-h">' +
      '<div class="panel panel--yellow hero__words"><div class="dots" aria-hidden="true"></div>' +
      '<h1 class="hero__title" id="hero-h"><span>' + esc(h.title[0]) + "</span><span>" + esc(h.title[1]) + "</span></h1>" +
      '<p class="caption-box hero__intro">' + esc(h.intro) + "</p>" +
      '<div class="actions"><a class="btn btn--red btn--lg" href="' + esc(h.primary.href) + '">' + esc(h.primary.label) + '</a><a class="btn btn--white btn--lg" href="' + esc(h.secondary.href) + '">' + esc(h.secondary.label) + "</a></div></div>" +
      '<div class="panel panel--red hero__can"><div class="dots dots--light" aria-hidden="true"></div>' + burst(h.burst, "burst--hero") +
      '<div class="hero__canwrap">' + bubbles() + can(f, "can--hero") + "</div>" +
      '<p class="balloon hero__balloon">' + esc(h.bubble) + "</p>" +
      '<div class="picks" role="group" aria-label="Try a flavour">' + picks + "</div>" +
      '<p class="hero__note">' + esc(h.note) + "</p></div></section>";
  }

  function wirePicks() {
    var picks = document.querySelectorAll("[data-pick]");
    picks.forEach(function (p) {
      p.addEventListener("click", function () {
        var f = flavour(p.getAttribute("data-pick")), wrap = $(".hero__canwrap");
        picks.forEach(function (x) { x.setAttribute("aria-pressed", String(x === p)); });
        var old = wrap.querySelector(".can");
        var tmp = document.createElement("div"); tmp.innerHTML = can(f, "can--hero");
        var fresh = tmp.firstChild;
        old.replaceWith(fresh);
        $(".hero__can").style.setProperty("--panel", f.can.body);
        document.dispatchEvent(new CustomEvent("pop:pick", { detail: fresh }));
      });
    });
  }

  // A strip of printed motifs between the hero and the flavours, like a sheet of stickers.
  function motifs() {
    var cells = [
      '<div class="mo mo--dots"></div>',
      '<div class="mo mo--blue"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#FFD400"><path d="M50 8 L72 30 L50 52 L28 30Z"/><path d="M50 52 L72 74 L50 96 L28 74Z"/></g></svg></div>',
      '<div class="mo mo--yellow"><span class="mo__word">Fizz!</span></div>',
      '<div class="mo mo--red"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#FFFBF0" stroke="#111" stroke-width="4"><path d="M10 40 A40 40 0 0 0 90 40Z"/><path d="M22 70 A28 28 0 0 0 78 70Z"/></g></svg></div>',
      '<div class="mo mo--paper"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#111" stroke-width="5"><circle cx="32" cy="50" r="22"/><circle cx="50" cy="50" r="22"/><circle cx="68" cy="50" r="22"/></g></svg></div>',
      '<div class="mo mo--stripes"></div>',
    ];
    return '<div class="wrap motifs" aria-hidden="true">' + cells.join("") + "</div>";
  }

  function flavours() {
    return '<section class="flavours wrap" id="flavours" aria-labelledby="fl-h"><h2 class="sec__t" id="fl-h"><span class="sec__burst">3</span> flavours, all loud</h2>' +
      '<ul class="flgrid" role="list">' + C.flavours.map(function (f) {
        return '<li class="panel flcard" style="--panel:' + f.can.body + ";--panel-ink:" + f.can.ink + '" data-reveal><div class="dots dots--light" aria-hidden="true"></div>' +
          '<p class="balloon balloon--small">' + esc(f.say) + "</p>" + can(f, "can--card") +
          '<div class="caption-box"><h3 class="flcard__name">' + esc(f.name) + '</h3><p>' + esc(f.line) + '</p><p class="flcard__facts">' + f.kcal + " kcal / " + esc(f.sugar) + " sugar</p></div>" +
          '<a class="flcard__link" href="' + esc(f.href) + '"><span class="sr-only">' + esc(f.name) + ": </span>See the flavour</a></li>";
      }).join("") + "</ul></section>";
  }

  function made() {
    var M = C.made;
    var art = [
      "",
      '<svg viewBox="0 0 200 200" aria-hidden="true" class="strip__art"><g fill="#FFFFFF" stroke="#111" stroke-width="5"><circle cx="60" cy="140" r="22"/><circle cx="120" cy="96" r="30"/><circle cx="150" cy="160" r="14"/><circle cx="80" cy="60" r="12"/><circle cx="168" cy="44" r="9"/></g></svg>',
      can(C.flavours[1], "can--strip"),
      '<svg viewBox="0 0 200 200" aria-hidden="true" class="strip__art"><g stroke="#111" stroke-width="5"><rect x="10" y="150" width="180" height="16" fill="#111"/>' +
        '<rect x="28" y="70" width="40" height="80" rx="8" fill="#E8262B"/><rect x="80" y="70" width="40" height="80" rx="8" fill="#FFD400"/><rect x="132" y="70" width="40" height="80" rx="8" fill="#1F5BD8"/></g></svg>',
    ];
    return '<section class="made wrap" id="made" aria-labelledby="made-h"><h2 class="sec__t" id="made-h">' + esc(M.title) + "</h2>" +
      '<ol class="strip" role="list">' + M.panels.map(function (p, i) {
        var media = p.image ? '<img src="' + esc(p.image.src) + '" width="' + p.image.w + '" height="' + p.image.h + '" alt="' + esc(p.image.alt) + '" loading="lazy" decoding="async">' : art[i];
        return '<li class="panel strip__p strip__p--' + (i + 1) + '" data-reveal><p class="caption-box strip__cap"><span class="strip__n">' + esc(p.n) + "</span> " + esc(p.cap) + "</p>" +
          '<div class="strip__media">' + media + '</div><p class="balloon balloon--small strip__say">' + esc(p.say) + "</p></li>";
      }).join("") + "</ol></section>";
  }

  function quotes() {
    return '<section class="quotes wrap" aria-label="What people say (sample quotes)"><ul class="qgrid" role="list">' + C.quotes.map(function (q, i) {
      return '<li class="qitem qitem--' + (i + 1) + '" data-reveal><blockquote class="balloon balloon--big"><p>' + esc(q.text) + "</p></blockquote><p class=\"qwho\">" + esc(q.who) + "</p></li>";
    }).join("") + "</ul></section>";
  }

  function shop() {
    var S = C.shop;
    return '<section class="shop wrap" id="shop" aria-labelledby="shop-h"><div class="shop__head"><h2 class="sec__t" id="shop-h">' + esc(S.title) + '</h2><p class="caption-box">' + esc(S.intro) + "</p></div>" +
      '<ul class="packs" role="list">' + S.packs.map(function (p) {
        return '<li class="pack pack--' + esc(p.colour) + '" data-reveal>' + (p.flag ? burst(p.flag, "burst--flag", "#FFFFFF") : "") +
          '<h3 class="pack__name">' + esc(p.name) + '</h3><p class="pack__size">' + esc(p.size) + "</p>" +
          '<p class="pack__price"><span>&pound;</span>' + p.price + '</p><p class="pack__note">' + esc(p.note) + "</p>" +
          '<button type="button" class="btn btn--ink btn--lg" data-add="' + esc(p.id) + '">' + esc(S.add) + "</button></li>";
      }).join("") + "</ul></section>";
  }

  /* Flavour page ----------------------------------------------------------------------------- */
  function product() {
    var P = C.product, f = flavour(P.id);
    return '<section class="wrap pdp" aria-labelledby="pdp-h">' +
      '<div class="panel pdp__art" style="--panel:' + f.can.body + '"><div class="dots dots--light" aria-hidden="true"></div>' + burst(P.say, "burst--pdp") + '<div class="hero__canwrap">' + bubbles() + can(f, "can--pdp") + "</div></div>" +
      '<div class="pdp__info"><p class="caption-box">' + esc(C.site.tagline) + '</p><h1 class="pdp__t" id="pdp-h">' + esc(P.name) + '</h1><p class="pdp__line">' + esc(P.line) + "</p>" +
      '<p class="pack__price"><span>&pound;</span>' + P.price + '</p><p class="pack__size">' + esc(P.size) + "</p>" +
      '<div class="qty" role="group" aria-label="Quantity"><button type="button" class="qty__b" data-q="-1" aria-label="One fewer">-</button><output class="qty__n" aria-live="polite">1</output><button type="button" class="qty__b" data-q="1" aria-label="One more">+</button></div>' +
      '<button type="button" class="btn btn--red btn--lg pdp__add" data-add="' + esc(P.id) + '">' + esc(C.shop.add) + "</button>" +
      '<table class="facts"><caption class="caption-box">' + esc(P.factsNote) + "</caption><tbody>" + P.facts.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table>" +
      '<p class="pdp__ing"><strong>Ingredients:</strong> ' + esc(P.ingredients) + "</p></div></section>" +
      '<section class="wrap others" aria-labelledby="oth-h"><h2 class="sec__t" id="oth-h">' + esc(P.others) + '</h2><ul class="flgrid flgrid--two" role="list">' + C.flavours.filter(function (x) { return x.id !== P.id; }).map(function (x) {
        return '<li class="panel flcard" style="--panel:' + x.can.body + ";--panel-ink:" + x.can.ink + '"><div class="dots dots--light" aria-hidden="true"></div><p class="balloon balloon--small">' + esc(x.say) + "</p>" + can(x, "can--card") + '<div class="caption-box"><h3 class="flcard__name">' + esc(x.name) + "</h3><p>" + esc(x.line) + "</p></div></li>";
      }).join("") + "</ul></section>";
  }

  function wireQty() {
    var n = $(".qty__n"); if (!n) return;
    document.querySelectorAll("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () { n.textContent = String(Math.max(1, Math.min(9, Number(n.textContent) + Number(b.getAttribute("data-q"))))); });
    });
  }

  function notFound() {
    var N = C.notFound;
    return '<section class="wrap nf" aria-labelledby="nf-h"><div class="panel panel--red nf__p"><div class="dots dots--light" aria-hidden="true"></div>' + burst(N.burst, "burst--nf") +
      '<h1 class="nf__t" id="nf-h">' + esc(N.title) + '</h1><p class="caption-box">' + esc(N.text) + '</p><div class="actions">' +
      N.links.map(function (l, i) { return '<a class="btn ' + (i ? "btn--white" : "btn--yellow") + ' btn--lg" href="' + esc(l[1]) + '">' + esc(l[0]) + "</a>"; }).join("") + "</div></div></section>";
  }

  header();
  footer();
  var main = $("#main");
  if (home) { main.innerHTML = hero() + motifs() + flavours() + made() + quotes() + shop(); wirePicks(); }
  else if (page === "flavour") { main.innerHTML = product(); wireQty(); }
  else main.innerHTML = notFound();
  wireAdd();
  main.removeAttribute("aria-busy");
})();
