/*
  render.js: builds every page from content.js and paints the pixel art from js/sprites.js.
  A classic deferred script, so it also works from disk (file://). The hero walk, parallax and
  blinking prompts are added by js/motion.js (an ES module).
*/
(function () {
  var C = window.HOLLOW, PIX = window.PIX;
  if (!C || !PIX) return;
  var page = document.body.getAttribute("data-page");
  var L = PIX.LAYOUT;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function link(l, cls) { return '<a class="' + (cls || "") + '" href="' + esc(l.href) + '">' + esc(l.label) + "</a>"; }
  function pct(v, of) { return (v / of * 100).toFixed(3) + "%"; }
  /* A placeholder that a sprite canvas replaces after the HTML is in. */
  function slot(name, frame, cls) { return '<span class="spr ' + (cls || "") + '" data-sprite="' + name + '" data-frame="' + (frame || 0) + '"></span>'; }

  function header() {
    var nav = C.nav.map(function (l) { return "<li>" + link(l, "nav__link") + "</li>"; }).join("");
    return '<div class="masthead__inner shell">' +
      '<a class="wordmark" href="index.html" aria-label="' + esc(C.site.name) + ', home">' + slot("flame", 0, "wordmark__flame") + "<span>" + esc(C.site.name) + "</span></a>" +
      '<nav class="nav" aria-label="Main"><ul role="list" class="nav__list" id="nav-list">' + nav + "</ul></nav>" +
      '<a class="pbtn pbtn--gold pbtn--small masthead__cta" href="' + esc(C.site.cta.href) + '">' + esc(C.site.cta.label) + "</a>" +
      '<button class="menu-button pbtn pbtn--small" type="button" aria-expanded="false" aria-controls="nav-list" data-menu>Menu</button>' +
      "</div>";
  }

  function footer() {
    return '<div class="shell footer__inner"><div><p class="footer__studio">' + esc(C.site.studio) + "</p><p>" + esc(C.site.sampleNotice) + "</p></div>" +
      '<ul role="list" class="footer__links">' + C.footer.links.map(function (l) { return "<li>" + link(l) + "</li>"; }).join("") + "</ul>" +
      '<p class="footer__copy">&copy; ' + C.site.year + " " + esc(C.site.studio) + "</p></div>";
  }

  function scene() {
    var lamps = L.lanterns.map(function (lx, i) {
      return '<span class="lamp" data-lamp="' + i + '" style="left:' + pct(lx - 9, L.W) + ";top:" + pct(132, L.H) + ";width:" + pct(20, L.W) + '">' +
        '<span class="lamp__halo"></span>' + slot("flame", 0, "lamp__flame") + "</span>";
    }).join("");
    var w = L.window;
    var flies = [[60, 120], [128, 104], [180, 126], [236, 110], [270, 130], [40, 140]].map(function (f, i) {
      return '<span class="fly" style="left:' + pct(f[0], L.W) + ";top:" + pct(f[1], L.H) + '"></span>';
    }).join("");
    return '<div class="scene" role="img" aria-label="' + esc(C.hero.sceneLabel) + '">' +
      '<canvas class="layer px" data-layer="sky" data-depth="0.08"></canvas>' +
      '<canvas class="layer px" data-layer="far" data-depth="0.22"></canvas>' +
      '<canvas class="layer px" data-layer="mid" data-depth="0.4"></canvas>' +
      '<canvas class="layer px" data-layer="ground" data-depth="0"></canvas>' +
      '<div class="scene__fx">' + lamps +
      '<span class="window" data-window style="left:' + pct(w.x, L.W) + ";top:" + pct(w.y, L.H) + ";width:" + pct(w.w, L.W) + ";height:" + pct(w.h, L.H) + '"></span>' +
      flies +
      '<div class="walker" data-walker><span class="pip" style="left:' + pct(L.start, L.W) + ";top:" + pct(L.path - 16, L.H) + ";width:" + pct(12, L.W) + '">' +
      slot("pip", 0, "pip__f pip__f--0") + slot("pip", 1, "pip__f pip__f--1") + "</span></div>" +
      "</div></div>";
  }

  function hero() {
    var h = C.hero;
    return '<section class="hero" aria-labelledby="hero-title">' + scene() +
      '<div class="hero__copy shell"><h1 class="hero__title" id="hero-title">' + esc(h.title) + "</h1>" +
      '<p class="hero__tag">' + esc(h.tagline) + "</p>" +
      '<p class="press" aria-hidden="true">Press start</p>' +
      '<div class="actions"><a class="pbtn pbtn--gold" href="' + esc(h.primary.href) + '">' + esc(h.primary.label) + '</a><a class="pbtn" href="' + esc(h.secondary.href) + '">' + esc(h.secondary.label) + "</a></div></div>" +
      '<p class="platforms"><span>' + esc(h.platformsLabel) + "</span>" + h.platforms.map(function (p) { return "<span class=\"platforms__p\">" + esc(p) + "</span>"; }).join("") + "</p>" +
      "</section>";
  }

  function head(num, title, id, extra) {
    return '<div class="sec-head"><p class="sec-head__n">' + esc(num) + '</p><h2 id="' + id + '">' + esc(title) + "</h2>" + (extra || "") + "</div>";
  }

  function about() {
    var a = C.about;
    return '<section class="about shell" id="about" aria-labelledby="about-title">' + head(a.number, a.title, "about-title") +
      '<div class="dialogues">' + a.lines.map(function (d) {
        return '<article class="dialogue pxbox"><span class="dialogue__who">' + esc(d.speaker) + "</span>" +
          '<div class="dialogue__portrait pxbox pxbox--teal">' + slot(d.sprite, 0) + "</div>" +
          '<div class="dialogue__text"><h3>' + esc(d.title) + "</h3><p>" + esc(d.text) + '</p></div><span class="dialogue__next" aria-hidden="true"></span></article>';
      }).join("") + "</div></section>";
  }

  function characters() {
    var c = C.characters, first = c.items[0];
    var picks = c.items.map(function (it, i) {
      return '<button class="pick pxbox" type="button" role="tab" id="pick-' + it.key + '" aria-controls="stage" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-pick="' + i + '">' +
        '<span class="pick__art">' + slot(it.key, 0) + '</span><span class="pick__name">' + esc(it.name) + '</span><span class="pick__role">' + esc(it.role) + "</span></button>";
    }).join("");
    return '<section class="cast shell" id="characters" aria-labelledby="cast-title">' + head(c.number, c.title, "cast-title", '<p class="sec-head__hint">' + esc(c.hint) + "</p>") +
      '<div class="cast__grid"><div class="stage pxbox pxbox--teal" id="stage" role="tabpanel" aria-live="polite">' +
      '<div class="stage__art" data-stage-art>' + slot(first.key, 0, "stage__sprite") + '</div><div class="stage__plinth"></div>' +
      '<div class="stage__text"><p class="stage__role" data-stage-role>' + esc(first.role) + '</p><h3 data-stage-name>' + esc(first.name) + '</h3><p data-stage-bio>' + esc(first.bio) + "</p></div></div>" +
      '<div class="picks" role="tablist" aria-label="Residents">' + picks + "</div></div></section>";
  }

  function shots() {
    var s = C.shots;
    return '<section class="shots shell" aria-labelledby="shots-title">' + head(s.number, s.title, "shots-title") +
      '<div class="shots__grid">' + s.items.map(function (it) {
        return '<figure class="shot pxbox"><canvas class="px shot__img" data-shot="' + it.scene + '" role="img" aria-label="' + esc(it.title) + ', in-game scene"></canvas>' +
          '<figcaption><strong>' + esc(it.title) + "</strong><span>" + esc(it.caption) + "</span></figcaption></figure>";
      }).join("") + "</div></section>";
  }

  function postCard(p) {
    return '<article class="post pxbox"><p class="post__meta">Entry ' + p.entry + " &middot; " + esc(p.date) + "</p><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + '</p><a class="post__link" href="devlog.html#' + p.id + '">' + esc(C.devlogPage.readMore) + "</a></article>";
  }

  function devlog() {
    var d = C.devlog;
    return '<section class="devlog shell" aria-labelledby="devlog-title">' + head(d.number, d.title, "devlog-title", link(d.link, "sec-head__link")) +
      '<div class="posts">' + d.posts.map(postCard).join("") + "</div></section>";
  }

  function release() {
    var r = C.release, blocks = "";
    for (var i = 0; i < r.progress.total; i++) blocks += '<span class="block' + (i < r.progress.done ? " block--on" : "") + '"></span>';
    return '<section class="release shell" id="release" aria-labelledby="release-title"><div class="release__box pxbox pxbox--gold">' +
      '<p class="release__status">' + esc(r.status) + '</p><h2 id="release-title" class="release__title">' + esc(r.title) + "</h2><p class=\"release__text\">" + esc(r.text) + "</p>" +
      '<div class="meter"><div class="meter__head"><span>' + esc(r.progressLabel) + '</span><span>' + r.progress.done + " of " + r.progress.total + "</span></div>" +
      '<div class="meter__blocks" role="meter" aria-label="' + esc(r.progressLabel) + '" aria-valuemin="0" aria-valuemax="' + r.progress.total + '" aria-valuenow="' + r.progress.done + '">' + blocks + "</div>" +
      '<p class="meter__note">' + esc(r.progressNote) + "</p></div>" +
      '<form class="signup" novalidate data-signup><label class="sr-only" for="su-email">' + esc(r.label) + '</label><input class="signup__input" id="su-email" type="email" autocomplete="email" placeholder="' + esc(r.placeholder) + '" required>' +
      '<button class="pbtn pbtn--gold" type="submit">' + esc(r.button) + '</button><p class="signup__msg" role="status" data-signup-msg></p></form></div></section>';
  }

  function devlogPage() {
    var d = C.devlogPage;
    return '<section class="log-hero shell" aria-labelledby="log-title"><p class="sec-head__n">' + esc(C.site.studio) + '</p><h1 class="hero__title log-hero__title" id="log-title">' + esc(d.title) + "</h1><p>" + esc(d.intro) + "</p></section>" +
      '<section class="log shell" aria-label="Posts">' + C.devlog.posts.map(function (p) {
        return '<article class="entry pxbox" id="' + p.id + '"><div class="entry__side"><p class="post__meta">Entry ' + p.entry + "</p><p>" + esc(p.date) + "</p>" + slot(p.entry % 2 ? "pip" : "barnaby", 0, "entry__sprite") + "</div>" +
          '<div class="entry__body"><h2>' + esc(p.title) + "</h2>" + p.body.map(function (b) { return "<p>" + esc(b) + "</p>"; }).join("") + "</div></article>";
      }).join("") + '<p><a class="pbtn" href="index.html">' + esc(d.back) + "</a></p></section>";
  }

  function notFound() {
    var n = C.notFound;
    return '<section class="lost" aria-labelledby="lost-title"><div class="shell lost__copy"><p class="sec-head__n">404</p><h1 class="hero__title lost__title" id="lost-title">' + esc(n.title) + "</h1><p>" + esc(n.text) + "</p>" +
      '<p class="press press--link"><a href="index.html">' + esc(n.continue) + '</a></p><p><a class="pbtn" href="devlog.html">' + esc(n.devlog) + "</a></p></div>" +
      '<div class="lost__ground"><span class="lost__pip">' + slot("pip", 0) + "</span>" + '<span class="lost__lamp">' + slot("lampLit", 0) + "</span></div></section>";
  }

  var main = document.getElementById("main");
  document.getElementById("masthead").innerHTML = header();
  document.getElementById("footer").innerHTML = footer();
  if (page === "home") main.innerHTML = hero() + about() + characters() + shots() + devlog() + release();
  else if (page === "devlog") main.innerHTML = devlogPage();
  else if (page === "404") main.innerHTML = notFound();
  main.removeAttribute("aria-busy");

  /* Paint the art */
  document.querySelectorAll("[data-sprite]").forEach(function (s) {
    var c = PIX.sprite(s.getAttribute("data-sprite"), +s.getAttribute("data-frame"));
    c.setAttribute("aria-hidden", "true");
    s.appendChild(c);
  });
  var layers = {};
  document.querySelectorAll("[data-layer]").forEach(function (c) { layers[c.getAttribute("data-layer")] = c; });
  if (layers.sky) PIX.heroLayers(layers);
  document.querySelectorAll("[data-shot]").forEach(function (c) { PIX.shot(c, c.getAttribute("data-shot")); });

  /* Behaviour */
  var menuBtn = document.querySelector("[data-menu]");
  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("menu-open", open);
  });

  var picks = Array.prototype.slice.call(document.querySelectorAll("[data-pick]"));
  function choose(b) {
    var it = C.characters.items[+b.getAttribute("data-pick")];
    picks.forEach(function (p) { var on = p === b; p.setAttribute("aria-selected", String(on)); p.tabIndex = on ? 0 : -1; });
    document.getElementById("stage").setAttribute("aria-labelledby", b.id);
    var art = document.querySelector("[data-stage-art]");
    art.innerHTML = "";
    var c = PIX.sprite(it.key, 0); c.classList.add("stage__sprite"); c.setAttribute("aria-hidden", "true"); art.appendChild(c);
    document.querySelector("[data-stage-name]").textContent = it.name;
    document.querySelector("[data-stage-role]").textContent = it.role;
    document.querySelector("[data-stage-bio]").textContent = it.bio;
    document.dispatchEvent(new CustomEvent("hollow:pick"));
  }
  picks.forEach(function (b, i) {
    b.addEventListener("click", function () { choose(b); });
    b.addEventListener("keydown", function (e) {
      var j = e.key === "ArrowRight" || e.key === "ArrowDown" ? i + 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i - 1 : null;
      if (j === null) return;
      e.preventDefault(); j = (j + picks.length) % picks.length; picks[j].focus(); choose(picks[j]);
    });
  });
  if (picks.length) document.getElementById("stage").setAttribute("aria-labelledby", picks[0].id);

  var form = document.querySelector("[data-signup]");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var input = form.querySelector("input"), msg = form.querySelector("[data-signup-msg]");
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    input.setAttribute("aria-invalid", String(!ok));
    msg.textContent = ok ? C.release.success : C.release.error;
    msg.className = "signup__msg " + (ok ? "is-ok" : "is-error");
    if (ok) input.value = "";
  });

  document.dispatchEvent(new CustomEvent("hollow:rendered"));
})();

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
