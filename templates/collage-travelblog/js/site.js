/*
  site.js: what every Far Margins page needs, with or without motion. Classic script (works from disk too).
    - theme toggle (remembered in localStorage when available; ?theme=dark also works)
    - small-screen menu (Escape closes it, focus returns to the button)
    - trip filter with an empty state, packing list totals, the postcard turn, the sample form
  UI motion uses Motion 14.6.0 (window.Motion) when it is loaded and motion is allowed.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var root = document.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function M() { return !reduce && window.Motion && window.Motion.animate ? window.Motion : null; }
  try {
    var q = new URLSearchParams(location.search).get("theme");
    if (q === "light" || q === "dark") root.setAttribute("data-theme", q);
  } catch (e) {}

  function theme() { return root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }
  function syncToggles() {
    var dark = theme() === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", dark ? "true" : "false");
      b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-theme-toggle]");
    if (t) {
      var next = theme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("fm-theme", next); } catch (err) {}
      syncToggles();
      return;
    }
    var m = e.target.closest("[data-menu-toggle]");
    if (m) {
      var nav = document.getElementById(m.getAttribute("aria-controls"));
      var open = m.getAttribute("aria-expanded") !== "true";
      m.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("is-open", open);
      return;
    }
    if (e.target.closest(".fm-nav a")) {
      var mb = document.querySelector("[data-menu-toggle]");
      if (mb && mb.getAttribute("aria-expanded") === "true") mb.click();
    }
    var chip = e.target.closest("[data-filter]");
    if (chip) filterTrips(chip);
    var turn = e.target.closest("[data-turn]");
    if (turn) turnCard(turn);
    if (e.target.closest("[data-unpack]")) {
      document.querySelectorAll(".fm-slip input").forEach(function (i) { i.checked = false; });
      packTotals();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var mb = document.querySelector('[data-menu-toggle][aria-expanded="true"]');
    if (mb) { mb.click(); mb.focus(); }
  });

  /* trips: tags that do not match lift off the line, then leave the layout */
  function filterTrips(chip) {
    var f = chip.getAttribute("data-filter");
    document.querySelectorAll("[data-filter]").forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
    var tags = document.querySelectorAll("[data-tags] .fm-ltag"), shown = 0;
    tags.forEach(function (li) {
      var hit = f === "all" || (" " + li.getAttribute("data-kind") + " ").indexOf(" " + f + " ") > -1;
      if (hit) {
        shown++;
        if (li.hidden) {
          li.hidden = false; li.classList.add("is-out");
          requestAnimationFrame(function () { requestAnimationFrame(function () { li.classList.remove("is-out"); }); });
        }
      } else if (!li.hidden) {
        if (reduce) { li.hidden = true; return; }
        li.classList.add("is-out");
        setTimeout(function () { if (li.classList.contains("is-out")) li.hidden = true; }, 240);
      }
    });
    var empty = document.querySelector("[data-tags-empty]");
    if (empty) empty.hidden = shown > 0;
  }

  /* the postcard: Motion turns it with a slight lift; without Motion the CSS transition does it */
  function turnCard(btn) {
    var card = document.querySelector("[data-postcard]");
    if (!card) return;
    var on = !card.classList.contains("is-turned");
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.textContent = on ? "Turn it back" : "Turn it over";
    var front = card.querySelector(".fm-postcard__front"), back = card.querySelector(".fm-postcard__back");
    front.setAttribute("aria-hidden", on ? "true" : "false");
    back.setAttribute("aria-hidden", on ? "false" : "true");
    var mo = M();
    if (mo) mo.animate(card, { y: [0, -14, 0] }, { duration: 0.7, ease: [0.22, 1, 0.36, 1] });
    card.classList.toggle("is-turned", on);
  }

  /* packing list: count and weight */
  function packTotals() {
    var n = 0, g = 0;
    document.querySelectorAll(".fm-slip input").forEach(function (i) { if (i.checked) { n++; g += +i.value; } });
    var a = document.querySelector("[data-packed]"), b = document.querySelector("[data-grams]");
    if (a) a.textContent = n;
    if (b) b.textContent = g.toLocaleString("en-GB");
  }
  document.addEventListener("change", function (e) { if (e.target.closest(".fm-slip")) packTotals(); });

  /* sample forms: check the email, show a thank-you, send nothing */
  document.addEventListener("submit", function (e) {
    var f = e.target.closest("[data-sample-form]");
    if (!f) return;
    e.preventDefault();
    var email = f.querySelector('input[type="email"]'), msg = f.querySelector(".fm-form-msg");
    var ok = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    if (!ok) {
      msg.textContent = "That email does not look complete. Check the part after the @.";
      msg.className = "fm-form-msg is-error"; email.setAttribute("aria-invalid", "true"); email.focus();
      return;
    }
    email.removeAttribute("aria-invalid");
    msg.textContent = "You are on the list. Watch for a confirmation email, then the first card. (Sample: nothing was sent.)";
    msg.className = "fm-form-msg is-ok";
    f.querySelector("button[type=submit]").disabled = true;
  });

  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });
  syncToggles();
  packTotals();
})();
