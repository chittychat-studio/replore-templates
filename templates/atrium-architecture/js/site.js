/*
  site.js: the parts every page shares. Renders the header and footer from content.js, runs the
  theme toggle and the phone menu, and offers small helpers to the page scripts (cards, photo
  slots, the form handler). A classic script, so it also runs when opened from disk.
  Exposes window.Atrium.
*/
(function () {
  "use strict";

  const C = window.ATRIUM;
  const D = window.AtriumDraw;
  const esc = D.esc;
  const page = document.body.getAttribute("data-page") || "";
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Icons: one stroke weight, drawn for this template --------------------------------- */
  const ICON = {
    back: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M16.5 10h-12M9 5.5 4.5 10 9 14.5"/></svg>',
    sun: '<svg class="icon-sun" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="3.6"/><path d="M10 1.8v2.2M10 16v2.2M1.8 10H4M16 10h2.2M4.2 4.2l1.6 1.6M14.2 14.2l1.6 1.6M4.2 15.8l1.6-1.6M14.2 5.8l1.6-1.6"/></svg>',
    moon: '<svg class="icon-moon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M16.2 12.6A7 7 0 0 1 7.4 3.8a7 7 0 1 0 8.8 8.8Z"/></svg>',
    close: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m4.5 4.5 11 11M15.5 4.5l-11 11"/></svg>',
    check: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="32" height="32"/><path d="m10 18.5 5.5 5.5L26 12.5"/></svg>',
    mark: '<svg class="wordmark__mark" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 18V8h6V2h10v16Z" fill="currentColor"/></svg>',
  };

  /* Lookups and formatting ---------------------------------------------------------------- */
  const bySlug = (slug) => C.projects.find((p) => p.slug === slug);
  const sectorLabel = (id) => (C.sectors.find((s) => s.id === id) || {}).label || id;
  const statusLabel = (id) => (C.statuses.find((s) => s.id === id) || {}).label || id;
  const nf = new Intl.NumberFormat("en-GB");
  const fmtArea = (m2) => nf.format(m2) + " m²";
  const fmtPrice = (v) => "EUR " + nf.format(v);
  const projectHref = (slug) => "project.html?p=" + encodeURIComponent(slug);

  /* Header and footer --------------------------------------------------------------------- */
  function renderHeader() {
    const host = document.getElementById("masthead");
    if (!host) return;
    const links = C.nav.map((l) => '<a class="nav__link" href="' + l.href + '"' + (l.page === page ? ' aria-current="page"' : "") + ">" + esc(l.label) + "</a>").join("");
    const panel = C.nav.map((l) => '<li><a class="menu-panel__link" href="' + l.href + '"' + (l.page === page ? ' aria-current="page"' : "") + ">" + esc(l.label) + "</a></li>").join("");
    host.innerHTML =
      '<div class="masthead__inner container container--xl">' +
      '<a class="wordmark" href="index.html" aria-label="' + esc(C.site.name) + ', home">' + ICON.mark + '<span class="wordmark__name">' + esc(C.site.short) + '</span><span class="wordmark__kind">Architects</span></a>' +
      '<nav class="nav" aria-label="Main">' + links + "</nav>" +
      '<button class="icon-button theme-toggle" type="button" aria-pressed="false" aria-label="Dark theme">' + ICON.sun + ICON.moon + "</button>" +
      '<button class="menu-button" type="button" aria-expanded="false" aria-controls="menu-panel">Menu</button>' +
      "</div>" +
      '<div class="menu-panel" id="menu-panel" hidden><nav aria-label="Main"><ul class="menu-panel__list" role="list">' + panel + "</ul></nav>" +
      '<p class="menu-panel__contact"><a href="mailto:' + C.site.email + '">' + esc(C.site.email) + "</a><br>" + esc(C.site.phone) + "</p></div>";
    initTheme(host.querySelector(".theme-toggle"));
    initMenu(host.querySelector(".menu-button"), host.querySelector(".menu-panel"));
  }

  function renderFooter() {
    const host = document.getElementById("footer");
    if (!host) return;
    const S = C.site;
    const pages = [{ label: "Home", href: "index.html" }].concat(C.nav);
    host.innerHTML =
      '<div class="container container--xl">' +
      '<div class="footer__grid">' +
      '<div class="footer__lead"><p>' + esc(S.description) + "</p></div>" +
      '<div class="footer__col"><h2>Studio</h2>' + S.address.map((l) => "<p>" + esc(l) + "</p>").join("") + "</div>" +
      '<div class="footer__col"><h2>Contact</h2><a href="mailto:' + S.email + '">' + esc(S.email) + '</a><a href="tel:' + S.phoneHref + '">' + esc(S.phone) + "</a></div>" +
      '<div class="footer__col"><h2>Pages</h2>' + pages.map((l) => '<a href="' + l.href + '">' + esc(l.label) + "</a>").join("") + "</div>" +
      '<div class="footer__col"><h2>Follow</h2>' + S.social.map((l) => '<a href="' + l.href + '">' + esc(l.label) + "</a>").join("") + "</div>" +
      "</div>" +
      '<p class="footer__name" aria-hidden="true">' + esc(S.short) + "</p>" +
      '<div class="footer__base"><p>' + esc(S.sampleNotice) + "</p><p>&copy; " + S.year + " " + esc(S.name) + "</p></div>" +
      "</div>";
  }

  /* Theme: light, dark, or the system's choice ------------------------------------------- */
  function resolved() {
    const t = document.documentElement.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function initTheme(btn) {
    if (!btn) return;
    const sync = () => {
      const dark = resolved() === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
    };
    btn.addEventListener("click", (e) => {
      const next = resolved() === "dark" ? "light" : "dark";
      const apply = () => {
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (err) { /* storage blocked: the theme still applies */ }
        sync();
      };
      // The new theme opens as a circle from the button, where supported.
      if (!document.startViewTransition || reduced()) { apply(); return; }
      const r = btn.getBoundingClientRect();
      const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
      const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.documentElement.setAttribute("data-vt", "theme");
      const vt = document.startViewTransition(apply);
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + rad + "px at " + x + "px " + y + "px)"] },
          { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(() => {});
      vt.finished.finally(() => document.documentElement.removeAttribute("data-vt"));
    });
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", sync);
    sync();
  }

  /* Phone menu ---------------------------------------------------------------------------- */
  function initMenu(btn, panel) {
    if (!btn || !panel) return;
    panel.hidden = false;
    panel.setAttribute("inert", "");
    const set = (open) => {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Close" : "Menu";
      panel.toggleAttribute("data-open", open);
      if (open) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
      document.documentElement.classList.toggle("menu-open", open);
      if (open) { const first = panel.querySelector("a"); if (first) first.focus(); }
    };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
    });
    window.matchMedia("(min-width: 52.01rem)").addEventListener("change", (m) => { if (m.matches) set(false); });
  }

  /* Shared pieces ------------------------------------------------------------------------- */

  /** A photograph slot: the photo if content.js sets one, otherwise a drawing in its place. */
  function photoSlot(slot, project, opts) {
    const o = opts || {};
    const ratio = slot.ratio || "3 / 2";
    const parts = ratio.split("/").map((v) => parseFloat(v));
    const W = 1200, H = Math.round((W * parts[1]) / parts[0]);
    const inner = slot.src
      ? '<img src="' + esc(slot.src) + '" alt="' + esc(slot.alt || "") + '" width="' + W + '" height="' + H + '" loading="lazy" decoding="async">'
      : project
        ? D.placeholder(project, slot, { width: W, height: H })
        : D.interior({ width: W, height: H, seed: 9, label: slot.alt });
    return '<figure class="slot"' + (o.reveal === false ? "" : ' data-reveal="mask"') + ' data-photo-slot="' + esc(o.key || "") + '">' +
      '<div class="slot__frame" style="--ratio: ' + ratio + '">' + inner + "</div>" +
      (slot.caption ? "<figcaption>" + esc(slot.caption) + "</figcaption>" : "") + "</figure>";
  }

  /** A project card with its massing drawing. */
  function workCard(p, opts) {
    const o = opts || {};
    const fig = D.axon({ blocks: 3, seed: p.massing.seed, form: p.massing.form, width: 1000, height: 760, pad: 0.05, label: "Massing model of " + p.name });
    const chip = p.status === "completed" ? "" : '<span class="chip chip--' + p.status + '">' + esc(statusLabel(p.status)) + "</span>";
    return '<a class="work" href="' + projectHref(p.slug) + '"' + (o.reveal === false ? "" : " data-reveal") + ">" +
      '<div class="work__fig">' + fig + "</div>" +
      '<div class="work__body"><div class="work__top"><h3 class="work__name">' + esc(p.name) + "</h3>" + chip + "</div>" +
      '<p class="work__meta">' + esc(p.place) + ", " + p.year + " &middot; " + esc(sectorLabel(p.sector)) + "</p>" +
      (o.summary ? '<p class="work__summary">' + esc(p.summary) + "</p>" : "") +
      "</div></a>";
  }

  /* Forms: validation, sending, and the three outcomes ----------------------------------- */
  const MESSAGES = {
    name: "Enter your name.",
    email: "Enter an email address like name@example.com.",
    message: "Write a few words about what you have in mind.",
    consent: "Tick the box so we can reply to you.",
    type: "Choose the kind of project.",
    generic: "Fill in this field.",
  };

  function validateField(el) {
    const v = el.type === "checkbox" ? el.checked : el.value.trim();
    let msg = "";
    if (el.required && !v) msg = MESSAGES[el.name] || MESSAGES.generic;
    else if (el.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = MESSAGES.email;
    const err = document.getElementById(el.id + "-error");
    if (err) err.textContent = msg;
    if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
    return msg;
  }

  /**
   * Wire a form. opts: { success: text, extra: () => object, onDone }.
   * With no endpoint in content.js the form runs in demo mode and sends nothing.
   */
  function wireForm(form, opts) {
    const o = opts || {};
    const fields = Array.from(form.querySelectorAll("input, select, textarea")).filter((el) => el.name);
    const summary = form.querySelector(".form-summary");
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector("[data-form-status]");
    form.noValidate = true;
    fields.forEach((el) => {
      el.addEventListener("blur", () => { if (el.hasAttribute("aria-invalid") || el.value) validateField(el); });
      el.addEventListener("input", () => { if (el.hasAttribute("aria-invalid")) validateField(el); });
      el.addEventListener("change", () => { if (el.type === "checkbox" && el.hasAttribute("aria-invalid")) validateField(el); });
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const problems = fields.map((el) => [el, validateField(el)]).filter((x) => x[1]);
      if (problems.length) {
        if (summary) {
          summary.hidden = false;
          summary.innerHTML = '<h3 id="' + form.id + '-sum">There ' + (problems.length === 1 ? "is a problem" : "are " + problems.length + " problems") + " with the form</h3><ul>" +
            problems.map((p) => '<li><a href="#' + p[0].id + '">' + esc(p[1]) + "</a></li>").join("") + "</ul>";
          summary.querySelectorAll("a").forEach((a) => a.addEventListener("click", (ev) => { ev.preventDefault(); const t = document.getElementById(a.getAttribute("href").slice(1)); if (t) t.focus(); }));
          summary.focus();
        } else problems[0][0].focus();
        return;
      }
      if (summary) summary.hidden = true;
      const data = {};
      fields.forEach((el) => { data[el.name] = el.type === "checkbox" ? el.checked : el.value.trim(); });
      Object.assign(data, o.extra ? o.extra() : {});
      button.disabled = true;
      button.classList.add("is-busy");
      const label = button.textContent;
      button.textContent = "Sending";
      if (status) status.textContent = "Sending your message.";
      try {
        if (C.forms.endpoint) {
          const res = await fetch(C.forms.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error("HTTP " + res.status);
        } else {
          await new Promise((r) => setTimeout(r, 900)); // demo mode: nothing is sent
        }
        const done = document.createElement("div");
        done.className = "form-done";
        done.tabIndex = -1;
        done.setAttribute("role", "status");
        done.innerHTML = ICON.check + "<h3>Message sent</h3><p>" + esc(o.success || "Thank you.") + "</p>" +
          (C.forms.endpoint ? "" : '<p class="small muted">Demo mode: set forms.endpoint in content.js to receive messages.</p>');
        form.replaceWith(done);
        done.focus();
        if (o.onDone) o.onDone(done);
      } catch (err) {
        button.disabled = false;
        button.classList.remove("is-busy");
        button.textContent = label;
        if (status) status.textContent = "";
        if (summary) {
          summary.hidden = false;
          summary.innerHTML = '<h3>The message did not send</h3><p>Check your connection and try again, or email <a href="mailto:' + C.site.email + '">' + esc(C.site.email) + "</a> directly. Nothing you typed has been lost.</p>";
          summary.focus();
        }
      }
    });
  }

  /** Markup for one form field. f: { id, name, label, type, required, hint, options, autocomplete, value } */
  function field(f) {
    const req = f.required ? " required" : "";
    const desc = ' aria-describedby="' + f.id + "-error" + (f.hint ? " " + f.id + "-hint" : "") + '"';
    const ac = f.autocomplete ? ' autocomplete="' + f.autocomplete + '"' : "";
    const lab = '<label for="' + f.id + '">' + esc(f.label) + (f.required ? "" : ' <span class="optional">(optional)</span>') + "</label>";
    const hint = f.hint ? '<span class="field__hint" id="' + f.id + '-hint">' + esc(f.hint) + "</span>" : "";
    const err = '<span class="field__error" id="' + f.id + '-error" aria-live="polite"></span>';
    if (f.type === "checkbox") {
      return '<div class="field"><div class="check"><input type="checkbox" id="' + f.id + '" name="' + f.name + '"' + req + desc + '><label for="' + f.id + '">' + esc(f.label) + "</label></div>" + err + "</div>";
    }
    let control;
    if (f.type === "select") {
      control = '<span class="select-wrap"><select class="select" id="' + f.id + '" name="' + f.name + '"' + req + desc + '><option value="">Choose one</option>' +
        f.options.map((op) => '<option' + (op === f.value ? " selected" : "") + ">" + esc(op) + "</option>").join("") + "</select></span>";
    } else if (f.type === "textarea") {
      control = '<textarea class="input" id="' + f.id + '" name="' + f.name + '" rows="5"' + req + desc + ">" + esc(f.value || "") + "</textarea>";
    } else {
      control = '<input class="input" type="' + (f.type || "text") + '" id="' + f.id + '" name="' + f.name + '"' + req + desc + ac + (f.value ? ' value="' + esc(f.value) + '"' : "") + ">";
    }
    return '<div class="field">' + lab + hint + control + err + "</div>";
  }

  /**
   * Draw a plan inside host at the width it is actually shown, so one SVG unit is one CSS
   * pixel and room names read at 14px, areas at 12.5px, on a phone or a wide screen.
   * Redrawn when the host's width changes.
   */
  const fitted = [];
  function fitPlan(host, plan, opts) {
    const draw = () => {
      const cs = getComputedStyle(host);
      const w = host.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (w <= 0) return;
      host._planW = w;
      host.innerHTML = D.plan(plan, Object.assign({}, opts, { width: Math.max(300, Math.round(w)) }));
    };
    draw();
    fitted.push({ host: host, draw: draw });
  }
  let fitTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(() => {
      for (let i = fitted.length - 1; i >= 0; i--) {
        const f = fitted[i];
        if (!document.contains(f.host)) { fitted.splice(i, 1); continue; }
        if (Math.abs(f.host.clientWidth - (f.host._planW || 0)) > 40) f.draw();
      }
    }, 200);
  });

  /* Boot ---------------------------------------------------------------------------------- */
  renderHeader();
  renderFooter();
  document.title = document.title.replace("{site}", C.site.name);

  window.Atrium = {
    C: C, D: D, esc: esc, ICON: ICON, page: page, reduced: reduced,
    bySlug: bySlug, sectorLabel: sectorLabel, statusLabel: statusLabel,
    fmtArea: fmtArea, fmtPrice: fmtPrice, nf: nf, projectHref: projectHref,
    photoSlot: photoSlot, workCard: workCard, wireForm: wireForm, field: field, fitPlan: fitPlan,
  };
})();
