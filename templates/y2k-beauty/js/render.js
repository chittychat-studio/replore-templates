/*
  render.js: builds every page from content.js. A classic deferred script, so it also works
  from disk (file://). Motion is layered on by js/motion.js (an ES module).
  The bag is kept in sessionStorage (demo only), so it follows you from the home page to the shop.
*/
(function () {
  var C = window.GLOSSLAB;
  if (!C) return;
  var page = document.body.getAttribute("data-page");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function link(l, cls) { return '<a class="' + (cls || "") + '" href="' + esc(l.href) + '">' + esc(l.label) + "</a>"; }

  /* A heading with one chrome word. */
  function chromeHeading(tag, id, text, word, cls) {
    var i = word ? text.indexOf(word) : -1;
    var inner = i < 0 ? esc(text) : esc(text.slice(0, i)) + '<span class="chrome">' + esc(word) + "</span>" + esc(text.slice(i + word.length));
    return "<" + tag + ' id="' + id + '" class="' + (cls || "") + '">' + inner + "</" + tag + ">";
  }

  /* Products drawn in CSS: a gloss tube, a mist bottle or a balm pot, in the shade's colour. */
  function product(kind, hex, label) {
    var style = ' style="--shade:' + esc(hex) + '"';
    if (kind === "mist") return '<span class="prod prod--mist"' + style + ' aria-hidden="true"><span class="prod__cap"></span><span class="prod__body"><span class="prod__fill"></span><span class="prod__label">' + esc(label) + "</span></span></span>";
    if (kind === "pot") return '<span class="prod prod--pot"' + style + ' aria-hidden="true"><span class="prod__lid"></span><span class="prod__body"><span class="prod__fill"></span><span class="prod__label">' + esc(label) + "</span></span></span>";
    return '<span class="prod prod--tube"' + style + ' aria-hidden="true"><span class="prod__cap"></span><span class="prod__body"><span class="prod__fill"></span><span class="prod__label">' + esc(label) + "</span></span></span>";
  }

  function sparkle(cls) {
    return '<svg class="sparkle ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z"/></svg>';
  }

  /* The liquid chrome blob: circles merged by an SVG goo filter, moved by Motion. */
  function blob() {
    return '<div class="blob" aria-hidden="true">' +
      '<svg width="0" height="0" class="blob__defs"><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b"/>' +
      '<feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" result="g"/><feComposite in="SourceGraphic" in2="g" operator="atop"/></filter></svg>' +
      '<div class="blob__goo"><span class="drop drop--1"></span><span class="drop drop--2"></span><span class="drop drop--3"></span><span class="drop drop--4"></span><span class="drop drop--5"></span></div>' +
      "</div>";
  }

  /* Bag (demo): sessionStorage so it survives the page change. */
  var bag = [];
  try { bag = JSON.parse(sessionStorage.getItem("glosslab-bag") || "[]"); } catch (e) { bag = []; }
  function saveBag() { try { sessionStorage.setItem("glosslab-bag", JSON.stringify(bag)); } catch (e) {} }
  function bagCount() { return bag.reduce(function (n, it) { return n + it.qty; }, 0); }

  var themeIcon = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><g class="sun" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></g><path class="moon" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor"/></svg>';

  function header() {
    var nav = C.nav.map(function (l) { return "<li>" + link(l, "nav__link") + "</li>"; }).join("");
    return '<div class="masthead__inner shell">' +
      '<a class="wordmark" href="index.html" aria-label="' + esc(C.site.name) + ', home">' + esc(C.site.name) + "</a>" +
      '<nav class="nav" aria-label="Main"><ul role="list" class="nav__list" id="nav-list">' + nav + "</ul></nav>" +
      '<div class="masthead__actions">' +
      '<button class="theme-toggle" type="button" data-theme-toggle aria-label="Dark theme">' + themeIcon + "</button>" +
      '<a class="bag-pill" href="shop.html#bag" data-bag-pill>' + esc(C.bagLabel) + ' (<span data-bag-count>' + bagCount() + "</span>)</a>" +
      '<button class="menu-button" type="button" aria-expanded="false" aria-controls="nav-list" data-menu><span class="sr-only">Menu</span><span class="menu-button__bars" aria-hidden="true"></span></button>' +
      "</div></div>";
  }

  function footer() {
    var cols = C.footer.columns.map(function (c) {
      return '<div class="footer__col"><h2 class="footer__title">' + esc(c.title) + '</h2><ul role="list">' + c.links.map(function (l) { return "<li>" + link(l) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    return infobar() + '<div class="shell"><p class="footer__word chrome" aria-hidden="true">' + esc(C.site.name) + '</p><div class="footer__top">' + cols + "</div>" +
      '<div class="footer__base"><p>&copy; ' + C.site.year + " " + esc(C.site.name) + "</p><p>" + esc(C.site.sampleNotice) + "</p></div></div>";
  }

  function globe() {
    var lines = "";
    for (var i = 1; i < 6; i++) lines += '<ellipse cx="100" cy="100" rx="' + (i * 16.6) + '" ry="96" />';
    for (var j = -3; j <= 3; j++) { var y = 100 + j * 26, r = Math.sqrt(96 * 96 - (j * 26) * (j * 26)); lines += '<ellipse cx="100" cy="' + y + '" rx="' + r.toFixed(1) + '" ry="' + (r * 0.12).toFixed(1) + '" />'; }
    return '<svg class="globe" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" />' + lines + "</svg>";
  }
  function margins() {
    var t = esc(C.margin + C.margin + C.margin);
    return '<p class="margin-text margin-text--l" aria-hidden="true">' + t + '</p><p class="margin-text margin-text--r" aria-hidden="true">' + t + "</p>";
  }
  function infobar() {
    return '<dl class="infobar shell">' + C.infobar.map(function (c) { return "<div><dt>" + esc(c.k) + "</dt><dd>" + esc(c.v) + "</dd></div>"; }).join("") + "</dl>";
  }

  function hero() {
    var h = C.hero;
    var title = '<span class="hero__line">' + esc(h.title[0]) + '</span> <span class="hero__line">' + esc(h.title[1]) + ' <span class="chrome">' + esc(h.title[2]) + "</span></span>";
    var tubes = h.tubes.map(function (t, i) { return '<div class="hero__tube hero__tube--' + (i + 1) + '">' + product("tube", t.hex, t.name) + "</div>"; }).join("");
    return '<div class="hero-wrap">' + margins() + '<section class="hero shell" aria-labelledby="hero-title">' +
      '<div class="hero__copy"><h1 class="display hero__title" id="hero-title">' + title + "</h1>" +
      '<p class="hero__intro">' + esc(h.intro) + "</p>" +
      '<div class="actions"><a class="button button--candy" href="' + esc(h.primary.href) + '">' + esc(h.primary.label) + '</a><a class="button button--chrome" href="' + esc(h.secondary.href) + '">' + esc(h.secondary.label) + "</a></div></div>" +
      '<div class="hero__art" role="img" aria-label="Three Gloss Lab tubes in Bubble, Ice Pop and Melon, floating in front of a liquid chrome shape">' + globe() + blob() + tubes +
      sparkle("sparkle--1") + sparkle("sparkle--2") + sparkle("sparkle--3") + "</div>" +
      "</section></div>" +
      '<div class="ticker" aria-label="Good to know"><div class="ticker__track">' + [0, 1].map(function (k) {
        return '<ul role="list" class="ticker__list"' + (k ? ' aria-hidden="true"' : "") + ">" + C.ticker.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
      }).join("") + "</div></div>";
  }

  function card(it, i) {
    var inBag = bag.some(function (b) { return b.key === it.name + it.shade; });
    return '<article class="card card--' + (it.band || "pink") + '" data-kind="' + it.kind + '" data-price="' + it.price + '" data-i="' + i + '">' +
      (it.note ? '<span class="card__note">' + esc(it.note) + "</span>" : "") +
      '<div class="card__stage">' + product(it.kind, it.hex, C.site.name) + "</div>" +
      '<div class="card__info"><div class="card__row"><h3>' + esc(it.name) + '</h3><span class="card__price">$' + it.price + "</span></div>" +
      '<p class="card__shade"><span class="swatch-dot" style="--shade:' + esc(it.hex) + '"></span>' + esc(it.shade) + "</p>" +
      '<button class="button button--small button--candy card__add" type="button" data-add="' + esc(it.name) + "|" + esc(it.shade) + "|" + it.price + "|" + esc(it.hex) + '" aria-pressed="' + inBag + '">' + esc(inBag ? C.bestsellers.added : C.bestsellers.add) + "</button></div></article>";
  }

  function bestsellers() {
    var b = C.bestsellers;
    return '<section class="best shell" aria-labelledby="best-title"><div class="head">' +
      chromeHeading("h2", "best-title", b.title, b.chromeWord) + link(b.link, "head__link") + "</div>" +
      '<div class="best__grid">' + b.items.map(card).join("") + "</div></section>";
  }

  function shades() {
    var s = C.shades, first = s.items[0];
    var drops = s.items.map(function (it, i) {
      return '<button class="drop-swatch" type="button" role="radio" aria-checked="' + (i === 0) + '" data-shade="' + i + '" style="--shade:' + esc(it.hex) + '"><span class="drop-swatch__drop" aria-hidden="true"></span><span class="drop-swatch__name">' + esc(it.name) + "</span></button>";
    }).join("");
    return '<section class="shades" id="shades" aria-labelledby="shades-title"><div class="shell shades__inner">' +
      '<div class="shades__head">' + chromeHeading("h2", "shades-title", s.title, s.chromeWord) + "<p>" + esc(s.intro) + "</p></div>" +
      '<div class="shades__row" role="radiogroup" aria-label="Shades">' + drops + "</div>" +
      '<div class="shades__result"><div class="shades__tube" data-shade-tube>' + product("tube", first.hex, C.site.name) + "</div>" +
      '<div class="shades__text"><p class="shades__label">Selected shade</p><p class="shades__name" data-shade-name aria-live="polite">' + esc(first.name) + '</p><p class="shades__note" data-shade-note>' + esc(first.note) + "</p>" +
      '<button class="button button--candy" type="button" data-shade-add>' + esc(s.cta) + "</button></div></div>" +
      "</div></section>";
  }

  function formula() {
    var f = C.formula;
    return '<section class="formula shell" id="formula" aria-labelledby="formula-title">' +
      '<div class="formula__copy">' + chromeHeading("h2", "formula-title", f.title, f.chromeWord) +
      '<ol class="points" role="list">' + f.points.map(function (p) {
        return '<li class="point"><span class="point__n chrome">' + esc(p.n) + '</span><div><h3>' + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></div></li>";
      }).join("") + "</ol></div>" +
      '<figure class="formula__media"><img src="' + esc(f.image.src) + '" alt="' + esc(f.image.alt) + '" width="' + f.image.width + '" height="' + f.image.height + '" loading="lazy" decoding="async">' + sparkle("sparkle--fig") + "</figure></section>";
  }

  function club() {
    var c = C.club;
    return '<section class="club shell" id="club" aria-labelledby="club-title">' +
      '<div class="club__copy">' + chromeHeading("h2", "club-title", c.title, c.chromeWord) + "<p>" + esc(c.intro) + "</p>" +
      '<ul class="perks" role="list">' + c.perks.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
      '<a class="button button--candy" href="#club">' + esc(c.cta) + "</a></div>" +
      '<div class="holo" data-holo role="img" aria-label="The Gloss Club membership card (sample)"><div class="holo__card">' +
      '<span class="holo__brand">' + esc(C.site.name) + '</span><span class="holo__label">' + esc(c.card.label) + "</span>" +
      '<span class="holo__chip"></span><span class="holo__name">' + esc(c.card.name) + '</span><span class="holo__num">' + esc(c.card.number) + "</span>" +
      sparkle("sparkle--card") + "</div></div></section>";
  }

  function reviews() {
    var r = C.reviews;
    return '<section class="reviews shell" aria-labelledby="reviews-title"><div class="head"><h2 id="reviews-title">' + esc(r.title) + '</h2><p class="head__note">' + esc(r.note) + "</p></div>" +
      '<div class="reviews__grid">' + r.items.map(function (it, i) {
        return '<figure class="bubble bubble--' + (i + 1) + '"><blockquote>' + esc(it.text) + "</blockquote><figcaption>" + esc(it.who) + "</figcaption></figure>";
      }).join("") + "</div></section>";
  }

  function newsletter() {
    var n = C.newsletter;
    return '<section class="letterbox shell" aria-labelledby="drop-title"><div class="letterbox__inner">' + sparkle("sparkle--nl") +
      chromeHeading("h2", "drop-title", n.title, "drop") + "<p>" + esc(n.text) + "</p>" +
      '<form class="letterbox__form" novalidate data-letter><label class="sr-only" for="nl-email">' + esc(n.label) + '</label><input class="letterbox__input" id="nl-email" type="email" autocomplete="email" placeholder="' + esc(n.placeholder) + '" required>' +
      '<button class="button button--ink" type="submit">' + esc(n.button) + '</button><p class="letterbox__msg" role="status" data-letter-msg></p></form></div></section>';
  }

  function shopPage() {
    var s = C.shop;
    var filters = s.filters.map(function (f, i) { return '<button class="chip" type="button" data-filter="' + f.key + '" aria-pressed="' + (i === 0) + '">' + esc(f.label) + "</button>"; }).join("");
    var sorts = s.sorts.map(function (o) { return '<option value="' + o.key + '">' + esc(o.label) + "</option>"; }).join("");
    var bands = ["pink", "ice", "peach", "mint"];
    var cards = s.items.map(function (it, i) { var x = Object.assign({}, it, { band: bands[i % 4] }); return card(x, i); }).join("");
    return '<section class="shop-hero shell" aria-labelledby="shop-title"><div><h1 class="display shop-hero__title" id="shop-title">' + esc(s.title).replace("everything", '<span class="chrome">everything</span>') + "</h1><p>" + esc(s.intro) + "</p></div>" +
      '<figure class="shop-hero__media"><img src="assets/swatches.webp" alt="Swatches of pink, coral and red gloss" width="1200" height="800"></figure></section>' +
      '<section class="shop shell" aria-label="Products"><div class="shop__main"><div class="shop__tools"><div class="chips" role="group" aria-label="Filter">' + filters + "</div>" +
      '<label class="sort"><span>' + esc(s.sortLabel) + '</span><select data-sort>' + sorts + "</select></label></div>" +
      '<div class="shop__grid" data-grid>' + cards + "</div><p class=\"shop__note\">" + esc(s.note) + "</p></div>" +
      '<aside class="bag" id="bag" aria-labelledby="bag-title"><h2 id="bag-title">' + esc(s.bagTitle) + '</h2><ul class="bag__list" role="list" data-bag-list></ul>' +
      '<p class="bag__empty" data-bag-empty>' + esc(s.bagEmpty) + "</p>" +
      '<div class="bag__total"><span>' + esc(s.subtotal) + '</span><strong data-bag-total>$0</strong></div>' +
      '<button class="button button--ink" type="button" data-checkout>' + esc(s.checkout) + '</button><p class="bag__msg" role="status" data-checkout-msg></p></aside></section>';
  }

  function notFound() {
    var n = C.notFound;
    return '<section class="lost shell" aria-labelledby="lost-title"><div class="lost__art">' + blob() + '<span class="lost__code chrome">404</span>' + sparkle("sparkle--1") + sparkle("sparkle--2") + "</div>" +
      '<div class="lost__copy"><h1 class="display lost__title" id="lost-title">' + n.title.map(esc).join(" ") + "</h1><p>" + esc(n.text) + "</p>" +
      '<div class="actions"><a class="button button--candy" href="index.html">' + esc(n.home) + '</a><a class="button button--chrome" href="shop.html">' + esc(n.shop) + "</a></div></div></section>";
  }

  var main = document.getElementById("main");
  document.getElementById("masthead").innerHTML = header();
  document.getElementById("footer").innerHTML = footer();
  if (page === "home") main.innerHTML = hero() + bestsellers() + shades() + formula() + club() + reviews() + newsletter();
  else if (page === "shop") main.innerHTML = shopPage();
  else if (page === "404") main.innerHTML = notFound();
  main.removeAttribute("aria-busy");

  /* Behaviour --------------------------------------------------------------------------------- */
  var menuBtn = document.querySelector("[data-menu]");
  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("menu-open", open);
  });

  function renderBag() {
    document.querySelectorAll("[data-bag-count]").forEach(function (el) { el.textContent = bagCount(); });
    var list = document.querySelector("[data-bag-list]");
    if (!list) return;
    list.innerHTML = bag.map(function (it, i) {
      return '<li class="bag__item"><span class="swatch-dot" style="--shade:' + esc(it.hex) + '"></span><span class="bag__name">' + esc(it.name) + "<small>" + esc(it.shade) + " x " + it.qty + '</small></span><span>$' + it.price * it.qty + '</span><button type="button" class="bag__remove" data-remove="' + i + '" aria-label="Remove ' + esc(it.name + " " + it.shade) + '">Remove</button></li>';
    }).join("");
    document.querySelector("[data-bag-empty]").hidden = bag.length > 0;
    document.querySelector("[data-bag-total]").textContent = "$" + bag.reduce(function (n, it) { return n + it.price * it.qty; }, 0);
    list.querySelectorAll("[data-remove]").forEach(function (b) {
      b.addEventListener("click", function () { bag.splice(+b.getAttribute("data-remove"), 1); saveBag(); renderBag(); syncButtons(); });
    });
  }
  function syncButtons() {
    document.querySelectorAll("[data-add]").forEach(function (b) {
      var p = b.getAttribute("data-add").split("|");
      var on = bag.some(function (x) { return x.key === p[0] + p[1]; });
      b.setAttribute("aria-pressed", String(on));
      b.textContent = on ? C.bestsellers.added : C.bestsellers.add;
    });
  }
  function addToBag(name, shade, price, hex) {
    var key = name + shade, found = bag.filter(function (x) { return x.key === key; })[0];
    if (found) found.qty += 1; else bag.push({ key: key, name: name, shade: shade, price: +price, hex: hex, qty: 1 });
    saveBag(); renderBag(); syncButtons();
    document.dispatchEvent(new CustomEvent("glosslab:bag"));
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (!b) return;
    var p = b.getAttribute("data-add").split("|");
    if (b.getAttribute("aria-pressed") === "true") {
      bag = bag.filter(function (x) { return x.key !== p[0] + p[1]; }); saveBag(); renderBag(); syncButtons();
    } else addToBag(p[0], p[1], p[2], p[3]);
  });

  /* Shade finder */
  var current = 0;
  document.querySelectorAll("[data-shade]").forEach(function (b) {
    b.addEventListener("click", function () {
      current = +b.getAttribute("data-shade");
      var it = C.shades.items[current];
      document.querySelectorAll("[data-shade]").forEach(function (x) { x.setAttribute("aria-checked", String(x === b)); });
      document.querySelector("[data-shade-name]").textContent = it.name;
      document.querySelector("[data-shade-note]").textContent = it.note;
      document.dispatchEvent(new CustomEvent("glosslab:shade", { detail: it }));
      if (!window.__glossMotion) document.querySelector("[data-shade-tube] .prod").style.setProperty("--shade", it.hex);
    });
    b.addEventListener("keydown", function (e) {
      var all = Array.prototype.slice.call(document.querySelectorAll("[data-shade]")), i = all.indexOf(b);
      var j = e.key === "ArrowRight" || e.key === "ArrowDown" ? i + 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i - 1 : -1;
      if (j < 0 && e.key !== "ArrowLeft" && e.key !== "ArrowUp") return;
      e.preventDefault(); j = (j + all.length) % all.length; all[j].focus(); all[j].click();
    });
  });
  var shadeAdd = document.querySelector("[data-shade-add]");
  if (shadeAdd) shadeAdd.addEventListener("click", function () { var it = C.shades.items[current]; addToBag("Jelly Gloss", it.name, 18, it.hex); shadeAdd.textContent = "Added: " + it.name; });

  var letter = document.querySelector("[data-letter]");
  if (letter) letter.addEventListener("submit", function (e) {
    e.preventDefault();
    var input = letter.querySelector("input"), msg = letter.querySelector("[data-letter-msg]");
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    input.setAttribute("aria-invalid", String(!ok));
    msg.textContent = ok ? C.newsletter.success : C.newsletter.error;
    msg.className = "letterbox__msg " + (ok ? "is-ok" : "is-error");
    if (ok) input.value = "";
  });

  /* Shop: filter and sort */
  var grid = document.querySelector("[data-grid]");
  if (grid) {
    var filter = "all", sort = "featured";
    var apply = function () {
      var cards = Array.prototype.slice.call(grid.children);
      cards.forEach(function (c) { c.hidden = !(filter === "all" || c.getAttribute("data-kind") === filter); });
      cards.sort(function (a, b) {
        if (sort === "low") return a.getAttribute("data-price") - b.getAttribute("data-price");
        if (sort === "high") return b.getAttribute("data-price") - a.getAttribute("data-price");
        return a.getAttribute("data-i") - b.getAttribute("data-i");
      }).forEach(function (c) { grid.appendChild(c); });
      document.dispatchEvent(new CustomEvent("glosslab:filtered"));
    };
    document.querySelectorAll("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        filter = b.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        apply();
      });
    });
    document.querySelector("[data-sort]").addEventListener("change", function (e) { sort = e.target.value; apply(); });
    document.querySelector("[data-checkout]").addEventListener("click", function () {
      var msg = document.querySelector("[data-checkout-msg]");
      msg.textContent = bag.length ? "Demo store: connect your checkout to take payment." : C.shop.bagEmpty;
    });
  }
  renderBag();

  document.dispatchEvent(new CustomEvent("glosslab:rendered"));
})();

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
