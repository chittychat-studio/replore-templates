/*
  site.js: shared chrome for every page. Renders the header and footer from window.SITE (content.js),
  wires the theme toggle (engine/motion/view-transitions.js), the phone menu, the FAQ, and the scroll
  entrances (Motion 14.6.0, vendored UMD: window.Motion).
  Motion rules: transform and opacity only, under 300 ms for UI, reduced motion removes travel.
  Scroll story (Motion scroll, js/scroll-motion.js), one behaviour per section: the salt flat and its title sink
  slowly as the hero leaves (the record and the words stay together); the two sides of the track list drift
  apart; the sleeve photo settles in its frame; the lake photo slides in from the edge; the tour dates rise row
  by row; the mist band zooms out under the lyric; the footer sun grows on the line beside the album title. Liner notes:
  the salt photo eases in its frame, the essay and credits rise. 404: the set sun sinks a little further.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";

import { rise, linked } from "./scroll-motion.js";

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
  const shut = () => { menu.setAttribute("aria-expanded", "false"); el.classList.remove("is-open"); };
  el.querySelectorAll(".mast__nav a").forEach((a) => a.addEventListener("click", shut));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && el.classList.contains("is-open")) { shut(); menu.focus(); } });
  const onScroll = () => el.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function footer() {
  const el = document.getElementById("footer");
  if (!el || !S.footer) return;
  const cols = S.footer.columns.map((c) => `<div class="foot__col"><h2 class="foot__h">${esc(c.title)}</h2><ul>${c.links.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("")}</ul></div>`).join("");
  const word = (S.album && S.album.title) || S.brand;
  el.innerHTML = `
    <div class="foot__mark container" aria-hidden="true"><span class="foot__word">${esc(word)}</span><span class="foot__sun"></span></div>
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

function entrances() {
  const M = window.Motion;
  const items = document.querySelectorAll("[data-rise]");
  if (!M || reduce || !items.length) return;
  items.forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(28px)"; });
  M.inView(items, (el) => {
    const i = Number(el.dataset.rise || 0);
    M.animate(el, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] });
  }, { margin: "0px 0px -10% 0px" });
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

/* Never on an element anime.js (hero words, hero foot, track rows, song lines), the data-rise entrances or the
   edition swap (sleeve disc) already moves: their wrappers, photos or neighbours instead. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) {
    const leave = { target: hero, offset: ["start start", "end start"] };
    linked(".flat", { y: [0, 140] }, leave);
    linked(".hero__title", { y: [0, 140] }, leave);
  }
  rise(".statement .kicker, .statement__meta, .tracks__head, .editions, .tour__head, .letter__grid > div, .letter__form, .essay, .tbt-wrap .section-head, .credits", { y: 20 });
  linked(".side:nth-child(2)", { y: [50, -30] }, { target: ".tracks" });
  linked(".sleeve__front img", { scale: [1.14, 1] }, { target: ".sleeve", offset: ["start end", "center 72%"] });
  linked(".notes-teaser__photo", { x: [-70, 0] }, { target: ".notes-teaser", offset: ["start end", "center 72%"] });
  rise("#dates", { children: true, y: 16, stagger: 0.05 });
  linked(".lyric img", { scale: [1.16, 1] }, { target: ".lyric" });
  linked(".lyric__q", { y: [40, -40] }, { target: ".lyric" });
  linked(".foot__sun", { scale: [0.3, 1] }, { target: ".footer", offset: ["start end", "end end"] });
  linked(".page-photo img", { scale: [1, 1.08] }, { target: ".page-photo", offset: ["start start", "end start"] });
  linked(".lost__art svg path:nth-of-type(2)", { y: [0, 24] }, { target: ".lost", offset: ["start start", "end start"] });
}

header();
footer();
lists();
faq();
entrances();
presses();
scrollStory();
document.getElementById("main")?.removeAttribute("aria-busy");
