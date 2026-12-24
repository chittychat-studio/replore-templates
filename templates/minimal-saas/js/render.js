/*
  render.js: builds every page from content.js (classic deferred script, works from disk too).
  Text from content.js is escaped before it is placed in the page.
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
  function tagClass(t) { return "tag tag--" + String(t).toLowerCase(); }

  function header() {
    $("#masthead").innerHTML =
      '<div class="wrap bar">' +
      '<a class="brand" href="index.html"><span class="brand__dot" aria-hidden="true"></span>' + esc(C.site.name) + "</a>" +
      '<nav aria-label="Main"><ul class="nav" role="list">' +
      C.nav.map(function (n) { return '<li><a href="' + esc(href(n.href)) + '"' + (page === "changelog" && n.href === "changelog.html" ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a></li>"; }).join("") +
      "</ul></nav>" +
      '<div class="bar__end">' +
      '<button class="iconbtn" type="button" data-theme-toggle aria-label="Dark theme" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor"/></svg></button>' +
      '<a class="bar__signin" href="' + esc(C.signIn.href) + '">' + esc(C.signIn.label) + "</a>" +
      '<a class="btn btn--solid btn--sm" href="' + esc(href(C.cta.href)) + '">' + esc(C.cta.label) + "</a>" +
      "</div></div>";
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
    $("#footer").innerHTML = '<div class="wrap foot">' +
      '<a class="brand" href="index.html"><span class="brand__dot" aria-hidden="true"></span>' + esc(C.site.name) + "</a>" +
      '<ul class="foot__links" role="list">' + C.footer.links.map(function (l) { return '<li><a href="' + esc(href(l[0] === "Changelog" ? l[1] : l[1])) + '">' + esc(l[0]) + "</a></li>"; }).join("") + "</ul>" +
      '<p class="foot__legal">' + esc(C.footer.legal) + "</p></div>";
  }

  /* Home ------------------------------------------------------------------------------------ */
  function demo() {
    var d = C.demo;
    var notes = d.notes.map(function (n, i) {
      return '<li class="note" data-note="' + i + '"><span class="note__from"><span>' + esc(n.from) + "</span><time>" + esc(n.time) + "</time></span>" + esc(n.text) + "</li>";
    }).join("");
    var list = d.list.map(function (e) {
      return '<li class="row"><span class="row__date">' + esc(e.date) + '</span><span class="' + tagClass(e.tag) + '">' + esc(e.tag) + '</span><span class="row__title">' + esc(e.title) + "</span></li>";
    }).join("");
    var e = d.entry;
    return '<figure class="demo" aria-label="Product preview: four notes from chat, tickets, docs and calls merge into one changelog entry">' +
      '<div class="demo__bar" aria-hidden="true"><span></span><span></span><span></span><p>quill.example / changelog</p></div>' +
      '<div class="demo__body">' +
      '<div class="demo__inbox"><p class="demo__label">Incoming notes</p><ul class="notes" role="list">' + notes + "</ul></div>" +
      '<div class="demo__log"><p class="demo__label">Changelog</p>' +
      '<article class="entry"><div class="entry__meta"><span class="row__date">' + esc(e.date) + '</span><span class="' + tagClass(e.tag) + '">' + esc(e.tag) + '</span><span class="entry__src">' + esc(e.sources) + "</span></div>" +
      '<h3 class="entry__title">' + esc(e.title) + '</h3><p class="entry__text">' + esc(e.text) + "</p></article>" +
      '<ul class="rows" role="list">' + list + "</ul></div>" +
      "</div></figure>";
  }

  function hero() {
    var h = C.hero;
    return '<section class="hero wrap" aria-labelledby="hero-h">' +
      '<h1 id="hero-h" class="hero__title" data-split="words">' + esc(h.title) + "</h1>" +
      '<div class="hero__side"><p class="hero__intro">' + esc(h.intro) + "</p>" +
      '<div class="actions"><a class="btn btn--solid" href="' + esc(h.primary.href) + '">' + esc(h.primary.label) + "</a>" +
      '<a class="btn btn--ghost" href="' + esc(h.secondary.href) + '">' + esc(h.secondary.label) + "</a></div>" +
      '<p class="hero__note">' + esc(h.note) + "</p></div>" +
      '<div class="hero__demo" id="product">' + demo() + "</div></section>";
  }

  function steps() {
    var s = C.steps;
    return '<section class="sec wrap" aria-labelledby="steps-h"><h2 id="steps-h" class="sec__title" data-reveal>' + esc(s.title) + "</h2>" +
      '<ol class="steps" role="list" data-reveal-group>' + s.items.map(function (i) {
        return '<li data-reveal><p class="steps__n">' + esc(i.n) + '</p><h3>' + esc(i.title) + "</h3><p>" + esc(i.text) + "</p></li>";
      }).join("") + "</ol></section>";
  }

  function feature() {
    var f = C.feature, p = f.panel;
    return '<section class="sec wrap feature" aria-labelledby="feat-h">' +
      '<div class="feature__copy"><p class="label">' + esc(f.label) + '</p><h2 id="feat-h" class="sec__title" data-reveal>' + esc(f.title) + "</h2>" +
      '<p class="feature__text" data-reveal>' + esc(f.text) + "</p>" +
      '<dl class="points">' + f.points.map(function (x) { return '<div data-reveal><dt>' + esc(x.title) + "</dt><dd>" + esc(x.text) + "</dd></div>"; }).join("") + "</dl></div>" +
      '<figure class="panel" data-reveal aria-label="Product preview: a draft entry with three reviewers">' +
      '<div class="panel__head"><span class="panel__draft">' + esc(p.draft) + '</span><span class="tag tag--new">' + esc(p.status) + "</span></div>" +
      '<h3 class="panel__title">' + esc(p.title) + '</h3><p class="panel__body">' + esc(p.body) + "</p>" +
      '<p class="demo__label">Reviewers</p><ul class="reviewers" role="list">' + p.reviewers.map(function (r) {
        return '<li><span class="rv__name">' + esc(r.name) + '</span><span class="rv__role">' + esc(r.role) + '</span><span class="rv__state' + (r.state === "Waiting" ? " is-wait" : "") + '">' + esc(r.state) + "</span></li>";
      }).join("") + "</ul></figure></section>";
  }

  function quote() {
    var q = C.quote;
    return '<section class="band" aria-label="What a customer says"><div class="wrap quote">' +
      '<figure data-reveal><blockquote><p>' + esc(q.text) + "</p></blockquote>" +
      "<figcaption><strong>" + esc(q.who) + "</strong> " + esc(q.org) + "</figcaption></figure></div></section>";
  }

  function pricing() {
    var P = C.pricing;
    var head = '<div class="ptable__corner"></div>' + P.plans.map(function (p, i) {
      return '<div class="pcol' + (p.featured ? " is-featured" : "") + '" style="--c:' + (i + 2) + '"><h3 class="plan__name">' + esc(p.name) + '</h3><p class="plan__text">' + esc(p.text) + "</p>" +
        '<p class="plan__price"><span class="plan__cur">$</span><span class="plan__amt" data-monthly="' + p.monthly + '" data-yearly="' + p.yearly + '">' + p.monthly + "</span></p>" +
        '<a class="btn ' + (p.featured ? "btn--solid" : "btn--ghost") + ' btn--sm" href="' + esc(p.href) + '">' + esc(p.cta) + "</a></div>";
    }).join("");
    var rows = P.rows.map(function (r) {
      return '<div class="prow" role="row"><div class="prow__label" role="rowheader">' + esc(r.label) + "</div>" + r.values.map(function (v, i) {
        return '<div class="prow__v' + (P.plans[i].featured ? " is-featured" : "") + (v === "No" ? " is-no" : "") + '" role="cell">' + esc(v) + "</div>";
      }).join("") + "</div>";
    }).join("");
    return '<section class="sec wrap" id="pricing" aria-labelledby="price-h">' +
      '<div class="pricing__head"><div><h2 id="price-h" class="sec__title" data-reveal>' + esc(P.title) + '</h2><p class="muted" data-reveal>' + esc(P.intro) + "</p></div>" +
      '<div class="billing" role="radiogroup" aria-label="Billing period">' +
      '<button type="button" role="radio" aria-checked="true" data-bill="monthly">' + esc(P.monthlyLabel) + "</button>" +
      '<button type="button" role="radio" aria-checked="false" data-bill="yearly">' + esc(P.yearlyLabel) + ' <span class="billing__note">' + esc(P.yearlyNote) + "</span></button>" +
      '<span class="billing__thumb" aria-hidden="true"></span></div></div>' +
      '<div class="ptable" data-reveal><div class="ptable__head">' + head + '</div><div class="ptable__rows" role="table" aria-label="What each plan includes">' + rows + "</div></div></section>";
  }

  function faq() {
    var F = C.faq;
    return '<section class="sec wrap faq" aria-labelledby="faq-h"><h2 id="faq-h" class="sec__title" data-reveal>' + esc(F.title) + "</h2>" +
      '<div class="faq__list">' + F.items.map(function (i, n) {
        return '<details class="qa"' + (n === 0 ? " open" : "") + '><summary>' + esc(i.q) + '<span class="qa__mark" aria-hidden="true"></span></summary><div class="qa__a"><p>' + esc(i.a) + "</p></div></details>";
      }).join("") + "</div></section>";
  }

  function start() {
    var S = C.start;
    return '<section class="sec wrap start" id="start" aria-labelledby="start-h"><div class="start__box" data-reveal>' +
      '<h2 id="start-h" class="sec__title">' + esc(S.title) + '</h2><p class="muted">' + esc(S.text) + "</p>" +
      '<form class="signup" novalidate><label class="sr-only" for="email">' + esc(S.placeholder) + "</label>" +
      '<input id="email" name="email" type="email" autocomplete="email" placeholder="' + esc(S.placeholder) + '" required aria-describedby="signup-msg">' +
      '<button class="btn btn--solid" type="submit">' + esc(S.button) + "</button></form>" +
      '<p id="signup-msg" class="signup__msg" role="status" aria-live="polite"></p></div></section>';
  }

  function wireHome() {
    var buttons = document.querySelectorAll("[data-bill]");
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var mode = b.getAttribute("data-bill");
        buttons.forEach(function (x) { x.setAttribute("aria-checked", String(x === b)); });
        document.querySelector(".billing").setAttribute("data-mode", mode);
        document.querySelectorAll(".plan__amt").forEach(function (a) { a.textContent = a.getAttribute("data-" + mode); });
        document.dispatchEvent(new CustomEvent("quill:billing", { detail: mode }));
      });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { var o = b === buttons[0] ? buttons[1] : buttons[0]; o.focus(); o.click(); e.preventDefault(); }
      });
    });
    var form = $(".signup"), msg = $("#signup-msg"), input = $("#email");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      input.setAttribute("aria-invalid", String(!ok));
      msg.className = "signup__msg " + (ok ? "is-ok" : "is-err");
      msg.textContent = ok ? C.start.success : C.start.error;
      if (ok) form.reset();
    });
  }

  /* Changelog page --------------------------------------------------------------------------- */
  function changelog() {
    var L = C.changelog, months = [], byMonth = {};
    L.entries.forEach(function (e) { if (!byMonth[e.month]) { byMonth[e.month] = []; months.push(e.month); } byMonth[e.month].push(e); });
    var body = months.map(function (m) {
      return '<section class="month"><h2 class="month__h">' + esc(m) + "</h2><ol class=\"log\" role=\"list\">" + byMonth[m].map(function (e) {
        return '<li class="log__item" data-tag="' + esc(e.tag) + '"><time class="row__date" datetime="' + esc(e.date) + '">' + esc(e.date.slice(8) + " " + m.split(" ")[0].slice(0, 3)) + "</time>" +
          '<div><span class="' + tagClass(e.tag) + '">' + esc(e.tag) + '</span><h3 class="log__title">' + esc(e.title) + '</h3><p class="muted">' + esc(e.text) + "</p></div></li>";
      }).join("") + "</ol></section>";
    }).join("");
    return '<section class="wrap page" aria-labelledby="cl-h"><div class="page__head"><h1 id="cl-h" class="page__title" data-split="words">' + esc(L.title) + '</h1><p class="muted">' + esc(L.intro) + "</p></div>" +
      '<div class="filters" role="group" aria-label="Show entries">' + L.filters.map(function (f, i) {
        return '<button type="button" class="filter" aria-pressed="' + (i === 0) + '" data-f="' + esc(f) + '">' + esc(f) + "</button>";
      }).join("") + "</div>" +
      '<div class="logwrap">' + body + '<p class="log__empty" hidden>' + esc(L.empty) + "</p></div></section>";
  }

  function wireChangelog() {
    var btns = document.querySelectorAll(".filter");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-f"), n = 0;
        btns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        document.querySelectorAll(".log__item").forEach(function (li) { var s = f === "All" || li.getAttribute("data-tag") === f; li.hidden = !s; if (s) n++; });
        document.querySelectorAll(".month").forEach(function (m) { m.hidden = !m.querySelector(".log__item:not([hidden])"); });
        $(".log__empty").hidden = n > 0;
        document.dispatchEvent(new CustomEvent("quill:filtered"));
      });
    });
  }

  function notFound() {
    var N = C.notFound;
    return '<section class="wrap nf" aria-labelledby="nf-h"><p class="nf__code">404</p><h1 id="nf-h" class="page__title">' + esc(N.title) + '</h1><p class="muted nf__text">' + esc(N.text) + '</p><div class="actions">' +
      N.links.map(function (l, i) { return '<a class="btn ' + (i ? "btn--ghost" : "btn--solid") + '" href="' + esc(l[1]) + '">' + esc(l[0]) + "</a>"; }).join("") + "</div></section>";
  }

  header();
  footer();
  var main = $("#main");
  if (home) { main.innerHTML = hero() + steps() + feature() + quote() + pricing() + faq() + start(); wireHome(); }
  else if (page === "changelog") { main.innerHTML = changelog(); wireChangelog(); }
  else main.innerHTML = notFound();
  main.removeAttribute("aria-busy");
})();
