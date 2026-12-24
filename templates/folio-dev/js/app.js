/*
  app.js: renders every page from content.js, routes between them, and runs the command
  palette, filters, theme switch and copy buttons.

  Routes (hash based, so any static host works with no rewrite rules, and so does file://)
    #/                       home
    #/contact                home, scrolled to the contact section
    #/projects               projects index      (#/projects?tag=open-source filters it)
    #/projects/<slug>        one project
    #/writing                writing index
    #/writing/<slug>         one post
    #/uses                   uses
    anything else            the 404 view

  A classic script (no import or export): it runs from disk too. The 3D field and the scroll
  motion are progressive extras in js/enhance.js (an ES module), which listens for the
  "folio:render" event this file dispatches after every page change.
  Original work for the Cardzo folio-dev template. MIT licence.
*/
(function () {
  "use strict";

  var C = window.FOLIO;
  var H = window.FolioHighlight;
  var doc = document;
  var root = doc.documentElement;
  var main = doc.getElementById("main");
  var header = doc.getElementById("site-header");
  var footer = doc.getElementById("site-footer");
  var reducedMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var darkMQ = window.matchMedia("(prefers-color-scheme: dark)");
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");

  /* ---------------------------------------------------------------------------------------
     Content failed to load: say so plainly instead of showing an empty page.
  --------------------------------------------------------------------------------------- */
  if (!C || !H) {
    if (main) {
      main.innerHTML =
        '<section class="container state state--error" role="alert">' +
        "<h1>The site content did not load.</h1>" +
        "<p>The file <code>content.js</code> is missing or has a typing mistake in it. Open the browser console to see the line, fix it, then refresh.</p>" +
        "</section>";
    }
    return;
  }

  /* ---------------------------------------------------------------------------------------
     Small helpers
  --------------------------------------------------------------------------------------- */
  var esc = H.escapeHtml;

  function safeHref(href) {
    var h = String(href || "").trim();
    if (!h) return "";
    if (/^(https?:|mailto:|tel:|#|\/|\.\/|assets\/)/i.test(h)) return h;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(h)) return h; // a relative path
    return ""; // javascript: and friends are dropped
  }
  function isExternal(href) { return /^https?:/i.test(href); }

  /* Inline text: `code` and [label](href). Everything else is escaped. */
  function inline(text) {
    var s = String(text == null ? "" : text);
    var out = "";
    var re = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;
    var last = 0, m;
    while ((m = re.exec(s))) {
      out += esc(s.slice(last, m.index));
      if (m[1] !== undefined) out += "<code>" + esc(m[1]) + "</code>";
      else {
        var href = safeHref(m[3]);
        out += href ? link(href, esc(m[2])) : esc(m[2]);
      }
      last = m.index + m[0].length;
    }
    return out + esc(s.slice(last));
  }

  function link(href, html, cls) {
    var ext = isExternal(href);
    return '<a href="' + esc(href) + '"' + (cls ? ' class="' + cls + '"' : "") +
      (ext ? ' rel="noopener"' : "") + ">" + html + (ext ? '<span class="sr-only"> (opens another site)</span>' : "") + "</a>";
  }

  function slugify(s) { return String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  var dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  function parseDate(iso) {
    var p = String(iso).split("-").map(Number);
    return new Date(Date.UTC(p[0], (p[1] || 1) - 1, p[2] || 1));
  }
  function fmtDate(iso) { return dateFmt.format(parseDate(iso)); }

  function byDateDesc(a, b) { return parseDate(b.date) - parseDate(a.date); }
  var posts = (C.posts || []).slice().sort(byDateDesc);
  var projects = C.projects || [];

  function findProject(slug) { for (var i = 0; i < projects.length; i++) if (projects[i].slug === slug) return projects[i]; return null; }
  function findPost(slug) { for (var i = 0; i < posts.length; i++) if (posts[i].slug === slug) return posts[i]; return null; }

  function allTags() {
    var seen = {}, list = [];
    projects.forEach(function (p) {
      (p.tags || []).forEach(function (t) {
        var k = slugify(t);
        if (!seen[k]) { seen[k] = { slug: k, label: t, count: 0 }; list.push(seen[k]); }
        seen[k].count++;
      });
    });
    return list;
  }

  /* Icons: one stroke, one weight, drawn for this template. */
  var I = {
    search: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.75" cy="8.75" r="5.25"/><path d="m12.6 12.6 4 4"/></svg>',
    copy: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="7" y="7" width="9" height="9" rx="1.5"/><path d="M13 4.5H5.5a1 1 0 0 0-1 1V13"/></svg>',
    check: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="m4.5 10.5 3.5 3.5 7.5-8"/></svg>',
    sun: '<svg class="icon icon-sun" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="3.5"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4"/></svg>',
    moon: '<svg class="icon icon-moon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M16.5 12.2A6.75 6.75 0 0 1 7.8 3.5a6.75 6.75 0 1 0 8.7 8.7z"/></svg>',
    page: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5.5 3h6l3 3v11h-9zM11.5 3v3h3"/></svg>',
    tag: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3.5 3.5h6.2l7 7-6.2 6.2-7-7z"/><circle cx="7.2" cy="7.2" r="1"/></svg>',
    bolt: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11 2.5 4.5 11H10l-1 6.5L15.5 9H10z"/></svg>'
  };

  /* ---------------------------------------------------------------------------------------
     Theme: light, dark, or the system setting until the visitor chooses
  --------------------------------------------------------------------------------------- */
  var THEME_KEY = "theme";
  function resolvedTheme() {
    var t = root.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return darkMQ.matches ? "dark" : "light";
  }
  function applyTheme(next) {
    root.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* storage blocked: applies for this visit */ }
    syncThemeButton();
  }
  function setTheme(next, origin) {
    var canVT = typeof doc.startViewTransition === "function" && !reducedMQ.matches;
    if (!canVT) { applyTheme(next); return; }
    var x = origin ? origin.x : innerWidth - 40, y = origin ? origin.y : 40;
    var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.setAttribute("data-vt", "theme");
    var vt = doc.startViewTransition(function () { applyTheme(next); });
    vt.ready.then(function () {
      root.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"] },
        { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(function () {});
    vt.finished.finally(function () { root.removeAttribute("data-vt"); });
  }
  function toggleTheme(origin) { setTheme(resolvedTheme() === "dark" ? "light" : "dark", origin); }
  function syncThemeButton() {
    var b = doc.querySelector("[data-theme-toggle]");
    if (!b) return;
    var dark = resolvedTheme() === "dark";
    b.setAttribute("aria-pressed", dark ? "true" : "false");
    b.setAttribute("aria-label", "Dark theme");
  }
  darkMQ.addEventListener("change", syncThemeButton);

  /* ---------------------------------------------------------------------------------------
     Header and footer: rendered once
  --------------------------------------------------------------------------------------- */
  function renderHeader() {
    var p = C.person;
    var nav = (C.nav || []).map(function (n) {
      return '<li><a href="' + esc(safeHref(n.href)) + '" data-nav="' + esc(slugify(n.label)) + '">' + esc(n.label) + "</a></li>";
    }).join("");
    header.innerHTML =
      '<div class="container site-header__bar">' +
        '<a class="wordmark" href="#/" aria-label="' + esc(p.name) + ', home">' +
          '<span class="wordmark__mark" aria-hidden="true">' + esc(p.initials) + "</span>" +
          '<span class="wordmark__name">' + esc(p.name) + "</span>" +
        "</a>" +
        '<nav class="site-nav" aria-label="Main"><ul role="list">' + nav + "</ul></nav>" +
        '<div class="site-header__tools">' +
          '<button class="search-btn" type="button" data-palette-open aria-haspopup="dialog" aria-keyshortcuts="' + (isMac ? "Meta+K" : "Control+K") + '">' +
            I.search + '<span class="search-btn__label">Search</span><span class="search-btn__menu">Menu</span>' +
            '<kbd class="search-btn__kbd">' + (isMac ? "&#8984; K" : "Ctrl K") + "</kbd>" +
          "</button>" +
          '<button class="icon-btn" type="button" data-theme-toggle aria-pressed="false" aria-label="Dark theme">' + I.sun + I.moon + "</button>" +
        "</div>" +
      "</div>";
    syncThemeButton();
  }

  function renderFooter() {
    var p = C.person, year = new Date().getFullYear();
    var links = (C.nav || []).map(function (n) { return "<li>" + link(safeHref(n.href), esc(n.label)) + "</li>"; }).join("");
    var socials = (p.socials || []).filter(function (s) { return safeHref(s.href); })
      .map(function (s) { return "<li>" + link(safeHref(s.href), esc(s.label)) + "</li>"; }).join("");
    footer.innerHTML =
      '<div class="container">' +
        '<p class="footer__name" aria-hidden="true"><span data-fit>' + esc(p.name) + "</span></p>" +
        '<div class="footer__grid">' +
          '<p class="footer__line">&copy; ' + year + " " + esc(p.name) + ". " + esc((C.footer && C.footer.note) || "") + "</p>" +
          '<ul class="footer__links" role="list" aria-label="Pages">' + links + "</ul>" +
          '<ul class="footer__links" role="list" aria-label="Elsewhere">' + socials + "</ul>" +
        "</div>" +
        (C.site.sampleNote ? '<p class="footer__sample">' + esc(C.site.sampleNote) + "</p>" : "") +
      "</div>";
    fitAll();
  }

  /* Make the footer name fill the width, whatever its length. */
  function fitAll() {
    var els = doc.querySelectorAll("[data-fit]");
    for (var i = 0; i < els.length; i++) fit(els[i]);
  }
  function fit(el) {
    var box = el.parentElement;
    if (!box) return;
    el.style.fontSize = "100px";
    var w = el.getBoundingClientRect().width;
    var avail = box.clientWidth;
    if (!w || !avail) return;
    var size = Math.min(100 * avail / w * 0.99, 320);
    el.style.fontSize = size.toFixed(2) + "px";
  }
  if ("ResizeObserver" in window) new ResizeObserver(function () { fitAll(); }).observe(footer);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fitAll);

  /* ---------------------------------------------------------------------------------------
     Shared pieces
  --------------------------------------------------------------------------------------- */
  function tagList(tags) {
    return '<ul class="tags" role="list">' + (tags || []).map(function (t) { return '<li class="tag">' + esc(t) + "</li>"; }).join("") + "</ul>";
  }
  function cover(p, sizes, eager) {
    var c = p.cover || {};
    return '<img src="' + esc(c.src || "") + '" alt="' + esc(c.alt || "") + '" width="1600" height="1000"' +
      (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" data-cover="' + esc(p.slug) + '"' +
      (sizes ? ' sizes="' + sizes + '"' : "") + ">";
  }
  function arrowLink(href, label) { return '<a class="arrow-link" href="' + esc(href) + '"><span>' + esc(label) + "</span></a>"; }
  function cvButton(cls) {
    var cv = C.person.cv;
    if (!cv || !safeHref(cv.href)) return "";
    return '<a class="button ' + (cls || "button--quiet") + '" href="' + esc(safeHref(cv.href)) + '" download="' + esc(cv.file || "") + '">' +
      "<span>" + esc(cv.label) + "</span>" + (cv.size ? '<span class="sr-only">, ' + esc(cv.size) + "</span>" : "") + "</a>";
  }

  /* ---------------------------------------------------------------------------------------
     Home
  --------------------------------------------------------------------------------------- */
  function viewHome() {
    var p = C.person, h = C.hero, home = C.home;
    var palette = root.getAttribute("data-palette") || "harbour";

    var proof = (C.proof || []).map(function (x) {
      return '<li class="proof__item"><span class="proof__value"><span data-count>' + esc(x.value) + "</span></span>" +
        '<span class="proof__label">' + esc(x.label) + "</span></li>";
    }).join("");

    var hero =
      '<section class="hero" data-palette="' + esc(palette) + '" data-theme="dark" aria-labelledby="hero-title">' +
        '<div class="container hero__top">' +
          '<h1 class="display hero__title" id="hero-title" tabindex="-1"' + (root.classList.contains("js") ? ' data-split="lines"' : "") + ">" + esc(h.headline) + "</h1>" +
          '<div class="hero__aside">' +
            '<p class="hero__who"><span class="hero__name">' + esc(p.name) + "</span>" + esc(p.role) + ", " + esc(p.location) + "</p>" +
            '<p class="hero__lead">' + esc(h.lead) + "</p>" +
            '<div class="actions">' +
              '<a class="button" href="' + esc(safeHref(h.primary.href)) + '" data-magnetic>' + esc(h.primary.label) + "</a>" +
              cvButton("button--ghost") +
            "</div>" +
          "</div>" +
        "</div>" +
        '<figure class="scene hero__scene" data-hero-scene aria-hidden="true">' +
          '<picture class="scene__fallback">' +
            '<source media="(max-width: 47.99em)" srcset="assets/scenes/wave-mark-4x3.svg" width="1200" height="900">' +
            '<img src="assets/scenes/wave-mark-3x1.svg" alt="" width="1800" height="600" decoding="async" fetchpriority="high">' +
          "</picture>" +
        "</figure>" +
        '<div class="container hero__proof"><h2 class="sr-only">In numbers</h2><ul class="proof" role="list" data-reveal-group>' + proof + "</ul></div>" +
      "</section>";

    // Selected work: one feature, then a staggered pair.
    var feat = (home.featured || []).map(findProject).filter(Boolean);
    var first = feat[0], rest = feat.slice(1, 3);
    var work = "";
    if (first) {
      work =
        '<section class="section work" aria-labelledby="work-title">' +
          '<div class="container">' +
            '<div class="section-head"><h2 id="work-title" data-reveal>' + esc(home.workHeading) + "</h2>" +
              arrowLink("#/projects", home.workLink + " (" + projects.length + ")") + "</div>" +
            '<article class="work-feature" data-reveal>' +
              '<figure class="cover cover--wide">' + cover(first, "(min-width: 64em) 84rem, 100vw") + "</figure>" +
              '<div class="work-feature__body">' +
                "<div>" +
                  '<h3 class="work-title"><a class="stretched" href="#/projects/' + esc(first.slug) + '" data-cover-link="' + esc(first.slug) + '">' + esc(first.title) + "</a></h3>" +
                  '<p class="work-summary">' + esc(first.summary) + "</p>" +
                  tagList(first.tags) +
                "</div>" +
                '<dl class="mini-results">' + (first.results || []).slice(0, 2).map(function (r) {
                  return '<div><dt>' + esc(r.label) + "</dt><dd>" + esc(r.value) + "</dd></div>";
                }).join("") + "</dl>" +
              "</div>" +
            "</article>" +
            '<div class="work-pair">' + rest.map(function (pr, i) {
              return '<article class="work-card work-card--' + (i === 0 ? "a" : "b") + '" data-reveal>' +
                '<figure class="cover">' + cover(pr, "(min-width: 64em) 50vw, 100vw") + "</figure>" +
                '<h3 class="work-title"><a class="stretched" href="#/projects/' + esc(pr.slug) + '" data-cover-link="' + esc(pr.slug) + '">' + esc(pr.title) + "</a></h3>" +
                '<p class="work-summary">' + esc(pr.summary) + "</p>" + tagList(pr.tags) +
              "</article>";
            }).join("") + "</div>" +
          "</div>" +
        "</section>";
    }

    var stack = (home.stack || []).map(function (g) {
      return '<div class="stack__group"><h4>' + esc(g.group) + '</h4><ul role="list">' +
        g.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    var portrait = p.portrait || {};
    var about =
      '<section class="section surface about" aria-labelledby="about-title">' +
        '<div class="container about__grid">' +
          '<figure class="portrait" data-reveal="mask"><img src="' + esc(portrait.src || "") + '" alt="' + esc(portrait.alt || "") + '" width="' + (portrait.width || 960) + '" height="' + (portrait.height || 1200) + '" loading="lazy" decoding="async"></figure>' +
          '<div class="about__text">' +
            '<h2 id="about-title" data-reveal>' + esc(home.aboutHeading) + "</h2>" +
            '<div class="about__copy" data-reveal>' + (home.about || []).map(function (t, i) { return "<p" + (i === 0 ? ' class="lead"' : "") + ">" + inline(t) + "</p>"; }).join("") + "</div>" +
            '<div class="stack"><h3 data-reveal>' + esc(home.stackHeading) + '</h3><div class="stack__groups" data-reveal-group>' +
              stack.replace(/class="stack__group"/g, 'class="stack__group" data-reveal') + "</div></div>" +
          "</div>" +
        "</div>" +
      "</section>";

    var roles = (C.experience || []).map(function (r) {
      return '<li class="role' + (r.current ? " role--current" : "") + '" data-reveal>' +
        '<p class="role__period">' + esc(r.period) + "</p>" +
        '<h3 class="role__title">' + esc(r.role) + "</h3>" +
        '<p class="role__company">' + esc(r.company) + (r.place ? ", " + esc(r.place) : "") + "</p>" +
        '<p class="role__summary">' + inline(r.summary) + "</p>" +
        (r.highlights && r.highlights.length ? '<ul class="role__highlights">' + r.highlights.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ul>" : "") +
      "</li>";
    }).join("");
    var experience =
      '<section class="section experience" aria-labelledby="exp-title">' +
        '<div class="container split">' +
          '<div class="split__side"><div class="sticky">' +
            '<h2 id="exp-title" data-reveal>' + esc(home.experienceHeading) + "</h2>" +
            '<p class="muted-lead" data-reveal>' + esc(home.experienceIntro) + "</p>" +
            '<div class="actions" data-reveal>' + cvButton("button--quiet") + "</div>" +
          "</div></div>" +
          '<ol class="timeline" role="list">' + roles + "</ol>" +
        "</div>" +
      "</section>";

    var writing =
      '<section class="section writing" aria-labelledby="writing-title">' +
        '<div class="container">' +
          '<div class="section-head"><h2 id="writing-title" data-reveal>' + esc(home.writingHeading) + "</h2>" + arrowLink("#/writing", home.writingLink) + "</div>" +
          postList(posts.slice(0, 3), true) +
        "</div>" +
      "</section>";

    var t = C.testimonials || [];
    var quotes = t.length ?
      '<section class="section field quotes" aria-labelledby="quotes-title">' +
        '<div class="container">' +
          '<h2 id="quotes-title" data-reveal>' + esc(home.testimonialsHeading) + "</h2>" +
          '<figure class="quote quote--lead" data-reveal><blockquote><p>' + esc(t[0].quote) + "</p></blockquote>" +
            "<figcaption><strong>" + esc(t[0].name) + "</strong>" + esc(t[0].role) + "</figcaption></figure>" +
          '<div class="quotes__rest" data-reveal-group>' + t.slice(1).map(function (q) {
            return '<figure class="quote" data-reveal><blockquote><p>' + esc(q.quote) + "</p></blockquote><figcaption><strong>" + esc(q.name) + "</strong>" + esc(q.role) + "</figcaption></figure>";
          }).join("") + "</div>" +
        "</div>" +
      "</section>" : "";

    var socials = (p.socials || []).filter(function (s) { return safeHref(s.href); })
      .map(function (s) { return "<li>" + link(safeHref(s.href), esc(s.label)) + "</li>"; }).join("");
    var contact =
      '<section class="section contact" id="contact" aria-labelledby="contact-title">' +
        '<div class="container contact__grid">' +
          '<div class="contact__intro">' +
            '<h2 id="contact-title" data-reveal>' + esc(home.contactHeading) + "</h2>" +
            '<p class="lead" data-reveal>' + esc(home.contactText) + "</p>" +
            '<p class="contact__availability" data-reveal>' + esc(p.availability) + "</p>" +
          "</div>" +
          '<div class="contact__main" data-reveal>' +
            '<a class="contact__email" href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a>" +
            '<div class="actions">' +
              '<button class="button" type="button" data-copy="' + esc(p.email) + '">' +
                '<span class="copy-icon">' + I.copy + I.check + '</span><span data-copy-label>' + esc(home.copyLabel) + "</span></button>" +
              cvButton("button--quiet") +
            "</div>" +
            '<p class="sr-only" role="status" data-copy-status></p>' +
            (socials ? '<ul class="socials" role="list" aria-label="Elsewhere">' + socials + "</ul>" : "") +
          "</div>" +
        "</div>" +
      "</section>";

    return { title: C.site.title, html: hero + work + about + experience + writing + quotes + contact, onField: true };
  }

  function postList(list, compact) {
    return '<ol class="post-list' + (compact ? " post-list--home" : "") + '" role="list" data-reveal-group>' + list.map(function (p) {
      return '<li data-reveal><a class="post-row" href="#/writing/' + esc(p.slug) + '">' +
        '<time class="post-row__date" datetime="' + esc(p.date) + '">' + esc(fmtDate(p.date)) + "</time>" +
        '<span class="post-row__main"><span class="post-row__title">' + esc(p.title) + "</span>" +
        '<span class="post-row__summary">' + esc(p.summary) + "</span></span>" +
        '<span class="post-row__meta">' + esc(p.readTime || "") + "</span>" +
      "</a></li>";
    }).join("") + "</ol>";
  }

  /* ---------------------------------------------------------------------------------------
     Projects index, with tag filters
  --------------------------------------------------------------------------------------- */
  function viewProjects(query) {
    var pp = C.projectsPage, tags = allTags();
    var active = query.tag || "";
    var chips = '<button class="chip" type="button" data-filter="" aria-pressed="' + (!active) + '">' + esc(pp.allLabel) +
      ' <span class="chip__count">' + projects.length + "</span></button>" +
      tags.map(function (t) {
        return '<button class="chip" type="button" data-filter="' + esc(t.slug) + '" aria-pressed="' + (active === t.slug) + '">' + esc(t.label) +
          ' <span class="chip__count">' + t.count + "</span></button>";
      }).join("");
    var cards = projects.map(function (p) {
      return '<li class="project-card" data-tags="' + esc((p.tags || []).map(slugify).join(" ")) + '">' +
        '<figure class="cover">' + cover(p, "(min-width: 48em) 50vw, 100vw") + "</figure>" +
        '<div class="project-card__head"><h2 class="project-card__title"><a class="stretched" href="#/projects/' + esc(p.slug) + '" data-cover-link="' + esc(p.slug) + '">' + esc(p.title) + "</a></h2>" +
        '<span class="project-card__year">' + esc(p.year) + "</span></div>" +
        '<p class="project-card__summary">' + esc(p.summary) + "</p>" + tagList(p.tags) +
      "</li>";
    }).join("");
    var html =
      '<section class="page-head container">' +
        '<h1 class="page-title" tabindex="-1">' + esc(pp.heading) + "</h1>" +
        '<p class="lead">' + esc(pp.lead) + "</p>" +
      "</section>" +
      '<section class="container projects" aria-label="' + esc(pp.heading) + '">' +
        '<div class="filters" role="group" aria-labelledby="filter-label"><span class="filters__label" id="filter-label">' + esc(pp.filterLabel) + "</span>" +
          '<div class="filters__chips">' + chips + "</div></div>" +
        '<p class="result-count" role="status" data-result-count></p>' +
        '<ul class="project-grid" role="list" data-project-grid>' + cards + "</ul>" +
        '<div class="state state--empty" data-empty hidden>' +
          "<h2>" + esc(pp.emptyHeading) + "</h2><p>" + esc(pp.emptyText) + "</p>" +
          '<button class="button button--quiet" type="button" data-filter="">' + esc(pp.clearLabel) + "</button>" +
        "</div>" +
      "</section>";
    return { title: pp.heading + ", " + C.person.name, html: html, after: function (view) { applyFilter(view, active, false); } };
  }

  function applyFilter(view, tag, animate) {
    var grid = view.querySelector("[data-project-grid]");
    if (!grid) return;
    var known = !tag || allTags().some(function (t) { return t.slug === tag; });
    var run = function () {
      var shown = 0;
      Array.prototype.forEach.call(grid.children, function (li) {
        var match = !tag || (" " + li.getAttribute("data-tags") + " ").indexOf(" " + tag + " ") !== -1;
        li.hidden = !match;
        if (match) shown++;
      });
      var selected = known ? tag : "__none__";
      Array.prototype.forEach.call(view.querySelectorAll(".filters [data-filter]"), function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-filter") === selected ? "true" : "false");
      });
      var empty = view.querySelector("[data-empty]");
      empty.hidden = shown !== 0;
      grid.hidden = shown === 0;
      var label = "";
      if (tag && known) {
        var t = allTags().filter(function (x) { return x.slug === tag; })[0];
        label = "Showing " + plural(shown, "project", "projects") + " tagged " + t.label + ".";
      } else if (tag) {
        label = "No project is tagged " + tag.replace(/-/g, " ") + ".";
      } else {
        label = "Showing all " + plural(shown, "project", "projects") + ".";
      }
      view.querySelector("[data-result-count]").textContent = label;
    };
    if (animate) transition(run); else run();
    var hash = "#/projects" + (tag ? "?tag=" + encodeURIComponent(tag) : "");
    if (location.hash !== hash) history.replaceState(null, "", hash);
  }

  /* ---------------------------------------------------------------------------------------
     Project detail, with the architecture diagram drawn in SVG
  --------------------------------------------------------------------------------------- */
  function viewProject(slug) {
    var p = findProject(slug);
    if (!p) return viewNotFound();
    var i = projects.indexOf(p), next = projects[(i + 1) % projects.length];
    var facts = '<div><dt>Year</dt><dd>' + esc(p.year) + "</dd></div>" + (p.facts || []).map(function (f) {
      return "<div><dt>" + esc(f.label) + "</dt><dd>" + esc(f.value) + "</dd></div>";
    }).join("");
    var stack = (p.stack || []).map(function (s) { return "<div><dt>" + esc(s.name) + "</dt><dd>" + inline(s.why) + "</dd></div>"; }).join("");
    var results = (p.results || []).map(function (r) {
      return '<li><span class="result__value"><span data-count>' + esc(r.value) + '</span></span><span class="result__label">' + esc(r.label) + "</span></li>";
    }).join("");
    var links = (p.links || []).filter(function (l) { return safeHref(l.href); }).map(function (l) {
      return "<li>" + link(safeHref(l.href), '<span>' + esc(l.label) + '</span>', "link-row") + "</li>";
    }).join("");

    var html =
      '<article class="project">' +
        '<header class="container project__head">' +
          '<a class="back-link" href="#/projects">' + "All projects</a>" +
          '<h1 class="page-title" tabindex="-1">' + esc(p.title) + "</h1>" +
          '<p class="lead">' + esc(p.summary) + "</p>" +
          '<dl class="facts">' + facts + "</dl>" +
        "</header>" +
        '<figure class="container project__cover"><div class="cover cover--wide">' + cover(p, "(min-width: 64em) 84rem, 100vw", true).replace("<img ", '<img style="view-transition-name: project-cover" ') + "</div></figure>" +
        '<div class="container project__body">' +
          caseSection("problem", "The problem", (p.problem || []).map(function (t) { return "<p>" + inline(t) + "</p>"; }).join("")) +
          (stack ? caseSection("stack", "Stack", '<dl class="stack-list">' + stack + "</dl>") : "") +
          (p.architecture ? caseSection("architecture", "Architecture", diagram(p)) : "") +
          (results || p.resultsText ? caseSection("results", "Results", (results ? '<ul class="results" role="list" data-reveal-group>' + results + "</ul>" : "") + (p.resultsText ? "<p>" + inline(p.resultsText) + "</p>" : "")) : "") +
          (links ? caseSection("links", "Links", '<ul class="link-list" role="list">' + links + "</ul>") : "") +
        "</div>" +
        (next && next !== p ?
          '<nav class="container next" aria-label="Next project"><a class="next__link" href="#/projects/' + esc(next.slug) + '" data-cover-link="' + esc(next.slug) + '">' +
            '<span class="next__label">Next project</span><span class="next__title">' + esc(next.title) + "</span></a></nav>" : "") +
      "</article>";
    return { title: p.title + ", " + C.person.name, html: html };
  }

  function caseSection(id, title, body) {
    return '<section class="case" aria-labelledby="case-' + id + '"><h2 class="case__title" id="case-' + id + '" data-reveal>' + esc(title) + '</h2><div class="case__body" data-reveal>' + body + "</div></section>";
  }

  var diagramCount = 0;
  function diagram(p) {
    var a = p.architecture, nodes = a.nodes || [], edges = a.edges || [];
    var NW = 176, NH = 76, GX = 236, GY = 128, PAD = 28;
    var maxC = 0, maxR = 0, byId = {};
    nodes.forEach(function (n) { maxC = Math.max(maxC, n.col); maxR = Math.max(maxR, n.row); byId[n.id] = n; });
    var W = maxC * GX + NW + PAD * 2, Hh = maxR * GY + NH + PAD * 2;
    var id = "dg" + (++diagramCount);
    function box(n) { return { x: PAD + n.col * GX, y: PAD + n.row * GY }; }

    var paths = edges.map(function (e) {
      var s = byId[e.from], t = byId[e.to];
      if (!s || !t) return "";
      var A = box(s), B = box(t), d, lx, ly;
      if (t.col !== s.col) {
        var dir = t.col > s.col ? 1 : -1;
        var x1 = dir > 0 ? A.x + NW : A.x, y1 = A.y + NH / 2;
        var x2 = dir > 0 ? B.x : B.x + NW, y2 = B.y + NH / 2;
        var mx = Math.round((x1 + x2) / 2);
        d = y1 === y2 ? "M" + x1 + " " + y1 + "H" + (x2 - dir * 6) :
          "M" + x1 + " " + y1 + "H" + (mx - dir * 10) + "Q" + mx + " " + y1 + " " + mx + " " + (y1 + (y2 > y1 ? 10 : -10)) +
          "V" + (y2 + (y2 > y1 ? -10 : 10)) + "Q" + mx + " " + y2 + " " + (mx + dir * 10) + " " + y2 + "H" + (x2 - dir * 6);
        lx = y1 === y2 ? (x1 + x2) / 2 : mx; ly = y1 === y2 ? y1 - 12 : (y1 + y2) / 2;
      } else {
        var down = t.row > s.row;
        var cx = A.x + NW / 2;
        var sy = down ? A.y + NH : A.y, ty = down ? B.y - 6 : B.y + NH + 6;
        d = "M" + cx + " " + sy + "V" + ty;
        lx = cx + 10; ly = (sy + ty) / 2;
      }
      var label = e.label ? '<text class="dg-edge-label" x="' + lx + '" y="' + ly + '"' + (t.col !== s.col && A.y === B.y ? ' text-anchor="middle"' : (t.col === s.col ? "" : ' text-anchor="middle"')) + ">" + esc(e.label) + "</text>" : "";
      return '<path class="dg-edge" d="' + d + '" marker-end="url(#' + id + '-arrow)"/>' + label;
    }).join("");

    var boxes = nodes.map(function (n) {
      var b = box(n), kind = n.ours ? "ours" : (n.kind || "service");
      var rx = n.kind === "store" ? 26 : 6;
      return '<g class="dg-node dg-node--' + esc(kind) + (n.kind === "store" ? " dg-node--store" : "") + '">' +
        '<rect x="' + b.x + '" y="' + b.y + '" width="' + NW + '" height="' + NH + '" rx="' + rx + '"/>' +
        '<text class="dg-label" x="' + (b.x + NW / 2) + '" y="' + (b.y + (n.note ? NH / 2 - 4 : NH / 2 + 5)) + '" text-anchor="middle">' + esc(n.label) + "</text>" +
        (n.note ? '<text class="dg-note" x="' + (b.x + NW / 2) + '" y="' + (b.y + NH / 2 + 16) + '" text-anchor="middle">' + esc(n.note) + "</text>" : "") +
      "</g>";
    }).join("");

    var spoken = edges.map(function (e) {
      var s = byId[e.from], t = byId[e.to];
      if (!s || !t) return "";
      return "<li>" + esc(s.label) + (e.label ? " " + esc(e.label) + " to " : " to ") + esc(t.label) + "</li>";
    }).join("");

    return '<figure class="diagram">' +
      '<div class="diagram__scroll" tabindex="0" role="region" aria-label="Architecture diagram, scrolls sideways on small screens">' +
        '<svg class="diagram__svg" viewBox="0 0 ' + W + " " + Hh + '" width="' + W + '" height="' + Hh + '" role="img" aria-labelledby="' + id + '-t ' + id + '-d">' +
          '<title id="' + id + '-t">Architecture of ' + esc(p.title) + "</title>" +
          '<desc id="' + id + '-d">' + esc(a.caption || "") + "</desc>" +
          '<defs><marker id="' + id + '-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" class="dg-arrow"/></marker></defs>' +
          paths + boxes +
        "</svg>" +
      "</div>" +
      '<figcaption class="diagram__caption"><span>' + esc(a.caption || "") + "</span>" +
        '<span class="legend" aria-hidden="true"><span class="legend__item legend__item--ours">Built by me</span><span class="legend__item">Service or app</span><span class="legend__item legend__item--store">Data</span><span class="legend__item legend__item--external">Outside system</span></span>' +
      "</figcaption>" +
      '<details class="diagram__text"><summary>Read the diagram as a list</summary><ul>' + spoken + "</ul></details>" +
    "</figure>";
  }

  /* ---------------------------------------------------------------------------------------
     Writing
  --------------------------------------------------------------------------------------- */
  function viewWriting() {
    var wp = C.writingPage, years = {}, order = [];
    posts.forEach(function (p) {
      var y = String(parseDate(p.date).getUTCFullYear());
      if (!years[y]) { years[y] = []; order.push(y); }
      years[y].push(p);
    });
    var groups = order.map(function (y) {
      return '<section class="year-group" aria-labelledby="y-' + y + '"><h2 class="year-group__title" id="y-' + y + '">' + y + "</h2>" + postList(years[y]) + "</section>";
    }).join("");
    var html =
      '<section class="page-head container">' +
        '<h1 class="page-title" tabindex="-1">' + esc(wp.heading) + "</h1>" +
        '<p class="lead">' + esc(wp.lead) + "</p>" +
      "</section>" +
      '<div class="container writing-index">' + (groups || '<div class="state state--empty"><h2>No posts yet</h2><p>Posts you add to content.js appear here, newest first.</p></div>') + "</div>";
    return { title: wp.heading + ", " + C.person.name, html: html };
  }

  var codeCount = 0;
  function viewPost(slug) {
    var p = findPost(slug);
    if (!p) return viewNotFound();
    var i = posts.indexOf(p), newer = posts[i - 1], older = posts[i + 1];
    var body = (p.body || []).map(function (b) {
      if (b.h) return "<h2>" + esc(b.h) + "</h2>";
      if (b.p) return "<p>" + inline(b.p) + "</p>";
      if (b.list) return "<ul>" + b.list.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ul>";
      if (b.quote) return '<blockquote class="pull"><p>' + inline(b.quote) + "</p></blockquote>";
      if (b.code != null) {
        var cid = "code-" + (++codeCount);
        return '<figure class="code">' +
          '<figcaption class="code__bar"><span class="code__file" id="' + cid + '-name">' + esc(b.file || H.label(b.lang)) + "</span>" +
          '<span class="code__lang">' + esc(H.label(b.lang)) + "</span>" +
          '<button class="code__copy" type="button" data-copy-code="' + cid + '">' + I.copy + "<span>Copy</span></button></figcaption>" +
          '<pre class="code__pre" tabindex="0" aria-labelledby="' + cid + '-name"><code id="' + cid + '" class="language-' + esc(b.lang || "text") + '">' + H.highlight(b.code, b.lang) + "</code></pre>" +
        "</figure>";
      }
      return "";
    }).join("");
    var html =
      '<article class="post">' +
        '<div class="read-progress" aria-hidden="true"><span></span></div>' +
        '<header class="container container--text post__head">' +
          '<a class="back-link" href="#/writing">' + "All writing</a>" +
          '<h1 class="post__title" tabindex="-1">' + esc(p.title) + "</h1>" +
          '<p class="post__meta"><time datetime="' + esc(p.date) + '">' + esc(fmtDate(p.date)) + "</time>, " + esc(p.readTime || "") + "</p>" +
          '<p class="lead">' + esc(p.summary) + "</p>" +
        "</header>" +
        '<div class="container container--text prose">' + body + "</div>" +
        '<nav class="container container--text post__nav" aria-label="More writing">' +
          (older ? '<a class="post__nav-link" href="#/writing/' + esc(older.slug) + '"><span>Older</span>' + esc(older.title) + "</a>" : "<span></span>") +
          (newer ? '<a class="post__nav-link post__nav-link--next" href="#/writing/' + esc(newer.slug) + '"><span>Newer</span>' + esc(newer.title) + "</a>" : "") +
        "</nav>" +
      "</article>";
    return { title: p.title + ", " + C.person.name, html: html };
  }

  /* ---------------------------------------------------------------------------------------
     Uses
  --------------------------------------------------------------------------------------- */
  function viewUses() {
    var u = C.uses;
    var groups = (u.groups || []).map(function (g, gi) {
      return '<section class="uses-group" aria-labelledby="uses-' + gi + '"><h2 class="uses-group__title" id="uses-' + gi + '" data-reveal>' + esc(g.name) + "</h2>" +
        '<ul class="uses-list" role="list" data-reveal-group>' + g.items.map(function (it) {
          return '<li data-reveal><span class="uses-list__name">' + esc(it.name) + '</span><span class="uses-list__note">' + inline(it.note) + "</span></li>";
        }).join("") + "</ul></section>";
    }).join("");
    var html =
      '<section class="page-head container">' +
        '<h1 class="page-title" tabindex="-1">' + esc(u.heading) + "</h1>" +
        '<p class="lead">' + esc(u.lead) + "</p>" +
        (u.updated ? '<p class="page-head__note">' + esc(u.updated) + "</p>" : "") +
      "</section>" +
      '<div class="container uses">' + groups + "</div>";
    return { title: u.heading + ", " + C.person.name, html: html };
  }

  /* ---------------------------------------------------------------------------------------
     404
  --------------------------------------------------------------------------------------- */
  function flatline() {
    // A row of dots that stops: the hero's signal, gone flat. Drawn, decorative.
    var dots = "";
    for (var i = 0; i < 48; i++) {
      if (i >= 30 && i < 36) continue;
      var y = i < 30 ? 40 + Math.sin(i * 0.55) * (i < 24 ? 14 * (1 - i / 30) : 2) : 40;
      dots += '<circle cx="' + (12 + i * 20) + '" cy="' + y.toFixed(1) + '" r="' + (i < 30 ? 4 : 3) + '"/>';
    }
    return '<svg class="flatline" viewBox="0 0 964 80" aria-hidden="true" focusable="false">' + dots + "</svg>";
  }
  function viewNotFound() {
    var n = C.notFound;
    var suggestions = (C.nav || []).map(function (x) { return "<li>" + arrowLink(safeHref(x.href), x.label) + "</li>"; }).join("");
    var html =
      '<section class="container not-found">' +
        flatline() +
        '<p class="not-found__code">Error 404</p>' +
        '<h1 class="page-title" tabindex="-1">' + esc(n.heading) + "</h1>" +
        '<p class="lead">' + esc(n.text) + "</p>" +
        '<div class="actions"><a class="button" href="#/">' + esc(n.homeLabel) + "</a>" +
          '<button class="button button--quiet" type="button" data-palette-open>' + I.search + esc(n.searchLabel) +
          ' <kbd class="kbd-inline">' + (isMac ? "&#8984; K" : "Ctrl K") + "</kbd></button></div>" +
        '<ul class="not-found__links" role="list">' + suggestions + "</ul>" +
      "</section>";
    return { title: "Page not found, " + C.person.name, html: html, status: 404 };
  }

  /* ---------------------------------------------------------------------------------------
     Router
  --------------------------------------------------------------------------------------- */
  function parseRoute(hash) {
    var h = String(hash || "").replace(/^#/, "");
    if (h && h.charAt(0) !== "/") return null; // an in-page anchor such as #main: not a route
    var q = {}, qi = h.indexOf("?");
    if (qi !== -1) {
      h.slice(qi + 1).split("&").forEach(function (kv) {
        var p = kv.split("=");
        if (p[0]) q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || "");
      });
      h = h.slice(0, qi);
    }
    var parts = h.split("/").filter(Boolean);
    var r = { name: "home", parts: parts, query: q };
    if (!parts.length) r.name = "home";
    else if (parts[0] === "contact" && parts.length === 1) { r.name = "home"; r.anchor = "contact"; }
    else if (parts[0] === "projects" && parts.length === 1) r.name = "projects";
    else if (parts[0] === "projects" && parts.length === 2) { r.name = "project"; r.slug = parts[1]; }
    else if (parts[0] === "writing" && parts.length === 1) r.name = "writing";
    else if (parts[0] === "writing" && parts.length === 2) { r.name = "post"; r.slug = parts[1]; }
    else if (parts[0] === "uses" && parts.length === 1) r.name = "uses";
    else r.name = "404";
    return r;
  }

  function build(r) {
    switch (r.name) {
      case "home": return viewHome();
      case "projects": return viewProjects(r.query);
      case "project": return viewProject(r.slug);
      case "writing": return viewWriting();
      case "post": return viewPost(r.slug);
      case "uses": return viewUses();
      default: return viewNotFound();
    }
  }

  function transition(update) {
    if (typeof doc.startViewTransition !== "function" || reducedMQ.matches) { update(); return Promise.resolve(); }
    var vt = doc.startViewTransition(update);
    return vt.finished.catch(function () {});
  }

  var current = null, first = true, lastCoverSlug = null;

  function navNameFor(r) {
    if (r.name === "projects" || r.name === "project") return "work";
    if (r.name === "writing" || r.name === "post") return "writing";
    if (r.name === "uses") return "uses";
    if (r.anchor === "contact") return "contact";
    return "";
  }

  function render(r) {
    var v = build(r);
    var prev = current;
    current = r;
    var sameHome = prev && prev.name === "home" && r.name === "home" && !first;

    var paint = function () {
      if (!sameHome) {
        doc.dispatchEvent(new CustomEvent("folio:leave", { detail: { route: prev } }));
        main.innerHTML = v.html;
        main.setAttribute("data-route", r.name);
        // Scroll inside the update, so the transition's new snapshot is already at the top.
        if (!r.anchor) window.scrollTo(0, 0);
      }
      doc.title = v.title;
      var palette = root.getAttribute("data-palette") || "harbour";
      if (v.onField) { header.setAttribute("data-palette", palette); header.setAttribute("data-theme", "dark"); header.setAttribute("data-on-field", ""); }
      else { header.removeAttribute("data-palette"); header.removeAttribute("data-theme"); header.removeAttribute("data-on-field"); }
      var navName = navNameFor(r);
      Array.prototype.forEach.call(header.querySelectorAll("[data-nav]"), function (a) {
        if (a.getAttribute("data-nav") === navName) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      });
      // Back from a project: the card it came from receives the cover.
      if (lastCoverSlug && (r.name === "projects" || r.name === "home")) {
        var img = main.querySelector('img[data-cover="' + lastCoverSlug + '"]');
        if (img) img.style.viewTransitionName = "project-cover";
      }
      if (v.after) v.after(main);
      bindView(main);
    };

    var done = function () {
      lastCoverSlug = r.name === "project" ? r.slug : null;
      // Names are only for the hand-off; clear them so they never collide.
      Array.prototype.forEach.call(main.querySelectorAll('img[style*="view-transition-name"]'), function (img) {
        if (r.name !== "project") img.style.viewTransitionName = "";
      });
      if (r.anchor) {
        var target = doc.getElementById(r.anchor);
        if (target) {
          target.scrollIntoView({ behavior: reducedMQ.matches || first ? "auto" : "smooth", block: "start" });
          var h = target.querySelector("h2");
          if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
        }
      } else if (!sameHome) {
        if (!first) {
          var h1 = main.querySelector("h1");
          if (h1) h1.focus({ preventScroll: true });
        }
      } else {
        window.scrollTo({ top: 0, behavior: reducedMQ.matches ? "auto" : "smooth" });
        var top = main.querySelector("h1");
        if (top) top.focus({ preventScroll: true });
      }
      doc.dispatchEvent(new CustomEvent("folio:render", { detail: { route: r, view: main, first: first } }));
      first = false;
    };

    if (first || sameHome) { paint(); done(); }
    else transition(paint).then(done);
  }

  function onHash() {
    var r = parseRoute(location.hash);
    if (!r) return; // in-page anchor, let the browser handle it
    if (current && r.name === "projects" && current.name === "projects") {
      applyFilter(main, r.query.tag || "", true); // filter change from the URL or the palette
      return;
    }
    render(r);
  }

  window.FolioApp = {
    get route() { return current; },
    content: C,
    toggleTheme: toggleTheme
  };

  /* ---------------------------------------------------------------------------------------
     Behaviour inside a view: filters, copy buttons, cover hand-off
  --------------------------------------------------------------------------------------- */
  function bindView(view) {
    Array.prototype.forEach.call(view.querySelectorAll("[data-copy]"), function (btn) {
      btn.addEventListener("click", function () { copyEmail(btn); });
    });
  }

  doc.addEventListener("click", function (e) {
    var t = e.target;
    if (!(t instanceof Element)) return;

    var filter = t.closest("[data-filter]");
    if (filter && main.contains(filter)) { applyFilter(main, filter.getAttribute("data-filter"), true); return; }

    var codeBtn = t.closest("[data-copy-code]");
    if (codeBtn) { copyCode(codeBtn); return; }

    var coverLink = t.closest("[data-cover-link]");
    if (coverLink && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      var slug = coverLink.getAttribute("data-cover-link");
      var img = main.querySelector('img[data-cover="' + slug + '"]');
      Array.prototype.forEach.call(main.querySelectorAll('img[style*="view-transition-name"]'), function (x) { x.style.viewTransitionName = ""; });
      if (img) img.style.viewTransitionName = "project-cover";
    }

    if (t.closest("[data-palette-open]")) { e.preventDefault(); openPalette(t.closest("[data-palette-open]")); return; }
    var themeBtn = t.closest("[data-theme-toggle]");
    if (themeBtn) {
      var b = themeBtn.getBoundingClientRect();
      toggleTheme(e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: b.left + b.width / 2, y: b.top + b.height / 2 });
    }
  });

  function writeClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = doc.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      doc.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = doc.execCommand("copy"); } catch (err) { ok = false; }
      ta.remove();
      if (ok) resolve(); else reject(new Error("copy blocked"));
    });
  }

  function copyEmail(btn) {
    var home = C.home, label = btn.querySelector("[data-copy-label]");
    var status = btn.closest("section").querySelector("[data-copy-status]");
    writeClipboard(btn.getAttribute("data-copy")).then(function () {
      btn.setAttribute("data-copied", "");
      label.textContent = home.copiedLabel;
      if (status) status.textContent = home.copiedLabel + ": " + btn.getAttribute("data-copy");
    }, function () {
      btn.setAttribute("data-copy-failed", "");
      label.textContent = home.copyFailedLabel;
      if (status) status.textContent = home.copyFailedLabel;
      var mail = btn.closest("section").querySelector(".contact__email");
      if (mail && window.getSelection) { var range = doc.createRange(); range.selectNodeContents(mail); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(range); }
    }).then(function () {
      clearTimeout(btn._t);
      btn._t = setTimeout(function () {
        btn.removeAttribute("data-copied"); btn.removeAttribute("data-copy-failed");
        label.textContent = home.copyLabel;
      }, 2400);
    });
  }

  function copyCode(btn) {
    var code = doc.getElementById(btn.getAttribute("data-copy-code"));
    var label = btn.querySelector("span");
    if (!code) return;
    writeClipboard(code.textContent).then(function () {
      btn.setAttribute("data-copied", ""); label.textContent = "Copied";
    }, function () {
      label.textContent = "Select and copy";
      var range = doc.createRange(); range.selectNodeContents(code); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
    }).then(function () {
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.removeAttribute("data-copied"); label.textContent = "Copy"; }, 2000);
    });
  }

  /* ---------------------------------------------------------------------------------------
     Command palette: Ctrl+K or Cmd+K (and "/"), fully keyboard driven.
     No open or close animation on purpose: it is opened many times a day.
  --------------------------------------------------------------------------------------- */
  var dlg = doc.getElementById("palette");
  var input = doc.getElementById("palette-input");
  var list = doc.getElementById("palette-list");
  var emptyEl = doc.getElementById("palette-empty");
  var statusEl = doc.getElementById("palette-status");
  var opener = null, items = [], shown = [], active = 0;

  function paletteItems() {
    var out = [];
    out.push({ group: "Pages", label: "Home", hint: "Page", href: "#/", icon: I.page, keys: "start index top" });
    (C.nav || []).forEach(function (n) { out.push({ group: "Pages", label: n.label, hint: "Page", href: safeHref(n.href), icon: I.page, keys: n.label === "Work" ? "projects portfolio case studies" : "" }); });
    projects.forEach(function (p) { out.push({ group: "Projects", label: p.title, hint: p.year, href: "#/projects/" + p.slug, icon: I.page, keys: (p.tags || []).join(" ") + " " + p.summary }); });
    posts.forEach(function (p) { out.push({ group: "Writing", label: p.title, hint: fmtDate(p.date), href: "#/writing/" + p.slug, icon: I.page, keys: p.summary }); });
    allTags().forEach(function (t) { out.push({ group: "Tags", label: "Projects tagged " + t.label, hint: plural(t.count, "project", "projects"), href: "#/projects?tag=" + t.slug, icon: I.tag, keys: t.label }); });
    out.push({ group: "Actions", label: "Switch light or dark theme", hint: "Theme", icon: I.bolt, keys: "dark light mode colour color", run: function () { toggleTheme(); } });
    out.push({ group: "Actions", label: "Copy email address", hint: C.person.email, icon: I.copy, keys: "contact mail", run: function () {
      writeClipboard(C.person.email).then(function () { announce(C.home.copiedLabel); }, function () { announce(C.home.copyFailedLabel); });
    } });
    if (C.person.cv && safeHref(C.person.cv.href)) out.push({ group: "Actions", label: C.person.cv.label, hint: C.person.cv.size || "PDF", icon: I.page, keys: "resume cv pdf", download: C.person.cv });
    out.forEach(function (it, i) { it.id = "pal-" + i; });
    return out;
  }

  function score(it, q) {
    if (!q) return 1;
    var label = it.label.toLowerCase(), words = q.split(/\s+/).filter(Boolean), total = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i], s = 0;
      if (label.indexOf(w) === 0) s = 4;
      else if (new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(label)) s = 3;
      else if (label.indexOf(w) !== -1) s = 2;
      else if ((it.group + " " + (it.keys || "") + " " + (it.hint || "")).toLowerCase().indexOf(w) !== -1) s = 1;
      if (!s) return 0;
      total += s;
    }
    return total;
  }

  function renderList() {
    var q = input.value.trim().toLowerCase();
    shown = items.map(function (it, i) { return { it: it, s: score(it, q), i: i }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return q ? (b.s - a.s) || (a.i - b.i) : a.i - b.i; })
      .map(function (x) { return x.it; });
    if (q) shown = shown.slice(0, 30);
    // keep groups together, in the order their best match appears
    var groups = [], byGroup = {};
    shown.forEach(function (it) { if (!byGroup[it.group]) { byGroup[it.group] = []; groups.push(it.group); } byGroup[it.group].push(it); });
    shown = [];
    groups.forEach(function (g) { shown = shown.concat(byGroup[g]); });
    list.innerHTML = groups.map(function (g, gi) {
      return '<div role="group" aria-labelledby="pal-g' + gi + '"><div class="palette__group" id="pal-g' + gi + '" role="presentation">' + esc(g) + "</div>" +
        byGroup[g].map(function (it) {
          return '<div class="palette__item" role="option" id="' + it.id + '" aria-selected="false" data-id="' + it.id + '">' +
            it.icon + '<span class="palette__label">' + esc(it.label) + '</span><span class="palette__hint">' + esc(it.hint || "") + "</span></div>";
        }).join("") + "</div>";
    }).join("");
    emptyEl.hidden = shown.length !== 0;
    input.setAttribute("aria-expanded", shown.length ? "true" : "false");
    statusEl.textContent = shown.length ? plural(shown.length, "result", "results") : C.palette.empty;
    setActive(0);
  }

  function setActive(i) {
    if (!shown.length) { input.removeAttribute("aria-activedescendant"); return; }
    active = (i + shown.length) % shown.length;
    Array.prototype.forEach.call(list.querySelectorAll("[role=option]"), function (el) { el.setAttribute("aria-selected", "false"); });
    var el = doc.getElementById(shown[active].id);
    if (el) { el.setAttribute("aria-selected", "true"); el.scrollIntoView({ block: "nearest" }); }
    input.setAttribute("aria-activedescendant", shown[active].id);
  }

  function choose(it) {
    closePalette(!it.href);
    if (it.run) { it.run(); return; }
    if (it.download) {
      var a = doc.createElement("a");
      a.href = it.download.href; a.download = it.download.file || ""; doc.body.appendChild(a); a.click(); a.remove();
      return;
    }
    if (it.href) {
      if (location.hash === it.href) onHash(); else location.hash = it.href;
    }
  }

  function announce(text) {
    var live = doc.getElementById("live-region");
    if (live) { live.textContent = ""; setTimeout(function () { live.textContent = text; }, 30); }
  }

  function openPalette(from) {
    if (!dlg || dlg.open) return;
    opener = from || doc.activeElement;
    items = paletteItems();
    input.value = "";
    renderList();
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    root.classList.add("palette-open");
    input.focus();
  }
  function closePalette(restoreFocus) {
    if (!dlg || !dlg.open) return;
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
    root.classList.remove("palette-open");
    if (restoreFocus !== false && opener && opener.focus) opener.focus();
  }

  if (dlg) {
    var placeholder = C.palette.placeholder;
    input.setAttribute("placeholder", placeholder);
    emptyEl.textContent = C.palette.empty;
    doc.getElementById("palette-hint").textContent = C.palette.hint;
    input.addEventListener("input", renderList);
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
      else if (e.key === "Home" && e.ctrlKey) { e.preventDefault(); setActive(0); }
      else if (e.key === "End" && e.ctrlKey) { e.preventDefault(); setActive(shown.length - 1); }
      else if (e.key === "Enter") { e.preventDefault(); if (shown[active]) choose(shown[active]); }
    });
    list.addEventListener("click", function (e) {
      var el = e.target instanceof Element && e.target.closest("[role=option]");
      if (!el) return;
      for (var i = 0; i < shown.length; i++) if (shown[i].id === el.id) { choose(shown[i]); return; }
    });
    list.addEventListener("pointermove", function (e) {
      var el = e.target instanceof Element && e.target.closest("[role=option]");
      if (!el) return;
      for (var i = 0; i < shown.length; i++) if (shown[i].id === el.id && i !== active) { setActive(i); return; }
    });
    dlg.addEventListener("cancel", function (e) { e.preventDefault(); closePalette(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) closePalette(); });
  }

  doc.addEventListener("keydown", function (e) {
    var k = e.key && e.key.toLowerCase();
    if (k === "k" && (e.metaKey || e.ctrlKey) && !e.altKey) {
      e.preventDefault();
      if (dlg && dlg.open) closePalette(); else openPalette();
      return;
    }
    if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      var t = e.target;
      var typing = t instanceof Element && (t.closest("input, textarea, select, [contenteditable=''], [contenteditable='true']"));
      if (!typing && !(dlg && dlg.open)) { e.preventDefault(); openPalette(); }
    }
  });

  /* The small floating search button appears once the header has scrolled away. */
  var jump = doc.getElementById("jump");
  if (jump && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      jump.toggleAttribute("data-show", !entries[0].isIntersecting);
    }, { rootMargin: "40px 0px 0px 0px" }).observe(header);
  }

  /* ---------------------------------------------------------------------------------------
     Start
  --------------------------------------------------------------------------------------- */
  renderHeader();
  renderFooter();
  Array.prototype.forEach.call(doc.querySelectorAll("[data-kbd]"), function (k) { k.innerHTML = isMac ? "&#8984; K" : "Ctrl K"; });
  window.addEventListener("hashchange", onHash);
  var start = parseRoute(location.hash) || parseRoute("#/");
  render(start);
})();
