/* home.js: renders the home page from content.js. */
(function () {
  "use strict";
  const A = window.Atrium, C = A.C, D = A.D, esc = A.esc, H = C.home;
  const main = document.getElementById("main");
  const HERO_SEED = 7; // the city around the plot stays the same; only the building changes

  const heroProjects = H.heroProjects.map(A.bySlug).filter(Boolean);
  const first = heroProjects[0];

  function heroCaption(p) {
    return "<strong>" + esc(p.name) + "</strong>, " + esc(p.place) + "<br>" +
      A.fmtArea(p.area) + " &middot; " + esc(A.statusLabel(p.status)) + " &middot; " + p.year;
  }

  function hero() {
    const fallback = D.axon({ blocks: 6, seed: HERO_SEED, form: first.massing.form, width: 1400, height: 1000, pad: 0.02, cls: "scene__fallback" });
    const items = heroProjects.map((p, i) =>
      '<button class="switch-item" type="button" aria-pressed="' + (i === 0) + '" data-slug="' + p.slug + '">' +
      '<span class="switch-item__name">' + esc(p.name) + '</span><span class="switch-item__meta">' + esc(p.place.split(",").pop().trim()) + ", " + p.year + "</span></button>"
    ).join("");
    return '<section class="hero" aria-labelledby="hero-title">' +
      '<figure class="scene hero__stage" data-atrium-scene="hero" data-blocks="6" data-seed="' + HERO_SEED + '" data-form="' + first.massing.form + '" data-shift="0.19" role="img" aria-label="Massing model of a city district with ' + esc(first.name) + ' picked out">' + fallback + "</figure>" +
      '<div class="hero__copy">' +
      '<h1 class="hero__title" id="hero-title" data-split="lines">' + esc(H.title) + "</h1>" +
      '<p class="hero__lead">' + esc(H.lead) + "</p>" +
      '<div class="hero__actions"><a class="button" href="' + H.primary.href + '">' + esc(H.primary.label) + '</a><a class="button button--quiet" href="' + H.secondary.href + '">' + esc(H.secondary.label) + "</a></div>" +
      "</div>" +
      '<div class="hero__switch"><p class="hero__switch-label" id="switch-label">Put a project on the model</p><div class="switch-list" role="group" aria-labelledby="switch-label">' + items + "</div></div>" +
      '<p class="hero__caption" aria-live="polite">' + heroCaption(first) + "</p>" +
      "</section>";
  }

  function numbers() {
    return '<section class="numbers container container--xl" aria-label="The practice in numbers"><dl class="numbers__list">' +
      H.numbers.map((n) => '<div class="numbers__item" data-reveal><dt class="numbers__label">' + esc(n.label) + '</dt><dd class="numbers__value"><span' + (n.value === "2009" ? "" : " data-count") + ">" + esc(n.value) + "</span></dd></div>").join("") +
      "</dl></section>";
  }

  function selected() {
    const list = H.selected.map(A.bySlug).filter(Boolean);
    return '<section class="section container container--xl" aria-labelledby="sel-title">' +
      '<div class="section-head"><h2 id="sel-title" data-split="lines">' + esc(H.selectedTitle) + "</h2><p>" + esc(H.selectedLead) + '</p><a class="text-link" href="projects.html"><span>All ' + C.projects.length + " projects</span>" + "</a></div>" +
      '<div class="selected">' + list.map((p, i) => A.workCard(p, { summary: i === 0 })).join("") + "</div></section>";
  }

  function drawingFor(kind) {
    if (kind === "site") return D.sitePlan({ blocks: 6, seed: HERO_SEED, form: "tower", width: 900, height: 720, waterLabel: "Nieuwe Maas", label: "Site plan of the district at 1:2500" });
    if (kind === "axon") return D.axon({ blocks: 3, seed: HERO_SEED, form: "tower", width: 900, height: 720, label: "Massing model of the block at 1:500" });
    if (kind === "plan") {
      // Shown about 55% of the width on desktop and full width on a phone: scale the labels so
      // they read at 14px either way.
      const shown = innerWidth < 960 ? innerWidth - 64 : Math.min(innerWidth, 1536) * 0.55;
      return D.plan(C.residences.plans.B, { width: 900, text: Math.max(1, 900 / Math.max(300, shown)), label: "Plan of a two-bedroom home at 1:100" });
    }
    return D.detail({ width: 900, height: 720 });
  }

  function approach() {
    const ap = H.approach;
    const frames = ap.steps.map((s, i) => '<figure class="approach__frame" data-frame="' + i + '">' + drawingFor(s.drawing) + "<figcaption>" + esc(s.title) + ", drawn at " + s.scale + "</figcaption></figure>").join("");
    const steps = ap.steps.map((s) =>
      '<article class="approach__step" data-step><h3>' + esc(s.title) + '</h3><p class="approach__scale">Drawn at ' + s.scale + "</p><p>" + esc(s.text) + "</p>" +
      '<div class="approach__inline" aria-hidden="true">' + drawingFor(s.drawing) + "</div></article>"
    ).join("");
    return '<section class="section approach container container--xl" aria-labelledby="ap-title">' +
      '<div class="section-head"><h2 id="ap-title" data-split="lines">' + esc(ap.title) + "</h2><p>" + esc(ap.lead) + "</p></div>" +
      '<div class="pinned" data-pinned><div class="pinned__stage approach__stage">' + frames + '<span class="approach__progress" aria-hidden="true"><span></span></span></div><div class="pinned__steps">' + steps + "</div></div></section>";
  }

  function sectors() {
    const rows = C.sectors.map((s) => {
      const count = C.projects.filter((p) => p.sector === s.id).length;
      return '<a class="sector-row" href="projects.html?sector=' + s.id + '" data-reveal>' +
        '<span class="sector-row__name">' + esc(s.label) + '</span><span class="sector-row__text">' + esc(s.text) + "</span>" +
        '<span class="sector-row__count">' + count + " project" + (count === 1 ? "" : "s") + "</span>" +
        "</a>";
    }).join("");
    return '<section class="section container container--xl" aria-labelledby="sec-title">' +
      '<div class="section-head"><h2 id="sec-title" data-split="lines">' + esc(H.sectorsTitle) + "</h2><p>" + esc(H.sectorsLead) + "</p></div>" +
      '<div class="sectors__list" data-reveal-group>' + rows + "</div></section>";
  }

  function awards() {
    const rows = C.awards.map((a) => {
      const p = A.bySlug(a.project);
      return "<tr><td>" + a.year + '</td><td class="award-name">' + esc(a.name) + "</td><td>" +
        (p ? '<a href="' + A.projectHref(p.slug) + '">' + esc(p.name) + "</a>" : "") + "</td><td>" + esc(a.result) + "</td></tr>";
    }).join("");
    return '<section class="awards" aria-labelledby="aw-title"><div class="container container--xl awards__grid">' +
      '<div class="awards__head"><h2 id="aw-title" data-split="lines">' + esc(H.awardsTitle) + "</h2><p>" + esc(H.awardsLead) + "</p></div>" +
      '<table class="table awards__table"><caption class="sr-only">Awards by year</caption><thead><tr><th scope="col">Year</th><th scope="col">Award</th><th scope="col">Project</th><th scope="col">Result</th></tr></thead><tbody>' + rows + "</tbody></table>" +
      "</div></section>";
  }

  function studio() {
    const s = H.studio;
    return '<section class="section container container--xl" aria-labelledby="st-title"><div class="teaser">' +
      A.photoSlot(s.photo, null, { key: "home/studio" }) +
      '<div class="teaser__text"><h2 id="st-title" data-split="lines">' + esc(s.title) + "</h2><p>" + esc(s.text) + '</p><a class="text-link" href="' + s.link.href + '"><span>' + esc(s.link.label) + "</span>" + "</a></div>" +
      "</div></section>";
  }

  function closing() {
    const c = H.contact, S = C.site;
    return '<section class="section container container--xl" aria-labelledby="cl-title" style="padding-bottom:0"><div class="closing">' +
      '<h2 id="cl-title" data-split="lines">' + esc(c.title) + "</h2>" +
      '<div class="closing__body"><p class="lead">' + esc(c.text) + '</p><a class="button" href="' + c.action.href + '">' + esc(c.action.label) + "</a>" +
      '<div class="closing__direct"><a href="mailto:' + S.email + '">' + esc(S.email) + '</a><a href="tel:' + S.phoneHref + '">' + esc(S.phone) + "</a></div></div>" +
      "</div></section>";
  }

  main.innerHTML = hero() + numbers() + selected() + approach() + sectors() + awards() + studio() + closing();
  main.removeAttribute("aria-busy");

  // The project switcher: redraw the still, tell the live model, update the caption.
  const fig = main.querySelector(".hero__stage");
  const caption = main.querySelector(".hero__caption");
  main.querySelectorAll(".switch-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.getAttribute("aria-pressed") === "true") return;
      const p = A.bySlug(btn.dataset.slug);
      main.querySelectorAll(".switch-item").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const still = fig.querySelector(".scene__fallback");
      if (still) still.outerHTML = D.axon({ blocks: 6, seed: HERO_SEED, form: p.massing.form, width: 1400, height: 1000, pad: 0.02, cls: "scene__fallback" });
      fig.dataset.form = p.massing.form;
      fig.setAttribute("aria-label", "Massing model of a city district with " + p.name + " picked out");
      caption.innerHTML = heroCaption(p);
      fig.dispatchEvent(new CustomEvent("atrium:form", { detail: { form: p.massing.form, slug: p.slug } }));
    });
  });
})();
