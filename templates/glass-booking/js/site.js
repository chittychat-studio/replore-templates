/*
  site.js: shared behaviour and booking helpers (classic script, loaded on every page).
  Theme toggle (dawn / dusk), phone menu, header state, and window.SBX: number formats, sample availability made
  from the date (so the demo behaves like a live booking), and the trip saved for the request page.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var root = document.documentElement, SB = window.SB;

  function isDark() { var t = root.getAttribute("data-theme"); return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function paint() {
    var d = isDark(); root.classList.toggle("is-dark", d);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) { b.setAttribute("aria-label", d ? "Switch to dawn theme" : "Switch to dusk theme"); });
  }
  paint();
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paint);
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-theme-toggle]")) return;
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("sb-theme", next); } catch (err) { /* private mode */ }
    paint();
  });

  var btn = document.querySelector("[data-menu-toggle]"), nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () { var o = !nav.classList.contains("is-open"); nav.classList.toggle("is-open", o); btn.setAttribute("aria-expanded", String(o)); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } });
  }

  var top = document.querySelector("[data-top]");
  if (top) {
    var q = false;
    var mark = function () { q = false; top.classList.toggle("is-scrolled", scrollY > 40); };
    addEventListener("scroll", function () { if (!q) { q = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  }

  /* helpers ------------------------------------------------------------------------------- */
  var nf = new Intl.NumberFormat("en-GB");
  function rng(seedStr) {
    var h = 1779033703;
    for (var i = 0; i < seedStr.length; i++) { h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return function () { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  }
  function addDays(iso, n) { var d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  function shortDate(iso) { return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }); }
  function longDate(iso) { return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" }); }
  // sample availability for one hut on one night: which of the 12 bunks are taken
  function dorm(hutIndex, iso) {
    var r = rng(iso + ":" + SB.huts[hutIndex].id), size = SB.dormSize;
    var free = r() < 0.2 ? 0 : 2 + Math.floor(r() * (size - 3));
    var order = []; for (var i = 1; i <= size; i++) order.push(i);
    for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(r() * (k + 1)); var t = order[k]; order[k] = order[j]; order[j] = t; }
    var taken = order.slice(0, size - free).sort(function (a, b) { return a - b; });
    return { free: free, taken: taken };
  }
  function price(hutIndex, member) { return SB.huts[hutIndex].price[member ? 0 : 1]; }
  function money(n) { return SB.currency + " " + nf.format(n); }
  function trip() {
    var t = null;
    try { t = JSON.parse(sessionStorage.getItem("sb-trip") || "null"); } catch (e) { t = null; }
    if (!t || typeof t !== "object") t = {};
    return {
      start: Number.isInteger(t.start) && t.start >= 0 && t.start < SB.huts.length ? t.start : 0,
      date: typeof t.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(t.date) ? t.date : SB.defaultStart,
      nights: Number.isInteger(t.nights) && t.nights > 0 ? t.nights : 5,
      walkers: Number.isInteger(t.walkers) && t.walkers > 0 && t.walkers < 7 ? t.walkers : 2,
      member: !!t.member,
      picks: t.picks && typeof t.picks === "object" ? t.picks : {},
      wait: Array.isArray(t.wait) ? t.wait : [],
    };
  }
  function save(t) { try { sessionStorage.setItem("sb-trip", JSON.stringify(t)); } catch (e) { /* private mode */ } }
  function legs(t) {
    var n = Math.min(t.nights, SB.huts.length - t.start), out = [];
    for (var i = 0; i < n; i++) { var h = t.start + i, iso = addDays(t.date, i); out.push({ i: i, hut: h, date: iso, dorm: dorm(h, iso) }); }
    return out;
  }
  window.SBX = { nf: nf, addDays: addDays, shortDate: shortDate, longDate: longDate, dorm: dorm, price: price, money: money, trip: trip, save: save, legs: legs };
})();

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
