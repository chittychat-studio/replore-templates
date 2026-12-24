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
  function img(i, sizes, eager) {
    var srcset = i.small ? ' srcset="' + esc(i.small) + " " + Math.round(i.w / 2) + "w, " + esc(i.src) + " " + i.w + 'w" sizes="' + esc(sizes) + '"' : "";
    return '<img src="' + esc(i.src) + '"' + srcset + ' width="' + i.w + '" height="' + i.h + '" alt="' + esc(i.alt) + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }

  function masthead() {
    var S = C.site;
    $("#masthead").innerHTML =
      '<div class="wrap strip"><p class="label">' + esc(S.issue) + " &middot; " + esc(S.season) + "</p>" +
      '<p class="label strip__tag">' + esc(S.tagline) + "</p>" +
      '<div class="strip__end"><button class="iconbtn" type="button" data-theme-toggle aria-label="Dark theme" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M14.5 12.8A6.5 6.5 0 0 1 7.2 5.5a6.5 6.5 0 1 0 7.3 7.3z" fill="currentColor"/></svg></button>' +
      '<a class="label strip__sub" href="' + esc(href("index.html#subscribe")) + '">Subscribe</a></div></div>' +
      '<div class="wrap plate">' + (home ? "<h1" : "<p") + ' class="nameplate"><a href="index.html" aria-label="' + esc(S.name) + ', front page">' + esc(S.name) + "</a>" + (home ? "</h1>" : "</p>") + "</div>" +
      '<nav class="wrap sections" aria-label="Sections"><ul role="list">' +
      C.sections.map(function (s) { return '<li><a href="' + esc(href("index.html#latest")) + '">' + esc(s) + "</a></li>"; }).join("") +
      "</ul></nav>" + ticker();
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

  function ticker() {
    var items = C.contents.items.map(function (i) { return '<span class="tk__i"><span class="tk__s">' + esc(i.section) + "</span> " + esc(i.title) + "</span>"; }).join("");
    return '<div class="wrap tk" aria-hidden="true"><p class="tk__label">' + esc(C.site.issue) + '</p><div class="tk__win"><div class="tk__track">' + items + items + "</div></div></div>";
  }

  function footer() {
    var F = C.footer;
    $("#footer").innerHTML = '<div class="wrap foot">' +
      '<p class="foot__plate" aria-hidden="true">' + esc(C.site.short) + "</p>" +
      '<p class="foot__about">' + esc(F.about) + "</p>" +
      F.columns.map(function (c) {
        return '<div class="foot__col"><h2 class="label">' + esc(c.title) + '</h2><ul role="list">' + c.links.map(function (l) { return '<li><a href="' + esc(href(l[1])) + '">' + esc(l[0]) + "</a></li>"; }).join("") + "</ul></div>";
      }).join("") +
      '<p class="label foot__legal">' + esc(F.legal) + "</p></div>";
  }

  /* Front page ------------------------------------------------------------------------------- */
  function cover() {
    var c = C.cover;
    return '<section class="wrap cover" aria-labelledby="cover-h">' +
      '<div class="cover__text"><p class="label kicker"><span class="kicker__dot" aria-hidden="true"></span>' + esc(c.kicker) + " &middot; " + esc(c.section) + "</p>" +
      '<h2 class="cover__title" id="cover-h"><a href="' + esc(c.href) + '">' + esc(c.title) + "</a></h2>" +
      '<p class="cover__stand">' + esc(c.standfirst) + "</p>" +
      '<p class="byline">' + esc(c.author) + '<span class="byline__sep" aria-hidden="true"></span>' + esc(c.read) + "</p>" +
      '<a class="readlink" href="' + esc(c.href) + '">Read the cover story</a></div>' +
      '<figure class="cover__fig"><div class="cover__img">' + img(c.image, "(min-width: 900px) 58vw, 100vw", true) + "</div>" +
      '<figcaption class="caption">' + esc(c.caption) + "</figcaption></figure></section>";
  }

  function card(s, cls) {
    return '<article class="story ' + cls + '" data-reveal><a class="story__link" href="' + esc(s.href) + '">' +
      '<div class="story__img">' + img(s.image, "(min-width: 900px) 33vw, 100vw") + "</div>" +
      '<div class="story__text"><p class="label section-label">' + esc(s.section) + "</p>" +
      '<h3 class="story__title">' + esc(s.title) + '</h3><p class="story__dek">' + esc(s.dek) + "</p>" +
      '<p class="byline">' + esc(s.author) + '<span class="byline__sep" aria-hidden="true"></span>' + esc(s.read) + "</p></div></a></article>";
  }

  function latest() {
    var L = C.latest;
    return '<section class="wrap latest" id="latest" aria-labelledby="latest-h">' +
      '<div class="rowhead"><h2 class="rowhead__t" id="latest-h">Latest</h2><p class="label">Three from this issue</p></div>' +
      '<div class="latest__grid">' + card(L[0], "story--tall") + '<div class="latest__side">' + card(L[1], "story--side") + card(L[2], "story--side") + "</div></div></section>";
  }

  function pull() {
    var P = C.pull;
    var words = esc(P.text).split(" ").map(function (w) { return '<span class="rw">' + w + "</span>"; }).join(" ");
    return '<section class="pull" aria-label="Quote from the cover story"><div class="wrap"><figure>' +
      '<blockquote class="pull__q"><p><span class="pull__mark" aria-hidden="true">&ldquo;</span>' + words + "</p></blockquote>" +
      '<figcaption class="label">' + esc(P.who) + "</figcaption></figure></div></section>";
  }

  function essay() {
    var E = C.essay;
    return '<section class="wrap essay" aria-labelledby="essay-h"><div class="essay__head"><p class="label section-label">' + esc(E.section) + '</p><h2 id="essay-h" class="essay__t">' + esc(E.title) + "</h2></div>" +
      '<div class="essay__cols" data-reveal>' + E.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + '<p class="essay__sign">' + esc(E.sign) + "</p></div></section>";
  }

  function wide() {
    var W = C.wide;
    return '<section class="widestory" aria-labelledby="wide-h"><a class="widestory__link" href="' + esc(W.href) + '">' +
      '<div class="widestory__img" data-parallax>' + img(W.image, "100vw") + "</div>" +
      '<div class="wrap widestory__box"><div class="widestory__card" data-reveal><p class="label section-label">' + esc(W.section) + '</p><h2 id="wide-h" class="widestory__t">' + esc(W.title) + "</h2>" +
      '<p class="story__dek">' + esc(W.dek) + '</p><p class="byline">' + esc(W.author) + '<span class="byline__sep" aria-hidden="true"></span>' + esc(W.read) + "</p></div></div></a></section>";
  }

  function contents() {
    var T = C.contents;
    return '<section class="wrap contents" id="contents" aria-labelledby="contents-h"><div class="rowhead"><h2 class="rowhead__t" id="contents-h">' + esc(T.title) + '</h2><p class="label">' + esc(C.site.issue) + "</p></div>" +
      '<ol class="toc" role="list" data-reveal-group>' + T.items.map(function (i) {
        return '<li data-reveal><a href="article.html"><span class="toc__n">' + esc(i.n) + '</span><span class="label section-label">' + esc(i.section) + '</span><span class="toc__t">' + esc(i.title) + "</span></a></li>";
      }).join("") + "</ol></section>";
  }

  function subscribe() {
    var S = C.subscribe;
    return '<section class="subscribe" id="subscribe" aria-labelledby="sub-h"><div class="wrap subscribe__in">' +
      '<div><h2 id="sub-h" class="subscribe__t">' + esc(S.title) + '</h2><p class="subscribe__text">' + esc(S.text) + "</p></div>" +
      '<div class="subscribe__forms"><form class="signup" novalidate><label class="label" for="email">' + esc(S.placeholder) + "</label>" +
      '<div class="signup__row"><input id="email" type="email" autocomplete="email" required aria-describedby="signup-msg"><button class="btn btn--accent" type="submit">' + esc(S.button) + "</button></div>" +
      '<p id="signup-msg" class="signup__msg" role="status" aria-live="polite"></p></form>' +
      '<a class="readlink" href="' + esc(S.print.href) + '">' + esc(S.print.label) + "</a></div></div></section>";
  }

  function wireSignup() {
    var form = $(".signup"); if (!form) return;
    var msg = $("#signup-msg"), input = $("#email");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      input.setAttribute("aria-invalid", String(!ok));
      msg.className = "signup__msg " + (ok ? "is-ok" : "is-err");
      msg.textContent = ok ? C.subscribe.success : C.subscribe.error;
      if (ok) form.reset();
    });
  }

  /* Article ---------------------------------------------------------------------------------- */
  function article() {
    var A = C.article, first = true;
    var body = A.blocks.map(function (b) {
      if (b.t === "p") { var cls = first ? ' class="dropcap"' : ""; first = false; return "<p" + cls + ">" + esc(b.text) + "</p>"; }
      if (b.t === "h") return "<h2>" + esc(b.text) + "</h2>";
      if (b.t === "quote") return '<blockquote class="inpull"><p>' + esc(b.text) + "</p></blockquote>";
      if (b.t === "fig") return '<figure class="infig" data-reveal><img src="' + esc(b.src) + '" width="' + b.w + '" height="' + b.h + '" alt="' + esc(b.alt) + '" loading="lazy" decoding="async"><figcaption class="caption">' + esc(b.caption) + "</figcaption></figure>";
      return "";
    }).join("");
    return '<div class="progress" aria-hidden="true"><span></span></div>' +
      '<article class="art"><header class="wrap art__head"><p class="label section-label">' + esc(A.section) + "</p>" +
      '<h1 class="art__title" data-split="words">' + esc(A.title) + '</h1><p class="art__stand">' + esc(A.standfirst) + "</p>" +
      '<p class="byline">By ' + esc(A.author) + '<span class="byline__sep" aria-hidden="true"></span>' + esc(A.date) + '<span class="byline__sep" aria-hidden="true"></span>' + esc(A.read) + "</p></header>" +
      '<figure class="wrap art__hero"><div class="art__img">' + img(A.image, "(min-width: 900px) 84vw, 100vw", true) + '</div><figcaption class="caption">' + esc(A.caption) + "</figcaption></figure>" +
      '<div class="wrap art__body"><aside class="art__aside"><p class="label">' + esc(A.aside.title) + "</p><p>" + esc(A.aside.text) + "</p></aside>" +
      '<div class="prose">' + body + "</div></div>" +
      '<nav class="wrap art__next" aria-label="Next story"><a href="' + esc(A.next.href) + '"><span class="label">' + esc(A.next.label) + '</span><span class="art__nextt">' + esc(A.next.title) + "</span></a></nav></article>";
  }

  function notFound() {
    var N = C.notFound;
    return '<section class="wrap nf" aria-labelledby="nf-h"><p class="nf__code" aria-hidden="true">404</p><div><h1 id="nf-h" class="nf__t">' + esc(N.title) + '</h1><p class="cover__stand">' + esc(N.text) + '</p><p class="nf__links">' +
      N.links.map(function (l) { return '<a class="readlink" href="' + esc(l[1]) + '">' + esc(l[0]) + "</a>"; }).join(" ") + "</p></div></section>";
  }

  masthead();
  footer();
  var main = $("#main");
  if (home) { main.innerHTML = cover() + latest() + pull() + essay() + wide() + contents() + subscribe(); wireSignup(); }
  else if (page === "article") main.innerHTML = article();
  else main.innerHTML = notFound();
  main.removeAttribute("aria-busy");
})();
