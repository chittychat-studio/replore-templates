/*
  plan.js (Crumb): the plan builder. Every change updates the summary (grams a day, meals, how long a 2 kg tin
  lasts, refill cadence, price per refill and per day) from js/portion.js; the summary bowl swaps to the chosen
  recipe with a small squash (Motion). Validation on name and weight with inline messages; a saved state.
  Scroll-driven: the summary bowl tilts a little as the page scrolls (Motion scroll).
  Original work for the Cardzo template gallery. MIT licence.
*/
import { grams, perDay, tinDays, perTin, gbp } from "./portion.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
const $ = (q, r = document) => r.querySelector(q);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const form = $("[data-plan]");

$("[data-recipes]").innerHTML = S.recipes.map((r, i) => `<label class="opt"><input type="radio" name="recipe" value="${esc(r.id)}"${i === 0 ? " checked" : ""}><span>${esc(r.name)}</span></label>`).join("");

let lastImg = "";
function update() {
  const sp = form.sp.value;
  const kg = Number(form.kg.value);
  const age = form.age.value, act = form.act.value === "1";
  $("[data-young]").textContent = sp === "cat" ? "Kitten" : "Puppy";
  // cats only get the salmon recipe
  [...form.recipe].forEach((r) => { const off = sp === "cat" && r.value !== "salmon"; r.disabled = off; r.closest(".opt").hidden = off; });
  if (sp === "cat") form.recipe.value = "salmon";
  $("[data-cat-note]").hidden = sp !== "cat";
  const name = form.name.value.trim();
  $("[data-sum-title]").textContent = name ? `${name}'s plan` : `Your ${sp}'s plan`;
  const rec = S.recipes.find((r) => r.id === form.recipe.value) || S.recipes[0];
  const img = $("[data-sum-img]");
  if (lastImg !== rec.img) {
    img.src = rec.img; img.alt = `A clay bowl of ${rec.name.toLowerCase()} biscuits`;
    if (lastImg && M && !reduce) M.animate(img, { transform: ["scale(.9, .8)", "scale(1.04, .97)", "scale(1)"] }, { duration: 0.4 });
    lastImg = rec.img;
  }
  const ok = kg >= 1 && kg <= 80;
  if (!ok) { ["g", "meals", "days", "every", "tin", "day"].forEach((k) => { $(`[data-s-${k}]`).textContent = "-"; }); return; }
  const g = grams(sp, kg, age, act), days = tinDays(g);
  $("[data-s-g]").textContent = `${g} g`;
  $("[data-s-meals]").textContent = `2 x ${Math.round(g / 2)} g`;
  $("[data-s-days]").textContent = `${days} days`;
  $("[data-s-every]").textContent = days > 4 ? `day ${days - 3} of the tin` : "the day it opens";
  $("[data-s-tin]").textContent = gbp(perTin(sp));
  $("[data-s-day]").textContent = gbp(perDay(sp, g));
}
const err = (k, msg) => {
  const f = form[k], e = $(`[data-err="${k}"]`);
  e.textContent = msg || "";
  if (msg) f.setAttribute("aria-invalid", "true"); else f.removeAttribute("aria-invalid");
};
form.addEventListener("input", (e) => { if (e.target.name === "name" || e.target.name === "kg") err(e.target.name, ""); $("[data-done]").hidden = true; update(); });
form.addEventListener("change", update);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim(), kg = Number(form.kg.value);
  let bad = null;
  if (name.length < 2) { err("name", "Tell us your pet's name, at least two letters."); bad = bad || form.name; }
  if (!(kg >= 1 && kg <= 80)) { err("kg", form.kg.value ? "Enter a weight between 1 and 80 kg." : "Enter your pet's weight."); bad = bad || form.kg; }
  if (bad) { bad.focus(); return; }
  const done = $("[data-done]");
  done.hidden = false;
  done.textContent = `${name}'s plan is saved: ${$("[data-s-g]").textContent} a day of ${S.recipes.find((r) => r.id === form.recipe.value).name.toLowerCase()}, first tin free. This is a sample shop, so nothing was charged.`;
  if (M && !reduce) M.animate(done, { opacity: [0, 1], transform: ["translateY(8px) scale(.98)", "translateY(0px) scale(1)"] }, { duration: 0.3 });
});
update();

if (M && !reduce) {
  M.animate(".plan-page .sec-head > *", { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.4, delay: M.stagger(0.06) });
  M.animate(".plan-form", { opacity: [0, 1], transform: ["translateY(18px)", "translateY(0px)"] }, { duration: 0.42, delay: 0.1 });
  M.animate(".plan-sum", { opacity: [0, 1], transform: ["translateY(18px) rotate(1deg)", "translateY(0px) rotate(0deg)"] }, { duration: 0.45, delay: 0.18 });
  M.scroll(M.animate("[data-sum-img]", { transform: ["rotate(-4deg)", "rotate(4deg)"] }, { ease: "linear" }), { target: $(".plan-page"), offset: ["start start", "end end"] });
}
