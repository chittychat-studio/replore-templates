/*
  site.js: behaviour and motion for Index (docs). Content comes from content.js (window.CONTENT).

  Motion budget (calm, few moments)
    - Signature (anime.js + wall clock): the hero draws a job's life as hairlines, then a blue dot
      carries sample jobs through it on a loop: one finishes, one throws and loops back with a
      retry, one is failed on purpose. The node it reaches lights up and a worker log line lands.
      Pauses off screen, in a hidden tab and with the Pause button; still under reduced motion.
    - Start here (Motion): choosing a step swaps the code panel and its lines arrive in order.
    - Search (Motion): the dialog settles in from 98% in 200ms; results are keyboard driven.
    - Headline lines rise once (engine split-text).
    - Scroll (Motion inView + scroll, js/scroll-motion.js): section heads arrive once as they enter;
      the hero text lifts away while the job diagram lags behind; the step code panel rises beside
      the steps; each docs part's page list settles under its title; the recipe code slides up under
      its photo; release lines step in one by one; the help links rise into place. Doc pages: blocks
      rise once and the previous and next links settle in at the end; 404: the stuck job drifts.
  Transform and opacity only. Reduced motion: no travel, no loop, everything in its final state.
  Original work for Cardzo. MIT licence.
*/
import { reveals, rise, linked } from "./scroll-motion.js";
import { revealText } from "../engine/motion/split-text.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, svg, stagger as aStagger } from "../engine/vendor/anime/anime.esm.min.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\[([^\]]+)\]\(([a-z0-9.?=#:/_-]+)\)/gi, '<a href="$2">$1</a>');
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const allPages = () => C.sections.flatMap((sec) => sec.pages.map((p) => ({ ...p, section: sec.title })));

/* Code: line numbers, comments muted, strings in the accent ---------------------------- */
function highlight(code) {
  return code.split("\n").map((line) => {
    let html = "";
    const re = /(\/\/.*$|#.*$)|("(?:[^"\\]|\\.)*"|`[^`]*`)|\b(import|from|export|const|await|async|throw|return|if|new)\b/g;
    let last = 0, m;
    while ((m = re.exec(line))) {
      html += esc(line.slice(last, m.index));
      if (m[1]) html += `<span class="c">${esc(m[1])}</span>`;
      else if (m[2]) html += `<span class="s">${esc(m[2])}</span>`;
      else html += `<span class="k">${esc(m[3])}</span>`;
      last = re.lastIndex;
    }
    html += esc(line.slice(last));
    return `<span class="ln">${html || " "}</span>`;
  }).join("");
}
function codebox(code, file) {
  return `<div class="codebox"><div class="codebox__bar"><span class="codebox__file">${esc(file || "")}</span><button class="copy" type="button" data-copy-code><span data-copy-label>Copy</span></button></div><pre class="code"><code data-raw="${esc(code)}">${highlight(code)}</code></pre></div>`;
}

/* Copy buttons: install line and every code box ------------------------------------------ */
function copies() {
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy], [data-copy-code]");
    if (!btn) return;
    const label = btn.querySelector("[data-copy-label]");
    let text = "";
    if (btn.hasAttribute("data-copy")) text = $("[data-copy-src]", btn.closest("[data-copy-wrap]")).textContent;
    else {
      const code = btn.closest(".codebox").querySelector("code");
      text = code.dataset.raw || code.textContent;
    }
    try {
      await navigator.clipboard.writeText(text);
      label.textContent = "Copied";
      btn.classList.add("is-done");
    } catch {
      label.textContent = "Select to copy";
    }
    if (M && !reduced) M.animate(label, { opacity: [0, 1], y: [4, 0] }, { duration: 0.2, ease: EASE });
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { label.textContent = "Copy"; btn.classList.remove("is-done"); }, 1800);
  });
}

/* Bar: hairline once the page scrolls; version select shows the old-version banner ------- */
function bar() {
  const el = $("[data-bar]");
  if (el) {
    const on = () => el.classList.toggle("is-scrolled", scrollY > 8);
    addEventListener("scroll", on, { passive: true }); on();
  }
  const latest = C.site.version;
  let v = latest;
  try { v = sessionStorage.getItem("docs-version") || latest; } catch {}
  const show = (ver) => {
    $(".oldver")?.remove();
    if (ver === latest || !el) return;
    const b = document.createElement("p");
    b.className = "oldver";
    b.setAttribute("role", "status");
    b.innerHTML = `You are reading the ${esc(ver)} docs. The latest is ${esc(latest)}. <button class="text-btn" type="button">Read ${esc(latest)}</button>`;
    b.querySelector("button").addEventListener("click", () => set(latest));
    el.after(b);
  };
  const set = (ver) => {
    try { sessionStorage.setItem("docs-version", ver); } catch {}
    $$("[data-version]").forEach((s) => { s.value = ver; });
    show(ver);
  };
  $$("[data-version]").forEach((s) => { s.value = v; s.addEventListener("change", () => set(s.value)); });
  show(v);
}

/* Signature: a job's life ------------------------------------------------------------------- */
function life() {
  const root = $("[data-life]");
  if (!root) return;
  const dot = $("[data-dot]", root);
  const log = $("[data-log]");
  const btn = $("[data-life-toggle]");
  const nodes = Object.fromEntries($$("[data-node]", root).map((n) => [n.dataset.node, n]));
  const paths = Object.fromEntries($$("[data-path]", root).map((p) => [p.dataset.path, p]));
  const light = (name) => Object.entries(nodes).forEach(([k, n]) => n.classList.toggle("is-on", k === name));

  if (reduced) { light("done"); dot.setAttribute("transform", "translate(486 210) scale(0)"); return; }

  // Intro: solid hairlines draw themselves, nodes and dashed branches fade in.
  const solid = $$('[data-path="in"], [data-path="q-r"], [data-path="r-d"]', root);
  anime(svg.createDrawable(solid), { draw: ["0 0", "0 1"], duration: 520, delay: aStagger(160), ease: "outQuad" });
  anime($$(".node, .life__notes text, [data-path=retry], [data-path=fail]", root), { opacity: [0, 1], duration: 280, delay: aStagger(60, { start: 200 }), ease: "outQuad" });

  const seq = [
    { job: 4182, name: "send-receipt", steps: ["in", "@queued", "q-r", "@running", "r-d", "@done"], end: "done in 41 ms" },
    { job: 4183, name: "sync-invoice", steps: ["in", "@queued", "q-r", "@running", "retry", "@queued:retry", "q-r", "@running", "r-d", "@done"], end: "done on attempt 2" },
    { job: 4184, name: "send-reminder", steps: ["in", "@queued", "q-r", "@running", "fail", "@failed"], end: "failed: customer was deleted", fail: true },
  ];
  const SPEED = 0.16; // px per ms
  const HOLD = { queued: 520, running: 760, done: 900, failed: 1100 };
  let jobI = 0, stepI = 0, t0 = 0, paused = false, visible = true, raf = 0, pausedAt = 0;

  const addLog = (cells, fail) => {
    const li = document.createElement("li");
    li.innerHTML = cells.map((c) => `<span>${esc(c)}</span>`).join("");
    if (fail) li.lastChild.classList.add("is-fail");
    log.append(li);
    while (log.children.length > 3) log.firstElementChild.remove();
    if (M) M.animate(li, { opacity: [0, 1], y: [6, 0] }, { duration: 0.24, ease: EASE });
  };
  const place = (x, y, s = 1) => dot.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`);

  const frame = (now) => {
    raf = 0;
    if (paused || !visible) return;
    const job = seq[jobI];
    const step = job.steps[stepI];
    const el = now - t0;
    if (step.startsWith("@")) {
      const [node, note] = step.slice(1).split(":");
      if (el === 0 || !t0) { t0 = now; }
      light(node);
      place(0, 0, 0);
      if (!frame.logged) {
        frame.logged = true;
        if (note === "retry") addLog([job.name, `job ${job.job}`, "retry 1 of 5, next in 4 s"]);
        if (node === "done" || node === "failed") addLog([job.name, `job ${job.job}`, job.end], job.fail);
      }
      if (now - t0 >= HOLD[node]) next(now);
    } else {
      const p = paths[step];
      const len = p.getTotalLength();
      const k = Math.min(1, (now - t0) / (len / SPEED));
      const e = 1 - Math.pow(1 - k, 2) * 0.35 - 0.65 * (1 - k); // gentle ease-out, mostly linear
      const pt = p.getPointAtLength(len * Math.min(1, Math.max(0, e)));
      if (stepI === 0 && k < 0.02) light(null);
      place(pt.x, pt.y, 1);
      if (k >= 1) next(now);
    }
    raf = requestAnimationFrame(frame);
  };
  const next = (now) => {
    t0 = now; frame.logged = false;
    stepI++;
    if (stepI >= seq[jobI].steps.length) { stepI = 0; jobI = (jobI + 1) % seq.length; }
  };
  const run = () => { if (!raf && !paused && visible) { raf = requestAnimationFrame((n) => { if (!t0) t0 = n; frame(n); }); } };

  btn?.addEventListener("click", () => {
    paused = !paused;
    btn.textContent = paused ? "Play" : "Pause";
    btn.setAttribute("aria-pressed", String(paused));
    if (paused) { pausedAt = performance.now(); cancelAnimationFrame(raf); raf = 0; }
    else { t0 += performance.now() - pausedAt; run(); }
  });
  new IntersectionObserver(([e]) => {
    const was = visible;
    visible = e.isIntersecting && !document.hidden;
    if (!visible && was) { pausedAt = performance.now(); cancelAnimationFrame(raf); raf = 0; }
    if (visible && !was) { t0 += performance.now() - pausedAt; run(); }
  }).observe(root);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { visible = false; pausedAt = performance.now(); cancelAnimationFrame(raf); raf = 0; }
    else { visible = true; t0 += performance.now() - pausedAt; run(); }
  });
  place(24, 210, 0);
  setTimeout(() => { t0 = 0; run(); }, 1100);
}

/* Start here: steps as tabs, code panel swaps ---------------------------------------------- */
function steps() {
  const list = $("[data-steps]");
  if (!list) return;
  list.innerHTML = C.steps.map((s, i) => `<li role="presentation"><button class="step" role="tab" id="step-${i}" aria-controls="step-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="step__n">${s.n}</span><span class="step__t">${esc(s.title)}</span><span class="step__x">${inline(s.text)}</span></button></li>`).join("");
  const panel = $("[data-step-panel]");
  const code = $("[data-step-code]");
  const file = $("[data-step-file]");
  const tabs = $$(".step", list);
  const show = (i, focus) => {
    tabs.forEach((t, j) => { t.setAttribute("aria-selected", String(i === j)); t.tabIndex = i === j ? 0 : -1; });
    if (focus) tabs[i].focus();
    panel.setAttribute("aria-labelledby", `step-${i}`);
    file.textContent = C.steps[i].file;
    code.dataset.raw = C.steps[i].code;
    code.innerHTML = highlight(C.steps[i].code);
    if (M && !reduced) M.animate($$(".ln", code), { opacity: [0, 1], x: [-6, 0] }, { duration: 0.22, delay: M.stagger(0.03), ease: EASE });
  };
  tabs.forEach((t, i) => t.addEventListener("click", () => show(i)));
  list.addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); show((i + k + tabs.length) % tabs.length, true); }
    if (e.key === "Home") { e.preventDefault(); show(0, true); }
    if (e.key === "End") { e.preventDefault(); show(tabs.length - 1, true); }
  });
  file.textContent = C.steps[0].file;
  code.dataset.raw = C.steps[0].code;
  code.innerHTML = highlight(C.steps[0].code);
}

/* Home lists: docs index, recipes, releases ----------------------------------------------- */
function homeLists() {
  const idx = $("[data-doc-index]");
  if (idx) idx.innerHTML = C.sections.map((sec, i) => `<div class="part" data-reveal><p class="part__title">${esc(sec.title)}<span>0${i + 1}</span></p><ul role="list">${sec.pages.map((p) => `<li><a href="doc.html?p=${p.slug}"><strong>${esc(p.title)}</strong><span>${esc(p.blurb)}</span></a></li>`).join("")}</ul></div>`).join("");
  const f = C.recipes?.featured;
  if (f && $("[data-feature]")) {
    $("[data-feature-link]").textContent = f.title;
    $("[data-feature-link]").href = `doc.html?p=${f.slug}`;
    $("[data-feature-text]").textContent = f.text;
    $("[data-feature-file]").textContent = f.file;
    const code = $("[data-feature-code]");
    code.dataset.raw = f.code;
    code.innerHTML = highlight(f.code);
  }
  const more = $("[data-more]");
  if (more) more.innerHTML = C.recipes.more.map((r) => `<li><a href="doc.html?p=${r.slug}"><span class="more__t">${esc(r.title)}</span><span class="more__time">${esc(r.time)}</span></a></li>`).join("");
  const rel = $("[data-releases]");
  if (rel) rel.innerHTML = C.releases.map((r) => `<li><span class="rel__v">${esc(r.v)}</span><time class="rel__d" datetime="${r.date}">${r.date}</time><span class="rel__t">${inline(r.text)}</span></li>`).join("");
  $$("[data-site-link]").forEach((a) => { a.href = C.site[a.dataset.siteLink] || a.href; });
  $$("[data-sample]").forEach((p) => { p.textContent = C.site.sample; });
}

/* Search ----------------------------------------------------------------------------------- */
function buildIndex() {
  const out = [];
  for (const p of allPages()) {
    out.push({ title: p.title, sub: `${p.section}. ${p.blurb}`, href: `doc.html?p=${p.slug}`, text: `${p.title} ${p.blurb}`.toLowerCase(), w: 3 });
    const body = C.pages[p.slug]?.body || [];
    for (const b of body) if (b.h2) out.push({ title: b.h2, sub: `${p.title}, ${p.section}`, href: `doc.html?p=${p.slug}#${slugify(b.h2)}`, text: b.h2.toLowerCase(), w: 2 });
  }
  return out;
}
function search() {
  const wrap = $("[data-search]");
  if (!wrap) return;
  const box = $(".search__box", wrap);
  const input = $("[data-search-input]", wrap);
  const results = $("[data-search-results]", wrap);
  const index = buildIndex();
  let sel = 0, items = [], opener = null;

  const mark = (s, q) => {
    if (!q) return esc(s);
    const i = s.toLowerCase().indexOf(q);
    return i < 0 ? esc(s) : `${esc(s.slice(0, i))}<mark>${esc(s.slice(i, i + q.length))}</mark>${esc(s.slice(i + q.length))}`;
  };
  const render = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) items = index.filter((r) => r.w === 3).slice(0, 6);
    else {
      const words = q.split(/\s+/);
      items = index
        .map((r) => ({ r, s: words.every((w) => r.text.includes(w) || r.sub.toLowerCase().includes(w)) ? r.w + (r.text.startsWith(q) ? 2 : 0) + (r.text.includes(q) ? 1 : 0) : 0 }))
        .filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 8).map((x) => x.r);
    }
    sel = 0;
    if (!items.length) {
      results.innerHTML = `<li class="search__empty" role="option" aria-disabled="true">Nothing matches "${esc(input.value.trim())}". Try a shorter word, or <a href="${esc(C.site.discussions)}">ask in Discussions</a>.</li>`;
      input.removeAttribute("aria-activedescendant");
      return;
    }
    results.innerHTML = items.map((r, i) => `<li role="option" id="sr-${i}" aria-selected="${i === 0}"><a href="${r.href}" tabindex="-1"><strong>${mark(r.title, q)}</strong><span>${esc(r.sub)}</span></a></li>`).join("");
    input.setAttribute("aria-activedescendant", "sr-0");
  };
  const move = (d) => {
    if (!items.length) return;
    sel = (sel + d + items.length) % items.length;
    $$("[role=option]", results).forEach((li, i) => li.setAttribute("aria-selected", String(i === sel)));
    input.setAttribute("aria-activedescendant", `sr-${sel}`);
    $(`#sr-${sel}`, results)?.scrollIntoView({ block: "nearest" });
  };
  const open = () => {
    if (!wrap.hidden) return;
    opener = document.activeElement;
    wrap.hidden = false;
    document.documentElement.style.overflow = "hidden";
    input.value = "";
    render();
    input.focus();
    if (M && !reduced) {
      M.animate(box, { opacity: [0, 1], scale: [0.98, 1], y: [-6, 0] }, { duration: 0.2, ease: EASE });
      M.animate($(".search__scrim", wrap), { opacity: [0, 1] }, { duration: 0.18 });
    }
  };
  const close = () => {
    if (wrap.hidden) return;
    wrap.hidden = true;
    document.documentElement.style.overflow = "";
    opener?.focus?.();
  };
  $$("[data-search-open]").forEach((b) => b.addEventListener("click", open));
  $$("[data-search-close]", wrap).forEach((b) => b.addEventListener("click", close));
  input.addEventListener("input", render);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    if (e.key === "Enter" && items[sel]) { e.preventDefault(); location.href = items[sel].href; close(); }
  });
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    if (e.key === "Tab") { // keep focus inside the dialog
      const f = $$("input, button", box);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
    if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); wrap.hidden ? open() : close(); }
    else if (e.key === "/" && !typing && wrap.hidden) { e.preventDefault(); open(); }
  });
  if (/Mac|iPhone|iPad/.test(navigator.platform)) $$(".search-btn kbd:first-child").forEach((k) => { k.textContent = "Cmd"; });
}

/* Doc page ------------------------------------------------------------------------------ */
function docPage() {
  const body = $("[data-body]");
  if (!body) return;
  const pages = allPages();
  const slug = new URLSearchParams(location.search).get("p") || "quick-start";
  const i = pages.findIndex((p) => p.slug === slug);
  const meta = pages[i];
  const page = C.pages[slug];

  // Sidebar
  $("[data-side-list]").innerHTML = C.sections.map((sec) => `<p class="side__title">${esc(sec.title)}</p><ul role="list">${sec.pages.map((p) => `<li><a href="doc.html?p=${p.slug}"${p.slug === slug ? ' aria-current="page"' : ""}>${esc(p.title)}${C.pages[p.slug] ? "" : '<span class="draft">draft</span>'}</a></li>`).join("")}</ul>`).join("");
  const tog = $("[data-side-toggle]");
  tog?.addEventListener("click", () => {
    const open = tog.getAttribute("aria-expanded") !== "true";
    tog.setAttribute("aria-expanded", String(open));
    tog.textContent = open ? "Close menu" : "Menu";
    $("[data-side-list]").classList.toggle("is-open", open);
  });

  if (!meta) {
    document.title = "Page not found, Pallet docs";
    $("[data-crumbs]").innerHTML = `<a href="index.html">Docs</a>`;
    $("[data-title]").textContent = "No page by that name.";
    $("[data-lead]").textContent = `There is no page called "${slug}" in these docs. It may have moved in a newer version.`;
    body.innerHTML = `<div class="draft-state"><h2>Try one of these</h2><p><a href="doc.html?p=quick-start">Quick start</a>, <a href="doc.html?p=retries">Retries and backoff</a> or <a href="doc.html?p=api-enqueue">pallet.enqueue()</a>. Or press <kbd>/</kbd> to search.</p></div>`;
    $(".onpage").hidden = true; $("[data-helpful]").hidden = true;
    return;
  }

  document.title = `${meta.title}, Pallet docs`;
  $("[data-crumbs]").innerHTML = `<a href="index.html">Docs</a> <span aria-hidden="true">/</span> <span>${esc(meta.section)}</span>`;
  $("[data-title]").textContent = meta.title;
  $("[data-lead]").innerHTML = inline(page?.lead || meta.blurb);

  if (page) {
    body.innerHTML = page.body.map((b) => {
      if (b.h2) { const id = slugify(b.h2); return `<h2 id="${id}"><a href="#${id}">${esc(b.h2)}</a></h2>`; }
      if (b.p) return `<p>${inline(b.p)}</p>`;
      if (b.code) return codebox(b.code, b.file);
      if (b.note) return `<div class="callout"><span class="callout__k">Note</span><p>${inline(b.note)}</p></div>`;
      if (b.warn) return `<div class="callout callout--warn" role="note"><span class="callout__k">Careful</span><p>${inline(b.warn)}</p></div>`;
      if (b.list) return `<ul>${b.list.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`;
      if (b.table) return `<div class="tablewrap" tabindex="0" role="region" aria-label="Table"><table><thead><tr>${b.table.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      return "";
    }).join("");
    $("[data-meta]").textContent = `Updated ${page.updated}. Sample page.`;
  } else {
    body.innerHTML = `<div class="draft-state"><h2>This page is not written yet.</h2><p>It is part of the sample navigation, so you can see how a full docs tree reads. Add its body to <code>content.js</code> under <code>pages["${esc(slug)}"]</code> and it will appear here, in search and in "On this page".</p><p>Meanwhile: <a href="doc.html?p=quick-start">Quick start</a> or <a href="doc.html?p=retries">Retries and backoff</a>.</p></div>`;
    $("[data-meta]").textContent = "Draft. Sample page.";
  }

  // On this page + scroll spy
  const hs = $$("h2[id]", body);
  const list = $("[data-onpage]");
  list.innerHTML = hs.map((h) => `<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`).join("");
  if (!hs.length) $(".onpage").classList.add("is-empty");
  const links = new Map($$("a", list).map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.removeAttribute("aria-current"));
    links.get(e.target.id)?.setAttribute("aria-current", "true");
  }), { rootMargin: "-15% 0px -70% 0px" });
  hs.forEach((h) => io.observe(h));
  if (hs[0]) links.get(hs[0].id)?.setAttribute("aria-current", "true");
  $("[data-edit]").href = `${C.site.repo}/edit/main/docs/${slug}.md`;

  // Previous / next
  const prev = pages[i - 1], next = pages[i + 1];
  $("[data-pager]").innerHTML = (prev ? `<a class="prev" href="doc.html?p=${prev.slug}"><span>Previous</span><strong>${esc(prev.title)}</strong></a>` : "") + (next ? `<a class="next" href="doc.html?p=${next.slug}"><span>Next</span><strong>${esc(next.title)}</strong></a>` : "");

  // Reading progress
  const bar = $(".progress");
  const upd = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; };
  addEventListener("scroll", upd, { passive: true }); upd();

  if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  helpful();
}

function helpful() {
  const btns = $("[data-helpful-btns]"), form = $("[data-helpful-form]"), done = $("[data-helpful-done]"), err = $("[data-helpful-err]");
  if (!btns) return;
  const finish = (msg) => {
    btns.hidden = true; form.hidden = true; done.hidden = false; done.textContent = msg;
    if (M && !reduced) M.animate(done, { opacity: [0, 1], y: [6, 0] }, { duration: 0.24, ease: EASE });
  };
  btns.addEventListener("click", (e) => {
    const v = e.target.closest("[data-vote]")?.dataset.vote;
    if (v === "yes") finish("Thanks. Glad it helped.");
    if (v === "no") {
      btns.hidden = true; form.hidden = false; $("textarea", form).focus();
      if (M && !reduced) M.animate(form, { opacity: [0, 1], y: [6, 0] }, { duration: 0.24, ease: EASE });
    }
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = $("textarea", form);
    if (t.value.trim().length < 3) { err.hidden = false; t.setAttribute("aria-invalid", "true"); t.focus(); return; }
    finish("Thanks, noted. In your own site, send this to your inbox or issue tracker (see README).");
  });
  form.addEventListener("invalid", (e) => { e.preventDefault(); err.hidden = false; }, true);
}

/* Scroll story: one scroll behaviour per section (Motion). Never on an element anime.js, the engine
   reveal or a press transition already moves: the figure moves, not its SVG; the list, not the part. */
function scrollStory() {
  rise(".start__head, .toc-home__head, .recipes__head, .releases__head", { children: true, stagger: 0.06 });
  rise(".help__title");
  const hero = $(".hero");
  if (hero) {
    linked(".hero__text", { y: [0, -60], opacity: [1, 0.4] }, { target: hero, offset: ["start start", "end start"] });
    linked(".life", { y: [0, 40] }, { target: hero, offset: ["start start", "end start"] });
  }
  linked(".start__code", { y: [60, 0] }, { target: ".start", offset: ["start end", "center center"] });
  linked(".part ul", { y: [36, 0] }, { each: true, offset: ["start end", "center center"] });
  linked(".feature .codebox", { y: [50, 0] }, { offset: ["start end", "center center"] });
  linked(".rel li", { x: [32, 0], opacity: [0.35, 1] }, { each: true, offset: ["start end", "center center"] });
  linked(".help__links", { y: [40, 0] }, { target: ".help", offset: ["start end", "center center"] });
  /* Doc page and 404 */
  rise(".prose > h2, .prose > .callout, .prose > .codebox, .prose > .tablewrap", { y: 18 });
  linked(".pager", { y: [40, 0] }, { offset: ["start end", "end end"] });
  linked(".lost__art", { x: [0, 36] }, { target: ".lost", offset: ["start start", "end start"] });
}

/* Boot ----------------------------------------------------------------------------------- */
function boot() {
  if (!C) return;
  initThemeToggle($("[data-theme-toggle]"));
  copies();
  bar();
  homeLists();
  steps();
  docPage();
  search();
  life();
  revealText();
  reveals();
  scrollStory();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
