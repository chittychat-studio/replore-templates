/*
  content.js: Kell & Daughters' words and numbers in one place. Kell & Daughters is an invented sample gin
  distillery; every gin, price, batch, time and address here is sample content. Edit this file to make it yours.
*/
export const HOUSE = {
  name: "Kell & Daughters",
  address: ["Arch 14, Coal Drop Yard", "Leeds LS9 8XX"],
  hours: "Shop open Thursday to Saturday, 12 until 7",
  email: "tours@kellanddaughters.example",
  currency: "£",
  minAge: 18,
};

/* The run: what comes off the still, in order. t is minutes into the run (sample). */
export const RUN = [
  { cut: "heads", title: "The heads", t: "0 to 25 min", keep: false, text: "The first spirit off the still is sharp and solvent-bright. It goes to the cleaning cupboard, not the bottle." },
  { cut: "hearts", title: "The hearts", t: "25 min to 6 hours", keep: true, text: "Juniper, citrus and spice, clean and round. This is the gin. Ada tastes it every quarter hour to know when to cut." },
  { cut: "tails", title: "The tails", t: "6 hours on", keep: false, text: "Heavy, oily, a little like wet cardboard. Set aside and run again with the next batch." },
];

/* The botanical cabinet: eight drawers. parts are per 100 litres of spirit (sample recipe). */
export const BOTANICALS = [
  { id: "juniper", name: "Juniper", from: "Macedonia", parts: 60, note: "The backbone: pine, resin and a little pepper. Gin is not gin without it.", art: "berry" },
  { id: "coriander", name: "Coriander seed", from: "Bulgaria", parts: 22, note: "Warm and lemony, it lifts the juniper and makes the hearts taste longer.", art: "seed" },
  { id: "angelica", name: "Angelica root", from: "Belgium", parts: 6, note: "Earthy and dry; it holds the lighter botanicals together.", art: "root" },
  { id: "orris", name: "Orris root", from: "Italy", parts: 2, note: "Powdery violet. A pinch, and the gin feels softer in the mouth.", art: "root" },
  { id: "lemon", name: "Lemon peel", from: "Sicily", parts: 4, note: "Peeled by hand the day before, pith left behind.", art: "peel" },
  { id: "cassia", name: "Cassia bark", from: "Vietnam", parts: 2, note: "Cinnamon's rougher cousin; warmth at the finish.", art: "bark" },
  { id: "liquorice", name: "Liquorice root", from: "Spain", parts: 2, note: "Sweetness without sugar, and weight.", art: "root" },
  { id: "meadowsweet", name: "Meadowsweet", from: "Our canal bank", parts: 2, note: "Picked in July along the towpath: honey and almond.", art: "flower" },
];

/* The bottles. abv in percent, size in cl, prices in pounds (sample). */
export const BOTTLES = [
  { id: "dry", name: "Arch Dry Gin", style: "London dry", abv: 43, cl: 70, price: 36, label: "No. 1", ink: "green" },
  { id: "navy", name: "Signal Box", style: "Navy strength", abv: 57, cl: 50, price: 42, label: "No. 2", ink: "red" },
  { id: "cask", name: "Slow Shunt", style: "Rested in a sherry cask", abv: 45, cl: 50, price: 48, label: "No. 3", ink: "copper" },
];

/* Tours: Fridays and Saturdays. left is places left out of cap (sample). */
export const TOUR = { cap: 14, price: 22, length: "90 minutes, with three measures and a mixer" };
export const TOUR_TIMES = { 5: ["17:00", "19:00"], 6: ["12:00", "14:30", "17:00", "19:30"] };
export const TOUR_LEFT = [14, 6, 0, 9, 3, 12, 14, 2, 8, 14, 11, 5]; // cycled across the next sessions

/* The batch ledger (sample). */
export const LEDGER = [
  { batch: 214, date: "2026-10-16", gin: "Arch Dry Gin", bottles: 318, abv: 43 },
  { batch: 213, date: "2026-10-09", gin: "Signal Box", bottles: 244, abv: 57 },
  { batch: 212, date: "2026-10-02", gin: "Arch Dry Gin", bottles: 322, abv: 43 },
  { batch: 211, date: "2026-09-25", gin: "Arch Dry Gin", bottles: 309, abv: 43 },
  { batch: 210, date: "2026-09-18", gin: "Slow Shunt (laid down)", bottles: 0, abv: 45 },
];
