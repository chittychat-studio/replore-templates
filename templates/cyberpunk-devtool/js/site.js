/*
  site.js: the parts every page needs, with or without motion. Classic script.
    - the small-screen menu (Escape closes it, focus returns)
    - copy buttons: copy the command next to them and say so
    - the diff tabs (arrow keys move between tabs)
    - the hero terminal: type help, record, replay, diff, redact or clear for a canned sample answer
    - the docs side nav marks the section you are reading
    - the current year in the footer
  Original work for Cardzo. MIT licence.
*/
(function () {
  var toastTimer = null;
  function toast(msg) {
    var t = document.querySelector("[data-toast]");
    if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2200);
  }

  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-copy]");
    if (c) {
      var host = c.closest("li, .install, .codeblock");
      var src = host && (host.querySelector("[data-copy-src]") || host.querySelector("code, pre"));
      var text = src ? src.textContent.trim() : "";
      var done = function () { c.setAttribute("data-done", ""); c.textContent = "Copied"; toast("Copied: " + text.split("\n")[0]); setTimeout(function () { c.removeAttribute("data-done"); c.textContent = "Copy"; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { toast("Select the text to copy it"); });
      else toast("Select the text to copy it");
      return;
    }
    var tab = e.target.closest("[data-tab]");
    if (tab) { select(tab); return; }
    var m = e.target.closest("[data-menu-toggle]");
    if (m) {
      var nav = document.getElementById(m.getAttribute("aria-controls"));
      var open = m.getAttribute("aria-expanded") !== "true";
      m.setAttribute("aria-expanded", open ? "true" : "false");
      if (nav) nav.toggleAttribute("data-open", open);
    }
  });

  function select(tab) {
    var list = tab.closest("[role=tablist]");
    list.querySelectorAll("[data-tab]").forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
    });
  }

  document.addEventListener("keydown", function (e) {
    var tab = e.target.closest && e.target.closest("[data-tab]");
    if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      var tabs = Array.prototype.slice.call(tab.closest("[role=tablist]").querySelectorAll("[data-tab]"));
      var i = tabs.indexOf(tab) + (e.key === "ArrowRight" ? 1 : -1);
      var next = tabs[(i + tabs.length) % tabs.length];
      select(next); next.focus(); e.preventDefault();
      return;
    }
    if (e.key !== "Escape") return;
    var m = document.querySelector('[data-menu-toggle][aria-expanded="true"]');
    if (!m) return;
    m.setAttribute("aria-expanded", "false");
    var nav = document.getElementById(m.getAttribute("aria-controls"));
    if (nav) nav.removeAttribute("data-open");
    m.focus();
  });

  // The sample terminal: canned answers, nothing runs
  var ANSWERS = {
    help: "commands: record, replay, diff, redact, clear\n(this is a sample terminal on a web page; nothing runs)",
    record: "listening on :8080, forwarding to :3000\nwriting trace.wlg  [redaction: 4 rules]\n312 requests captured (sample)",
    replay: "replaying trace.wlg against localhost:3000\n311 match  1 diff  0 timeouts\nfirst diff: POST /api/v2/payment/intent (500 vs 200)",
    diff: "run-a vs run-b\n- \"amount\": \"49.90\"\n+ \"amount\": 4990\nfirst change: line 3, byte 13",
    redact: "rules: authorization, cookie, email, card_number\n38 values masked in trace.wlg",
  };
  function terminal() {
    var form = document.querySelector("[data-prompt]");
    if (!form) return;
    var input = form.querySelector("[data-term-in]");
    var out = document.querySelector("[data-term-out]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var cmd = input.value.trim().toLowerCase().replace(/^wirelatch\s+/, "");
      input.value = "";
      if (!cmd) return;
      if (cmd === "clear") { out.textContent = ""; return; }
      var echo = document.createElement("div"); echo.className = "echo"; echo.textContent = "wirelatch> " + cmd;
      var ans = document.createElement("div");
      var key = cmd.split(/\s+/)[0];
      if (ANSWERS[key]) ans.textContent = ANSWERS[key];
      else { ans.className = "err"; ans.textContent = "unknown command: " + key + " (try help)"; }
      out.append(echo, ans);
      out.scrollTop = out.scrollHeight;
    });
  }

  function docsNav() {
    var links = document.querySelectorAll(".docs__nav a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.setAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id ? "true" : "false"); });
      });
    }, { rootMargin: "0px 0px -70% 0px" });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    terminal(); docsNav();
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  });
})();
