/*
  site.js: renders every page from content.js, runs the waitlist form, the referral link,
  the theme switch and the phone menu.

  A classic script (not a module) so the whole site works when opened from disk (file://).
  The 3D line, the headline entrance and the section reveals are added on top by
  js/enhance.js, which only runs when the site is served over http.

  Events it sends on document:
    kite:rendered   a page has been drawn (enhance.js mounts scenes and reveals after it)
    kite:joined     someone joined; detail { position, fill, already }
  Original work for Cardzo's Kite template. MIT licence.
*/
(function () {
  "use strict";

  var C = window.KITE;
  var doc = document;
  var root = doc.documentElement;
  if (!C) return;

  var W = C.waitlist;
  var STORE_KEY = "kite-waitlist";
  var REF_KEY = "kite-ref";
  var darkMQ = window.matchMedia("(prefers-color-scheme: dark)");
  var reducedMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var formCount = 0;

  /* ---------------------------------------------------------------------------------------
     Small helpers
  --------------------------------------------------------------------------------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function fill(str, map) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) { return map[k] != null ? map[k] : ""; });
  }
  function readJSON(store, key) {
    try { var v = store.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  }
  function writeJSON(store, key, value) {
    try { store.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked: this visit only */ }
  }
  function longDate(iso) {
    var d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }
  function page() { return doc.body.getAttribute("data-page") || "home"; }

  // The visitor's own place, if they joined in this browser.
  var entry = readJSON(window.localStorage, STORE_KEY);
  function taken() { return Math.max(W.taken, entry ? Number(entry.position) || 0 : 0); }
  function share() { return Math.min(1, taken() / W.seats); }
  function waveFor(position) {
    var waves = C.wave.waves;
    return position <= W.seats ? waves[0] : waves[1] || waves[0];
  }

  // A referral code in the address (?ref=abc123) is kept for this visit and sent on join.
  (function captureRef() {
    var m = /[?&]ref=([A-Za-z0-9_-]{3,32})/.exec(location.search);
    if (m) { try { sessionStorage.setItem(REF_KEY, m[1]); } catch (e) { /* this visit only */ } }
  })();

  /* ---------------------------------------------------------------------------------------
     Icons (drawn for this template, 24px grid, currentColor)
  --------------------------------------------------------------------------------------- */
  var I = {
    mark: '<svg class="brand__mark" viewBox="0 0 28 32" aria-hidden="true" focusable="false"><path d="M14 1 25 11 14 23 3 11Z" fill="var(--accent)"/><path d="M14 1 14 23 3 11Z" fill="var(--ink)" opacity=".9"/><circle cx="15.5" cy="26.5" r="1.6" fill="var(--ink)"/><circle cx="19" cy="29" r="1.3" fill="var(--ink)"/><circle cx="22.6" cy="30.4" r="1" fill="var(--ink)"/></svg>',
    sun: '<svg class="icon icon--sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g></svg>',
    moon: '<svg class="icon icon--moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    menu: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    close: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  };

  /* ---------------------------------------------------------------------------------------
     The still image of the 3D line, drawn in SVG from the same idea: the word in dots, filled
     from the left as far as the first wave is taken, the waiting dots drifting around it.
     It sits under the canvas and is all a visitor sees without WebGL, with reduced motion
     before the scene loads, or from disk.
  --------------------------------------------------------------------------------------- */
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function lineStill(word, fillShare, idSuffix) {
    // Same box as the live scene: the word's left edge at 8%, its baseline 10% above the
    // bottom, 84% of the width. Anchored bottom left, like the scene, so the caption lines up.
    var id = "kd" + idSuffix;
    var r = rng(7 + word.length * 13);
    var left = 96, width = 1008, base = 675;
    var cut = left + width * fillShare;
    // Loose waiting points hang downwind of the open part of the word.
    var drift = "";
    for (var i = 0; i < 90; i++) {
      var x = cut + r() * (left + width - cut + 70);
      var y = base - r() * 470;
      drift += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.4"/>';
    }
    var size = word.length > 4 ? Math.round(2300 / word.length) : 620;
    var text = function (fillId, clipId) {
      return '<text x="' + left + '" y="' + base + '" textLength="' + width + '" lengthAdjust="spacing" font-size="' + size + '" class="still__word" fill="url(#' + fillId + ')" clip-path="url(#' + clipId + ')">' + esc(word) + "</text>";
    };
    return (
      '<svg class="scene__fallback still" viewBox="0 0 1200 750" preserveAspectRatio="xMinYMax slice" aria-hidden="true" focusable="false">' +
      "<defs>" +
      '<pattern id="' + id + 'p" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.7" class="still__ink"/></pattern>' +
      '<pattern id="' + id + 'q" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.2" class="still__muted"/></pattern>' +
      '<clipPath id="' + id + 'l"><rect x="0" y="0" width="' + cut.toFixed(0) + '" height="750"/></clipPath>' +
      '<clipPath id="' + id + 'r"><rect x="' + cut.toFixed(0) + '" y="0" width="' + (1200 - cut).toFixed(0) + '" height="750"/></clipPath>' +
      "</defs>" +
      text(id + "q", id + "r") +
      '<g class="still__drift">' + drift + "</g>" +
      text(id + "p", id + "l") +
      "</svg>"
    );
  }
  var stillCount = 0;
  function sceneFigure(opts) {
    stillCount += 1;
    return (
      '<figure class="scene kite-scene ' + (opts.cls || "") + '" data-kite-scene data-word="' + esc(opts.word) + '" data-fill="' + opts.fill.toFixed(4) + '"' +
      (opts.you ? " data-you" : "") + (opts.still ? " data-still" : "") +
      ' role="img" aria-label="' + esc(opts.alt) + '">' +
      lineStill(opts.word, opts.fill, stillCount) +
      "</figure>"
    );
  }

  /* ---------------------------------------------------------------------------------------
     Theme: light, dark, or the system setting until the visitor chooses
  --------------------------------------------------------------------------------------- */
  function resolvedTheme() {
    var t = root.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return darkMQ.matches ? "dark" : "light";
  }
  function applyTheme(next) {
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* applies for this visit */ }
    syncThemeButton();
  }
  function setTheme(next, origin) {
    var canVT = typeof doc.startViewTransition === "function" && !reducedMQ.matches;
    if (!canVT) { applyTheme(next); return; }
    var x = origin.x, y = origin.y;
    var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.setAttribute("data-vt", "theme");
    var vt = doc.startViewTransition(function () { applyTheme(next); });
    vt.ready.then(function () {
      root.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"] },
        { duration: 520, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(function () {});
    vt.finished.finally(function () { root.removeAttribute("data-vt"); });
  }
  function syncThemeButton() {
    var b = doc.querySelector("[data-theme-toggle]");
    if (!b) return;
    var dark = resolvedTheme() === "dark";
    b.setAttribute("aria-pressed", dark ? "true" : "false");
    var meta = doc.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < meta.length; i++) meta[i].setAttribute("content", dark ? "#0A0F1C" : "#F4F6F9");
  }
  darkMQ.addEventListener("change", syncThemeButton);

  /* ---------------------------------------------------------------------------------------
     Header and footer
  --------------------------------------------------------------------------------------- */
  function navLinks(cls) {
    var current = page();
    return C.nav.map(function (n) {
      var isCurrent = (current === "updates" && n.href === "updates.html");
      return '<li><a class="' + cls + '" href="' + esc(n.href) + '"' + (isCurrent ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a></li>";
    }).join("");
  }
  function renderHeader() {
    var el = doc.getElementById("masthead");
    if (!el) return;
    var joined = !!entry;
    el.innerHTML =
      '<div class="container masthead__bar">' +
      '<a class="brand" href="index.html">' + I.mark + '<span class="brand__name">' + esc(C.site.name) + "</span></a>" +
      '<nav class="nav" id="site-nav" aria-label="Main"><ul role="list" class="nav__list">' + navLinks("nav__link") + "</ul></nav>" +
      '<div class="masthead__end">' +
      '<button class="icon-btn" type="button" data-theme-toggle aria-pressed="false" aria-label="Dark theme">' + I.sun + I.moon + "</button>" +
      (joined
        ? '<a class="button button--small" href="joined.html">Your place: ' + fmt(entry.position) + "</a>"
        : '<a class="button button--small" href="' + (page() === "home" ? "#join" : "index.html#join") + '">Join</a>') +
      '<button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu" data-menu>' + I.menu + I.close + "</button>" +
      "</div></div>";
    syncThemeButton();
  }
  function renderFooter() {
    var el = doc.getElementById("footer");
    if (!el) return;
    var s = C.site;
    el.innerHTML =
      '<div class="container footer__grid">' +
      '<div class="footer__brand"><a class="brand" href="index.html">' + I.mark + '<span class="brand__name">' + esc(s.name) + "</span></a>" +
      '<p class="footer__tag">' + esc(s.tagline) + ". Opening " + esc(W.opens) + ".</p>" +
      '<p><a href="mailto:' + esc(s.email) + '">' + esc(s.email) + "</a></p></div>" +
      '<nav aria-label="Footer"><ul role="list" class="footer__links">' +
      '<li><a href="index.html#join">Join the waitlist</a></li>' +
      '<li><a href="updates.html">Build notes</a></li>' +
      '<li><a href="joined.html">Your place in line</a></li>' +
      '<li><a href="privacy.html">Privacy</a></li>' +
      "</ul></nav>" +
      '<ul role="list" class="footer__links">' + s.social.map(function (x) { return '<li><a href="' + esc(x.href) + '">' + esc(x.label) + "</a></li>"; }).join("") + "</ul>" +
      '<div class="footer__base">' +
      "<p>&copy; " + esc(s.year) + " " + esc(s.name) + ". No cookies, no trackers.</p>" +
      (s.sampleNote ? '<p class="footer__sample">' + esc(s.sampleNote) + "</p>" : "") +
      "</div></div>";
  }

  /* ---------------------------------------------------------------------------------------
     The waitlist form. One component, used in the hero, the closing section, the build
     notes page and the empty state of the "your place" page.
     States: idle, invalid (with a message), busy, done, already, error (network, offline,
     server). The address is never cleared on an error.
  --------------------------------------------------------------------------------------- */
  function joinForm(opts) {
    formCount += 1;
    var n = formCount;
    var o = opts || {};
    return (
      '<form class="join' + (o.cls ? " " + o.cls : "") + '" novalidate data-join' + (o.id ? ' id="' + o.id + '"' : "") + ">" +
      '<div class="join__body">' +
      '<label class="join__label" for="email-' + n + '">' + esc(W.label) + "</label>" +
      '<div class="join__row">' +
      '<input class="join__input" id="email-' + n + '" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" required placeholder="' + esc(W.placeholder) + '" aria-describedby="note-' + n + '">' +
      '<button class="button join__button" type="submit"><span class="join__spinner" aria-hidden="true"></span><span class="join__text">' + esc(W.button) + "</span></button>" +
      "</div>" +
      '<div class="join__trap" aria-hidden="true"><label>Company <input name="company" type="text" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="join__error" id="err-' + n + '" role="alert" hidden></p>' +
      '<p class="join__note" id="note-' + n + '">' + esc(W.reassurance) + "</p>" +
      "</div>" +
      '<div class="join__done" role="status" tabindex="-1" hidden></div>' +
      "</form>"
    );
  }

  function doneMarkup(e, already) {
    var wave = waveFor(e.position);
    return (
      '<p class="join__done-title"><span>' + (already ? "You are already in line at " : "You are number ") + '<span class="join__done-n">' + fmt(e.position) + "</span>.</span></p>" +
      '<p class="join__done-text">' + esc(wave.name) + ", " + esc(wave.when) + ". " +
      (page() === "joined" ? "" : '<a class="text-link" href="joined.html">See your place and move up</a>') + "</p>"
    );
  }

  function setDone(form, e, already) {
    var body = form.querySelector(".join__body");
    var done = form.querySelector(".join__done");
    done.innerHTML = doneMarkup(e, already);
    body.hidden = true;
    done.hidden = false;
    form.setAttribute("data-state", "done");
  }

  function showError(form, msg) {
    var input = form.querySelector(".join__input");
    var err = form.querySelector(".join__error");
    err.textContent = msg;
    err.hidden = false;
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", err.id + " " + input.getAttribute("aria-describedby").replace(err.id, "").trim());
    form.setAttribute("data-state", "error");
  }
  function clearError(form) {
    var input = form.querySelector(".join__input");
    var err = form.querySelector(".join__error");
    if (err.hidden) return;
    err.hidden = true;
    err.textContent = "";
    input.removeAttribute("aria-invalid");
    input.setAttribute("aria-describedby", input.getAttribute("aria-describedby").replace(err.id, "").trim());
    form.setAttribute("data-state", "idle");
  }
  function setBusy(form, busy) {
    var btn = form.querySelector(".join__button");
    var text = form.querySelector(".join__text");
    var input = form.querySelector(".join__input");
    form.setAttribute("data-state", busy ? "busy" : "idle");
    btn.setAttribute("aria-disabled", busy ? "true" : "false");
    input.readOnly = busy;
    text.textContent = busy ? W.buttonBusy : W.button;
    form.setAttribute("aria-busy", busy ? "true" : "false");
  }

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function randomCode() {
    var a = "abcdefghjkmnpqrstuvwxyz23456789", s = "";
    for (var i = 0; i < 6; i++) s += a.charAt(Math.floor(Math.random() * a.length));
    return s;
  }

  function send(email, trap) {
    var ref = null;
    try { ref = sessionStorage.getItem(REF_KEY); } catch (e) { /* none */ }
    // Demo mode: no endpoint set. Nothing leaves the browser.
    if (!W.endpoint) {
      return new Promise(function (resolve) {
        setTimeout(function () {
          if (entry && entry.email === email) resolve({ already: true, position: entry.position, code: entry.code });
          else resolve({ position: taken() + 1, code: randomCode() });
        }, 900);
      });
    }
    if (trap) return Promise.resolve({ position: taken() + 1, code: randomCode(), ignored: true });
    if (navigator.onLine === false) return Promise.reject({ kind: "offline" });
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 12000) : 0;
    return fetch(W.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email: email, ref: ref, source: page(), company: trap || "" }),
      signal: ctrl ? ctrl.signal : undefined,
    }).then(function (res) {
      clearTimeout(timer);
      if (res.status === 409) {
        return res.json().catch(function () { return {}; }).then(function (j) {
          return { already: true, position: j.position || (entry && entry.position) || taken(), code: j.code || randomCode() };
        });
      }
      if (!res.ok) throw { kind: "server" };
      return res.json().catch(function () { return {}; }).then(function (j) {
        return { position: Number(j.position) || taken() + 1, code: j.code || randomCode() };
      });
    }, function () {
      clearTimeout(timer);
      throw { kind: navigator.onLine === false ? "offline" : "network" };
    });
  }

  function onSubmit(ev) {
    var form = ev.target.closest("[data-join]");
    if (!form) return;
    ev.preventDefault();
    if (form.getAttribute("data-state") === "busy") return;
    var input = form.querySelector(".join__input");
    var trap = (form.querySelector('[name="company"]') || {}).value || "";
    var email = input.value.trim();
    input.value = email;
    if (!email) { showError(form, W.errors.empty); input.focus(); return; }
    if (!EMAIL.test(email)) { showError(form, W.errors.invalid); input.focus(); return; }
    clearError(form);
    setBusy(form, true);
    send(email, trap).then(function (res) {
      setBusy(form, false);
      if (res.ignored) { setDone(form, { position: res.position }, false); return; }
      entry = { email: email, position: res.position, code: res.code, joinedAt: new Date().toISOString() };
      writeJSON(window.localStorage, STORE_KEY, entry);
      // Every form on the page shows the same result; the one used takes focus.
      var all = doc.querySelectorAll("[data-join]");
      for (var i = 0; i < all.length; i++) setDone(all[i], entry, !!res.already);
      var done = form.querySelector(".join__done");
      if (done) done.focus({ preventScroll: true });
      renderHeader();
      updateCounts();
      doc.dispatchEvent(new CustomEvent("kite:joined", { detail: { position: entry.position, fill: share(), already: !!res.already } }));
      if (page() === "joined") renderMain();
    }, function (err) {
      setBusy(form, false);
      var kind = (err && err.kind) || "network";
      showError(form, W.errors[kind] || W.errors.network);
    });
  }
  doc.addEventListener("submit", onSubmit);
  doc.addEventListener("input", function (ev) {
    var form = ev.target.closest && ev.target.closest("[data-join]");
    if (form) clearError(form);
  });

  function updateCounts() {
    var els = doc.querySelectorAll("[data-taken]");
    for (var i = 0; i < els.length; i++) els[i].textContent = fmt(taken());
    var left = doc.querySelectorAll("[data-left]");
    for (var j = 0; j < left.length; j++) left[j].textContent = fmt(Math.max(0, W.seats - taken()));
    var bars = doc.querySelectorAll("[data-bar]");
    for (var k = 0; k < bars.length; k++) bars[k].style.setProperty("--share", share().toFixed(4));
  }

  /* ---------------------------------------------------------------------------------------
     Pages
  --------------------------------------------------------------------------------------- */
  function heading(level, text, attrs) {
    return "<h" + level + (attrs ? " " + attrs : "") + ">" + esc(text) + "</h" + level + ">";
  }

  function viewHome() {
    var h = C.hero, how = C.how, p = C.preview, wv = C.wave, notes = C.updates.posts.slice(0, 3);
    var out = "";

    // Hero: the promise, the form, and the line itself.
    out +=
      '<section class="hero" aria-labelledby="hero-title">' +
      '<div class="container hero__grid">' +
      '<div class="hero__copy">' +
      heading(1, h.title, 'class="display hero__title" id="hero-title" data-split="lines"') +
      '<p class="lead hero__intro">' + esc(h.intro) + "</p>" +
      (h.offer ? '<p class="hero__offer"><strong>' + esc(h.offer.strong) + "</strong> " + esc(h.offer.rest) + "</p>" : "") +
      joinForm({ id: "join", cls: "join--hero" }) +
      (h.proofLine ? heroProof(h) : "") +
      "</div>" +
      '<div class="hero__visual">' +
      sceneFigure({ word: h.sceneWord, fill: share(), you: !!entry, alt: h.sceneAlt, cls: "hero__scene" }) +
      '<p class="hero__caption" aria-live="polite"><strong><span data-taken>' + fmt(taken()) + "</span> of " + fmt(W.seats) + "</strong> first-wave places taken. " + esc(h.sceneCaption) + "</p>" +
      "</div>" +
      "</div></section>";

    // How it works: three steps beside a real piece of the product, straight after the hero
    // so the product is the first thing a visitor scrolls into.
    out +=
      '<section class="how" id="how" aria-labelledby="how-title">' +
      '<div class="container how__grid">' +
      '<div class="how__copy">' +
      heading(2, how.title, 'id="how-title" data-split="lines"') +
      '<p class="lead how__intro">' + esc(how.intro) + "</p>" +
      '<ol role="list" class="steps" data-reveal-group>' +
      how.steps.map(function (s, i) {
        // A link from each step number down to the next, drawn by anime.js as the steps arrive.
        var link = i < how.steps.length - 1
          ? '<svg class="steps__link" viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><line x1="1" y1="0" x2="1" y2="100" vector-effect="non-scaling-stroke"/></svg>'
          : "";
        return '<li class="steps__item" data-reveal><span class="steps__n" aria-hidden="true">' + (i + 1) + "</span>" + link + "<div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></li>";
      }).join("") +
      "</ol></div>" +
      tripCard(p) +
      "</div></section>";

    // Proof: three figures.
    out +=
      '<section class="proof" aria-label="The waitlist in numbers">' +
      '<div class="container">' +
      '<ul role="list" class="proof__list" data-reveal-group>' +
      C.proof.map(function (x) {
        return '<li data-reveal><span class="proof__value" data-count>' + esc(x.value) + '</span><span class="proof__label">' + esc(x.label) + "</span></li>";
      }).join("") +
      "</ul>" +
      (C.proofNote ? '<p class="proof__note">' + esc(C.proofNote) + "</p>" : "") +
      "</div></section>";

    // Features: a deck of product cards that shuffles (js/deck.js), with an index beside it.
    if (C.features && C.features.length) out += featuresDeck();

    // The waves: a whole field of colour.
    var days = daysUntil(W.opensISO);
    out +=
      '<section class="band" id="wave" aria-labelledby="wave-title">' +
      '<div class="container">' +
      '<div class="band__head">' + heading(2, wv.title, 'id="wave-title" data-split="lines"') +
      '<div class="band__aside"><p class="lead">' + esc(wv.intro) + "</p>" +
      (wv.countdown && days > 0 ? '<p class="band__count">' + fill(esc(wv.countdown), { days: '<span class="band__days" data-count>' + fmt(days) + "</span>" }) + "</p>" : "") +
      "</div></div>" +
      '<ol role="list" class="waves" data-reveal-group>' +
      wv.waves.map(function (w, i) {
        var meter = i === 0
          ? '<div class="meter" data-bar style="--share:' + share().toFixed(4) + '"><span class="meter__fill"></span></div>' +
            '<p class="meter__label"><span data-taken>' + fmt(taken()) + "</span> taken, <span data-left>" + fmt(Math.max(0, W.seats - taken())) + "</span> left</p>"
          : "";
        return '<li class="waves__item" data-reveal><p class="waves__when">' + esc(w.when) + "</p><h3>" + esc(w.name) + "</h3><p>" + esc(w.text) + "</p>" + meter + "</li>";
      }).join("") +
      "</ol>" +
      '<div class="perks">' + heading(3, wv.perksTitle, 'class="perks__title"') +
      '<ul role="list" class="perks__list" data-reveal-group>' +
      wv.perks.map(function (k) { return '<li data-reveal><h4>' + esc(k.title) + "</h4><p>" + esc(k.text) + "</p></li>"; }).join("") +
      "</ul></div>" +
      "</div></section>";

    // A word from a tester.
    if (C.quote && C.quote.text) {
      var Q = C.quote;
      out +=
        '<section class="quote' + (Q.photo ? " quote--photo" : "") + '" aria-label="From a beta tester"><div class="container quote__grid">' +
        '<figure class="quote__fig" data-reveal><blockquote><p>' + esc(Q.text) + "</p></blockquote>" +
        "<figcaption>" + esc(Q.name) + (Q.note ? ' <span class="quote__note">' + esc(Q.note) + "</span>" : "") + "</figcaption></figure>" +
        (Q.photo
          ? '<div class="quote__media" data-reveal="mask"><div class="quote__pan" data-parallax>' +
            '<img src="' + esc(Q.photo) + '"' +
            (Q.photoSmall ? ' srcset="' + esc(Q.photoSmall) + " 400w, " + esc(Q.photo) + ' 640w" sizes="(max-width: 900px) 90vw, 34vw"' : "") +
            ' width="640" height="800" loading="lazy" decoding="async" alt="' + esc(Q.photoAlt || "") + '"></div></div>'
          : "") +
        "</div></section>";
    }

    // Build notes, the latest three.
    if (notes.length) {
      out +=
        '<section class="notes" aria-labelledby="notes-title"><div class="container">' +
        '<div class="notes__head">' + heading(2, C.updates.title, 'id="notes-title" data-split="lines"') +
        '<a class="text-link" href="updates.html">All build notes</a></div>' +
        '<ol role="list" class="notes__list" data-reveal-group>' +
        notes.map(function (n) {
          return '<li class="notes__item" data-reveal><time datetime="' + esc(n.date) + '">' + esc(longDate(n.date)) + "</time>" +
            '<h3><a href="updates.html#' + esc(slug(n.title)) + '">' + esc(n.title) + "</a></h3>" +
            '<span class="tag">' + esc(n.tag) + "</span></li>";
        }).join("") +
        "</ol></div></section>";
    }

    // Questions.
    out +=
      '<section class="faq" id="faq" aria-labelledby="faq-title"><div class="container faq__grid">' +
      heading(2, "Questions", 'id="faq-title" data-split="lines"') +
      '<div class="faq__list">' +
      C.faq.map(function (f) {
        return '<details class="faq__item"><summary><span>' + esc(f.q) + '</span><span class="faq__sign" aria-hidden="true"></span></summary><p>' + esc(f.a) + "</p></details>";
      }).join("") +
      "</div></div></section>";

    // Closing form.
    out +=
      '<section class="closing" aria-labelledby="closing-title"><div class="container closing__grid">' +
      heading(2, C.closing.title, 'id="closing-title" class="closing__title" data-split="lines"') +
      '<div class="closing__form"><p class="lead">' + esc(C.closing.text) + "</p>" + joinForm({ id: "join-end" }) + "</div>" +
      "</div></section>";

    return out;
  }

  // Proof right under the button: a stack of initials and one figure that follows the list.
  function heroProof(h) {
    var initials = h.proofInitials || [];
    return (
      '<p class="hero-proof">' +
      (initials.length ? '<span class="hero-proof__stack" aria-hidden="true">' + initials.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</span>" : "") +
      '<span class="hero-proof__text">' + fill(esc(h.proofLine), { taken: '<strong data-taken>' + fmt(taken()) + "</strong>", left: '<strong data-left>' + fmt(Math.max(0, W.seats - taken())) + "</strong>" }) + "</span></p>"
    );
  }

  // Whole days from today (the visitor's clock) to an ISO date; 0 once it has passed.
  function daysUntil(iso) {
    if (!iso) return 0;
    var now = new Date();
    var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    var p = String(iso).split("-");
    var then = Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2]) || 1);
    return Math.max(0, Math.round((then - today) / 86400000));
  }

  /* ---------------------------------------------------------------------------------------
     The features deck. Without the enhancement (opened from disk, or no module support) the
     cards sit side by side as a plain list; js/deck.js stacks them and runs the shuffle.
  --------------------------------------------------------------------------------------- */
  function featureUI(ui) {
    if (!ui) return "";
    if (ui.type === "pass") {
      return (
        '<div class="fx fx--pass">' +
        '<div class="fx-pass__route"><span>' + esc(ui.from) + '</span><span class="fx-pass__line" aria-hidden="true"></span><span>' + esc(ui.to) + "</span></div>" +
        '<dl class="fx-pass__grid">' +
        "<div><dt>Flight</dt><dd>" + esc(ui.flight) + "</dd></div>" +
        "<div><dt>Boards</dt><dd>" + esc(ui.time) + "</dd></div>" +
        "<div><dt>Gate</dt><dd>" + esc(ui.gate) + "</dd></div>" +
        "<div><dt>Seat</dt><dd>" + esc(ui.seat) + "</dd></div>" +
        "</dl>" +
        '<p class="fx-pass__status">' + esc(ui.status) + "</p></div>"
      );
    }
    if (ui.type === "people") {
      return (
        '<ul role="list" class="fx fx--people">' +
        ui.rows.map(function (r, i) {
          return '<li><span class="fx-avatar fx-avatar--' + (i % 4) + '" aria-hidden="true">' + esc(r.who) + '</span><span class="fx-row__what">' + esc(r.where) + '</span><span class="fx-row__when">' + esc(r.when) + "</span></li>";
        }).join("") +
        "</ul>"
      );
    }
    if (ui.type === "change") {
      return (
        '<div class="fx fx--change"><p class="fx-change__note">' + esc(ui.note) + "</p>" +
        '<ul role="list" class="fx-change__list">' +
        ui.rows.map(function (r) {
          return '<li><span class="fx-row__what">' + esc(r.what) + "</span><span>" +
            (r.was ? '<s class="fx-change__was">' + esc(r.was) + "</s> " : "") +
            '<strong class="fx-change__now">' + esc(r.now) + "</strong></span></li>";
        }).join("") +
        "</ul></div>"
      );
    }
    if (ui.type === "export") {
      return (
        '<ul role="list" class="fx fx--export">' +
        ui.rows.map(function (r) {
          return '<li><span class="fx-export__kind">' + esc(r.kind) + '</span><span class="fx-row__what">' + esc(r.what) + '</span><span class="fx-row__when">' + esc(r.size) + "</span></li>";
        }).join("") +
        "</ul>"
      );
    }
    return "";
  }

  function featuresDeck() {
    var F = C.features, K = C.deckControls || {};
    return (
      '<section class="feats" id="features" aria-labelledby="feats-title"><div class="container feats__grid">' +
      '<div class="feats__copy">' +
      heading(2, C.featuresTitle || "What Kite does", 'id="feats-title" data-split="lines"') +
      (C.featuresIntro ? '<p class="lead feats__intro">' + esc(C.featuresIntro) + "</p>" : "") +
      '<ol role="list" class="feats__index" data-deck-index>' +
      F.map(function (f, i) {
        return '<li><button type="button" class="feats__pick" data-deck-pick="' + i + '"' + (i === 0 ? ' aria-current="true"' : "") + '><span class="feats__n" aria-hidden="true">0' + (i + 1) + "</span>" + esc(f.title) + "</button></li>";
      }).join("") +
      "</ol>" +
      '<div class="feats__controls" data-deck-controls hidden>' +
      '<button type="button" class="button button--quiet button--small" data-deck-prev>' + esc(K.prev || "Previous") + "</button>" +
      '<button type="button" class="button button--quiet button--small" data-deck-toggle aria-pressed="false" data-play="' + esc(K.play || "Play") + '" data-pause="' + esc(K.pause || "Pause") + '">' + esc(K.pause || "Pause") + "</button>" +
      '<button type="button" class="button button--quiet button--small" data-deck-next>' + esc(K.next || "Next") + "</button>" +
      "</div></div>" +
      '<div class="feats__stage" aria-roledescription="carousel" aria-label="' + esc(K.label || "Features") + '">' +
      '<div class="deck" data-deck aria-live="polite">' +
      F.map(function (f, i) {
        return '<article class="deck__card" data-deck-card="' + i + '" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + F.length + '">' +
          featureUI(f.ui) +
          '<div class="deck__text"><h3>' + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></div></article>";
      }).join("") +
      "</div></div>" +
      "</div></section>"
    );
  }

  function tripCard(p) {
    var people = ["AN", "SM", "JO", "PR"];
    var days = ["Thu 4", "Fri 5", "Sat 6", "Sun 7", "Mon 8", "Tue 9"];
    return (
      '<article class="trip" aria-labelledby="trip-title" data-reveal="scale">' +
      '<header class="trip__head"><div>' +
      '<p class="trip__meta-line">' + esc(p.dates) + ", " + esc(p.people) + "</p>" +
      '<h3 class="trip__title" id="trip-title">' + esc(p.trip) + "</h3></div>" +
      '<ul role="list" class="trip__people" aria-label="Four travellers">' +
      people.map(function (x) { return '<li aria-hidden="true">' + x + "</li>"; }).join("") +
      "</ul></header>" +
      '<ul role="list" class="trip__days" aria-label="Days">' +
      days.map(function (d, i) { return "<li" + (i === 0 ? ' class="is-on" aria-current="date"' : "") + ">" + d + "</li>"; }).join("") +
      "</ul>" +
      '<p class="trip__day">' + esc(p.day) + "</p>" +
      '<ol role="list" class="trip__list">' +
      p.items.map(function (it) {
        return '<li class="trip__item"><time class="trip__time">' + esc(it.time) + "</time>" +
          '<div class="trip__body"><p class="trip__kind">' + esc(it.kind) + '</p><p class="trip__name">' + esc(it.title) + '</p><p class="trip__detail">' + esc(it.meta) + "</p></div>" +
          (it.code ? '<span class="trip__code">' + esc(it.code) + "</span>" : "") + "</li>";
      }).join("") +
      "</ol>" +
      '<footer class="trip__foot"><span class="trip__offline"><span class="trip__dot" aria-hidden="true"></span>' + esc(p.offline) + '</span><span class="trip__sample">' + esc(p.note) + "</span></footer>" +
      "</article>"
    );
  }

  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function viewJoined() {
    var J = C.joined;
    if (!entry) {
      return (
        '<section class="hero hero--plain" aria-labelledby="joined-title"><div class="container hero__grid">' +
        '<div class="hero__copy">' + heading(1, J.emptyTitle, 'class="display hero__title" id="joined-title" data-split="lines"') +
        '<p class="lead hero__intro">' + esc(J.emptyText) + "</p>" + joinForm({ id: "join" }) + "</div>" +
        '<div class="hero__visual">' + sceneFigure({ word: C.hero.sceneWord, fill: share(), alt: C.hero.sceneAlt, cls: "hero__scene" }) + "</div>" +
        "</div></section>"
      );
    }
    var wave = waveFor(entry.position);
    var link = J.referralBase + encodeURIComponent(entry.code || "");
    var body = fill(J.emailBody, { link: link });
    var mail = "mailto:?subject=" + encodeURIComponent(J.emailSubject) + "&body=" + encodeURIComponent(body);
    var invited = Number(entry.invited) || 0;
    return (
      '<section class="hero hero--joined" aria-labelledby="joined-title"><div class="container hero__grid">' +
      '<div class="hero__copy">' +
      heading(1, J.title, 'class="display hero__title" id="joined-title" data-split="lines"') +
      '<dl class="place">' +
      '<div class="place__item"><dt>' + esc(J.positionLabel) + '</dt><dd class="place__n">' + fmt(entry.position) + "</dd></div>" +
      '<div class="place__item"><dt>' + esc(J.waveLabel) + "</dt><dd>" + esc(wave.name) + "<span>" + esc(wave.when) + "</span></dd></div>" +
      "</dl>" +
      '<p class="lead hero__intro">' + fill(esc(J.intro), { email: "<strong>" + esc(entry.email) + "</strong>" }) + "</p>" +
      "</div>" +
      '<div class="hero__visual">' + sceneFigure({ word: C.hero.sceneWord, fill: share(), you: true, alt: "Your place in the line: the point in colour is you, joining the word.", cls: "hero__scene" }) +
      '<p class="hero__caption">The point in colour is you.</p></div>' +
      "</div></section>" +
      '<section class="share" aria-labelledby="share-title"><div class="container share__grid">' +
      '<div class="share__copy">' + heading(2, J.shareTitle, 'id="share-title" data-split="lines"') + '<p class="lead">' + esc(J.shareIntro) + "</p></div>" +
      '<div class="share__tools">' +
      '<label class="join__label" for="ref-link">Your invite link</label>' +
      '<div class="join__row copy-row"><input class="join__input" id="ref-link" type="text" readonly value="' + esc(link) + '">' +
      '<button class="button join__button" type="button" data-copy="#ref-link"><span class="join__text">' + esc(J.copy) + "</span></button></div>" +
      '<p class="share__status" role="status" data-copy-status></p>' +
      '<div class="share__more"><a class="button button--quiet" href="' + esc(mail) + '">Email a friend</a>' +
      '<button class="button button--quiet" type="button" data-native-share hidden>Share another way</button></div>' +
      '<ol role="list" class="ladder">' +
      J.ladder.map(function (l) {
        var got = invited >= l.invites;
        return '<li class="ladder__item' + (got ? " is-got" : "") + '"><span class="ladder__n">' + l.invites + '</span><span class="ladder__what"><strong>' + esc(l.reward) + "</strong>" +
          '<span class="ladder__need">' + (l.invites === 1 ? "1 friend joins" : l.invites + " friends join") + (got ? ", done" : "") + "</span></span></li>";
      }).join("") +
      "</ol>" +
      '<p class="share__count">' + (invited ? invited + (invited === 1 ? " friend has" : " friends have") + " joined with your link." : "Nobody has used your link yet. It works the moment you send it.") + "</p>" +
      "</div></div></section>"
    );
  }

  function viewUpdates() {
    var U = C.updates;
    var posts = U.posts || [];
    return (
      '<section class="page-head" aria-labelledby="updates-title"><div class="container">' +
      heading(1, U.title, 'class="display page-head__title" id="updates-title" data-split="lines"') +
      '<p class="lead">' + esc(U.intro) + "</p></div></section>" +
      '<section class="log" aria-label="All notes"><div class="container">' +
      (posts.length
        ? '<ol role="list" class="log__list">' +
          posts.map(function (n) {
            return '<li class="log__item" id="' + esc(slug(n.title)) + '" data-reveal><div class="log__meta"><time datetime="' + esc(n.date) + '">' + esc(longDate(n.date)) + '</time><span class="tag">' + esc(n.tag) + "</span></div>" +
              '<div class="log__body"><h2>' + esc(n.title) + "</h2><p>" + esc(n.text) + "</p></div></li>";
          }).join("") + "</ol>"
        : '<div class="empty"><p class="empty__title">Nothing here yet</p><p>' + esc(U.empty) + "</p></div>") +
      "</div></section>" +
      '<section class="closing closing--compact" aria-labelledby="closing-title"><div class="container closing__grid">' +
      heading(2, "Get the invite, not the noise.", 'id="closing-title" class="closing__title"') +
      '<div class="closing__form">' + joinForm({ id: "join" }) + "</div></div></section>"
    );
  }

  function viewPrivacy() {
    var P = C.privacy;
    return (
      '<section class="page-head" aria-labelledby="privacy-title"><div class="container">' +
      heading(1, P.title, 'class="display page-head__title" id="privacy-title" data-split="lines"') +
      '<p class="page-head__meta">Last updated <time datetime="' + esc(P.updated) + '">' + esc(longDate(P.updated)) + "</time></p></div></section>" +
      '<section class="terms"><div class="container"><dl class="terms__list">' +
      P.sections.map(function (s) { return '<div class="terms__item"><dt>' + esc(s.title) + "</dt><dd>" + esc(s.text) + "</dd></div>"; }).join("") +
      "</dl></div></section>"
    );
  }

  function viewNotFound() {
    var N = C.notFound;
    return (
      '<section class="hero hero--plain" aria-labelledby="nf-title"><div class="container hero__grid">' +
      '<div class="hero__copy">' + heading(1, N.title, 'class="display hero__title" id="nf-title"') +
      '<p class="lead hero__intro">' + esc(N.text) + "</p>" +
      '<p><a class="button" href="index.html">' + esc(N.cta) + "</a></p></div>" +
      '<div class="hero__visual">' + sceneFigure({ word: "404", fill: 0.4, alt: "The number 404 drawn in points, less than half of them in place.", cls: "hero__scene", still: true }) + "</div>" +
      "</div></section>"
    );
  }

  var VIEWS = { home: viewHome, joined: viewJoined, updates: viewUpdates, privacy: viewPrivacy, notfound: viewNotFound };

  function renderMain() {
    var main = doc.getElementById("main");
    if (!main) return;
    formCount = 0;
    main.innerHTML = (VIEWS[page()] || viewNotFound)();
    main.removeAttribute("aria-busy");
    // A returning visitor sees their place instead of an empty form.
    if (entry) {
      var forms = main.querySelectorAll("[data-join]");
      for (var i = 0; i < forms.length; i++) setDone(forms[i], entry, true);
    }
    bindShare(main);
    root.setAttribute("data-rendered", "");
    doc.dispatchEvent(new CustomEvent("kite:rendered", { detail: { page: page() } }));
  }

  /* ---------------------------------------------------------------------------------------
     Copy and share (the "your place" page)
  --------------------------------------------------------------------------------------- */
  function bindShare(scope) {
    var btn = scope.querySelector("[data-copy]");
    var status = scope.querySelector("[data-copy-status]");
    if (btn) {
      btn.addEventListener("click", function () {
        var input = scope.querySelector(btn.getAttribute("data-copy"));
        var text = btn.querySelector(".join__text");
        var J = C.joined;
        var ok = function () {
          text.textContent = J.copied;
          status.textContent = J.copied + ".";
          btn.setAttribute("data-done", "");
          setTimeout(function () { text.textContent = J.copy; btn.removeAttribute("data-done"); }, 2200);
        };
        var fail = function () {
          input.focus();
          input.select();
          status.textContent = J.copyFailed + ".";
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(input.value).then(ok, fail);
        else {
          input.select();
          var done = false;
          try { done = doc.execCommand("copy"); } catch (e) { done = false; }
          if (done) ok(); else fail();
        }
      });
    }
    var native = scope.querySelector("[data-native-share]");
    if (native && navigator.share) {
      native.hidden = false;
      native.addEventListener("click", function () {
        var input = scope.querySelector("#ref-link");
        navigator.share({ title: C.site.name, text: C.joined.emailSubject, url: input ? input.value : C.site.url }).catch(function () {});
      });
    }
  }

  /* ---------------------------------------------------------------------------------------
     Header behaviour: theme switch, phone menu, header edge on scroll
  --------------------------------------------------------------------------------------- */
  doc.addEventListener("click", function (ev) {
    var t = ev.target;
    var themeBtn = t.closest && t.closest("[data-theme-toggle]");
    if (themeBtn) {
      var b = themeBtn.getBoundingClientRect();
      setTheme(resolvedTheme() === "dark" ? "light" : "dark", { x: b.left + b.width / 2, y: b.top + b.height / 2 });
      return;
    }
    var menuBtn = t.closest && t.closest("[data-menu]");
    if (menuBtn) { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); return; }
    if (t.closest && t.closest(".nav a")) setMenu(false);
  });
  doc.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      var btn = doc.querySelector("[data-menu]");
      if (btn && btn.getAttribute("aria-expanded") === "true") { setMenu(false); btn.focus(); }
    }
  });
  function setMenu(open) {
    var btn = doc.querySelector("[data-menu]");
    var head = doc.getElementById("masthead");
    if (!btn || !head) return;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Menu");
    head.toggleAttribute("data-menu-open", open);
    if (open) { var first = head.querySelector(".nav a"); if (first) first.focus(); }
  }

  // The header gains a ground once the page scrolls under it. An observer, not a listener.
  function watchTop() {
    var head = doc.getElementById("masthead");
    if (!head || !("IntersectionObserver" in window)) return;
    var sentinel = doc.createElement("div");
    sentinel.className = "top-sentinel";
    sentinel.setAttribute("aria-hidden", "true");
    doc.body.prepend(sentinel);
    new IntersectionObserver(function (es) {
      head.toggleAttribute("data-scrolled", !es[0].isIntersecting);
    }).observe(sentinel);
  }

  /* ---------------------------------------------------------------------------------------
     Start
  --------------------------------------------------------------------------------------- */
  renderHeader();
  renderMain();
  renderFooter();
  watchTop();

  // For enhance.js and for anyone extending the template.
  window.KiteSite = {
    entry: function () { return entry; },
    share: share,
    render: renderMain,
  };
})();
