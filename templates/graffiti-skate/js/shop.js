/*
  shop.js: the shop behaviour, no library needed.
    - "Add +" puts a product in the sample cart; the count lives in localStorage when the browser allows it
      (a private window keeps it for the page only) and is announced in a toast;
    - the category filter on shop.html (also from ?cat=decks|wheels|apparel), with an empty state;
    - the lookbook hotspots: each "+" shows or hides its product label.
  The cart is a demo: connect it to your shop platform (see README).
  Original work for Cardzo. MIT licence.
*/
(function () {
  var KEY = "kerb-cart";
  var memory = 0;
  function read() { try { return parseInt(localStorage.getItem(KEY) || "0", 10) || 0; } catch (e) { return memory; } }
  function write(n) { memory = n; try { localStorage.setItem(KEY, String(n)); } catch (e) {} }

  function paint(bump) {
    var n = read();
    document.querySelectorAll("[data-cart-count]").forEach(function (el) { el.textContent = String(n); });
    document.querySelectorAll("[data-cart]").forEach(function (el) {
      el.setAttribute("aria-label", "Cart, " + n + (n === 1 ? " item" : " items"));
      if (bump) { el.removeAttribute("data-bump"); void el.offsetWidth; el.setAttribute("data-bump", ""); }
    });
  }

  var toastTimer;
  function toast(text) {
    var t = document.querySelector("[data-toast]");
    if (!t) return;
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  function filter(cat) {
    var grid = document.querySelector("[data-shop]");
    if (!grid) return;
    var shown = 0;
    grid.querySelectorAll(".product").forEach(function (p) {
      var on = cat === "all" || p.getAttribute("data-cat") === cat;
      p.hidden = !on;
      if (on) shown++;
    });
    document.querySelectorAll("[data-filter]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-filter") === cat ? "true" : "false"); });
    var empty = document.querySelector("[data-shop-empty]");
    if (empty) empty.hidden = shown > 0;
    var status = document.querySelector("[data-filter-status]");
    if (status) status.textContent = shown + (shown === 1 ? " product" : " products") + " shown";
  }

  document.addEventListener("click", function (e) {
    var add = e.target.closest("[data-add]");
    if (add) {
      write(read() + 1);
      paint(true);
      add.setAttribute("data-added", "");
      add.textContent = "Added";
      var name = add.closest(".product").querySelector("h3").textContent;
      toast(name + " is in your cart (sample)");
      setTimeout(function () { add.removeAttribute("data-added"); add.textContent = "Add +"; }, 1600);
      return;
    }
    var f = e.target.closest("[data-filter]");
    if (f) {
      var cat = f.getAttribute("data-filter");
      filter(cat);
      try { history.replaceState(null, "", cat === "all" ? location.pathname : "?cat=" + cat); } catch (err) {}
      return;
    }
    var hs = e.target.closest(".hotspot button");
    if (hs) {
      var open = hs.getAttribute("aria-expanded") !== "true";
      hs.setAttribute("aria-expanded", open ? "true" : "false");
      hs.textContent = open ? "×" : "+";
      var label = document.getElementById(hs.getAttribute("aria-controls"));
      if (label) label.toggleAttribute("data-show", open);
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    paint(false);
    var cat = new URLSearchParams(location.search).get("cat");
    if (cat && /^(decks|wheels|apparel)$/.test(cat)) filter(cat);
  });
})();
