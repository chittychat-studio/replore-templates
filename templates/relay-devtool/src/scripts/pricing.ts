/*
  pricing.ts: the events slider. For the chosen monthly volume it works out each plan's cost
  (base price plus overage per extra million), writes it on each card, and outlines the cheapest
  plan that fits. Plans and prices come from content.ts through data- attributes on the cards.
*/
import { pricing } from "../content";

const form = document.querySelector<HTMLElement>("[data-calc]");
const range = form?.querySelector<HTMLInputElement>('input[type="range"]');
const out = document.getElementById("events-out");
const result = form?.querySelector<HTMLElement>("[data-calc-result]");
const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-plan]"));

const fmtEvents = (n: number) => {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${Number.isInteger(m) ? m : m.toFixed(1)} million`;
  }
  return n.toLocaleString("en-US");
};
const fmtMoney = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

function costOf(card: HTMLElement, events: number): number | null {
  const price = card.dataset.price === "" ? null : Number(card.dataset.price);
  const included = Number(card.dataset.included);
  const overage = card.dataset.overage === "" ? null : Number(card.dataset.overage);
  if (price === null) return null;
  if (events <= included) return price;
  if (overage === null) return null; // a hard cap: this plan does not fit
  return price + Math.ceil((events - included) / 1_000_000) * overage;
}

function update() {
  if (!range) return;
  const stops: number[] = JSON.parse(range.dataset.stops || "[]");
  const events = stops[Number(range.value)] ?? 0;
  const label = fmtEvents(events);
  if (out) out.textContent = label;
  range.setAttribute("aria-valuetext", `${label} events`);

  let best: { card: HTMLElement; cost: number } | null = null;
  for (const card of cards) {
    const cost = costOf(card, events);
    const est = card.querySelector<HTMLElement>("[data-estimate]");
    if (est) est.textContent = cost === null ? "Does not fit this volume" : `${fmtMoney(cost)} a month at ${label} events`;
    card.removeAttribute("data-pick");
    if (cost !== null && (!best || cost < best.cost)) best = { card, cost };
  }
  if (best) best.card.setAttribute("data-pick", "");
  if (result) {
    const name = best?.card.querySelector("h3")?.textContent ?? "";
    result.replaceChildren();
    if (!best) {
      result.textContent = pricing.enterprise.text;
    } else {
      const strong = document.createElement("strong");
      strong.textContent = `${name}, ${fmtMoney(best.cost)} a month.`;
      result.append("Cheapest fit: ", strong);
      const freeCap = Number(cards[0]?.dataset.included ?? 0);
      if (events > freeCap) result.append(` ${pricing.calculator.overCap}`);
    }
  }
}

if (range) {
  range.addEventListener("input", update);
  update();
}
