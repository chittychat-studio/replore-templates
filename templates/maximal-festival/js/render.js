/*
  render.js: builds every page from content.js (classic deferred script, works from disk too).
  Every string from content.js is escaped before it is placed in the page.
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
  function star(cls) {
    return '<svg class="' + cls + '" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0 L61 36 L100 38 L69 61 L80 100 L50 77 L20 100 L31 61 L0 38 L39 36 Z"/></svg>';
  }

  function ticker() {
    var items = C.ticker.concat(C.ticker).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join('<span class="tick__sep" aria-hidden="true"></span>');
    return '<div class="tick" aria-hidden="true"><div class="tick__track">' + items + '<span class="tick__sep"></span>' + items + "</div></div>";
  }

  function header() {
    $("#masthead").innerHTML = ticker() +
      '<div class="bar wrap"><a class="logo" href="index.html" aria-label="' + esc(C.site.name) + ' home">' + esc(C.site.name) + "<sup>" + esc(C.site.edition) + "</sup></a>" +
      '<nav aria-label="Main"><ul class="nav" role="list">' + C.nav.map(function (n) {
        return '<li><a href="' + esc(href(n.href)) + '"' + (page === "lineup" && n.href === "lineup.html" ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a></li>";
      }).join("") + "</ul></nav>" +
      '<div class="bar__end"><button class="iconbtn" type="button" data-theme-toggle aria-label="Dark theme" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>' +
      '<a class="btn btn--pink" href="' + esc(href(C.cta.href)) + '">' + esc(C.cta.label) + "</a></div></div>";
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
  }

  function footer() {
    var F = C.footer;
    $("#footer").innerHTML = '<div class="foot">' +
      '<p class="foot__big" aria-hidden="true"><span>' + esc(C.site.name) + "</span></p>" +
      '<div class="wrap foot__row"><ul class="foot__links" role="list">' + F.links.map(function (l) { return '<li><a href="' + esc(href(l[1])) + '">' + esc(l[0]) + "</a></li>"; }).join("") + "</ul>" +
      '<p class="foot__meta">' + esc(C.site.dates) + " / " + esc(C.site.place) + "</p></div>" +
      '<p class="wrap foot__legal">' + esc(F.legal) + "</p></div>";
  }

  /* Home ------------------------------------------------------------------------------------- */
  function hero() {
    var h = C.hero;
    var stickers = h.stickers.map(function (s, i) {
      return '<li class="sticker sticker--' + (i + 1) + '">' + star("sticker__star") + "<span>" + esc(s) + "</span></li>";
    }).join("");
    return '<section class="hero" aria-labelledby="hero-h"><div class="wrap hero__grid">' +
      '<h1 class="hero__title" id="hero-h" aria-label="' + esc(C.site.name) + " " + esc(C.site.edition) + ", " + esc(h.over) + '">' +
      '<span class="hw hw--1" aria-hidden="true">' + esc(h.words[0]) + '</span><span class="hw hw--2" aria-hidden="true">' + esc(h.words[1]) + "</span>" +
      '<span class="hero__over" aria-hidden="true">' + esc(h.over) + "</span></h1>" +
      '<figure class="hero__vid"><video src="' + esc(h.video.src) + '" poster="' + esc(h.video.poster) + '" muted playsinline loop preload="metadata" data-autoplay width="960" height="540" aria-label="' + esc(h.video.label) + '"></video></figure>' +
      '<ul class="stickers" role="list">' + stickers + "</ul>" +
      '<div class="hero__info"><div class="hero__date"><ul class="tiles" role="list" aria-label="' + esc(C.site.dates) + '">' + C.days.map(function (d, i) {
        return '<li class="tile tile--' + (i + 1) + '"><span>' + esc(d.label.slice(0, 3)) + "</span><b>" + esc(d.date.split(" ")[0]) + "</b></li>";
      }).join("") + '</ul><p class="hero__place">' + esc(C.site.month) + " / " + esc(C.site.place) + "</p></div>" +
      '<p class="hero__intro">' + esc(h.intro) + "</p>" +
      '<div class="actions"><a class="btn btn--pink btn--lg" href="' + esc(h.primary.href) + '">' + esc(h.primary.label) + "</a>" +
      '<a class="btn btn--ink btn--lg" href="' + esc(h.secondary.href) + '">' + esc(h.secondary.label) + "</a></div></div>" +
      "</div></section>";
  }

  function band() {
    var row = C.marquee.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join(star("band__star"));
    return '<div class="actband" aria-hidden="true"><div class="actband__track">' + row + star("band__star") + row + star("band__star") + "</div></div>";
  }

  /* each name keeps its slash, so no line starts with one */
  function acts(names, mark) {
    return names.map(function (n, i) {
      return '<span class="poster__act">' + esc(n) + (mark && i < names.length - 1 ? ' <span class="poster__slash" aria-hidden="true">' + mark + "</span>" : "") + "</span>";
    }).join(" ");
  }

  function poster(day) {
    return '<div class="poster" data-day="' + esc(day.id) + '">' +
      '<p class="poster__top">' + acts(day.top, "") + "</p>" +
      '<p class="poster__mid">' + acts(day.mid, "/") + "</p>" +
      '<p class="poster__low">' + acts(day.low, "/") + "</p></div>";
  }

  function lineup() {
    var tabs = C.days.map(function (d, i) {
      return '<button type="button" role="tab" id="tab-' + d.id + '" aria-controls="panel-' + d.id + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ' class="daytab daytab--' + (i + 1) + '"><span>' + esc(d.label) + "</span><small>" + esc(d.date) + "</small></button>";
    }).join("");
    var panels = C.days.map(function (d, i) {
      return '<div role="tabpanel" id="panel-' + d.id + '" aria-labelledby="tab-' + d.id + '" class="daypanel daypanel--' + (i + 1) + '"' + (i ? " hidden" : "") + ">" + poster(d) + "</div>";
    }).join("");
    return '<section class="lineup wrap" id="lineup" aria-labelledby="lineup-h">' +
      '<div class="sechead"><h2 class="sechead__t" id="lineup-h">The <em>lineup</em></h2><p class="sechead__n">' + esc(C.lineupNote) + "</p></div>" +
      '<div class="daytabs" role="tablist" aria-label="Festival days">' + tabs + "</div>" + panels +
      '<p class="lineup__more"><a class="btn btn--ink" href="lineup.html">Full lineup, A to Z</a></p></section>';
  }

  function wireTabs() {
    var tabs = [].slice.call(document.querySelectorAll('[role="tab"]'));
    function select(t) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
      document.dispatchEvent(new CustomEvent("hh:day", { detail: t.getAttribute("aria-controls") }));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : -9;
        if (n === -9) return;
        e.preventDefault(); var to = tabs[(n + tabs.length) % tabs.length]; to.focus(); select(to);
      });
    });
  }

  function stages() {
    return '<section class="stages wrap" id="stages" aria-labelledby="stages-h"><div class="sechead"><h2 class="sechead__t" id="stages-h">Four <em>stages</em></h2></div>' +
      '<ul class="stagegrid" role="list">' + C.stages.map(function (s, i) {
        return '<li class="stage stage--' + esc(s.colour) + " stage--" + (i + 1) + '" data-reveal>' +
          (s.image ? '<div class="stage__img"><img src="' + esc(s.image.src) + '" width="' + s.image.w + '" height="' + s.image.h + '" alt="' + esc(s.image.alt) + '" loading="lazy" decoding="async"></div>' : "") +
          '<div class="stage__text"><p class="stage__kind">' + esc(s.kind) + '</p><h3 class="stage__name">' + esc(s.name) + "</h3><p>" + esc(s.text) + "</p></div></li>";
      }).join("") + "</ul></section>";
  }

  function scenes() {
    var S = C.scenes;
    return '<section class="scenes" aria-labelledby="scenes-h"><div class="wrap"><div class="sechead"><h2 class="sechead__t" id="scenes-h">' + esc(S.title).replace("roughly", "<em>roughly</em>") + '</h2><p class="sechead__n">' + esc(S.caption) + "</p></div>" +
      '<div class="collage">' + S.items.map(function (it, i) {
        var media = it.type === "video"
          ? '<video src="' + esc(it.src) + '" poster="' + esc(it.poster) + '" muted playsinline loop preload="none" width="' + it.w + '" height="' + it.h + '" aria-label="' + esc(it.alt) + '" data-autoplay></video>'
          : '<img src="' + esc(it.src) + '" width="' + it.w + '" height="' + it.h + '" alt="' + esc(it.alt) + '" loading="lazy" decoding="async">';
        return '<figure class="cl cl--' + (i + 1) + '" data-reveal>' + media + '<figcaption>' + esc(it.cap) + "</figcaption></figure>";
      }).join("") + "</div></div></section>";
  }

  function tickets() {
    return '<section class="tickets wrap" id="tickets" aria-labelledby="tk-h"><div class="sechead"><h2 class="sechead__t" id="tk-h">Get <em>in</em></h2><p class="sechead__n">' + esc(C.ticketsNote) + "</p></div>" +
      '<ul class="stubs" role="list">' + C.tickets.map(function (t, i) {
        return '<li class="stub stub--' + esc(t.colour) + '" data-reveal>' + (t.flag ? '<p class="stub__flag">' + star("stub__star") + "<span>" + esc(t.flag) + "</span></p>" : "") +
          '<div class="stub__main"><h3 class="stub__name">' + esc(t.name) + '</h3><p class="stub__note">' + esc(t.note) + '</p><p class="stub__price"><span>&euro;</span>' + esc(t.price) + "</p></div>" +
          '<div class="stub__tear" aria-hidden="true"></div>' +
          '<div class="stub__body"><ul role="list">' + t.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
          '<a class="btn btn--ink" href="mailto:' + esc(C.site.email) + "?subject=" + encodeURIComponent(t.name) + '">' + esc(t.cta) + "</a></div></li>";
      }).join("") + "</ul></section>";
  }

  function info() {
    var S = C.signup;
    return '<section class="info wrap" id="info" aria-labelledby="info-h"><div class="sechead"><h2 class="sechead__t" id="info-h">Good to <em>know</em></h2></div>' +
      '<dl class="facts">' + C.info.map(function (f, i) { return '<div class="fact fact--' + (i + 1) + '" data-reveal><dt>' + esc(f.q) + "</dt><dd>" + esc(f.a) + "</dd></div>"; }).join("") + "</dl>" +
      '<div class="drop" data-reveal><h2 class="drop__t">' + esc(S.title) + '</h2><p>' + esc(S.text) + "</p>" +
      '<form class="signup" novalidate><label class="sr-only" for="email">' + esc(S.placeholder) + '</label><input id="email" type="email" autocomplete="email" placeholder="' + esc(S.placeholder) + '" required aria-describedby="signup-msg">' +
      '<button class="btn btn--ink btn--lg" type="submit">' + esc(S.button) + '</button></form><p id="signup-msg" class="signup__msg" role="status" aria-live="polite"></p></div></section>';
  }

  function wireSignup() {
    var form = $(".signup"); if (!form) return;
    var msg = $("#signup-msg"), input = $("#email");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      input.setAttribute("aria-invalid", String(!ok));
      msg.textContent = ok ? C.signup.success : C.signup.error;
      if (ok) form.reset();
    });
  }

  /* Lineup page ------------------------------------------------------------------------------ */
  function lineupPage() {
    var L = C.lineupPage, all = [];
    C.days.forEach(function (d, di) {
      d.top.forEach(function (n) { all.push({ n: n, d: d, di: di, tier: "Headliner" }); });
      d.mid.forEach(function (n) { all.push({ n: n, d: d, di: di, tier: "Main" }); });
      d.low.forEach(function (n) { all.push({ n: n, d: d, di: di, tier: "Early" }); });
    });
    all.sort(function (a, b) { return a.n.replace(/^The /, "").localeCompare(b.n.replace(/^The /, "")); });
    var filters = ['<button type="button" class="chip" aria-pressed="true" data-f="all">All days</button>'].concat(C.days.map(function (d, i) {
      return '<button type="button" class="chip chip--' + (i + 1) + '" aria-pressed="false" data-f="' + esc(d.id) + '">' + esc(d.label) + "</button>";
    })).join("");
    return '<section class="wrap lpage" aria-labelledby="lp-h"><h1 class="lpage__t" id="lp-h">' + esc(L.title).replace("lineup", "<em>lineup</em>") + '</h1><p class="sechead__n">' + esc(L.intro) + "</p>" +
      '<div class="chips" role="group" aria-label="Filter by day">' + filters + '</div><p class="lcount" aria-live="polite"></p>' +
      '<ol class="acts" role="list">' + all.map(function (a) {
        return '<li class="act act--' + (a.di + 1) + (a.tier === "Headliner" ? " act--top" : "") + '" data-d="' + esc(a.d.id) + '"><span class="act__n">' + esc(a.n) + '</span><span class="act__meta">' + esc(a.d.label) + " / " + esc(a.tier) + "</span></li>";
      }).join("") + '</ol><p class="lempty" hidden>' + esc(L.empty) + "</p></section>";
  }

  function wireLineup() {
    var chips = document.querySelectorAll(".chip"), acts = document.querySelectorAll(".act"), count = $(".lcount");
    function apply(f) {
      var n = 0;
      acts.forEach(function (a) { var s = f === "all" || a.getAttribute("data-d") === f; a.hidden = !s; if (s) n++; });
      count.textContent = n + " acts";
      $(".lempty").hidden = n > 0;
      document.dispatchEvent(new CustomEvent("hh:filtered"));
    }
    chips.forEach(function (c) { c.addEventListener("click", function () { chips.forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); }); apply(c.getAttribute("data-f")); }); });
    apply("all");
  }

  function notFound() {
    var N = C.notFound;
    return '<section class="wrap nf" aria-labelledby="nf-h"><p class="nf__code" aria-hidden="true"><span>4</span><span>0</span><span>4</span></p><h1 id="nf-h" class="nf__t">' + esc(N.title) + '</h1><p class="hero__intro">' + esc(N.text) + '</p><div class="actions">' +
      N.links.map(function (l, i) { return '<a class="btn ' + (i ? "btn--ink" : "btn--pink") + ' btn--lg" href="' + esc(l[1]) + '">' + esc(l[0]) + "</a>"; }).join("") + "</div></section>";
  }

  header();
  footer();
  var main = $("#main");
  if (home) { main.innerHTML = hero() + band() + lineup() + stages() + scenes() + tickets() + info(); wireTabs(); wireSignup(); }
  else if (page === "lineup") { main.innerHTML = lineupPage(); wireLineup(); }
  else main.innerHTML = notFound();
  main.removeAttribute("aria-busy");
})();
