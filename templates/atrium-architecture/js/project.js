/* project.js: one project page, chosen by ?p=<slug>. Without a slug it shows the first
   project (handy while editing); an unknown slug shows a not-found state. */
(function () {
  "use strict";
  const A = window.Atrium, C = A.C, D = A.D, esc = A.esc, T = C.projectPage;
  const main = document.getElementById("main");
  const slug = new URLSearchParams(location.search).get("p");
  const p = slug ? A.bySlug(slug) : C.projects[0];

  if (!p) {
    document.title = "Project not found | " + C.site.name;
    main.innerHTML =
      '<div class="container container--xl"><nav class="crumbs" aria-label="Breadcrumb"><a href="projects.html">Projects</a></nav>' +
      '<div class="notfound"><div class="notfound__fig" aria-hidden="true">' + D.axon({ blocks: 4, seed: 12, form: "empty", plot: true, width: 1200, height: 900 }) + "</div>" +
      '<div class="notfound__copy"><h1>' + esc(T.notFound.title) + "</h1><p>" + esc(T.notFound.text) + '</p><a class="button" href="projects.html">See all projects' + "</a></div></div></div>";
    main.removeAttribute("aria-busy");
    return;
  }

  document.title = p.name + " | " + C.site.name;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", p.summary);

  const idx = C.projects.indexOf(p);
  const next = C.projects[(idx + 1) % C.projects.length];
  const yearLabel = p.status === "completed" ? "Completed" : "Expected";

  const facts = [
    ["Location", esc(p.place)],
    ["Client", esc(p.client)],
    ["Floor area", A.fmtArea(p.area) + " gross"],
    [yearLabel, String(p.year)],
    ["Status", '<span class="chip chip--' + p.status + '">' + esc(A.statusLabel(p.status)) + "</span>"],
    ["Sector", '<a href="projects.html?sector=' + p.sector + '">' + esc(A.sectorLabel(p.sector)) + "</a>"],
  ].concat(p.facts.map((f) => [esc(f[0]), esc(f[1])])).concat([["Team", esc(p.team)]]);

  const fallback = D.axon({ blocks: 3, seed: p.massing.seed, form: p.massing.form, width: 1400, height: 960, pad: 0.03, cls: "scene__fallback" });

  main.innerHTML =
    '<article class="container container--xl">' +
    '<nav class="crumbs" aria-label="Breadcrumb"><a href="projects.html">Projects</a><span aria-hidden="true">/</span><a href="projects.html?sector=' + p.sector + '">' + esc(A.sectorLabel(p.sector)) + "</a></nav>" +
    '<header class="project-head"><h1 data-split="lines">' + esc(p.name) + '</h1><p class="project-head__meta"><span class="chip chip--' + p.status + '">' + esc(A.statusLabel(p.status)) + "</span>" + esc(p.place) + ", " + p.year + "</p>" +
    '<p class="project-head__lead">' + esc(p.summary) + "</p></header>" +

    '<div class="project-intro">' +
    '<figure class="scene" data-atrium-scene="project" data-blocks="3" data-seed="' + p.massing.seed + '" data-form="' + p.massing.form + '" role="img" aria-label="Massing model of ' + esc(p.name) + ' in its block">' + fallback + "</figure>" +
    '<aside class="facts project-intro__facts" aria-labelledby="facts-title"><h2 id="facts-title">' + esc(T.factsTitle) + "</h2><dl>" +
    facts.map((f) => "<dt>" + f[0] + "</dt><dd>" + f[1] + "</dd>").join("") + "</dl></aside>" +
    '<p class="project-intro__caption">Massing model: the project in the accent colour, its neighbours in card.</p>' +
    "</div>" +

    '<div class="story"><div class="story__text">' + p.story.map((s) => "<p>" + esc(s) + "</p>").join("") + "</div></div>" +

    '<section class="section" aria-labelledby="dw-title" style="padding-bottom:0">' +
    '<div class="section-head"><h2 id="dw-title" data-split="lines">' + esc(T.drawingsTitle) + "</h2><p>" + esc(T.drawingsLead) + "</p></div>" +
    '<div class="drawings">' +
    '<figure class="drawings__plan" data-reveal="mask"><div class="panel" data-plan></div><figcaption class="figure-caption">Plan: ' + esc(p.plan.title) + ". Scale bar in metres.</figcaption></figure>" +
    '<figure class="drawings__section" data-reveal="mask"><div class="panel">' + D.section(p.section, { width: 700, label: "Section through " + p.name }) + '</div><figcaption class="figure-caption">Section, ' + p.section.floors + (p.section.floors === 1 ? " storey" : " storeys") + ". Levels in metres above the street.</figcaption></figure>" +
    '<figure class="drawings__elev" data-reveal="mask"><div class="panel">' + D.elevation(p.elevation, { width: 1200, height: 520, label: "Facade of " + p.name }) + '</div><figcaption class="figure-caption">Principal facade.</figcaption></figure>' +
    "</div></section>" +

    '<section class="section" aria-labelledby="ph-title" style="padding-bottom:0">' +
    '<div class="section-head"><h2 id="ph-title" data-split="lines">' + esc(T.galleryTitle) + "</h2></div>" +
    '<div class="gallery">' + p.gallery.map((g, i) => A.photoSlot(g, p, { key: p.slug + "/" + (i + 1) })).join("") + "</div></section>" +

    '<section class="section" aria-label="' + esc(T.nextLabel) + '" style="padding-bottom:0">' +
    '<a class="next-project" href="' + A.projectHref(next.slug) + '"><span class="next-project__label">' + esc(T.nextLabel) + '</span><span class="next-project__name">' + esc(next.name) + "</span>" +
    '<span class="next-project__fig" aria-hidden="true">' + D.axon({ blocks: 3, seed: next.massing.seed, form: next.massing.form, width: 800, height: 600, pad: 0.04 }) + "</span></a></section>" +
    "</article>";
  main.removeAttribute("aria-busy");
  A.fitPlan(main.querySelector("[data-plan]"), p.plan, { label: "Plan of " + p.name + ": " + p.plan.title });
})();
