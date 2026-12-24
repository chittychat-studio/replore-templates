/*
  shop.js: the shop page (all plants, filters, sort, empty state, basket) and the 404 page.
  Filters: light level, pet safe, price; sort by price or name. The basket is shared with the home page through
  site.js. Motion: results fade and rise when the filter changes; the 404 pot tips over and rights itself (anime.js).
  Original work for the Cardzo template gallery. MIT licence.
*/
import { S, esc, reduce, ready, addToBasket, onBasket, setQty, money } from "./site.js";
import { animate } from "../vendor/anime/anime.esm.min.js";

const M = window.Motion;
const form = document.querySelector("[data-filters]");
const out = document.querySelector("[data-results]");

if (form && out) {
  form.querySelector("[data-light-checks]").innerHTML = S.lights.map((l) => `<label class="check"><input type="checkbox" name="light" value="${esc(l.id)}"> ${esc(l.label)}</label>`).join("");
  const count = document.querySelector("[data-count]");
  const empty = document.querySelector("[data-empty]");
  const render = () => {
    const d = new FormData(form);
    const lights = d.getAll("light");
    const pet = d.get("pet") === "on";
    const max = Number(d.get("max") || 999);
    let list = S.plants.filter((p) => (!lights.length || p.light.some((l) => lights.includes(l))) && (!pet || p.pet) && p.price <= max);
    const sort = d.get("sort");
    list = list.slice().sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : a.name.localeCompare(b.name)));
    out.innerHTML = list.map((p) => `
      <li class="card" data-id="${esc(p.id)}">
        <div class="card__arch"><img src="assets/img/${esc(p.img)}.webp" width="900" height="1125" alt="${esc(p.name)} in a terracotta pot" loading="lazy"><span class="card__size label">${esc(p.size)}</span></div>
        <div class="card__body">
          <h3 class="card__name">${esc(p.name)}</h3>
          <p class="card__latin">${esc(p.latin)}</p>
          <p class="card__note muted small">${esc(p.note)}</p>
          <div class="card__foot"><span class="card__price">${money(p.price)}</span><button class="add" type="button" data-add="${esc(p.id)}" aria-label="Add ${esc(p.name)} to basket">Add</button></div>
        </div>
      </li>`).join("");
    count.textContent = `${list.length} of ${S.plants.length} plants`;
    empty.hidden = list.length > 0;
    if (M && !reduce) [...out.children].forEach((c, i) => M.animate(c, { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] }, { duration: 0.3, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }));
  };
  form.addEventListener("change", render);
  form.addEventListener("input", (e) => { if (e.target.name === "max") document.querySelector("[data-max-out]").textContent = money(Number(e.target.value)); render(); });
  document.querySelector("[data-clear]").addEventListener("click", () => { form.reset(); document.querySelector("[data-max-out]").textContent = money(60); render(); });
  out.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    const p = b && S.plants.find((x) => x.id === b.dataset.add);
    if (p) addToBasket({ id: p.id, name: p.name, price: p.price, img: p.img });
  });
  render();

  const list = document.querySelector("[data-basket-list]");
  const total = document.querySelector("[data-basket-total]");
  const bEmpty = document.querySelector("[data-basket-empty]");
  const go = document.querySelector("[data-checkout]");
  onBasket((items) => {
    list.innerHTML = items.map((it) => `
      <li class="basket__item"><span class="basket__name">${esc(it.name)}</span><span>${money(it.price * it.qty)}</span>
        <span class="basket__qty"><button type="button" data-q="${esc(it.id)}" data-d="-1" aria-label="One fewer ${esc(it.name)}">-</button><span>${it.qty}</span><button type="button" data-q="${esc(it.id)}" data-d="1" aria-label="One more ${esc(it.name)}">+</button></span></li>`).join("");
    total.textContent = money(items.reduce((a, b) => a + b.price * b.qty, 0));
    bEmpty.hidden = items.length > 0;
    go.disabled = !items.length;
  });
  list.addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    const row = b.closest(".basket__item");
    const n = Number(row.querySelector(".basket__qty span").textContent) + Number(b.dataset.d);
    setQty(b.dataset.q, n);
  });
  go.addEventListener("click", () => {
    document.querySelector("[data-checkout-note]").textContent = "Connect your checkout here (README, “Checkout”). Nothing has been charged.";
  });
}

const pot = document.querySelector("[data-lost-pot]");
if (pot && !reduce) animate(pot, { rotate: [0, -24, 12, -6, 0], duration: 1800, delay: 400, ease: "outSine" });

ready();
