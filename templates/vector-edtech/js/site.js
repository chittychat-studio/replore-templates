/*
  site.js: shared chrome for every page. Renders the header and footer from window.SITE (content.js),
  wires the theme toggle (engine/motion/view-transitions.js), the phone menu, the FAQ, and the scroll
  entrances (Motion 14.6.0, vendored UMD: window.Motion).
  Scroll story (Motion scroll, js/scroll-motion.js): the hero drawing lifts away as the hero leaves, each
  step diagram drifts in its card, the track diagrams settle to full size, the lesson card slides up, the
  weekly report straightens onto the desk, the plans settle, the questions arrive in turn and the closing
  line slides in; the footer shapes roll in. Lesson page: a progress line in the step list fills as you read, the diagram rises into
  place. 404: the puzzle board lifts away.
  Motion rules: transform and opacity only, under 300 ms for UI, reduced motion removes travel.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { rise, linked, progressBar } from "./scroll-motion.js";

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
  el.innerHTML = `
    <div class="foot container">
      <div class="foot__lead">${S.footer.art || ""}<p class="foot__line">${esc(S.footer.line)}</p></div>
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
        <p class="plan__price"><span>${esc(p.price)}</span> ${esc(p.per)}</p>
        <ul class="plan__items">${p.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <a class="button${p.featured ? "" : " button--quiet"} plan__go" href="${esc(p.href || "#")}">${esc(p.action)}</a>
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

/* One scroll behaviour per section, never on an element anime.js, [data-rise], the meters or a CSS
   transition already moves (buttons, the balance beam, the cart, the hero pieces). */
function scrollStory() {
  rise(".split-head, .center-head, .points, .faq", { children: true, y: 20, stagger: 0.07 });
  rise(".lstep__n, .lstep h2", { y: 18 });
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__art", { y: [0, -70] }, { target: hero, offset: ["start start", "end start"] });
  linked(".step__art", { y: [26, -26] }, { each: true });
  linked(".tile__art svg", { scale: [0.88, 1] }, { each: true, offset: ["start end", "center 72%"] });
  linked(".lessonband .lesson", { y: [60, 0] }, { target: ".lessonband", offset: ["start end", "center 72%"] });
  linked(".report", { rotate: [4, 0], y: [40, 0] }, { target: "#parents", offset: ["start end", "center 72%"] });
  linked(".plans", { scale: [0.95, 1] }, { target: "#pricing", offset: ["start end", "center 72%"] });
  linked(".closing__grid > div", { x: [-60, 0] }, { target: ".closing", offset: ["start end", "end end"] });
  linked(".lstep figure.panel", { y: [50, 0] }, { each: true, offset: ["start end", "center 72%"] });
  progressBar(".toc__progress", ".lsteps", ["start 30%", "end end"]);
  linked(".lost svg", { y: [0, -40] }, { target: ".lost", offset: ["start start", "end start"] });
  linked(".foot__lead svg", { x: [-60, 0] }, { target: ".footer", offset: ["start end", "end end"] });
}

header();
footer();
lists();
faq();
entrances();
presses();
scrollStory();
document.getElementById("main")?.removeAttribute("aria-busy");
