/*
  home.js: Hearth home page.
  - Hero: the setup card is the real five-step flow (js/flow.js) and each answer builds the clay house (three.js,
    js/house.js, loaded when the hero is near). The house turns a little as the hero scrolls away (Motion scroll).
  - How setup works: the groove fills with the scroll and each pebble presses in, squashing like dough, as the fill
    reaches it (Motion scroll and animate).
  - Chores: a clay spinner (anime.js: wind-up, long ease-out spin, a small settle) picks who does the bonus job;
    the rota ticks.
  - Groceries: tick, add with validation, empty state. Bills: equal or by room size, with real shares that add up.
  Reduced motion: final states, no travel. Transform and opacity only.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate as aAnimate } from "../vendor/anime/anime.esm.min.js";
import { mountFlow } from "./flow.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const gbp = (n) => "£" + n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const colourOf = (name, i) => S.colours[(S.house || []).indexOf(name) >= 0 ? S.house.indexOf(name) : i % S.colours.length];

/* ---------- hero: flow + clay house ---------- */
async function hero() {
  const fig = $("[data-house]"), card = $("[data-flow]");
  if (!card) return;
  let house = null;
  const proxy = { calls: [], setStage(n) { this.calls.push(["setStage", n]); }, setName(t) { this.calls.push(["setName", t]); }, setMates(c) { this.calls.push(["setMates", c]); }, setRooms(n) { this.calls.push(["setRooms", n]); } };
  const flow = mountFlow(card, { house: proxy });
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    try {
      const mod = await import("./house.js");
      house = mod.mountHouse(fig);
    } catch (err) { house = null; }
    if (!house) return;
    // replay what the flow has said so far, then hand the flow the real house
    house.setName(flow.state.name || "Our home");
    house.setMates(flow.state.mates.map((m) => m.colour));
    house.setRooms(flow.state.rooms);
    house.setStage(flow.state.step);
    ["setStage", "setName", "setMates", "setRooms"].forEach((k) => { proxy[k] = (...a) => house[k](...a); });
    const m = M();
    if (m && !reduce) m.scroll((p) => house.setProgress(p), { target: $(".hero"), offset: ["start start", "end start"] });
  }, { rootMargin: "200px" });
  io.observe(fig);

  const m = M();
  if (m && !reduce) {
    m.animate($(".hero__head"), { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.42 });
    m.animate($(".stage"), { opacity: [0, 1], transform: ["translateY(24px) scale(.98)", "translateY(0px) scale(1)"] }, { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] });
    $$(".blob", $(".hero")).forEach((b, i) => m.scroll(m.animate(b, { transform: i ? ["rotate(-14deg) translateY(0px)", "rotate(4deg) translateY(-60px)"] : ["translateY(0px) rotate(0deg)", "translateY(-90px) rotate(40deg)"] }, { ease: "linear" }), { target: $(".hero"), offset: ["start start", "end start"] }));
  }
}

/* ---------- how setup works ---------- */
function steps() {
  const el = $("[data-steps]");
  if (!el || !S.steps) return;
  el.innerHTML = S.steps.map((s) => `<li class="how__step"><span class="pebble" aria-hidden="true">${s.n}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");
  const fill = $(".groove span"), pebbles = $$(".pebble", el);
  const m = M();
  if (!m || reduce) return;
  const vertical = () => window.matchMedia("(max-width: 900px)").matches;
  fill.style.transform = vertical() ? "scaleY(0)" : "scaleX(0)";
  pebbles.forEach((p) => { p.style.transform = "scale(.6)"; p.style.opacity = ".35"; });
  const pressed = new Set();
  m.scroll((p) => {
    fill.style.transform = vertical() ? `scaleY(${p})` : `scaleX(${p})`;
    pebbles.forEach((pb, i) => {
      const at = i / (pebbles.length - 1) * 0.92;
      if (p >= at && !pressed.has(i)) {
        pressed.add(i);
        m.animate(pb, { transform: ["scale(.6)", "scale(1.12, .86)", "scale(.95, 1.06)", "scale(1)"], opacity: [0.35, 1, 1, 1] }, { duration: 0.5, ease: "easeOut" });
      }
    });
  }, { target: $(".how__wrap"), offset: ["start 80%", "end 55%"] });
}

/* ---------- chores: spinner + rota ---------- */
function chores() {
  const svg = $("[data-wheel]");
  if (!svg) return;
  const names = S.house || [];
  const n = names.length, seg = 360 / n;
  const arc = (a0, a1, r) => {
    const p = (a) => [Math.sin(a * Math.PI / 180) * r, -Math.cos(a * Math.PI / 180) * r];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M0 0L${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z`;
  };
  svg.innerHTML = `<circle r="108" fill="#FFF7EA"/>` + names.map((nm, i) => {
    const mid = (i + 0.5) * seg;
    const tx = Math.sin(mid * Math.PI / 180) * 66, ty = -Math.cos(mid * Math.PI / 180) * 66;
    return `<path d="${arc(i * seg + 1, (i + 1) * seg - 1, 100)}" fill="${colourOf(nm, i)}"/>
      <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" transform="rotate(${mid} ${tx.toFixed(1)} ${ty.toFixed(1)})" text-anchor="middle" dominant-baseline="middle" class="wheel__name">${esc(nm)}</text>`;
  }).join("");
  const style = document.createElement("style");
  style.textContent = ".wheel__name{font:800 15px Rubik,system-ui,sans-serif;fill:#3A2340}";
  document.head.appendChild(style);
  $("[data-bonus]").textContent = S.bonus || "";
  let angle = 0;
  const btn = $("[data-spin]"), out = $("[data-spin-out]");
  btn.addEventListener("click", () => {
    const pick = Math.floor(Math.random() * n);
    // the pin is at the top: the chosen segment's middle must end at 0 degrees
    const target = 360 * (reduce ? 0 : 5) + (360 - (pick + 0.5) * seg) - (angle % 360) + (Math.random() - 0.5) * seg * 0.6;
    const from = angle; angle = from + (target > 0 ? target : target + 360);
    btn.disabled = true; out.textContent = "Spinning...";
    const done = () => { btn.disabled = false; out.textContent = `${names[pick]} takes "${(S.bonus || "the bonus job").toLowerCase()}" this week.`; };
    if (reduce) { svg.style.transform = `rotate(${angle}deg)`; done(); return; }
    const o = { a: from };
    aAnimate(o, { a: [from - 12, angle], duration: 3200, ease: "outQuart", onUpdate: () => { svg.style.transform = `rotate(${o.a}deg)`; }, onComplete: done });
  });

  const list = $("[data-rota]");
  list.innerHTML = (S.rota || []).map((r, i) => `<li class="rota__item${r.done ? " is-done" : ""}"><span class="rota__who" style="background:${colourOf(r.who, i)}" aria-hidden="true">${esc(r.who[0])}</span>
    <span><span class="rota__job">${esc(r.job)}</span><span class="rota__meta">${esc(r.who)}, ${esc(r.when)}</span></span>
    <button type="button" class="rota__btn" aria-pressed="${r.done}" aria-label="Mark ${esc(r.job)} done">${r.done ? "Done" : "Mark done"}</button></li>`).join("");
  list.addEventListener("click", (e) => {
    const b = e.target.closest(".rota__btn");
    if (!b) return;
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? "Done" : "Mark done";
    b.closest(".rota__item").classList.toggle("is-done", on);
    const m = M();
    if (m && !reduce) m.animate(b, { transform: ["scale(.9, .8)", "scale(1.05, .97)", "scale(1)"] }, { duration: 0.3 });
  });
}

/* ---------- groceries ---------- */
function groceries() {
  const ul = $("[data-gro]");
  if (!ul) return;
  const items = (S.groceries || []).map((g) => ({ ...g }));
  const render = () => {
    ul.innerHTML = items.map((g, i) => `<li class="gro${g.done ? " is-done" : ""}"><label><input type="checkbox"${g.done ? " checked" : ""} data-i="${i}"><span class="box" aria-hidden="true"></span><span class="gro__t">${esc(g.item)}</span></label><span class="gro__by">${esc(g.who)}</span></li>`).join("");
    const left = items.filter((g) => !g.done).length;
    $("[data-gro-count]").textContent = left ? `${left} to buy` : "All bought";
    $("[data-gro-empty]").hidden = left > 0;
  };
  render();
  ul.addEventListener("change", (e) => {
    const i = Number(e.target.dataset.i);
    items[i].done = e.target.checked;
    e.target.closest(".gro").classList.toggle("is-done", items[i].done);
    const left = items.filter((g) => !g.done).length;
    $("[data-gro-count]").textContent = left ? `${left} to buy` : "All bought";
    $("[data-gro-empty]").hidden = left > 0;
  });
  const form = $("[data-gro-add]"), inp = $("#gro-in"), err = $("[data-gro-err]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = inp.value.trim();
    if (v.length < 2) { err.textContent = "Write what to buy first."; inp.setAttribute("aria-invalid", "true"); inp.focus(); return; }
    if (items.some((g) => !g.done && g.item.toLowerCase() === v.toLowerCase())) { err.textContent = `${v} is already on the list.`; inp.setAttribute("aria-invalid", "true"); return; }
    items.push({ item: v, who: "You", done: false });
    inp.value = ""; err.textContent = ""; inp.removeAttribute("aria-invalid");
    render();
    const m = M();
    if (m && !reduce) m.animate(ul.lastElementChild, { opacity: [0, 1], transform: ["translateY(-10px) scale(.96)", "translateY(0px) scale(1)"] }, { duration: 0.28 });
  });
  inp.addEventListener("input", () => { err.textContent = ""; inp.removeAttribute("aria-invalid"); });
}

/* ---------- bills ---------- */
function bills() {
  const B = S.bills;
  if (!B || !$("[data-shares]")) return;
  let mode = "equal";
  const names = Object.keys(B.rooms);
  $("[data-lines]").innerHTML = B.lines.map((l) => `<li><span>${esc(l.k)}</span><span>${gbp(l.v)}</span></li>`).join("");
  const input = $("[data-bill]");
  const calc = () => {
    const total = Math.max(0, Math.min(20000, Number(input.value) || 0));
    const area = names.reduce((s, n) => s + B.rooms[n], 0);
    // shares in pence, so the four parts add up exactly to the total
    const pence = Math.round(total * 100);
    let parts = names.map((n) => Math.floor(pence * (mode === "equal" ? 1 / names.length : B.rooms[n] / area)));
    let rest = pence - parts.reduce((a, b) => a + b, 0);
    for (let i = 0; rest > 0; i = (i + 1) % parts.length, rest--) parts[i]++;
    $("[data-shares]").innerHTML = names.map((n, i) => `<li class="share"><span class="share__who"><span class="share__dot" style="background:${colourOf(n, i)}" aria-hidden="true"></span>${esc(n)}</span>
      <span class="share__amt">${gbp(parts[i] / 100)}</span><span class="share__note">${mode === "equal" ? `1 of ${names.length} equal parts` : `${B.rooms[n]} m² of ${area} m²`}</span></li>`).join("");
    $("[data-bar]").innerHTML = names.map((n, i) => `<span style="flex:${parts[i] || 1} 1 0;background:${colourOf(n, i)}"></span>`).join("");
    $("[data-bill-note]").textContent = mode === "equal"
      ? "Each person pays the same. Due on the 1st; Hearth reminds whoever has not paid by the 3rd."
      : "Each person pays in proportion to their room's floor area. Room sizes come from setup.";
    const m = M();
    if (m && !reduce) m.animate($$(".share__amt"), { opacity: [0.4, 1], transform: ["translateY(4px)", "translateY(0px)"] }, { duration: 0.24 });
  };
  input.addEventListener("input", calc);
  $$("[data-split] button").forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.mode;
    $$("[data-split] button").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    calc();
  }));
  calc();
  const m = M();
  if (m && !reduce) m.scroll(m.animate($(".blob--coin"), { transform: ["translateY(30px) rotate(-20deg)", "translateY(-40px) rotate(30deg)"] }, { ease: "linear" }), { target: $(".bills"), offset: ["start end", "end start"] });
}

/* ---------- plans ---------- */
function plans() {
  const el = $("[data-plans]");
  if (!el || !S.plans) return;
  el.innerHTML = S.plans.map((p) => `<article class="card plan${p.featured ? " plan--featured" : ""}">
    <h3 class="plan__name">${esc(p.name)}</h3>
    <p><span class="plan__price">${esc(p.price)}</span> <span class="plan__per">${esc(p.per)}</span></p>
    <p class="plan__blurb">${esc(p.blurb)}</p>
    <ul>${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    <a class="button${p.featured ? "" : " button--quiet"}" href="setup.html" data-press>${esc(p.cta)}</a></article>`).join("");
}

hero();
steps();
chores();
groceries();
bills();
plans();
