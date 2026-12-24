/*
  render.js: builds every page from content.js. A classic deferred script, so pages render
  even when opened from disk; the motion layer (enhance.js) is added on top when served.
  Original work for Cardzo. MIT licence.
*/
(function () {
  "use strict";
  var C = window.CONTENT;
  if (!C) return;
  var page = document.body.getAttribute("data-page");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel) { return document.querySelector(sel); }
  var onHome = page === "home";
  function link(href) { return onHome ? href.replace(/^index\.html/, "") : href; }

  /* Portraits: shapes on a 4 x 4 grid, drawn as SVG. Colours come from CSS classes. */
  function portrait(shapes, label) {
    var out = shapes.map(function (s, i) {
      var t = s[0];
      if (t === "c") {
        var r = s[3] * 25 / 2;
        return '<circle class="pt pt--r" data-i="' + i + '" cx="' + (s[1] * 25 + r) + '" cy="' + (s[2] * 25 + r) + '" r="' + r + '"/>';
      }
      var cls = t === "b" ? "pt--b" : t === "r" ? "pt--r" : "pt--g";
      return '<rect class="pt ' + cls + '" data-i="' + i + '" x="' + s[1] * 25 + '" y="' + s[2] * 25 + '" width="' + s[3] * 25 + '" height="' + s[4] * 25 + '"/>';
    }).join("");
    return '<svg class="portrait" viewBox="0 0 100 100" role="img" aria-label="' + esc(label) + '">' + out + "</svg>";
  }

  /* Header ---------------------------------------------------------------------------------- */
  function header() {
    var nav = C.nav.map(function (n) {
      return '<li><a href="' + esc(link(n.href)) + '"><span class="mono">' + n.n + "</span> " + esc(n.label) + "</a></li>";
    }).join("");
    $("#masthead").innerHTML =
      '<div class="bar">' +
      '<a class="wordmark" href="index.html" aria-label="' + esc(C.site.name) + ', home">' + esc(C.site.name) + "</a>" +
      '<nav class="nav" aria-label="Main"><ul role="list">' + nav + "</ul></nav>" +
      '<div class="bar__end">' +
      '<span class="mono bar__meta">' + esc(C.site.city) + " / " + esc(C.site.datesShort) + "</span>" +
      '<button class="iconbtn" type="button" data-theme-toggle aria-label="Dark theme" aria-pressed="false">' +
      '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="2" width="8" height="16" fill="currentColor"/></svg></button>' +
      '<a class="button button--ink bar__cta" href="' + esc(link(C.ticketCta.href)) + '">' + esc(C.ticketCta.label) + "</a>" +
      '<button class="iconbtn menu-btn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu">' +
      '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="5" width="16" height="2" fill="currentColor"/><rect x="2" y="13" width="16" height="2" fill="currentColor"/></svg></button>' +
      "</div></div>" +
      '<div class="menu" id="menu" hidden><ul role="list">' + nav + "</ul>" +
      '<a class="button button--accent" href="' + esc(link(C.ticketCta.href)) + '">' + esc(C.ticketCta.label) + "</a></div>";

    var btn = $(".menu-btn"), menu = $("#menu");
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      menu.hidden = open;
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) { btn.setAttribute("aria-expanded", "false"); menu.hidden = true; }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { btn.setAttribute("aria-expanded", "false"); menu.hidden = true; btn.focus(); }
    });
    // Without the motion layer, the theme button still works (no circle transition).
    var tb = $("[data-theme-toggle]");
    function sync() {
      var t = document.documentElement.getAttribute("data-theme");
      var dark = t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
      tb.setAttribute("aria-pressed", dark ? "true" : "false");
    }
    sync();
    if (location.protocol === "file:") {
      tb.addEventListener("click", function () {
        var dark = tb.getAttribute("aria-pressed") === "true";
        document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
        try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch (e) {}
        sync();
      });
    }
  }

  /* Footer ---------------------------------------------------------------------------------- */
  function footer() {
    var cols = C.footer.columns.map(function (c) {
      return '<div class="foot__col"><h2 class="mono foot__title">' + esc(c.title) + '</h2><ul role="list">' +
        c.links.map(function (l) { return '<li><a href="' + esc(link(l[1])) + '">' + esc(l[0]) + "</a></li>"; }).join("") +
        "</ul></div>";
    }).join("");
    $("#footer").innerHTML =
      '<div class="shell foot">' +
      '<div class="foot__brand"><p class="foot__mark" aria-hidden="true">' + esc(C.site.name) + "</p>" +
      "<p>" + esc(C.footer.blurb) + "</p></div>" + cols +
      '<p class="mono foot__legal">' + esc(C.footer.legal) + "</p></div>";
  }

  /* Home sections --------------------------------------------------------------------------- */
  function sectionHead(n, label, title, intro) {
    return '<div class="shead grid12">' +
      '<p class="mono shead__n"><span class="red">' + n + "</span> / " + esc(label) + "</p>" +
      '<h2 class="shead__title" data-reveal>' + esc(title) + "</h2>" +
      (intro ? '<p class="shead__intro" data-reveal>' + esc(intro) + "</p>" : "") + "</div>";
  }

  function hero() {
    var h = C.hero, pct = Math.round((h.seats.sold / h.seats.total) * 100);
    return '<section class="hero shell" aria-labelledby="hero-title">' +
      '<div class="hero__guides" aria-hidden="true">' + new Array(13).join("<span></span>") + "</div>" +
      '<div class="hero__top grid12">' +
      '<p class="mono hero__ed"><span class="red">' + esc(h.kicker[0]) + "</span><br>" + esc(C.site.name) + "</p>" +
      '<p class="hero__kicker">' + esc(h.kicker[1]) + "</p>" +
      '<p class="mono hero__coords">' + esc(h.coords) + "<br>" + esc(C.site.venue) + "</p>" +
      "</div>" +
      '<h1 class="hero__title" id="hero-title" aria-label="' + esc(h.title.join(" ")) + '">' +
      h.title.map(function (l) {
        var t = esc(l).replace(/\.$/, '<span class="stop">.</span>');
        return '<span class="line"><span class="line__in">' + t + "</span></span>";
      }).join("") +
      "</h1>" +
      '<div class="hero__base grid12">' +
      '<div class="datebox"><p class="mono">' + esc(h.dateLabel) + '</p><p class="datebox__d">' + esc(h.date) + "<br>" + esc(h.year) + '</p><p class="mono">' + esc(h.place) + "</p></div>" +
      '<div class="hero__copy"><p class="lead">' + esc(h.intro) + "</p>" +
      '<div class="actions"><a class="button button--ink" data-press href="' + esc(h.primary.href) + '"><span class="mono">04</span> ' + esc(h.primary.label) + "</a>" +
      '<a class="button button--line" data-press href="' + esc(h.secondary.href) + '">' + esc(h.secondary.label) + "</a></div></div>" +
      '<div class="seats"><p class="mono">' + esc(h.seats.label) + '</p><p class="seats__n"><span>' + h.seats.sold + "</span> / " + h.seats.total + "</p>" +
      '<div class="seats__bar" role="img" aria-label="' + pct + ' percent of seats sold"><span style="--p:' + pct / 100 + '"></span></div>' +
      '<p class="mono muted">' + esc(h.seats.note) + "</p></div>" +
      "</div></section>";
  }

  function speakers() {
    var cards = C.speakers.map(function (s) {
      return '<li class="spk" data-reveal>' +
        '<div class="spk__art">' + portrait(s.portrait, "Abstract portrait for " + s.name) + "</div>" +
        '<p class="mono spk__role"><span class="red">' + s.n + "</span> / " + esc(s.role) + "</p>" +
        '<h3 class="spk__name">' + esc(s.name) + "</h3>" +
        '<p class="spk__org">' + esc(s.org) + "</p>" +
        '<p class="spk__talk">' + esc(s.talk) + "</p></li>";
    }).join("");
    return '<section class="sec shell" id="speakers" aria-labelledby="speakers-h">' +
      sectionHead("01", "Speakers", "Eight voices, one room", C.speakersIntro).replace("<h2 ", '<h2 id="speakers-h" ') +
      '<ul class="spk-grid" role="list" data-reveal-group>' + cards + "</ul></section>";
  }

  function statement() {
    var S = C.statement;
    return '<section class="statement" aria-labelledby="st-h">' +
      '<div class="band" aria-hidden="true"><p class="band__in"><span>' + esc(S.words[0]) + '</span> <span class="outline">' + esc(S.words[1]) + '</span> <span>' + esc(S.words[0]) + '</span> <span class="outline">' + esc(S.words[1]) + "</span></p></div>" +
      '<div class="shell grid12 statement__body"><p class="mono shead__n"><span class="red">00</span> / ' + esc(S.label) + "</p>" +
      '<h2 class="sr-only" id="st-h">' + esc(S.words.join(", ")) + "</h2>" +
      '<p class="statement__text" data-reveal>' + esc(S.text) + '</p><p class="statement__note mono muted" data-reveal>' + esc(S.note) + "</p></div></section>";
  }

  function slotRow(s) {
    var k = (s.kind || "").toLowerCase();
    var cls = "slot" + (k === "break" || k === "doors" ? " slot--quiet" : "") + (s.highlight ? " slot--red" : "");
    return '<li class="' + cls + '"><p class="mono slot__time"><time>' + esc(s.time) + "</time></p>" +
      '<div><p class="mono slot__kind">' + esc(s.kind) + '</p><p class="slot__title">' + esc(s.title) + '</p><p class="slot__who">' + esc(s.who) + "</p></div></li>";
  }

  function timetable() {
    var days = C.days.map(function (d) {
      return '<div class="day" data-reveal><div class="day__head"><p class="mono red">' + esc(d.label) + " / " + esc(d.date) + "</p>" +
        '<h3 class="day__title">' + esc(d.title) + '</h3><p class="muted">' + esc(d.note) + "</p></div>" +
        '<ol class="slots" role="list">' + d.slots.map(slotRow).join("") + "</ol></div>";
    }).join("");
    return '<section class="sec sec--tint" id="timetable" aria-labelledby="tt-h"><div class="shell">' +
      sectionHead("02", "Timetable", "Two days, one track", C.timetableIntro).replace("<h2 ", '<h2 id="tt-h" ') +
      '<div class="days">' + days + "</div>" +
      '<p class="tt-more"><a class="button button--line" data-press href="programme.html">Read the full programme</a></p></div></section>';
  }

  function mapSvg() {
    // A site plan drawn as shapes: river, rail, street blocks, tram line, the hall in red.
    return '<svg class="map" viewBox="0 0 720 440" role="img" aria-label="' + esc(C.venue.mapLabel) + ': Halle 7 between the rail line and the river">' +
      '<rect class="m-ground" width="720" height="440"/>' +
      '<path class="m-river" d="M0 360 L250 330 L470 372 L720 340 L720 440 L0 440 Z"/>' +
      '<rect class="m-rail" x="0" y="96" width="720" height="22"/>' +
      '<g class="m-blocks">' +
      '<rect x="24" y="150" width="120" height="70"/><rect x="164" y="150" width="70" height="70"/><rect x="254" y="150" width="150" height="70"/>' +
      '<rect x="24" y="240" width="90" height="70"/><rect x="134" y="240" width="100" height="70"/>' +
      '<rect x="560" y="150" width="136" height="160"/><rect x="24" y="20" width="200" height="56"/><rect x="244" y="20" width="120" height="56"/><rect x="384" y="20" width="312" height="56"/>' +
      "</g>" +
      '<rect class="m-tram" x="0" y="226" width="720" height="6"/>' +
      '<g class="m-site"><rect class="m-hall" x="424" y="150" width="116" height="160"/>' +
      '<rect class="m-hall-in" x="436" y="162" width="92" height="48"/></g>' +
      '<g class="m-labels"><text x="24" y="138">Rail line to the main station</text>' +
      '<text x="24" y="420">River</text><text x="560" y="342">Yard</text>' +
      '<text x="436" y="296" class="m-on-red">' + esc(C.venue.pin) + "</text>" +
      '<text x="256" y="262">Tram 4, 13</text></g></svg>';
  }

  function venue() {
    var v = C.venue;
    var notes = v.notes.map(function (n) {
      return '<li><p class="mono red-on-dark">' + n.n + " / " + esc(n.title) + "</p><p>" + esc(n.text) + "</p></li>";
    }).join("");
    var travel = v.travel.map(function (t) {
      return '<div><p class="mono muted">' + esc(t.label) + '</p><p class="travel__v">' + esc(t.value) + "</p></div>";
    }).join("");
    return '<section class="sec shell" id="venue" aria-labelledby="venue-h">' +
      sectionHead("03", "Venue", "A print works by the river", v.intro).replace("<h2 ", '<h2 id="venue-h" ') +
      '<div class="venue">' +
      '<figure class="venue__map" data-reveal><figcaption class="mono"><span><span class="red">Fig. 02</span> ' + esc(v.mapLabel) + '</span><span class="red">' + esc(v.pin) + "</span></figcaption>" + mapSvg() +
      '<div class="travel">' + travel + "</div></figure>" +
      '<aside class="venue__notes" data-reveal><p class="mono">Building notes</p><h3>One hall, north light</h3><ol role="list">' + notes + "</ol>" +
      '<p class="mono venue__addr">' + v.address.map(esc).join("<br>") + "</p></aside>" +
      '<figure class="venue__photo" data-reveal><img src="assets/venue-hall-1600.webp" srcset="assets/venue-hall-800.webp 800w, assets/venue-hall-1600.webp 1600w" sizes="(min-width: 900px) 92vw, 100vw" width="1600" height="1000" loading="lazy" decoding="async" alt="A steel and glass roof over a long hall, in black and white">' +
      '<figcaption class="mono"><span class="red">Fig. 03</span> The kind of roof Halle 7 sits under. Stand-in photo, Pixabay.</figcaption></figure>' +
      "</div></section>";
  }

  function tickets() {
    var cards = C.tickets.map(function (t) {
      return '<li class="tier' + (t.featured ? " tier--featured" : "") + '" data-reveal>' +
        (t.flag ? '<p class="mono tier__flag">' + esc(t.flag) + "</p>" : "") +
        '<p class="mono tier__n">' + esc(t.tier) + '</p><h3 class="tier__name">' + esc(t.name) + "</h3>" +
        '<p class="tier__note">' + esc(t.note) + "</p>" +
        '<p class="tier__price"><span class="mono">CHF</span> ' + esc(t.price) + "</p>" +
        '<ul class="tier__items" role="list">' + t.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" +
        '<a class="button ' + (t.featured ? "button--accent" : "button--ink") + '" data-press href="mailto:' + esc(C.site.email) + "?subject=" + encodeURIComponent(t.name + " ticket") + '">' + esc(t.cta) + "</a></li>";
    }).join("");
    return '<section class="sec sec--tint" id="tickets" aria-labelledby="tk-h"><div class="shell">' +
      sectionHead("04", "Tickets", "Three ways in", C.ticketsIntro).replace("<h2 ", '<h2 id="tk-h" ') +
      '<ul class="tiers" role="list" data-reveal-group>' + cards + "</ul></div></section>";
  }

  function faq() {
    var items = C.faq.map(function (f, i) {
      var n = (i + 1 < 10 ? "0" : "") + (i + 1);
      return '<div class="qa" data-reveal><dt><span class="mono red">' + n + "</span> " + esc(f.q) + "</dt><dd>" + esc(f.a) + "</dd></div>";
    }).join("");
    return '<section class="sec shell" id="faq" aria-labelledby="faq-h">' +
      sectionHead("05", "FAQ", "Before you book", C.faqIntro).replace("<h2 ", '<h2 id="faq-h" ') +
      '<dl class="faq">' + items + "</dl>" +
      '<div class="contact" data-reveal><div><p class="mono red-on-dark">' + esc(C.contact.label) + '</p><p class="contact__t">' + esc(C.contact.title) + "</p></div>" +
      '<a class="button button--accent" data-press href="mailto:' + esc(C.site.email) + '">' + esc(C.contact.cta) + "</a></div></section>";
  }

  /* Programme page -------------------------------------------------------------------------- */
  function programme() {
    var P = C.programme, rows = [];
    C.days.forEach(function (d) {
      d.slots.forEach(function (s) {
        if (!P.abstracts[s.title]) return;
        rows.push('<li class="prow" data-kind="' + esc(s.kind) + '">' +
          '<p class="mono prow__when"><span class="red">' + esc(d.label) + "</span><br><time>" + esc(s.time) + "</time></p>" +
          '<p class="mono prow__kind">' + esc(s.kind) + "</p>" +
          '<div><h3 class="prow__title">' + esc(s.title) + '</h3><p class="prow__abs">' + esc(P.abstracts[s.title]) + "</p></div>" +
          '<p class="prow__who">' + esc(s.who) + "</p></li>");
      });
    });
    var filters = P.filters.map(function (f, i) {
      return '<button type="button" class="chip" aria-pressed="' + (i === 0) + '" data-filter="' + esc(f) + '">' + esc(f) + "</button>";
    }).join("");
    return '<section class="sec shell page-top" aria-labelledby="p-h">' +
      '<div class="shead grid12"><p class="mono shead__n"><span class="red">P</span> / Programme</p>' +
      '<h1 class="page-title" id="p-h">' + esc(P.title) + '</h1><p class="shead__intro">' + esc(P.intro) + "</p></div>" +
      '<div class="chips" role="group" aria-label="Filter sessions">' + filters + "</div>" +
      '<p class="mono muted p-count" aria-live="polite"></p>' +
      '<ol class="prog" role="list">' + rows.join("") + "</ol>" +
      '<p class="p-empty" hidden>No sessions of this kind. Pick another filter.</p></section>' +
      '<section class="sec sec--tint" id="conduct" aria-labelledby="c-h"><div class="shell grid12 conduct">' +
      '<p class="mono shead__n"><span class="red">C</span> / Conduct</p><h2 id="c-h">' + esc(P.conductTitle) + "</h2><p class=\"lead\">" + esc(P.conduct) + "</p></div></section>";
  }

  function wireFilters() {
    var chips = document.querySelectorAll(".chip"), rows = document.querySelectorAll(".prow");
    var count = $(".p-count"), empty = $(".p-empty");
    function apply(kind) {
      var n = 0;
      rows.forEach(function (r) {
        var show = kind === "All" || r.getAttribute("data-kind") === kind;
        r.hidden = !show; if (show) n++;
      });
      count.textContent = n + (n === 1 ? " session" : " sessions");
      empty.hidden = n !== 0;
      document.dispatchEvent(new CustomEvent("grid:filtered"));
    }
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        chips.forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
        apply(c.getAttribute("data-filter"));
      });
    });
    apply("All");
  }

  function notFound() {
    var N = C.notFound;
    return '<section class="nf shell" aria-labelledby="nf-h">' +
      '<div class="nf__art" aria-hidden="true">' + portrait([["b", 0, 0, 1, 4], ["b", 0, 3, 3, 1], ["r", 2, 0, 2, 2], ["c", 2, 2, 2]], "") + "</div>" +
      '<div class="nf__copy"><p class="nf__code">' + esc(N.code) + '</p><h1 id="nf-h">' + esc(N.title) + '</h1><p class="lead">' + esc(N.text) + '</p><div class="actions">' +
      N.links.map(function (l, i) { return '<a class="button ' + (i ? "button--line" : "button--ink") + '" data-press href="' + esc(l[1]) + '">' + esc(l[0]) + "</a>"; }).join("") +
      "</div></div></section>";
  }

  header();
  footer();
  var main = $("#main");
  if (page === "home") main.innerHTML = hero() + speakers() + statement() + timetable() + venue() + tickets() + faq();
  else if (page === "programme") { main.innerHTML = programme(); wireFilters(); }
  else if (page === "404") main.innerHTML = notFound();
  main.removeAttribute("aria-busy");
  document.documentElement.classList.add("rendered");
})();
