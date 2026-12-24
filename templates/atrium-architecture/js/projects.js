/* projects.js: the projects index, with sector and status filters and a grid or list view.
   The filters live in the address (?sector=housing&status=completed&view=list), so a filtered
   view can be shared and the back button works. */
(function () {
  "use strict";
  const A = window.Atrium, C = A.C, D = A.D, esc = A.esc, P = C.projectsPage;
  const main = document.getElementById("main");

  const params = new URLSearchParams(location.search);
  const valid = (v, list) => (list.some((x) => x.id === v) ? v : "all");
  let storedView = "grid";
  try { storedView = localStorage.getItem("atrium-view") || "grid"; } catch (e) { /* storage blocked */ }
  const state = {
    sector: valid(params.get("sector"), C.sectors),
    status: valid(params.get("status"), C.statuses),
    view: params.get("view") === "list" || params.get("view") === "grid" ? params.get("view") : storedView === "list" ? "list" : "grid",
  };

  const matches = (p, s) => (s.sector === "all" || p.sector === s.sector) && (s.status === "all" || p.status === s.status);

  function segButtons(key, items, labelId) {
    const all = [{ id: "all", label: "All" }].concat(items);
    return '<div class="seg" role="group" aria-labelledby="' + labelId + '">' + all.map((it) => {
      const probe = Object.assign({}, state, { [key]: it.id });
      const count = C.projects.filter((p) => matches(p, probe)).length;
      return '<button class="seg__btn" type="button" data-key="' + key + '" data-value="' + it.id + '" aria-pressed="' + (state[key] === it.id) + '">' +
        esc(it.label) + '<span class="count" aria-label="' + count + ' projects">' + count + "</span></button>";
    }).join("") + "</div>";
  }

  function toolbar() {
    return '<div class="toolbar" role="search" aria-label="Filter projects">' +
      '<div class="toolbar__group"><span class="filter-label" id="lab-sector">Sector</span>' + segButtons("sector", C.sectors, "lab-sector") + "</div>" +
      '<div class="toolbar__group"><span class="filter-label" id="lab-status">Status</span>' + segButtons("status", C.statuses, "lab-status") + "</div>" +
      '<div class="toolbar__end"><p class="toolbar__count" aria-live="polite" id="result-count"></p>' +
      '<div><span class="filter-label" id="lab-view">View</span><div class="seg" role="group" aria-labelledby="lab-view">' +
      '<button class="seg__btn" type="button" data-key="view" data-value="grid" aria-pressed="' + (state.view === "grid") + '">Grid</button>' +
      '<button class="seg__btn" type="button" data-key="view" data-value="list" aria-pressed="' + (state.view === "list") + '">List</button>' +
      "</div></div></div></div>";
  }

  function grid(list) {
    return '<div class="project-grid">' + list.map((p) => A.workCard(p, { reveal: false })).join("") + "</div>";
  }

  function table(list) {
    const rows = list.map((p) =>
      "<tr>" +
      '<td class="thumb" aria-hidden="true"><div>' + D.axon({ blocks: 3, seed: p.massing.seed, form: p.massing.form, width: 400, height: 300, pad: 0.03 }) + "</div></td>" +
      '<td class="name"><a href="' + A.projectHref(p.slug) + '">' + esc(p.name) + "</a></td>" +
      "<td>" + esc(p.place) + "</td>" +
      "<td>" + esc(A.sectorLabel(p.sector)) + "</td>" +
      '<td><span class="chip chip--' + p.status + '">' + esc(A.statusLabel(p.status)) + "</span></td>" +
      '<td class="num">' + p.year + "</td>" +
      '<td class="num">' + A.fmtArea(p.area) + "</td>" +
      "</tr>"
    ).join("");
    return '<table class="table project-table"><caption class="sr-only">Projects, filtered</caption><thead><tr>' +
      '<th scope="col"><span class="sr-only">Drawing</span></th><th scope="col">Project</th><th scope="col">Place</th><th scope="col">Sector</th><th scope="col">Status</th><th scope="col" class="num">Year</th><th scope="col" class="num">Floor area</th>' +
      "</tr></thead><tbody>" + rows + "</tbody></table>";
  }

  function empty() {
    return '<div class="empty-state"><h2>' + esc(P.empty.title) + "</h2><p>" + esc(P.empty.text) + '</p><button class="button button--quiet" type="button" data-clear>Clear filters</button></div>';
  }

  main.innerHTML =
    '<div class="container container--xl page-head"><h1 data-split="lines">' + esc(P.title) + '</h1><p class="lead">' + esc(P.lead) + "</p></div>" +
    '<div class="container container--xl"><div data-toolbar>' + toolbar() + '</div><div id="results" style="view-transition-name: results"></div></div>';
  main.removeAttribute("aria-busy");

  const results = main.querySelector("#results");
  const toolbarHost = main.querySelector("[data-toolbar]");

  function render() {
    const list = C.projects.filter((p) => matches(p, state));
    results.innerHTML = list.length ? (state.view === "list" ? table(list) : grid(list)) : empty();
    const count = main.querySelector("#result-count");
    count.textContent = list.length === 1 ? "1 project" : list.length + " projects";
    const clear = results.querySelector("[data-clear]");
    if (clear) clear.addEventListener("click", () => update({ sector: "all", status: "all" }, true));
  }

  function syncUrl() {
    const q = new URLSearchParams();
    if (state.sector !== "all") q.set("sector", state.sector);
    if (state.status !== "all") q.set("status", state.status);
    if (state.view === "list") q.set("view", "list");
    const url = location.pathname + (q.toString() ? "?" + q : "");
    try { history.replaceState(null, "", url); } catch (e) { /* file:// may refuse; the filter still works */ }
  }

  function update(change, focusResults) {
    Object.assign(state, change);
    if (change.view) { try { localStorage.setItem("atrium-view", state.view); } catch (e) { /* storage blocked */ } }
    const run = () => {
      const active = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset : null;
      toolbarHost.innerHTML = toolbar();
      bind();
      render();
      syncUrl();
      // Keep keyboard focus on the button that was pressed.
      if (active && active.key) {
        const again = toolbarHost.querySelector('[data-key="' + active.key + '"][data-value="' + active.value + '"]');
        if (again) again.focus();
      }
      if (focusResults) main.querySelector("#result-count").focus();
    };
    if (document.startViewTransition && !A.reduced()) document.startViewTransition(run);
    else run();
  }

  function bind() {
    toolbarHost.querySelectorAll(".seg__btn").forEach((b) => {
      b.addEventListener("click", () => {
        if (b.getAttribute("aria-pressed") === "true") return;
        update({ [b.dataset.key]: b.dataset.value });
      });
    });
  }

  main.querySelector("#result-count").tabIndex = -1;
  bind();
  render();
})();
