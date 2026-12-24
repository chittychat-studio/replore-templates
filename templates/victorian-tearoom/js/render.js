/*
  render.js: builds every page from content.js with the engravings from js/ornaments.js.
  A classic deferred script, so it also works from disk (file://). The drawing-in of the
  engravings and the rising steam are added by js/motion.js (an ES module).
  The basket is kept in sessionStorage for the visit (demo only).
*/
(function () {
  var C = window.KETTLE, O = window.ORN;
  if (!C || !O) return;
  var page = document.body.getAttribute("data-page");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function link(l, cls) { return '<a class="' + (cls || "") + '" href="' + esc(l.href) + '">' + esc(l.label) + "</a>"; }
  function corners() { return O.corner("c-tl") + O.corner("c-tr") + O.corner("c-bl") + O.corner("c-br"); }
  function divider() { return '<div class="divider" aria-hidden="true">' + O.fleuron() + "</div>"; }
  function head(numeral, title, line, id) {
    return '<header class="sec-head"><p class="sec-head__num">' + esc(numeral) + '</p><h2 id="' + id + '">' + esc(title) + '</h2><p class="sec-head__line">' + esc(line) + "</p></header>";
  }

  var basket = [];
  try { basket = JSON.parse(sessionStorage.getItem("kettle-basket") || "[]"); } catch (e) { basket = []; }
  function save() { try { sessionStorage.setItem("kettle-basket", JSON.stringify(basket)); } catch (e) {} }

  function header() {
    var nav = C.nav.map(function (l) { return "<li>" + link(l, "nav__link") + "</li>"; }).join("");
    return '<div class="masthead__inner shell">' +
      '<a class="brand" href="index.html" aria-label="' + esc(C.site.name) + ', home">' + O.monogram(esc(C.site.monogram)) + "<span>" + esc(C.site.name) + "</span></a>" +
      '<nav class="nav" aria-label="Main"><ul role="list" class="nav__list" id="nav-list">' + nav + "</ul></nav>" +
      '<a class="basket-link" href="teas.html#basket">' + esc(C.basketLabel) + ' (<span data-basket-count>' + basket.length + "</span>)</a>" +
      '<a class="btn btn--green btn--small masthead__cta" href="' + esc(C.site.cta.href) + '">' + esc(C.site.cta.label) + "</a>" +
      '<button class="menu-button" type="button" aria-expanded="false" aria-controls="nav-list" data-menu>Menu</button></div>';
  }

  function footer() {
    return '<div class="shell footer__inner">' + divider() +
      '<div class="footer__brand">' + O.monogram(esc(C.site.monogram)) + '<p class="footer__name">' + esc(C.site.name) + "</p><p>" + esc(C.footer.line) + "</p></div>" +
      '<ul role="list" class="footer__links">' + C.footer.links.map(function (l) { return "<li>" + link(l) + "</li>"; }).join("") + "</ul>" +
      '<p class="footer__base">&copy; ' + C.site.year + " " + esc(C.site.name) + ". " + esc(C.site.sampleNotice) + "</p></div>";
  }

  function hero() {
    var h = C.hero;
    return '<section class="hero shell" aria-labelledby="hero-title"><div class="frame frame--hero">' + corners() + O.sprig("sprig--l") + O.sprig("sprig--r") +
      '<p class="smallcaps hero__kicker">' + esc(h.kicker) + "</p>" +
      O.teapot("hero__teapot", "An engraving of a steaming teapot") +
      '<h1 class="hero__title bill" id="hero-title"><span class="bill__small">' + esc(h.title.split(" ")[0]) + '</span> <span class="bill__big">' + esc(h.title.split(" ").slice(1).join(" ")) + "</span></h1>" +
      '<p class="hero__line">' + esc(h.line) + "</p>" +
      '<p class="hero__intro">' + esc(h.intro) + "</p>" +
      '<div class="actions"><a class="btn btn--green" href="' + esc(h.primary.href) + '">' + esc(h.primary.label) + '</a><a class="btn btn--line" href="' + esc(h.secondary.href) + '">' + esc(h.secondary.label) + "</a></div>" +
      '<p class="hero__foot smallcaps">' + h.foot.map(esc).join('<span aria-hidden="true">&#10086;</span>') + "</p>" +
      "</div></section>";
  }

  function fare() {
    var f = C.fare;
    var tiers = f.tiers.map(function (t) {
      return '<div class="tier"><h3 class="tier__name">' + esc(t.name) + '</h3><p class="tier__note">' + esc(t.note) + '</p><ul role="list">' +
        t.items.map(function (i) { return "<li><span>" + esc(i) + '</span><span class="leader" aria-hidden="true"></span><span class="tier__mark" aria-hidden="true">&#8258;</span></li>'; }).join("") + "</ul></div>";
    }).join("");
    var services = f.services.map(function (s) {
      return '<div class="service"><p class="smallcaps">' + esc(s.name) + '</p><p class="service__price"><span class="sr-only">Price: </span>&pound;' + esc(s.price) + '</p><p class="service__note">' + esc(s.note) + "</p></div>";
    }).join("");
    return '<section class="fare shell" id="fare" aria-labelledby="fare-title">' + divider() + head(f.numeral, f.title, f.line, "fare-title") +
      '<div class="fare__grid"><figure class="oval">' + '<img src="' + esc(f.image.src) + '" alt="' + esc(f.image.alt) + '" width="' + f.image.width + '" height="' + f.image.height + '" loading="lazy" decoding="async"><figcaption>' + esc(f.image.caption) + "</figcaption></figure>" +
      '<div class="frame menu-card">' + corners() + '<p class="smallcaps menu-card__title">' + esc(f.card) + "</p>" + tiers +
      '<div class="services">' + services + "</div><p class=\"fine\">" + esc(f.note) + "</p></div></div></section>";
  }

  function tin(t, i) {
    var inBasket = basket.indexOf(t.name) !== -1, L = C.teas.labels;
    return '<article class="tin" data-kind="' + t.kind + '"><div class="tin__label">' +
      '<p class="smallcaps tin__no">' + esc(t.no) + "</p>" + O.leaf("tin__leaf") +
      '<h3 class="tin__name">' + esc(t.name) + '</h3><p class="tin__note">' + esc(t.note) + "</p>" +
      '<dl class="tin__facts"><div><dt>' + esc(L.origin) + "</dt><dd>" + esc(t.origin) + "</dd></div><div><dt>" + esc(L.steep) + "</dt><dd>" + esc(t.steep) + "</dd></div><div><dt>" + esc(L.water) + "</dt><dd>" + esc(t.water) + "</dd></div></dl>" +
      '<p class="tin__price">&pound;' + esc(t.price) + '</p><button class="btn btn--line btn--small" type="button" data-add="' + esc(t.name) + '" aria-pressed="' + inBasket + '">' + esc(inBasket ? C.teas.added : C.teas.add) + "</button></div></article>";
  }

  function teas() {
    var t = C.teas;
    return '<section class="teas shell" aria-labelledby="teas-title">' + divider() + head(t.numeral, t.title, t.line, "teas-title") +
      '<div class="tins">' + t.items.filter(function (x) { return x.featured; }).map(tin).join("") + "</div>" +
      '<p class="center">' + link(t.link, "btn btn--line") + "</p></section>";
  }

  function room() {
    var r = C.room;
    return '<section class="room shell" id="room" aria-labelledby="room-title">' + divider() +
      '<div class="room__grid"><figure class="oval oval--tall"><img src="' + esc(r.image.src) + '" alt="' + esc(r.image.alt) + '" width="' + r.image.width + '" height="' + r.image.height + '" loading="lazy" decoding="async"><figcaption>' + esc(r.image.caption) + "</figcaption></figure>" +
      '<div class="room__copy"><p class="sec-head__num">' + esc(r.numeral) + '</p><h2 id="room-title">' + esc(r.title) + '</h2><p class="sec-head__line">' + esc(r.line) + "</p>" +
      r.paragraphs.map(function (p, i) { return '<p class="' + (i === 0 ? "dropcap" : "") + '">' + esc(p) + "</p>"; }).join("") +
      '<blockquote class="pull">' + esc(r.quote) + "</blockquote></div></div></section>";
  }

  function visit() {
    var v = C.visit, f = v.form;
    var hours = v.hours.map(function (h) { return '<tr><th scope="row">' + esc(h.day) + '</th><td><span class="leader" aria-hidden="true"></span></td><td>' + esc(h.time) + "</td></tr>"; }).join("");
    var opt = function (arr) { return arr.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join(""); };
    return '<section class="visit shell" id="visit" aria-labelledby="visit-title">' + divider() + head(v.numeral, v.title, v.line, "visit-title") +
      '<div class="visit__grid"><div class="frame hours-card">' + corners() + '<h3 class="smallcaps">' + esc(v.hoursTitle) + '</h3><table class="hours"><caption class="sr-only">' + esc(v.hoursTitle) + "</caption><tbody>" + hours + "</tbody></table>" +
      '<h3 class="smallcaps">' + esc(v.addressTitle) + '</h3><address>' + v.address.map(esc).join("<br>") + "<br>" + esc(C.site.phone) + "</address></div>" +
      '<form class="frame booking" novalidate data-booking>' + corners() + '<h3 class="booking__title">' + esc(f.title) + '</h3><p class="fine">' + esc(f.note) + "</p>" +
      '<div class="booking__grid"><label><span class="smallcaps">' + esc(f.date) + '</span><input type="date" name="date" required></label>' +
      '<label><span class="smallcaps">' + esc(f.time) + '</span><select name="time">' + opt(f.times) + "</select></label>" +
      '<label><span class="smallcaps">' + esc(f.guests) + '</span><select name="guests">' + opt(f.guestOptions) + "</select></label>" +
      '<label><span class="smallcaps">' + esc(f.service) + '</span><select name="service">' + opt(C.fare.services.map(function (s) { return s.name; })) + "</select></label>" +
      '<label><span class="smallcaps">' + esc(f.name) + '</span><input name="name" autocomplete="name" required></label>' +
      '<label><span class="smallcaps">' + esc(f.email) + '</span><input type="email" name="email" autocomplete="email" required></label></div>' +
      '<button class="btn btn--green" type="submit">' + esc(f.button) + '</button><p class="booking__msg" role="status" data-booking-msg></p><p class="fine">' + esc(f.demo) + "</p></form></div></section>";
  }

  function epigraph() {
    var e = C.epigraph;
    return '<section class="epigraph shell" aria-label="From a guest">' + O.cup("epigraph__cup") + '<figure><blockquote>' + esc(e.text) + '</blockquote><figcaption class="smallcaps">' + esc(e.who) + "</figcaption></figure></section>";
  }

  function teasPage() {
    var t = C.teas, p = C.teasPage;
    var filters = t.filters.map(function (f, i) { return '<button class="tab" type="button" data-filter="' + f.key + '" aria-pressed="' + (i === 0) + '">' + esc(f.label) + "</button>"; }).join("");
    return '<section class="page-head shell" aria-labelledby="page-title"><div class="frame frame--head">' + corners() +
      '<div class="page-head__grid"><div><p class="smallcaps">' + esc(C.site.name) + '</p><h1 class="hero__title page-head__title" id="page-title">' + esc(p.title) + '</h1><p class="hero__line">' + esc(p.line) + "</p><p>" + esc(p.intro) + "</p></div>" +
      '<figure class="oval oval--wide"><img src="' + esc(p.image.src) + '" alt="' + esc(p.image.alt) + '" width="' + p.image.width + '" height="' + p.image.height + '"></figure></div></div></section>' +
      '<section class="merchant shell" aria-label="Teas"><div><div class="tabs" role="group" aria-label="Kinds of tea">' + filters + "</div>" +
      '<div class="tins tins--all" data-tins>' + t.items.map(tin).join("") + '</div><p class="empty" data-empty hidden>' + esc(p.empty) + '</p><p class="fine">' + esc(t.note) + "</p></div>" +
      '<aside class="frame basket" id="basket" aria-labelledby="basket-title">' + corners() + '<h2 id="basket-title" class="basket__title">' + esc(p.basketTitle) + '</h2><ul role="list" class="basket__list" data-basket-list></ul>' +
      '<p class="fine" data-basket-empty>' + esc(p.basketEmpty) + '</p><p class="basket__total"><span class="smallcaps">' + esc(p.total) + '</span><strong data-basket-total>&pound;0.00</strong></p>' +
      '<button class="btn btn--green" type="button" data-checkout>' + esc(p.checkout) + '</button><p class="fine" role="status" data-checkout-msg></p></aside></section>';
  }

  function notFound() {
    var n = C.notFound;
    return '<section class="lost shell" aria-labelledby="lost-title"><div class="frame frame--hero">' + corners() + O.cup("lost__cup", "An engraving of a steaming teacup") +
      '<p class="smallcaps">Error 404</p><h1 class="hero__title lost__title" id="lost-title">' + esc(n.title) + '</h1><p class="hero__line">' + esc(n.line) + '</p><p class="hero__intro">' + esc(n.text) + "</p>" +
      '<div class="actions"><a class="btn btn--green" href="index.html">' + esc(n.home) + '</a><a class="btn btn--line" href="teas.html">' + esc(n.teas) + "</a></div></div></section>";
  }

  var main = document.getElementById("main");
  document.getElementById("masthead").innerHTML = header();
  document.getElementById("footer").innerHTML = footer();
  if (page === "home") main.innerHTML = hero() + fare() + teas() + room() + visit() + epigraph();
  else if (page === "teas") main.innerHTML = teasPage();
  else if (page === "404") main.innerHTML = notFound();
  main.removeAttribute("aria-busy");

  /* Behaviour */
  var menuBtn = document.querySelector("[data-menu]");
  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("menu-open", open);
  });

  function price(name) { var t = C.teas.items.filter(function (x) { return x.name === name; })[0]; return t ? parseFloat(t.price) : 0; }
  function renderBasket() {
    document.querySelectorAll("[data-basket-count]").forEach(function (el) { el.textContent = basket.length; });
    document.querySelectorAll("[data-add]").forEach(function (b) {
      var on = basket.indexOf(b.getAttribute("data-add")) !== -1;
      b.setAttribute("aria-pressed", String(on)); b.textContent = on ? C.teas.added : C.teas.add;
    });
    var list = document.querySelector("[data-basket-list]");
    if (!list) return;
    list.innerHTML = basket.map(function (n, i) { return '<li><span>' + esc(n) + '</span><span>&pound;' + price(n).toFixed(2) + '</span><button type="button" class="linkish" data-remove="' + i + '">Remove</button></li>'; }).join("");
    document.querySelector("[data-basket-empty]").hidden = basket.length > 0;
    document.querySelector("[data-basket-total]").textContent = "£" + basket.reduce(function (s, n) { return s + price(n); }, 0).toFixed(2);
    list.querySelectorAll("[data-remove]").forEach(function (b) { b.addEventListener("click", function () { basket.splice(+b.getAttribute("data-remove"), 1); save(); renderBasket(); }); });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (!b) return;
    var n = b.getAttribute("data-add"), i = basket.indexOf(n);
    if (i === -1) basket.push(n); else basket.splice(i, 1);
    save(); renderBasket();
    document.dispatchEvent(new CustomEvent("kettle:basket"));
  });
  renderBasket();

  document.querySelectorAll("[data-filter]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-filter"), shown = 0;
      document.querySelectorAll("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      document.querySelectorAll("[data-tins] .tin").forEach(function (t) { var ok = k === "all" || t.getAttribute("data-kind") === k; t.hidden = !ok; if (ok) shown++; });
      document.querySelector("[data-empty]").hidden = shown > 0;
      document.dispatchEvent(new CustomEvent("kettle:filtered"));
    });
  });
  var checkout = document.querySelector("[data-checkout]");
  if (checkout) checkout.addEventListener("click", function () {
    document.querySelector("[data-checkout-msg]").textContent = basket.length ? C.teasPage.demo : C.teasPage.basketEmpty;
  });

  var form = document.querySelector("[data-booking]");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = C.visit.form, msg = form.querySelector("[data-booking-msg]"), btn = form.querySelector('button[type="submit"]');
    var bad = [];
    ["date", "name"].forEach(function (n) { var el = form.elements[n]; var ok = !!el.value.trim(); el.setAttribute("aria-invalid", String(!ok)); if (!ok) bad.push(el); });
    var em = form.elements.email, emOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim());
    em.setAttribute("aria-invalid", String(!emOk)); if (!emOk) bad.push(em);
    if (bad.length) { msg.textContent = f.error; msg.className = "booking__msg is-error"; bad[0].focus(); return; }
    btn.disabled = true; btn.textContent = f.sending; msg.textContent = ""; msg.className = "booking__msg";
    setTimeout(function () { btn.disabled = false; btn.textContent = f.button; msg.textContent = f.done; msg.className = "booking__msg is-ok"; }, 900);
  });

  document.dispatchEvent(new CustomEvent("kettle:rendered"));
})();

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
