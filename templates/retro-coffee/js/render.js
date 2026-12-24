/*
  render.js: builds every page from content.js. A classic deferred script, so it also works
  from disk (file://). Motion is layered on by js/motion.js (an ES module).
*/
(function () {
  var C = window.MARIGOLD;
  if (!C) return;
  var page = document.body.getAttribute("data-page");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function link(l, cls) { return '<a class="' + (cls || "") + '" href="' + esc(l.href) + '">' + esc(l.label) + "</a>"; }

  var themeIcon =
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' +
    '<g class="sun" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></g>' +
    '<path class="moon" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor"/></svg>';

  /* The 70s stripes: three thick bands. `arch` curves them round the hero window. */
  function stripes(kind) {
    if (kind === "arch") {
      return '<svg class="stripes stripes--arch" viewBox="0 0 600 560" aria-hidden="true" preserveAspectRatio="xMidYMax meet">' +
        '<path class="stripe stripe--1" d="M40 560 V300 A260 260 0 0 1 560 300 V560" />' +
        '<path class="stripe stripe--2" d="M88 560 V300 A212 212 0 0 1 512 300 V560" />' +
        '<path class="stripe stripe--3" d="M136 560 V300 A164 164 0 0 1 464 300 V560" />' +
        "</svg>";
    }
    return '<svg class="stripes stripes--band" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">' +
      '<path class="stripe stripe--1" d="M0 15 H1440" /><path class="stripe stripe--2" d="M0 45 H1440" /><path class="stripe stripe--3" d="M0 75 H1440" /></svg>';
  }

  function header() {
    var nav = C.nav.map(function (l) { return "<li>" + link(l, "nav__link") + "</li>"; }).join("");
    return '<div class="masthead__inner shell">' +
      '<a class="wordmark" href="index.html" aria-label="' + esc(C.site.full) + ', home">' + esc(C.site.name) + "</a>" +
      '<nav class="nav" aria-label="Main"><ul role="list" class="nav__list" id="nav-list">' + nav + "</ul></nav>" +
      '<div class="masthead__actions">' +
      '<button class="theme-toggle" type="button" data-theme-toggle aria-label="Dark theme">' + themeIcon + "</button>" +
      '<a class="button button--small" href="' + esc(C.site.cta.href) + '">' + esc(C.site.cta.label) + "</a>" +
      '<button class="menu-button" type="button" aria-expanded="false" aria-controls="nav-list" data-menu><span class="sr-only">Menu</span><span class="menu-button__bars" aria-hidden="true"></span></button>' +
      "</div></div>";
  }

  function footer() {
    var cols = C.footer.columns.map(function (c) {
      return '<div class="footer__col"><h2 class="footer__title">' + esc(c.title) + '</h2><ul role="list">' +
        c.links.map(function (l) { return "<li>" + link(l) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    return stripes("band") +
      '<div class="shell footer__inner"><div class="footer__top"><p class="footer__line">' + esc(C.footer.line) + "</p>" + cols + "</div>" +
      '<p class="footer__word" aria-hidden="true">' + esc(C.site.name) + "</p>" +
      '<div class="footer__base"><p>&copy; ' + C.site.year + " " + esc(C.site.full) + "</p><p>" + esc(C.site.sampleNotice) + "</p></div></div>";
  }

  function badge(words) {
    var text = words.join(" ").toUpperCase() + " · " + words.join(" ").toUpperCase() + " · ";
    return '<div class="badge" aria-hidden="true"><svg viewBox="0 0 200 200" class="badge__ring">' +
      '<defs><path id="badge-path" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" /></defs>' +
      '<circle cx="100" cy="100" r="98" class="badge__disc" />' +
      '<text class="badge__text"><textPath href="#badge-path" textLength="460">' + esc(text) + "</textPath></text></svg>" +
      '<span class="badge__core">' + esc(words[2]) + "s</span></div>";
  }

  function hero() {
    var h = C.hero;
    return '<section class="hero" aria-labelledby="hero-title"><div class="shell hero__grid">' +
      '<div class="hero__copy">' +
      '<p class="hero__hours"><span class="hero__dot" aria-hidden="true"></span>' + esc(h.hours) + "</p>" +
      '<h1 class="display hero__title" id="hero-title"><span class="hero__line">' + esc(h.title[0]) + '</span> <span class="hero__line hero__line--accent">' + esc(h.title[1]) + "</span></h1>" +
      '<p class="hero__intro">' + esc(h.intro) + "</p>" +
      '<div class="actions"><a class="button" href="' + esc(h.primary.href) + '">' + esc(h.primary.label) + '</a><a class="button button--ghost" href="' + esc(h.secondary.href) + '">' + esc(h.secondary.label) + "</a></div>" +
      "</div>" +
      '<div class="hero__art">' + stripes("arch") +
      '<div class="arch"><video class="arch__video" autoplay muted playsinline loop preload="metadata" poster="' + esc(h.video.poster) + '" aria-label="' + esc(h.video.alt) + '" data-autoplay><source src="' + esc(h.video.src) + '" type="video/mp4"></video></div>' +
      badge(h.badge) + "</div>" +
      "</div></section>" +
      '<div class="strip" aria-label="What to expect"><div class="strip__track">' +
      [0, 1].map(function (k) {
        return '<ul role="list" class="strip__list"' + (k ? ' aria-hidden="true"' : "") + ">" + C.strip.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";
      }).join("") + "</div></div>";
  }

  function label(num, title, id) {
    return '<p class="label">' + esc(num) + '</p><h2 id="' + id + '">' + esc(title) + "</h2>";
  }

  function boardLetters(text) {
    return '<span class="lb" aria-label="' + esc(text) + '">' + text.split(" ").map(function (word) {
      return '<span class="lb__word" aria-hidden="true">' + word.split("").map(function (ch) { return '<span class="lb__ch">' + esc(ch) + "</span>"; }).join("") + "</span>";
    }).join('<span class="lb__gap" aria-hidden="true"> </span>') + "</span>";
  }

  function board() {
    var b = C.board;
    var groups = b.groups.map(function (g) {
      return '<div class="board__group"><h3 class="board__group-name">' + boardLetters(g.name.toUpperCase()) + '</h3><ul role="list" class="board__list">' +
        g.items.map(function (it) {
          return '<li class="board__row' + (it.house ? " board__row--house" : "") + '"><span class="board__name">' + boardLetters(it.name.toUpperCase()) + '</span><span class="board__leader" aria-hidden="true"></span><span class="board__price">' + boardLetters(it.price) + "</span></li>";
        }).join("") + "</ul></div>";
    }).join("");
    return '<section class="board-band" aria-labelledby="board-title"><div class="shell">' +
      '<div class="board-band__head"><div>' + label(b.number, b.title, "board-title") + '</div><p class="board-band__note">' + esc(b.note) + "</p></div>" +
      '<div class="board" data-board><div class="board__grid">' + groups + "</div></div>" +
      '<p class="board-band__more">' + link(b.link, "button button--cream") + "</p></div></section>";
  }

  function beans() {
    var b = C.beans;
    var cards = b.items.map(function (it, i) {
      var dots = "";
      for (var d = 1; d <= 5; d++) dots += '<span class="dot' + (d <= it.roast ? " dot--on" : "") + '"></span>';
      return '<article class="bag bag--' + it.color + '" data-reveal-item>' +
        '<div class="bag__top"><span class="bag__weight">' + esc(it.weight) + '</span><span class="bag__fold" aria-hidden="true"></span></div>' +
        '<h3 class="bag__name">' + esc(it.name) + "</h3>" +
        '<p class="bag__origin">' + esc(it.origin) + "</p>" +
        '<div class="bag__roast"><span class="bag__roast-label">' + esc(b.roastLabel) + '</span><span class="dots" role="img" aria-label="Roast ' + it.roast + ' of 5, ' + (it.roast <= 2 ? "light" : it.roast >= 4 ? "dark" : "medium") + '">' + dots + "</span></div>" +
        '<p class="bag__notes">' + esc(it.notes) + "</p>" +
        '<div class="bag__foot"><span class="bag__price">$' + esc(it.price) + '</span><button class="button button--small bag__add" type="button" data-add="' + i + '" aria-pressed="false">' + esc(b.cta) + "</button></div>" +
        "</article>";
    }).join("");
    return '<section class="beans shell" id="beans" aria-labelledby="beans-title">' +
      '<div class="beans__head"><div>' + label(b.number, b.title, "beans-title") + '</div><p class="beans__intro">' + esc(b.intro) + "</p></div>" +
      '<div class="beans__grid">' + cards + "</div>" +
      '<p class="bag-count" aria-live="polite" data-bag-count></p></section>';
  }

  function story() {
    var s = C.story;
    return '<section class="story" id="story" aria-labelledby="story-title"><div class="shell story__grid">' +
      '<figure class="story__media"><img src="' + esc(s.image.src) + '" alt="' + esc(s.image.alt) + '" width="' + s.image.width + '" height="' + s.image.height + '" loading="lazy" decoding="async"></figure>' +
      '<div class="story__copy">' + label(s.number, s.title, "story-title") +
      s.paragraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      '<blockquote class="story__quote"><p>' + esc(s.quote) + "</p><footer>" + esc(s.quoteBy) + "</footer></blockquote>" +
      "</div></div></section>";
  }

  function map(v) {
    return '<svg class="map" viewBox="0 0 520 380" role="img" aria-label="' + esc(v.mapLabel) + '">' +
      '<rect width="520" height="380" class="map__ground" />' +
      '<path class="map__park" d="M330 30 h160 a20 20 0 0 1 20 20 v110 a20 20 0 0 1 -20 20 h-160 a20 20 0 0 1 -20 -20 v-110 a20 20 0 0 1 20 -20z" />' +
      '<path class="map__road" d="M0 230 H520" /><path class="map__road" d="M210 0 V380" />' +
      '<path class="map__road map__road--small" d="M0 90 H170 M250 300 H520 M420 230 V380" />' +
      '<rect x="230" y="245" width="70" height="44" rx="8" class="map__shop" />' +
      '<circle cx="265" cy="267" r="9" class="map__pin" />' +
      '<text x="20" y="220" class="map__label">' + esc(v.streets.main) + '</text>' +
      '<text x="222" y="24" class="map__label">' + esc(v.streets.cross) + '</text>' +
      '<text x="350" y="112" class="map__label map__label--park">' + esc(v.streets.park) + '</text>' +
      '<text x="310" y="272" class="map__label map__label--shop">Marigold</text>' +
      "</svg>";
  }

  function visit() {
    var v = C.visit;
    return '<section class="visit shell" id="visit" aria-labelledby="visit-title">' +
      '<div class="visit__copy">' + label(v.number, v.title, "visit-title") +
      '<address class="visit__address">' + v.address.map(esc).join("<br>") + "</address>" +
      '<table class="hours"><caption class="sr-only">Opening hours</caption><tbody>' +
      v.hours.map(function (h) { return '<tr><th scope="row">' + esc(h.day) + "</th><td>" + esc(h.time) + "</td></tr>"; }).join("") +
      "</tbody></table><p class=\"visit__notes\">" + esc(v.notes) + "</p></div>" +
      '<div class="visit__map">' + map(v) + "</div></section>";
  }

  function newsletter() {
    var n = C.newsletter;
    return '<section class="letter" aria-labelledby="letter-title"><div class="shell letter__inner">' +
      '<div><h2 id="letter-title">' + esc(n.title) + "</h2><p>" + esc(n.text) + "</p></div>" +
      '<form class="letter__form" novalidate data-letter><label class="sr-only" for="letter-email">' + esc(n.label) + "</label>" +
      '<input class="letter__input" id="letter-email" type="email" autocomplete="email" placeholder="' + esc(n.placeholder) + '" required>' +
      '<button class="button button--dark" type="submit">' + esc(n.button) + "</button>" +
      '<p class="letter__msg" role="status" data-letter-msg></p></form></div></section>';
  }

  function menuPage() {
    var m = C.menu;
    var tabs = m.tabs.map(function (t, i) {
      return '<button class="tab" role="tab" type="button" id="tab-' + t.key + '" aria-controls="panel-' + t.key + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(t.label) + "</button>";
    }).join("");
    var panels = m.tabs.map(function (t, i) {
      var body = t.items.length ? '<ul role="list" class="menu-list">' + t.items.map(function (it) {
        return '<li class="menu-item"><div class="menu-item__head"><h3>' + esc(it.name) + '</h3><span class="menu-item__leader" aria-hidden="true"></span><span class="menu-item__price">' + esc(it.price) + '</span></div><p>' + esc(it.desc) + "</p></li>";
      }).join("") + "</ul>" : '<p class="menu-empty">' + esc(m.empty) + "</p>";
      return '<div class="tab-panel" role="tabpanel" id="panel-' + t.key + '" aria-labelledby="tab-' + t.key + '"' + (i ? " hidden" : "") + ">" + body + "</div>";
    }).join("");
    var o = m.order;
    var drinks = [];
    m.tabs.forEach(function (t) { if (t.key !== "bakery") t.items.forEach(function (it) { drinks.push(it.name); }); });
    return '<section class="menu-hero" aria-labelledby="menu-title"><div class="shell menu-hero__grid">' +
      '<div><h1 class="display menu-hero__title" id="menu-title">' + esc(m.title) + '</h1><p class="menu-hero__intro">' + esc(m.intro) + "</p></div>" +
      '<figure class="menu-hero__media"><img src="' + esc(m.image.src) + '" alt="' + esc(m.image.alt) + '" width="' + m.image.width + '" height="' + m.image.height + '"></figure>' +
      "</div></section>" +
      '<section class="menu-body shell" aria-label="Menu">' +
      '<div class="menu-main"><div class="tabs" role="tablist" aria-label="Menu sections">' + tabs + "</div>" + panels +
      '<p class="menu-note">' + esc(m.note) + "</p></div>" +
      '<aside class="order" aria-labelledby="order-title"><h2 id="order-title">' + esc(o.title) + "</h2><p>" + esc(o.text) + "</p>" +
      '<form class="order__form" novalidate data-order>' +
      '<label class="order__field"><span>Drink</span><select class="order__select" name="drink">' + drinks.map(function (d) { return "<option>" + esc(d) + "</option>"; }).join("") + "</select></label>" +
      '<fieldset class="order__times"><legend>' + esc(o.timeLabel) + "</legend>" + o.times.map(function (t, i) {
        return '<label class="time"><input type="radio" name="time" value="' + esc(t) + '"' + (i === 1 ? " checked" : "") + "><span>" + esc(t) + "</span></label>";
      }).join("") + "</fieldset>" +
      '<label class="order__field"><span>' + esc(o.nameLabel) + '</span><input class="order__input" name="name" autocomplete="given-name" required></label>' +
      '<button class="button" type="submit">' + esc(o.button) + '</button><p class="order__msg" role="status" data-order-msg></p>' +
      '<p class="order__demo">' + esc(o.demo) + "</p></form></aside></section>";
  }

  function notFound() {
    var n = C.notFound;
    return '<section class="lost shell" aria-labelledby="lost-title"><div class="lost__art">' + stripes("arch") + '<span class="lost__code">404</span></div>' +
      '<div class="lost__copy"><h1 class="display lost__title" id="lost-title">' + esc(n.title) + '</h1><p>' + esc(n.text) + "</p>" +
      '<div class="actions"><a class="button" href="index.html">' + esc(n.home) + '</a><a class="button button--ghost" href="menu.html">' + esc(n.menu) + "</a></div></div></section>";
  }

  var main = document.getElementById("main");
  document.getElementById("masthead").innerHTML = header();
  document.getElementById("footer").innerHTML = footer();
  if (page === "home") main.innerHTML = hero() + board() + beans() + story() + visit() + newsletter();
  else if (page === "menu") main.innerHTML = menuPage();
  else if (page === "404") main.innerHTML = notFound();
  main.removeAttribute("aria-busy");

  /* Behaviour without a motion library: menu, bag, forms, tabs. */
  var menuBtn = document.querySelector("[data-menu]");
  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("menu-open", open);
  });

  var bag = 0, count = document.querySelector("[data-bag-count]");
  document.querySelectorAll("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () {
      var on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(on));
      b.textContent = on ? C.beans.added : C.beans.cta;
      bag += on ? 1 : -1;
      count.textContent = bag ? bag + (bag === 1 ? " bag" : " bags") + " in your order (demo)" : "";
    });
  });

  var letter = document.querySelector("[data-letter]");
  if (letter) letter.addEventListener("submit", function (e) {
    e.preventDefault();
    var input = letter.querySelector("input"), msg = letter.querySelector("[data-letter-msg]");
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    input.setAttribute("aria-invalid", String(!ok));
    msg.textContent = ok ? C.newsletter.success : C.newsletter.error;
    msg.className = "letter__msg " + (ok ? "is-ok" : "is-error");
    if (ok) input.value = "";
  });

  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    document.dispatchEvent(new CustomEvent("marigold:tab", { detail: tab.getAttribute("aria-controls") }));
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t); });
    t.addEventListener("keydown", function (e) {
      var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -1;
      if (j < 0) return;
      e.preventDefault(); j = (j + tabs.length) % tabs.length; tabs[j].focus(); select(tabs[j]);
    });
  });

  var order = document.querySelector("[data-order]");
  if (order) order.addEventListener("submit", function (e) {
    e.preventDefault();
    var o = C.menu.order, name = order.querySelector('[name="name"]'), msg = order.querySelector("[data-order-msg]");
    var btn = order.querySelector('button[type="submit"]');
    if (!name.value.trim()) { name.setAttribute("aria-invalid", "true"); msg.textContent = o.error; msg.className = "order__msg is-error"; name.focus(); return; }
    name.removeAttribute("aria-invalid");
    btn.disabled = true; btn.textContent = o.sending; msg.textContent = ""; msg.className = "order__msg";
    setTimeout(function () {
      btn.disabled = false; btn.textContent = o.button;
      var time = order.querySelector('[name="time"]:checked').value;
      msg.textContent = o.done + " " + order.querySelector("select").value + " for " + name.value.trim() + " at " + time + ".";
      msg.className = "order__msg is-ok";
    }, 900);
  });

  document.dispatchEvent(new CustomEvent("marigold:rendered"));
})();

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
