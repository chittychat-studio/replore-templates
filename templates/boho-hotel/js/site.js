/*
  site.js: shared chrome for every page. Renders the header and footer from window.SITE (content.js),
  wires the theme toggle (engine/motion/view-transitions.js), the phone menu, and the scroll
  entrances (Motion 14.6.0, vendored UMD: window.Motion), and the inner pages' scroll-linked motion
  (rooms: the title lifts away, the photographs drift in their frames; 404: the door sinks into its wall).
  Motion rules: transform and opacity only, under 300 ms for UI, reduced motion removes travel.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const here = document.body.dataset.page || "";

const sun = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></g></svg>';
const moon = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" fill="currentColor"/></svg>';

function header() {
  const el = document.getElementById("masthead");
  if (!el || !S.nav) return;
  const links = S.nav.map((n) => `<li><a href="${esc(n.href)}"${n.page === here ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`).join("");
  el.innerHTML = `
    <div class="mast container">
      <a class="mast__brand" href="index.html" aria-label="${esc(S.brand)} home">${S.logo || ""}<span>${esc(S.brand)}</span></a>
      <nav class="mast__nav" aria-label="Main"><ul id="mast-links">${links}</ul></nav>
      <div class="mast__end">
        <button class="mast__theme" type="button" data-theme-toggle aria-label="Dark theme"><span class="i-sun">${sun}</span><span class="i-moon">${moon}</span></button>
        ${S.cta ? `<a class="button mast__cta" href="${esc(S.cta.href)}">${esc(S.cta.label)}</a>` : ""}
        <button class="mast__menu" type="button" aria-expanded="false" aria-controls="mast-links" aria-label="Menu"><span></span><span></span></button>
      </div>
    </div>`;
  initThemeToggle(el.querySelector("[data-theme-toggle]"));
  const menu = el.querySelector(".mast__menu");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    el.classList.toggle("is-open", open);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { menu.click(); menu.focus(); } });
  const onScroll = () => el.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function footer() {
  const el = document.getElementById("footer");
  if (!el || !S.footer) return;
  const cols = S.footer.columns.map((c) => `<div class="foot__col"><h2 class="foot__h">${esc(c.title)}</h2><ul>${c.links.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("")}</ul></div>`).join("");
  el.innerHTML = `
    <div class="foot container">
      <div class="foot__lead"><a class="foot__brand" href="index.html">${S.logo || ""}<span>${esc(S.brand)}</span></a><p class="foot__line">${esc(S.footer.line)}</p></div>
      <div class="foot__cols">${cols}</div>
      <p class="foot__small small">${esc(S.footer.small)}</p>
    </div>`;
}

function lists() {
  const fq = document.querySelector("[data-faq]");
  if (fq && S.faq && !fq.children.length) {
    fq.innerHTML = S.faq.map((f) => `<details><summary>${esc(f.q)}</summary><div class="faq__a"><p>${esc(f.a)}</p></div></details>`).join("");
  }
  const pl = document.querySelector("[data-plans]");
  if (pl && S.plans && !pl.children.length) {
    pl.innerHTML = S.plans.map((p, i) => `
      <article class="plan${p.featured ? " plan--featured" : ""}" data-rise="${i}">
        <h3 class="plan__name">${esc(p.name)}</h3>
        <p class="plan__blurb">${esc(p.blurb)}</p>
        <p class="plan__price">$${esc(p.price)}<small> ${esc(p.per)}</small></p>
        <ul class="plan__items">${p.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <a class="button${p.featured ? "" : " button--quiet"} plan__go" data-press href="${esc(p.href || "#")}">${esc(p.action)}</a>
      </article>`).join("");
  }
}

function faq() {
  document.querySelectorAll("[data-faq] details").forEach((d) => {
    d.addEventListener("toggle", () => {
      if (!d.open || reduce || !window.Motion) return;
      const body = d.querySelector(".faq__a");
      if (body) window.Motion.animate(body, { opacity: [0, 1], transform: ["translateY(-6px)", "translateY(0px)"] }, { duration: 0.24, ease: [0.22, 1, 0.36, 1] });
    });
  });
}

/* Per-section reveals (owner rule 2026-10-24): when a section comes into view its parts rise 20 px and fade in,
   about 400 ms each, 60 ms apart (Motion inView). A section can name its parts with [data-r]; otherwise the
   children of its .container are used. Sections that run their own sequence opt out with data-own-motion. */
function entrances() {
  const M = window.Motion;
  if (!M || reduce) return;
  document.querySelectorAll("main section:not([data-own-motion]), main > .lost").forEach((sec) => {
    let items = [...sec.querySelectorAll("[data-r]")];
    if (!items.length) items = [...sec.querySelectorAll(":scope > .container > *, :scope.container > *, :scope > figure, :scope > div")];
    if (sec.classList.contains("container") && !items.length) items = [...sec.children];
    items = items.filter((el) => !el.closest("[data-own-motion]") || el.closest("[data-own-motion]") === null);
    if (!items.length) return;
    items.forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(20px)"; });
    M.inView(sec, () => {
      items.forEach((el, i) => M.animate(el, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.42, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }));
    }, { margin: "0px 0px -12% 0px" });
  });
}

/* Scroll-linked behaviour for the inner pages (Motion scroll; the home page has its own in home.js).
   Rooms: the page title lifts away as the rooms come up, and each room photograph drifts in its frame.
   404: the blue door sinks a little into its wall as you scroll. Never on an element entrances() moves. */
function pageScroll() {
  const M = window.Motion;
  if (!M || reduce) return;
  const lin = (el, kf, target, offset = ["start end", "end start"]) => {
    if (el) M.scroll(M.animate(el, { transform: kf }, { ease: "linear" }), { target: target || el, offset });
  };
  const head = document.querySelector(".page-head");
  lin(head?.querySelector("h1"), ["translateY(0px)", "translateY(-48px)"], head, ["start start", "end start"]);
  document.querySelectorAll(".suite__photo img").forEach((img) =>
    lin(img, ["translateY(-22px) scale(1.08)", "translateY(22px) scale(1.08)"], img.parentElement));
  const lost = document.querySelector("main.lost");
  lin(lost?.querySelector("svg"), ["translateY(0px)", "translateY(36px)"], lost, ["start start", "end start"]);
}

function presses() {
  if (!window.Motion || reduce) return;
  document.querySelectorAll("[data-press]").forEach((b) => {
    window.Motion.press(b, (el) => {
      window.Motion.animate(el, { transform: "scale(0.97)" }, { duration: 0.12 });
      return () => window.Motion.animate(el, { transform: "scale(1)" }, { duration: 0.2 });
    });
  });
}

header();
footer();
lists();
faq();
entrances();
pageScroll();
presses();
document.getElementById("main")?.removeAttribute("aria-busy");
