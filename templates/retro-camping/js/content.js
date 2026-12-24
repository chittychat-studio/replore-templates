/*
  content.js: everything about the brand in one place. Both pages read it (js/render.js builds the lists).
  Every name, place, price, weight and spec here is SAMPLE content: replace it with your own.
  Original work for Cardzo. MIT licence.
*/
window.FERNWOOD = {
  brand: "Fernwood Camp Co.",
  currency: "$",

  // The shop. range: tents | blankets | enamel. img from assets/img (or "" for a drawn tile).
  gear: [
    { id: "spruce", range: "tents", name: "Spruce Creek bell tent", price: 780, grams: 18400, note: "Four sleep, cotton canvas, one centre pole.", art: "tent", colour: "oat" },
    { id: "ridge", range: "tents", name: "Ridgeline two-person ridge tent", price: 420, grams: 6900, note: "A-frame canvas tent with a porch for boots.", art: "ridge", colour: "pine" },
    { id: "tarp", range: "tents", name: "Waxed canvas tarp", price: 140, grams: 2100, note: "Rain fly, kitchen roof or ground sheet.", art: "tarp", colour: "rust" },
    { id: "stripe", range: "blankets", name: "Trailhead stripe blanket", price: 165, grams: 1650, note: "Lambswool, rust, mustard and pine stripes.", art: "stripe", colour: "mustard" },
    { id: "check", range: "blankets", name: "Lakeshore check throw", price: 120, grams: 1100, note: "Smaller, lighter, for the porch or the car.", art: "check", colour: "rust" },
    { id: "roll", range: "blankets", name: "Bedroll with leather straps", price: 210, grams: 2800, note: "Wool blanket rolled in a canvas cover.", art: "roll", colour: "pine" },
    { id: "kettle", range: "enamel", name: "Enamel camp kettle, 1.5 l", price: 48, grams: 520, note: "Sits on the fire, pours without dribbling.", art: "kettle", colour: "pine" },
    { id: "mugs", range: "enamel", name: "Speckled mugs, set of four", price: 38, grams: 400, note: "Enamel over steel, rolled rims.", art: "mug", colour: "mustard" },
    { id: "skillet", range: "enamel", name: "Fire skillet, 26 cm", price: 64, grams: 1500, note: "Black enamel inside, folding handle.", art: "pan", colour: "rust" }
  ],

  ranges: {
    tents: { name: "Canvas tents", from: 140, img: "range-tent", line: "Cotton canvas that breathes in July and holds in October." },
    blankets: { name: "Wool blankets", from: 120, img: "range-blanket", line: "Woven thick enough to sit on, soft enough to sleep under." },
    enamel: { name: "Enamelware", from: 38, img: "range-enamel", line: "Kettles, mugs and pans that go straight on the fire." }
  },

  // The pack list on the home page. checked: ticked to start.
  pack: [
    { name: "Ridgeline two-person ridge tent", grams: 6900, checked: true },
    { name: "Trailhead stripe blanket", grams: 1650, checked: true },
    { name: "Enamel camp kettle", grams: 520, checked: true },
    { name: "Two speckled mugs", grams: 200, checked: false },
    { name: "Fire skillet", grams: 1500, checked: false },
    { name: "Waxed canvas tarp", grams: 2100, checked: false },
    { name: "Candle lantern", grams: 340, checked: true }
  ],
  // Rough guide for a two-night trip carried from the car park. Sample thresholds.
  packBands: [
    { upTo: 8000, label: "Light", note: "Easy to carry a mile from the car." },
    { upTo: 13000, label: "Weekend", note: "Comfortable for two or three nights. Share the tent between two packs." },
    { upTo: 99999, label: "Base camp", note: "Park close. This is a set-up-and-stay load." }
  ],

  recipes: [
    { title: "Skillet bannock", time: "25 min", serves: 4, text: "Flour, salt, baking powder and water pressed into a hot oiled skillet; turn once, eat with butter.", gear: "Fire skillet" },
    { title: "Kettle cocoa", time: "10 min", serves: 2, text: "Milk warmed slowly at the edge of the fire, cocoa and sugar stirred in, a pinch of salt.", gear: "Enamel camp kettle" },
    { title: "Pan-fried breakfast eggs", time: "12 min", serves: 2, text: "Butter first, eggs cracked in at the cool side of the grate, lid on for the last minute.", gear: "Fire skillet" }
  ],

  // Five sites on the drawn map. x, y in the map's 600 x 400 viewBox.
  sites: [
    { n: 1, name: "North Fork Pines", x: 140, y: 92, note: "Walk-in pitches under old pines, spring water nearby.", elev: "1,280 m" },
    { n: 2, name: "Lantern Lake", x: 388, y: 138, note: "Flat gravel pads on a sheltered shore; dawn mist most mornings.", elev: "1,050 m" },
    { n: 3, name: "High Meadow", x: 262, y: 236, note: "Open meadow for stars; frosty even in August.", elev: "1,560 m" },
    { n: 4, name: "Two Rivers Bend", x: 98, y: 296, note: "Riverside, with a shallow pool for paddling.", elev: "910 m" },
    { n: 5, name: "Saddle Camp", x: 486, y: 316, note: "A steep walk in, a long view out at sunset.", elev: "1,660 m" }
  ]
};
