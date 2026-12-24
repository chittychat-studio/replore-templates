/*
  render.js: builds every page from content.js. A classic deferred script, so it also works
  from disk (file://). Motion is added afterwards by js/motion.js (an ES module).
*/
(function () {
  var C = window.STILLWATER;
  if (!C) return;
  var page = document.body.getAttribute("data-page");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function link(l, cls) {
    return '<a class="' + (cls || "") + '" href="' + esc(l.href) + '">' + esc(l.label) + "</a>";
  }

  /* The aurora: four soft light fields behind everything. Drawn in CSS, moved by Motion. */
  function aurora() {
    return '<div class="aurora" aria-hidden="true"><div class="aurora__swell">' +
      '<span class="aurora__band aurora__band--teal"></span>' +
      '<span class="aurora__band aurora__band--green"></span>' +
      '<span class="aurora__band aurora__band--rose"></span>' +
      '<span class="aurora__band aurora__band--blue"></span>' +
      '<span class="aurora__band aurora__band--teal2"></span>' +
      '<span class="aurora__band aurora__band--green2"></span>' +
      "</div></div>";
  }

  var themeIcon =
    '<svg class="theme-toggle__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' +
    '<g class="theme-toggle__sun" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></g>' +
    '<path class="theme-toggle__moon" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor"/></svg>';

  function header() {
    var nav = C.nav.map(function (l) { return "<li>" + link(l, "nav__link") + "</li>"; }).join("");
    return (
      '<div class="masthead__inner shell">' +
      '<a class="wordmark" href="index.html" aria-label="' + esc(C.site.name) + ', home">' + esc(C.site.name) + "</a>" +
      '<nav class="nav" aria-label="Main"><ul role="list" class="nav__list" id="nav-list">' + nav + "</ul></nav>" +
      '<div class="masthead__actions">' +
      '<button class="theme-toggle" type="button" data-theme-toggle aria-label="Dark theme">' + themeIcon + "</button>" +
      '<a class="button button--small" href="index.html' + esc(C.site.cta.href) + '">' + esc(C.site.cta.label) + "</a>" +
      '<button class="menu-button" type="button" aria-expanded="false" aria-controls="nav-list" data-menu>' +
      '<span class="sr-only">Menu</span><span class="menu-button__bars" aria-hidden="true"></span></button>' +
      "</div></div>"
    );
  }

  function footer() {
    var cols = C.footer.columns.map(function (c) {
      return '<div class="footer__col"><h2 class="footer__title">' + esc(c.title) + '</h2><ul role="list">' +
        c.links.map(function (l) { return "<li>" + link(l) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    return (
      '<div class="shell footer__inner">' +
      '<div class="footer__top"><p class="footer__line">' + esc(C.footer.line) + "</p>" + cols + "</div>" +
      '<p class="footer__word" aria-hidden="true">' + esc(C.site.name) + "</p>" +
      '<div class="footer__base"><p>&copy; ' + C.site.year + " " + esc(C.site.name) + "</p><p>" + esc(C.site.sampleNotice) + "</p></div>" +
      "</div>"
    );
  }

  /* The breathing ring: a disc that swells and settles, a dot that travels the ring. */
  function ring(size, extraClass) {
    return (
      '<div class="ring ' + (extraClass || "") + '" data-ring style="--ring:' + size + '">' +
      '<span class="ring__halo"></span><span class="ring__track"></span>' +
      '<span class="ring__disc"></span>' +
      '<span class="ring__orbit"><span class="ring__dot"></span></span>' +
      '<span class="ring__label"><span class="ring__word" data-ring-word>' + esc(C.practice.idle) + "</span>" +
      '<span class="ring__count" data-ring-count></span></span>' +
      "</div>"
    );
  }

  function hero() {
    var h = C.hero;
    return (
      '<section class="hero shell" aria-labelledby="hero-title">' +
      '<p class="kicker">' + esc(h.kicker) + "</p>" +
      '<h1 class="display hero__title" id="hero-title"><span class="hero__line">' + esc(h.title[0]) + '</span> <span class="hero__line">' + esc(h.title[1]) + "</span></h1>" +
      '<p class="hero__intro">' + esc(h.intro) + "</p>" +
      '<div class="hero__actions"><a class="button" href="' + esc(h.primary.href) + '">' + esc(h.primary.label) + "</a>" +
      '<button class="button button--line" type="button" data-breathe-target="practice-ring">' + esc(h.secondary.label) + "</button></div>" +
      '<figure class="hero__media">' +
      '<video class="hero__video" muted playsinline loop preload="metadata" poster="' + esc(h.media.poster) + '" aria-label="' + esc(h.media.alt) + '" data-autoplay><source src="' + esc(h.media.src) + '" type="video/mp4"></video>' +
      '<div class="hero__ring">' + ring("min(15rem, 44vw)", "ring--glass ring--hero") + "</div>" +
      '<figcaption class="hero__caption"><span>' + esc(h.phone.session) + "</span><span>" + esc(h.phone.detail) + "</span></figcaption>" +
      "</figure>" +
      '<ul class="hero__notes" role="list">' + h.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" +
      "</section>"
    );
  }

  function practice() {
    var p = C.practice, b = C.breath;
    var steps = p.steps.map(function (s, i) {
      return '<li class="step" data-step="' + s.key + '"><span class="step__n">0' + (i + 1) + '</span><span class="step__name">' + esc(s.name) + "</span>" +
        '<span class="step__note">' + esc(s.note) + "</span>" +
        '<span class="step__secs">' + b[s.key] + " seconds</span></li>";
    }).join("");
    return (
      '<section class="practice shell" id="practice" aria-labelledby="practice-title">' +
      '<div class="section-head section-head--center"><p class="kicker">01 &middot; ' + esc(p.label) + '</p><h2 id="practice-title">' + esc(p.title) + "</h2>" +
      '<p class="section-head__intro">' + esc(p.intro) + "</p></div>" +
      '<div class="practice__stage" id="practice-ring">' + ring("min(26rem, 76vw)", "ring--large") + "</div>" +
      '<div class="practice__controls"><button class="button" type="button" data-breathe-target="practice-ring" data-breathe-toggle>' + esc(p.start) + "</button>" +
      '<p class="practice__status" aria-live="polite" data-breathe-status></p></div>' +
      '<ol class="steps rules" role="list">' + steps + "</ol>" +
      "</section>"
    );
  }

  function modes() {
    var m = C.modes;
    var rows = m.items.map(function (it, i) {
      var list = '<ul class="mode__sessions rules" role="list">' + it.sessions.map(function (s) {
        return '<li><span>' + esc(s.name) + '</span><span class="mode__min">' + s.minutes + " min</span></li>";
      }).join("") + "</ul>";
      return '<article class="mode' + (i % 2 ? " mode--flip" : "") + '">' +
        '<figure class="mode__media"><img src="' + esc(it.image.src) + '" alt="' + esc(it.image.alt) + '" width="' + it.image.width + '" height="' + it.image.height + '" loading="lazy" decoding="async"></figure>' +
        '<div class="mode__body"><p class="mode__n">0' + (i + 1) + " &middot; " + esc(it.tag) + "</p>" +
        "<h3>" + esc(it.title) + '</h3><p class="mode__text">' + esc(it.text) + "</p>" + list + "</div></article>";
    }).join("");
    return (
      '<section class="modes shell" aria-labelledby="modes-title">' +
      '<div class="section-head section-head--center"><p class="kicker">02 &middot; ' + esc(m.label) + '</p><h2 id="modes-title">' + esc(m.title) + "</h2></div>" +
      '<div class="modes__list">' + rows + "</div></section>"
    );
  }

  function rhythm() {
    var r = C.rhythm;
    var total = 0, evenings = 0;
    r.week.forEach(function (d) { total += d.minutes; if (d.minutes) evenings++; });
    var days = r.week.map(function (d) {
      var state = d.tonight ? "tonight" : d.minutes ? "done" : "rest";
      var right = d.tonight ? '<span class="log__wait">Waiting</span>'
        : d.minutes ? "<span>" + esc(d.time) + " &middot; " + d.minutes + " min</span>"
        : '<span class="log__rest">Rest day</span>';
      return '<li class="log__row log__row--' + state + '"><span class="log__day">' + esc(d.tonight ? "Tonight" : d.day) + "</span>" + right + "</li>";
    }).join("");
    return (
      '<section class="rhythm shell" id="rhythm" aria-labelledby="rhythm-title">' +
      '<div class="rhythm__copy"><p class="kicker">03 &middot; ' + esc(r.label) + '</p><h2 id="rhythm-title">' + esc(r.title) + "</h2>" +
      '<p class="rhythm__intro">' + esc(r.intro) + "</p>" +
      '<dl class="rhythm__summary"><div><dt>' + esc(r.summaryLabels.minutes) + "</dt><dd>" + total + "</dd></div>" +
      "<div><dt>" + esc(r.summaryLabels.evenings) + "</dt><dd>" + evenings + " of 7</dd></div></dl></div>" +
      '<div class="phone phone--log" role="img" aria-label="' + esc(r.note) + ': the evening log in the app"><div class="phone__screen phone__screen--log">' +
      '<p class="log__label">Past seven evenings</p><p class="log__title">Evening log</p>' +
      '<ol class="log" role="list">' + days + "</ol>" +
      '<p class="log__note">' + esc(r.note) + "</p></div></div>" +
      "</section>"
    );
  }

  function quote() {
    var q = C.quote;
    return (
      '<section class="quote shell" aria-label="From a member">' +
      '<figure><blockquote class="quote__text">' + esc(q.text) + "</blockquote>" +
      '<figcaption class="quote__who"><span>' + esc(q.who) + "</span><span>" + esc(q.where) + "</span></figcaption></figure>" +
      "</section>"
    );
  }

  function plans() {
    var p = C.plans;
    var cards = p.items.map(function (it) {
      return '<article class="plan' + (it.featured ? " plan--featured" : "") + '">' +
        '<div class="plan__head"><h3>' + esc(it.name) + "</h3>" + (it.badge ? '<span class="tag">' + esc(it.badge) + "</span>" : "") + "</div>" +
        '<p class="plan__price"><span class="plan__amount" data-price-monthly="' + esc(it.monthly.price) + '" data-price-yearly="' + esc(it.yearly.price) + '">' + esc(it.monthly.price) + "</span>" +
        '<span class="plan__per" data-per-monthly="' + esc(it.monthly.per) + '" data-per-yearly="' + esc(it.yearly.per) + '">' + esc(it.monthly.per) + "</span></p>" +
        '<ul class="plan__features" role="list">' + it.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
        '<a class="button' + (it.featured ? "" : " button--line") + '" href="#plans">' + esc(it.cta) + "</a></article>";
    }).join("");
    return (
      '<section class="plans shell" id="plans" aria-labelledby="plans-title">' +
      '<div class="section-head section-head--center"><p class="kicker">04 &middot; ' + esc(p.label) + '</p><h2 id="plans-title">' + esc(p.title) + "</h2>" +
      '<p class="section-head__intro">' + esc(p.intro) + "</p>" +
      '<div class="billing" role="radiogroup" aria-label="Billing period">' +
      '<button type="button" role="radio" aria-checked="true" data-billing="monthly">' + esc(p.toggle.monthly) + "</button>" +
      '<button type="button" role="radio" aria-checked="false" data-billing="yearly">' + esc(p.toggle.yearly) + "</button>" +
      '<span class="billing__thumb" aria-hidden="true"></span></div></div>' +
      '<div class="plans__grid">' + cards + "</div>" +
      '<p class="plans__note">' + esc(p.note) + "</p></section>"
    );
  }

  function faq() {
    var f = C.faq;
    return (
      '<section class="faq shell" id="faq" aria-labelledby="faq-title">' +
      '<div class="section-head section-head--center"><p class="kicker">05 &middot; ' + esc(f.label) + '</p><h2 id="faq-title">' + esc(f.title) + "</h2></div>" +
      '<div class="faq__list rules">' + f.items.map(function (it, i) {
        return '<details class="faq__item"><summary><span class="faq__n">0' + (i + 1) + '</span><span class="faq__q">' + esc(it.q) + '</span><span class="faq__sign" aria-hidden="true"></span></summary><p>' + esc(it.a) + "</p></details>";
      }).join("") + "</div></section>"
    );
  }

  function sessionsPage() {
    var s = C.sessions;
    var filters = s.filters.map(function (f, i) {
      return '<button type="button" class="chip" data-filter="' + f.key + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + esc(f.label) + "</button>";
    }).join("");
    var rows = s.items.map(function (it, i) {
      return '<li class="session" data-kind="' + it.kind + '" data-title="' + esc(it.title.toLowerCase()) + '">' +
        '<span class="session__kind tag">' + esc(it.kind.charAt(0).toUpperCase() + it.kind.slice(1)) + "</span>" +
        '<div class="session__main"><h3>' + esc(it.title) + "</h3><p>" + esc(it.text) + "</p></div>" +
        '<span class="session__len">' + it.minutes + " min</span><span class=\"session__voice\">" + esc(it.voice) + "</span>" +
        '<button class="session__play" type="button" data-play="' + i + '" aria-label="' + esc(s.play + " " + it.title) + '"><span class="playglyph" aria-hidden="true"></span></button></li>';
    }).join("");
    return (
      '<section class="lib-hero shell" aria-labelledby="lib-title">' +
      '<div class="lib-hero__copy"><h1 class="display lib-hero__title" id="lib-title">' + esc(s.title) + "</h1>" +
      '<p class="lead">' + esc(s.intro) + "</p></div>" +
      '<figure class="lib-hero__media"><img src="' + esc(s.image.src) + '" alt="' + esc(s.image.alt) + '" width="' + s.image.width + '" height="' + s.image.height + '" fetchpriority="high"></figure>' +
      "</section>" +
      '<section class="library shell" aria-label="Session library">' +
      '<div class="library__tools"><div class="chips" role="group" aria-label="Filter sessions">' + filters + "</div>" +
      '<label class="search"><span class="sr-only">' + esc(s.searchLabel) + '</span><input class="input search__input" type="search" placeholder="' + esc(s.searchLabel) + '" data-search></label></div>' +
      '<ul class="sessions" role="list" data-sessions>' + rows + "</ul>" +
      '<p class="library__empty" data-empty hidden>' + esc(s.empty) + "</p>" +
      "</section>" +
      '<div class="player" data-player hidden aria-live="polite"><div class="player__inner"><span class="player__label">' + esc(s.nowPlaying) + '</span><strong class="player__title" data-player-title></strong>' +
      '<span class="player__bar" aria-hidden="true"><span class="player__fill" data-player-fill></span></span>' +
      '<button class="button button--small" type="button" data-player-toggle>' + esc(s.pause) + "</button></div></div>"
    );
  }

  function notFound() {
    var n = C.notFound;
    return (
      '<section class="lost shell" aria-labelledby="lost-title">' +
      '<div class="lost__copy"><p class="kicker">404</p><h1 class="display lost__title" id="lost-title">' + esc(n.title) + "</h1>" +
      '<p class="lead">' + esc(n.text) + "</p>" +
      '<div class="hero__actions"><a class="button" href="index.html">' + esc(n.home) + '</a><a class="button button--line" href="sessions.html">' + esc(n.sessions) + "</a></div></div>" +
      '<div class="lost__ring" id="lost-ring">' + ring("min(22rem, 70vw)", "ring--large") + "</div>" +
      "</section>"
    );
  }

  var main = document.getElementById("main");
  document.getElementById("masthead").innerHTML = header();
  document.getElementById("footer").innerHTML = footer();
  document.body.insertAdjacentHTML("afterbegin", aurora());

  if (page === "home") main.innerHTML = hero() + practice() + modes() + rhythm() + quote() + plans() + faq();
  else if (page === "sessions") main.innerHTML = sessionsPage();
  else if (page === "404") main.innerHTML = notFound();
  main.removeAttribute("aria-busy");

  /* Behaviour that needs no motion library: menu, billing toggle, filters, player. */
  var menu = document.querySelector("[data-menu]");
  if (menu) menu.addEventListener("click", function () {
    var open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("menu-open", open);
  });
  if (menu) document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { menu.click(); menu.focus(); }
  });

  document.querySelectorAll("[data-billing]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var period = btn.getAttribute("data-billing");
      document.querySelectorAll("[data-billing]").forEach(function (b) { b.setAttribute("aria-checked", String(b === btn)); });
      document.querySelector(".billing").setAttribute("data-period", period);
      document.querySelectorAll("[data-price-monthly]").forEach(function (el) { el.textContent = el.getAttribute("data-price-" + period); });
      document.querySelectorAll("[data-per-monthly]").forEach(function (el) { el.textContent = el.getAttribute("data-per-" + period); });
    });
  });

  if (page === "sessions") {
    var current = "all", query = "";
    var rowsEl = document.querySelectorAll(".session");
    var empty = document.querySelector("[data-empty]");
    var apply = function () {
      var shown = 0;
      rowsEl.forEach(function (r) {
        var ok = (current === "all" || r.getAttribute("data-kind") === current) && r.getAttribute("data-title").indexOf(query) !== -1;
        r.hidden = !ok; if (ok) shown++;
      });
      empty.hidden = shown !== 0;
      document.dispatchEvent(new CustomEvent("stillwater:filtered"));
    };
    document.querySelectorAll("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        current = b.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        apply();
      });
    });
    var search = document.querySelector("[data-search]");
    search.addEventListener("input", function () { query = search.value.trim().toLowerCase(); apply(); });

    var player = document.querySelector("[data-player]");
    var title = document.querySelector("[data-player-title]");
    var toggle = document.querySelector("[data-player-toggle]");
    var playing = false;
    document.querySelectorAll("[data-play]").forEach(function (b) {
      b.addEventListener("click", function () {
        var it = C.sessions.items[+b.getAttribute("data-play")];
        document.querySelectorAll(".session").forEach(function (r) { r.classList.remove("is-playing"); });
        b.closest(".session").classList.add("is-playing");
        title.textContent = it.title + ", " + it.minutes + " min";
        player.hidden = false; playing = true; toggle.textContent = C.sessions.pause;
        player.classList.remove("is-paused");
        document.dispatchEvent(new CustomEvent("stillwater:play"));
      });
    });
    toggle.addEventListener("click", function () {
      playing = !playing;
      toggle.textContent = playing ? C.sessions.pause : C.sessions.play;
      player.classList.toggle("is-paused", !playing);
    });
  }

  document.dispatchEvent(new CustomEvent("stillwater:rendered"));
})();
