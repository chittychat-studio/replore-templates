/*
  home.js: the Sage and Linen home page.
    hero       anime.js grows the cut-paper arrangement on arrival (stems draw, then each leaf, plume and seed
               opens from its base, in order up the stem) and then lets it sway; Motion scroll() parts the two
               sides like a curtain and slides the photograph inside its arch as the hero leaves.
    plan       Motion scroll() draws the ribbon down the section; each milestone's knot ties as the ribbon reaches it.
    services   the comparison table rows rise in (inView).
    weddings   six photographs at three depths drift at different speeds (scroll-linked parallax).
    budget     the estimate counts to its new figure on every change (Motion animate on a number).
    enquire    validation, sending and sent states.
  Reduced motion: the arrangement is shown grown, nothing sways, the ribbon is drawn, all knots tied.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { S, esc, reduce, ready } from "./site.js";
import { heroArrangement } from "./botanics.js";
import { animate as aAnimate, stagger } from "../vendor/anime/anime.esm.min.js";

const M = window.Motion;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const money = (n, cur) => new Intl.NumberFormat("en-GB", { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(n);

/* Hero -------------------------------------------------------------------------------------- */
function hero() {
  const svg = document.querySelector("[data-botanics]");
  if (!svg) return;
  svg.innerHTML = heroArrangement();
  const stems = svg.querySelectorAll(".b-stem");
  const leaves = [...svg.querySelectorAll(".b-leaf")];
  const sides = svg.querySelectorAll(".b-side");
  const arch = document.querySelector("[data-arch] img");
  if (reduce) { svg.classList.add("is-grown"); return; }

  stems.forEach((s) => { s.style.strokeDasharray = "1"; s.style.strokeDashoffset = "1"; });
  leaves.forEach((l) => { l.style.transform = "scale(0)"; });
  aAnimate(stems, { strokeDashoffset: [1, 0], duration: 1400, delay: stagger(60), ease: "inOutSine" });
  leaves.sort((a, b) => Number(a.dataset.t) - Number(b.dataset.t));
  aAnimate(leaves, {
    scale: [0, 1], duration: 650, ease: "outBack(1.4)",
    delay: (el, i) => 500 + Number(el.dataset.t) * 1100 + (i % 7) * 25,
    onComplete: () => {
      svg.classList.add("is-grown");
      sides.forEach((g, i) => aAnimate(g, { rotate: i ? [0, 1.2] : [0, -1.2], duration: 4200, ease: "inOutSine", loop: true, alternate: true }));
    },
  });

  if (!M) return;
  const sec = document.querySelector(".hero");
  const wrapL = document.createElementNS("http://www.w3.org/2000/svg", "g");
  const wrapR = document.createElementNS("http://www.w3.org/2000/svg", "g");
  sides[0].replaceWith(wrapL); wrapL.appendChild(sides[0]);
  sides[1].replaceWith(wrapR); wrapR.appendChild(sides[1]);
  M.scroll((p) => {
    const e = clamp(p * 1.4);
    wrapL.setAttribute("transform", `translate(${(-90 * e).toFixed(1)} ${(20 * e).toFixed(1)})`);
    wrapR.setAttribute("transform", `translate(${(90 * e).toFixed(1)} ${(20 * e).toFixed(1)})`);
    arch.style.transform = `translateY(${(-6 + 12 * p).toFixed(2)}%) scale(1.14)`;
  }, { target: sec, offset: ["start start", "end start"] });
}

/* How we plan: the ribbon ------------------------------------------------------------------ */
function plan() {
  const list = document.querySelector("[data-knots]");
  if (!list || !S.milestones) return;
  const n = S.milestones.length;
  list.innerHTML = S.milestones.map((m, i) => `
    <li class="knot ${i % 2 ? "knot--r" : "knot--l"}" style="--at:${((i + 0.5) / n).toFixed(3)}">
      <svg class="knot__bow" viewBox="0 0 48 32" aria-hidden="true"><path class="knot__loop" d="M24 16 C14 2 2 4 4 14 C6 24 16 22 24 16Z"/><path class="knot__loop" d="M24 16 C34 2 46 4 44 14 C42 24 32 22 24 16Z"/><circle class="knot__core" cx="24" cy="16" r="4.2"/><path class="knot__tail" d="M23 18 L16 30 M25 18 L32 30"/></svg>
      <div class="knot__text">
        <p class="cap knot__when">Milestone ${String(i + 1).padStart(2, "0")}, ${esc(m.when)}</p>
        <h3 class="knot__title">${esc(m.title)}</h3>
        <p class="knot__body">${esc(m.body)}</p>
      </div>
      <span class="knot__tag cap">${esc(m.tag)}</span>
    </li>`).join("");
  const draw = document.querySelector("[data-ribbon-draw]");
  const knots = [...list.children];
  const set = (p) => {
    draw.style.strokeDashoffset = String(1 - p);
    knots.forEach((k, i) => k.classList.toggle("is-tied", p >= (i + 0.5) / n - 0.02));
  };
  if (!M || reduce) { set(1); return; }
  draw.style.strokeDasharray = "1";
  set(0);
  M.scroll((p) => set(clamp(p)), { target: document.querySelector("[data-ribbon]"), offset: ["start 70%", "end 70%"] });
}

/* Services table ----------------------------------------------------------------------------- */
function services() {
  const t = document.querySelector("[data-compare]");
  const sv = S.services;
  if (!t || !sv) return;
  const plans = sv.plans;
  t.innerHTML = `
    <caption class="sr-only">What each way of working includes, with sample starting prices</caption>
    <thead><tr><th scope="col" class="compare__corner">What is included</th>${plans.map((p) => `
      <th scope="col" class="${p.featured ? "is-featured" : ""}"><span class="compare__name">${esc(p.name)}</span><span class="compare__from">From ${money(p.from, "GBP")} <span class="sample">sample</span></span><span class="compare__blurb small">${esc(p.blurb)}</span></th>`).join("")}</tr></thead>
    <tbody>${sv.rows.map((r) => `<tr><th scope="row">${esc(r.label)}</th>${plans.map((p) => `<td class="${p.featured ? "is-featured" : ""}${/^Not included|^Your own/.test(r[p.id]) ? " is-off" : ""}">${esc(r[p.id])}</td>`).join("")}</tr>`).join("")}</tbody>`;
  if (!M || reduce) return;
  const rows = [...t.querySelectorAll("tbody tr")];
  rows.forEach((r) => { r.style.opacity = "0"; r.style.transform = "translateY(14px)"; });
  M.inView(t, () => rows.forEach((r, i) => M.animate(r, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] })), { margin: "0px 0px -15% 0px" });
}

/* Weddings collage ----------------------------------------------------------------------------- */
function weddings() {
  const ul = document.querySelector("[data-collage]");
  if (!ul || !S.weddings) return;
  const depth = [0.6, 1, 0.35, 0.85, 0.5, 1.1];
  ul.innerHTML = S.weddings.map((w, i) => {
    const fig = `<figure><div class="mask mask--${esc(w.shape)}"><img src="${esc(w.img)}" width="${w.w}" height="${w.h}" alt="${esc(w.alt)}" loading="lazy"></div><figcaption class="cap">${esc(w.caption)}${w.href ? '<span class="collage__more">Read the day</span>' : ""}</figcaption></figure>`;
    return `<li class="collage__item c${i + 1}" style="--d:${depth[i % depth.length]}">${w.href ? `<a href="${esc(w.href)}">${fig}</a>` : fig}</li>`;
  }).join("");
  if (!M || reduce) return;
  [...ul.children].forEach((li) => {
    const d = Number(li.style.getPropertyValue("--d"));
    M.scroll((p) => { li.style.transform = `translateY(${((0.5 - p) * 120 * d).toFixed(1)}px)`; }, { target: li, offset: ["start end", "end start"] });
  });
}

/* Budget estimator ----------------------------------------------------------------------------- */
function budget() {
  const B = S.budget;
  const form = document.querySelector("[data-est-form]");
  if (!B || !form) return;
  const range = form.querySelector("[data-guests]");
  Object.assign(range, { min: B.guests.min, max: B.guests.max, step: B.guests.step, value: B.guests.start });
  range.setAttribute("aria-label", "Number of guests");
  const pill = (type, name, id, label, checked) => `<label class="pill"><input type="${type}" name="${name}" value="${esc(id)}"${checked ? " checked" : ""}><span>${esc(label)}</span></label>`;
  form.querySelector("[data-seasons]").innerHTML = B.seasons.map((s) => pill("radio", "season", s.id, s.label, s.id === B.startSeason)).join("");
  form.querySelector("[data-plans]").innerHTML = S.services.plans.map((p) => pill("radio", "plan", p.id, p.name, p.featured)).join("");
  form.querySelector("[data-extras]").innerHTML = B.extras.map((x, i) => pill("checkbox", "extra", x.id, x.label, i === 2)).join("");
  const out = form.querySelector("[data-guests-out]");
  const linesEl = document.querySelector("[data-lines]");
  const totalEl = document.querySelector("[data-total]");
  let shown = 0;
  const calc = () => {
    const d = new FormData(form);
    const g = Number(range.value);
    const season = B.seasons.find((s) => s.id === d.get("season")) || B.seasons[0];
    const lines = {
      venue: g * B.perGuest.venue * season.factor,
      food: g * B.perGuest.food * season.factor,
      flowers: g * B.perGuest.flowers * season.factor,
      planning: B.planning[d.get("plan")] || 0,
    };
    d.getAll("extra").forEach((id) => {
      const x = B.extras.find((e) => e.id === id);
      if (x) lines[x.line] += x.cost || x.perGuest * g;
    });
    out.textContent = String(g);
    const names = { venue: "Venue and grounds", food: "Food, drink and music", flowers: "Flowers and styling", planning: "Planning" };
    linesEl.innerHTML = Object.entries(lines).map(([k, v]) => `<div class="est__line"><dt>${names[k]}</dt><dd>${money(Math.round(v / 10) * 10, B.currency)}</dd></div>`).join("");
    const total = Math.round(Object.values(lines).reduce((a, b) => a + b, 0) / 10) * 10;
    if (M && !reduce) {
      M.animate(shown, total, { duration: 0.5, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => { totalEl.textContent = money(Math.round(v), B.currency); } });
    } else totalEl.textContent = money(total, B.currency);
    shown = total;
  };
  form.addEventListener("input", calc);
  form.addEventListener("change", calc);
  calc();
}

/* Enquiry ---------------------------------------------------------------------------------------- */
function enquire() {
  const form = document.getElementById("enquire-form");
  if (!form) return;
  const E = S.enquire;
  form.querySelector("[data-places]").innerHTML = E.places.map((p) => `<label class="pill"><input type="checkbox" name="place" value="${esc(p)}"><span>${esc(p)}</span></label>`).join("");
  form.querySelector("[data-guest-opts]").innerHTML = E.guests.map((g, i) => `<option${i === 1 ? " selected" : ""}>${esc(g)}</option>`).join("");
  const status = form.querySelector(".form__status");
  const label = form.querySelector("[data-send]");
  const fld = (n) => form.querySelector(`[data-err="${n}"]`).closest(".fld");
  const check = () => {
    const d = new FormData(form);
    const bad = {
      names: !String(d.get("names") || "").trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.get("email") || "")),
      message: String(d.get("message") || "").trim().length < 15,
    };
    Object.entries(bad).forEach(([k, v]) => fld(k).classList.toggle("is-bad", v));
    return Object.keys(bad).find((k) => bad[k]);
  };
  form.addEventListener("input", () => { if (form.dataset.tried) check(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.dataset.tried = "1";
    const first = check();
    if (first) { status.textContent = "A couple of things are missing; they are marked above."; form.querySelector(`[name="${first}"]`).focus(); return; }
    form.querySelector("button").disabled = true;
    label.textContent = "Sending";
    status.textContent = "";
    // Replace this timeout with a fetch() to your form service (README, "The enquiry form").
    setTimeout(() => {
      label.textContent = "Sent";
      form.classList.add("is-sent");
      status.textContent = `Thank you. We will write back within two working days, usually with a few questions about the place.`;
    }, 900);
  });
}

hero();
plan();
services();
weddings();
budget();
enquire();
ready();
