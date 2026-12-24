/* residences.js: homes for sale. Filters, a table of every home, the tower drawn as a stack of
   homes (click a home on either), and a drawer with the floor plan and an enquiry form.
   ?home=7.03 opens that home's drawer directly, so a home can be shared as a link. */
(function () {
  "use strict";
  const A = window.Atrium, C = A.C, D = A.D, esc = A.esc, R = C.residences;
  const main = document.getElementById("main");
  const project = A.bySlug(R.project);

  const units = R.units.map((u) => ({ id: u[0], floor: u[1], type: u[2], area: u[3], outdoor: u[4], orient: u[5], price: u[6], status: u[7], row: u }));
  const byId = (id) => units.find((u) => u.id === id);
  const typeLabel = (t) => (R.types[t] || {}).label || t;
  const beds = (t) => (R.types[t] || {}).beds;
  const statusText = { available: "Available", reserved: "Reserved", sold: "Sold" };

  const state = { beds: "any", avail: "all", max: "any", sort: "floor", selected: null };

  function filtered() {
    let list = units.filter((u) =>
      (state.beds === "any" || String(beds(u.type)) === state.beds) &&
      (state.avail === "all" || u.status === "available") &&
      (state.max === "any" || (u.status !== "sold" && u.price <= Number(state.max)))
    );
    const s = state.sort;
    list = list.slice().sort((a, b) =>
      s === "price-asc" ? a.price - b.price : s === "price-desc" ? b.price - a.price : s === "area" ? b.area - a.area : a.floor - b.floor || a.id.localeCompare(b.id)
    );
    return list;
  }

  /* Head ---------------------------------------------------------------------------------- */
  function head() {
    return '<div class="container container--xl res-head">' +
      '<div class="res-head__copy"><h1 data-split="lines">' + esc(R.title) + '</h1><p class="lead">' + esc(R.lead) + "</p>" +
      '<dl class="res-head__facts">' + R.facts.map((f) => "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>").join("") + "</dl>" +
      '<div class="hero__actions"><a class="button" href="#homes">See the homes' + '</a>' +
      (project ? '<a class="button button--quiet" href="' + A.projectHref(project.slug) + '">About the building</a>' : "") + "</div></div>" +
      '<div class="res-head__stack"><div class="panel" data-stack></div>' +
      '<p class="legend" aria-hidden="true"><span><i class="is-available"></i>Available</span><span><i class="is-reserved"></i>Reserved</span><span><i class="is-sold"></i>Sold</span></p>' +
      '<p class="figure-caption">Every home by floor. Choose one to see its plan.</p></div>' +
      "</div>";
  }

  function drawStack() {
    const visible = new Set(filtered().map((u) => u.id));
    const host = main.querySelector("[data-stack]");
    host.innerHTML = D.stack(R.units, { width: 640, visible: visible, selected: state.selected, label: "Kade Residences: every home drawn on the facade, by floor. Use the table below to choose a home with the keyboard." });
  }

  /* Filters ------------------------------------------------------------------------------- */
  function seg(key, labelId, items) {
    return '<div class="seg" role="group" aria-labelledby="' + labelId + '">' + items.map((it) =>
      '<button class="seg__btn" type="button" data-key="' + key + '" data-value="' + it[0] + '" aria-pressed="' + (state[key] === it[0]) + '">' + esc(it[1]) + "</button>"
    ).join("") + "</div>";
  }
  function select(key, id, label, items) {
    return '<div><label class="filter-label" for="' + id + '">' + esc(label) + '</label><span class="select-wrap"><select class="select" id="' + id + '" data-key="' + key + '">' +
      items.map((it) => '<option value="' + it[0] + '"' + (state[key] === it[0] ? " selected" : "") + ">" + esc(it[1]) + "</option>").join("") + "</select></span></div>";
  }
  function filters() {
    const prices = [["any", "Any price"]].concat([300000, 400000, 500000, 700000].map((v) => [String(v), "Up to " + A.fmtPrice(v)]));
    return '<div class="unit-filters">' +
      '<div><span class="filter-label" id="lab-beds">Bedrooms</span>' + seg("beds", "lab-beds", [["any", "Any"], ["0", "Studio"], ["1", "1"], ["2", "2"], ["3", "3"]]) + "</div>" +
      '<div><span class="filter-label" id="lab-avail">Show</span>' + seg("avail", "lab-avail", [["all", "All homes"], ["available", "Available only"]]) + "</div>" +
      select("max", "f-max", "Price", prices) +
      select("sort", "f-sort", "Sort by", [["floor", "Floor, low to high"], ["price-asc", "Price, low to high"], ["price-desc", "Price, high to low"], ["area", "Largest first"]]) +
      '<p class="toolbar__count" id="unit-count" aria-live="polite"></p>' +
      "</div>";
  }

  /* Table --------------------------------------------------------------------------------- */
  function table(list) {
    if (!list.length) return '<div class="empty-state"><h3>' + esc(R.empty.title) + "</h3><p>" + esc(R.empty.text) + '</p><button class="button button--quiet" type="button" data-reset>Show all homes</button></div>';
    const rows = list.map((u) =>
      '<tr class="is-' + u.status + (state.selected === u.id ? " is-selected" : "") + '" data-unit="' + u.id + '">' +
      '<td class="cell-id"><span class="unit-id">' + esc(u.id) + "</span></td>" +
      '<td data-label="Floor">' + u.floor + "</td>" +
      "<td>" + esc(typeLabel(u.type)) + "</td>" +
      '<td class="num" data-label="Area">' + u.area + " m²</td>" +
      '<td class="num" data-label="Loggia">' + u.outdoor + " m²</td>" +
      '<td data-label="Faces">' + esc(u.orient) + "</td>" +
      '<td class="num">' + (u.status === "sold" ? "Sold" : A.fmtPrice(u.price)) + "</td>" +
      '<td><span class="chip chip--' + u.status + '">' + statusText[u.status] + "</span></td>" +
      '<td class="cell-action"><button class="button button--quiet row-action" type="button" data-open="' + u.id + '" aria-haspopup="dialog">View<span class="sr-only"> home ' + esc(u.id) + "</span></button></td>" +
      "</tr>"
    ).join("");
    return '<table class="table units-table"><caption class="sr-only">Homes for sale at Kade Residences</caption><thead><tr>' +
      '<th scope="col">Home</th><th scope="col">Floor</th><th scope="col">Type</th><th scope="col" class="num">Area</th><th scope="col" class="num">Loggia</th><th scope="col">Faces</th><th scope="col" class="num">Price</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Details</span></th>' +
      "</tr></thead><tbody>" + rows + "</tbody></table>";
  }

  /* Page ---------------------------------------------------------------------------------- */
  main.innerHTML = head() +
    '<section class="container container--xl" id="homes" aria-labelledby="homes-title" style="scroll-margin-top: var(--scroll-offset)">' +
    '<div class="section-head" style="margin-bottom: var(--space-l)"><h2 id="homes-title">The homes</h2><p>' + esc(R.note) + "</p></div>" +
    '<div data-filters>' + filters() + '</div><div data-table></div></section>' +
    '<dialog class="drawer" id="unit-drawer" aria-labelledby="drawer-title"></dialog>';
  main.removeAttribute("aria-busy");

  const tableHost = main.querySelector("[data-table]");
  const filterHost = main.querySelector("[data-filters]");
  const drawer = main.querySelector("#unit-drawer");
  let lastTrigger = null;

  function renderList() {
    const list = filtered();
    tableHost.innerHTML = table(list);
    const avail = list.filter((u) => u.status === "available").length;
    main.querySelector("#unit-count").textContent = list.length + (list.length === 1 ? " home" : " homes") + ", " + avail + " available";
    drawStack();
    const reset = tableHost.querySelector("[data-reset]");
    if (reset) reset.addEventListener("click", () => { Object.assign(state, { beds: "any", avail: "all", max: "any" }); filterHost.innerHTML = filters(); bindFilters(); renderList(); });
  }

  function bindFilters() {
    filterHost.querySelectorAll(".seg__btn").forEach((b) => b.addEventListener("click", () => {
      state[b.dataset.key] = b.dataset.value;
      b.parentElement.querySelectorAll(".seg__btn").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      renderList();
    }));
    filterHost.querySelectorAll("select").forEach((s) => s.addEventListener("change", () => { state[s.dataset.key] = s.value; renderList(); }));
  }

  /* Drawer -------------------------------------------------------------------------------- */
  function drawerHtml(u) {
    const plan = R.plans[u.type];
    const list = filtered();
    const i = list.findIndex((x) => x.id === u.id);
    const prev = i > 0 ? list[i - 1] : null, next = i >= 0 && i < list.length - 1 ? list[i + 1] : null;
    const sold = u.status === "sold";
    const f = (o) => A.field(o);
    return '<div class="drawer__head"><div><h2 id="drawer-title">Home ' + esc(u.id) + "</h2><p>" + esc(typeLabel(u.type)) + ", floor " + u.floor + "</p></div>" +
      '<div class="drawer__steps">' +
      '<button class="icon-button icon-button--text" type="button" data-step="' + (prev ? prev.id : "") + '"' + (prev ? "" : " disabled") + ' aria-label="Previous home">Previous</button>' +
      '<button class="icon-button icon-button--text" type="button" data-step="' + (next ? next.id : "") + '"' + (next ? "" : " disabled") + ' aria-label="Next home">Next</button>' +
      '<button class="icon-button" type="button" data-close aria-label="Close">' + A.ICON.close + "</button></div></div>" +
      '<div class="drawer__body">' +
      '<figure class="drawer__plan" data-plan></figure>' +
      '<div><p class="drawer__price">' + (sold ? "Sold" : A.fmtPrice(u.price)) + '</p><span class="chip chip--' + u.status + '">' + statusText[u.status] + "</span></div>" +
      '<dl class="drawer__specs">' +
      "<div><dt>Living area</dt><dd>" + u.area + " m²</dd></div>" +
      "<div><dt>Loggia</dt><dd>" + u.outdoor + " m²</dd></div>" +
      "<div><dt>Bedrooms</dt><dd>" + (beds(u.type) === 0 ? "Studio" : beds(u.type)) + "</dd></div>" +
      "<div><dt>Faces</dt><dd>" + esc(u.orient) + "</dd></div>" +
      "<div><dt>Floor</dt><dd>" + u.floor + " of 13</dd></div>" +
      "<div><dt>Completion</dt><dd>" + esc((R.facts.find((x) => x[0] === "Completion") || ["", ""])[1]) + "</dd></div>" +
      "</dl>" +
      '<section aria-labelledby="enq-title"><h3 id="enq-title" style="font-size: var(--text-lead)">' + (sold ? "Join the waiting list" : esc(R.enquiry.title)) + '</h3><p class="muted" style="margin: 0.4rem 0 var(--space-m)">' +
      (sold ? "This home is sold. We will tell you first if a similar home comes back on the market." : esc(R.enquiry.text)) + "</p>" +
      '<form class="form" id="enq-form" novalidate>' +
      '<div class="form-summary" tabindex="-1" hidden></div>' +
      '<div class="form__row">' + f({ id: "enq-name", name: "name", label: "Name", required: true, autocomplete: "name" }) + f({ id: "enq-email", name: "email", label: "Email", type: "email", required: true, autocomplete: "email" }) + "</div>" +
      f({ id: "enq-phone", name: "phone", label: "Phone", type: "tel", autocomplete: "tel", hint: "Only if you would like a call back." }) +
      f({ id: "enq-message", name: "message", label: "Message", type: "textarea", required: true, value: sold ? "Please add me to the waiting list for a " + typeLabel(u.type).toLowerCase() + " like home " + u.id + "." : "I would like the price list and a time to visit the show home. I am interested in home " + u.id + "." }) +
      f({ id: "enq-consent", name: "consent", label: "I agree that the sales team may contact me about this home.", type: "checkbox", required: true }) +
      '<div class="form__actions"><button class="button" type="submit">' + (sold ? "Join the list" : "Send enquiry") + '</button><span class="small" data-form-status aria-live="polite"></span></div>' +
      "</form></section></div>";
  }

  function openDrawer(id, trigger) {
    const u = byId(id);
    if (!u) return;
    state.selected = id;
    if (trigger) lastTrigger = trigger;
    drawer.innerHTML = drawerHtml(u);
    if (!drawer.open) drawer.showModal();
    if (R.plans[u.type]) A.fitPlan(drawer.querySelector("[data-plan]"), R.plans[u.type], { outdoorLabel: "Loggia", label: "Floor plan of home " + u.id + ", " + typeLabel(u.type) });
    drawer.querySelector("[data-close]").focus();
    A.wireForm(drawer.querySelector("#enq-form"), { success: R.enquiry.success, extra: () => ({ home: u.id, project: R.project }) });
    drawer.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.step) openDrawer(b.dataset.step); }));
    drawer.querySelector("[data-close]").addEventListener("click", () => drawer.close());
    setHomeParam(id);
    markSelected();
  }

  function markSelected() {
    tableHost.querySelectorAll("tr[data-unit]").forEach((tr) => tr.classList.toggle("is-selected", tr.dataset.unit === state.selected));
    drawStack();
  }

  function setHomeParam(id) {
    const q = new URLSearchParams(location.search);
    if (id) q.set("home", id); else q.delete("home");
    try { history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "")); } catch (e) { /* file:// */ }
  }

  drawer.addEventListener("close", () => {
    state.selected = null;
    setHomeParam(null);
    markSelected();
    const back = lastTrigger && document.contains(lastTrigger) ? lastTrigger : tableHost.querySelector("button[data-open]");
    if (back) back.focus();
  });
  // A click on the dimmed backdrop closes the drawer.
  drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.close(); });

  tableHost.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-open]");
    if (btn) { openDrawer(btn.dataset.open, btn); return; }
    const tr = e.target.closest("tr[data-unit]");
    if (tr && !e.target.closest("a, button")) openDrawer(tr.dataset.unit, tr.querySelector("button[data-open]"));
  });
  main.querySelector("[data-stack]").addEventListener("click", (e) => {
    const g = e.target.closest("[data-unit]");
    if (!g) return;
    const rowBtn = tableHost.querySelector('button[data-open="' + g.getAttribute("data-unit") + '"]');
    openDrawer(g.getAttribute("data-unit"), rowBtn);
  });

  bindFilters();
  renderList();
  const start = new URLSearchParams(location.search).get("home");
  if (start && byId(start)) openDrawer(start, tableHost.querySelector('button[data-open="' + CSS.escape(start) + '"]'));
})();
