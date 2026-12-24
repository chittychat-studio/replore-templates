/*
  content.js: Solenne's shop data in one place. Edit names, prices, photos and botanicals here; the shelf,
  the blend builder, the bag and the product page read from this file. All of it is sample content for an
  invented brand. Prices are examples in pounds.
*/
export const CURRENCY = "£";

/* The six botanicals of the blend builder and the ingredient index. `light` names the CSS colour
   variable the light field uses (see css/theme.css). */
export const BOTANICALS = [
  { id: "calendula", name: "Calendula", latin: "Calendula officinalis", origin: "Field margins, Kent", note: "A resinous, golden note that rounds the oils.", light: "honey", word: "golden", hour: "morning" },
  { id: "sage", name: "Garden sage", latin: "Salvia officinalis", origin: "Walled garden, Sussex", note: "Green and clean. The first thing you smell in the morning tonic.", light: "sage", word: "green", hour: "morning" },
  { id: "geranium", name: "Rose geranium", latin: "Pelargonium graveolens", origin: "Glasshouse, Cornwall", note: "Soft and leafy, with a hint of rose in warm water.", light: "apricot", word: "soft", hour: "evening" },
  { id: "magnesium", name: "Magnesium flakes", latin: "Magnesium chloride", origin: "Zechstein seabed, Netherlands", note: "Mineral flakes that dissolve fast in a hot bath.", light: "sky", word: "cool", hour: "evening" },
  { id: "oat", name: "Oat milk", latin: "Avena sativa", origin: "Farms in Perthshire", note: "Turns the water milky and leaves skin feeling soft.", light: "oat", word: "milky", hour: "evening" },
  { id: "balm", name: "Lemon balm", latin: "Melissa officinalis", origin: "Kitchen garden, Somerset", note: "Bright and citrus-green, steeped cold for the drops.", light: "lemon", word: "bright", hour: "morning" },
];

/* The shelf. `hours` drives the Morning and Evening filter; `rise` is the shelf height step (1 to 4). */
export const PRODUCTS = [
  { id: "morning-drops", name: "Morning Drops", kind: "Tonic", size: "30 ml", price: 24, hours: ["morning"], img: "assets/drops-morning.webp", alt: "A small glass bottle with a cork beside orange calendula flowers", rise: 2, botanicals: ["calendula", "balm"] },
  { id: "evening-tonic", name: "Evening Tonic", kind: "Tonic", size: "100 ml", price: 32, hours: ["evening"], img: "assets/tonic-evening.webp", alt: "An amber dropper bottle standing in green fronds", rise: 4, botanicals: ["sage", "oat", "geranium"], page: "product.html" },
  { id: "geranium-soak", name: "Geranium Soak", kind: "Bath", size: "400 g", price: 28, hours: ["evening"], img: "assets/soak-rose.webp", alt: "Coral bath salt crystals in a wooden bowl with a scoop", rise: 1, botanicals: ["geranium", "magnesium"] },
  { id: "body-oil", name: "Golden Body Oil", kind: "Oil", size: "50 ml", price: 36, hours: ["morning", "evening"], img: "assets/arch-honey.webp", alt: "Two amber bottles on a stone tray under trailing leaves", rise: 3, botanicals: ["calendula"] },
  { id: "mineral-soak", name: "Mineral Soak", kind: "Bath", size: "500 g", price: 26, hours: ["evening"], img: "assets/soak-mineral.webp", alt: "White mineral flakes in a wooden bowl with a beech scoop", rise: 2, botanicals: ["magnesium", "oat"] },
];

/* Refill plan: the discount is applied to the one-off price. */
export const REFILL = { product: "evening-tonic", every: "six weeks", discount: 0.15 };
