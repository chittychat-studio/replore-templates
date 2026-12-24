/*
  portion.js (Crumb): the feeding maths, shared by the hero dial, the price table and the plan page.
  Daily energy = 70 x kg^0.75 (resting energy) x a life-stage factor (+0.2 if very active); grams = energy / the
  recipe's kcal per gram. Numbers come from content.js (feed). A starting guide, not veterinary advice.
  Original work for the Cardzo template gallery. MIT licence.
*/
const F = () => (window.SITE || {}).feed;

export function grams(species, kg, age = "adult", active = false) {
  const f = F();
  const rer = 70 * Math.pow(Math.max(0.5, kg), 0.75);
  const factor = f.factor[species][age] + (active ? f.active : 0);
  return Math.round((rer * factor) / f.kcal[species]);
}
export const perDay = (species, g) => (g / 1000) * F().perKg[species];
export const tinDays = (g) => Math.max(1, Math.floor(F().tinG / g));
export const perTin = (species) => (F().tinG / 1000) * F().perKg[species];
// how many clay pieces to pour into the hero bowl for a portion
export const pieces = (g) => Math.max(6, Math.min(90, Math.round(8 + g / 4.5)));
export const gbp = (n) => "£" + n.toFixed(2);
