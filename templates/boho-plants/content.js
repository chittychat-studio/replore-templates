/*
  content.js: every word, price and image path the Fern and Clay template shows. Edit here; the pages read
  window.SITE. Fern and Clay, its prices, stock, address and hours are SAMPLE CONTENT invented for this template.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Fern and Clay",
  currency: "GBP",
  nav: [
    { label: "Shop", href: "shop.html", page: "shop" },
    { label: "By light", href: "index.html#light", page: "light" },
    { label: "Care", href: "index.html#care", page: "care" },
    { label: "Pots", href: "index.html#pots", page: "pots" },
    { label: "Visit", href: "index.html#visit", page: "visit" },
  ],

  hero: {
    kicker: "A plant shop on Kiln Lane, sample",
    title: "Plants for the light you have",
    body: "Houseplants in pots thrown by hand two streets away, chosen for your windows, not the other way round. Local delivery on Thursdays.",
    a: "Shop by light",
    b: "Plant care",
  },

  // Light levels, brightest first. Every plant names the levels it is happy in.
  lights: [
    { id: "sun", label: "Bright sun", note: "A south window with direct sun for most of the day." },
    { id: "bright", label: "Bright, no sun", note: "Near a window, lots of light, little direct sun." },
    { id: "medium", label: "Medium", note: "A few steps from the window, or a north window." },
    { id: "low", label: "Low light", note: "A hallway or the far side of the room." },
  ],

  // Plants. light: levels it likes; water: 1 (rarely) to 3 (often); humidity: 1 to 3; size in cm with pot.
  plants: [
    { id: "monstera", name: "Swiss cheese plant", latin: "Monstera deliciosa", img: "monstera", price: 34, size: "60 cm", light: ["bright", "medium"], water: 2, humidity: 2, pet: false, wide: true, note: "Big split leaves; give it a moss pole and room to lean." },
    { id: "snake", name: "Snake plant", latin: "Dracaena trifasciata", img: "snake-terracotta", price: 22, size: "40 cm", light: ["sun", "bright", "medium", "low"], water: 1, humidity: 1, pet: false, note: "Happy almost anywhere; water once a month in winter." },
    { id: "aloe", name: "Aloe", latin: "Aloe vera", img: "aloe-beaded", price: 16, size: "25 cm", light: ["sun", "bright"], water: 1, humidity: 1, pet: false, note: "Sun lover; let the soil dry right out." },
    { id: "cactus", name: "Golden barrel", latin: "Echinocactus grusonii", img: "cactus-can", price: 12, size: "15 cm", light: ["sun"], water: 1, humidity: 1, pet: true, note: "The sunniest sill you have." },
    { id: "bunny", name: "Bunny ear cactus", latin: "Opuntia microdasys", img: "cactus-sill", price: 14, size: "20 cm", light: ["sun", "bright"], water: 1, humidity: 1, pet: true, note: "Soft looking, not soft to touch." },
    { id: "succulent", name: "Succulent trio", latin: "Echeveria, Sedum, Haworthia", img: "succulents", price: 24, size: "3 x 10 cm", light: ["sun", "bright"], water: 1, humidity: 1, pet: true, note: "Three small pots for one bright sill." },
    { id: "echeveria", name: "Painted lady", latin: "Echeveria derenbergii", img: "echeveria", price: 9, size: "12 cm", light: ["sun", "bright"], water: 1, humidity: 1, pet: true, note: "A rosette that blushes in sun." },
    { id: "fern", name: "Boston fern", latin: "Nephrolepis exaltata", img: "fern-shelf", price: 19, size: "35 cm", light: ["medium", "low"], water: 3, humidity: 3, pet: true, note: "Loves a steamy bathroom." },
    { id: "maidenhair", name: "Maidenhair fern", latin: "Adiantum raddianum", img: "maidenhair", price: 18, size: "30 cm", light: ["bright", "medium"], water: 3, humidity: 3, pet: true, note: "Never let it dry out; mist it in summer." },
    { id: "snake2", name: "Snake plant, tall", latin: "Dracaena trifasciata", img: "snake-sill", price: 38, size: "80 cm", light: ["bright", "medium", "low"], water: 1, humidity: 1, pet: false, note: "The tall one for an empty corner." },
    { id: "zz", name: "ZZ plant", latin: "Zamioculcas zamiifolia", img: "zz-sun", price: 26, size: "45 cm", light: ["medium", "low"], water: 1, humidity: 1, pet: false, note: "Glossy, slow and nearly unkillable." },
    { id: "basket", name: "Monstera pair in baskets", latin: "Monstera deliciosa", img: "basket-monstera", price: 52, size: "50 and 30 cm", light: ["bright", "medium"], water: 2, humidity: 2, pet: false, note: "Two sizes in woven sea grass baskets." },
  ],

  pots: {
    sizes: [
      { id: "s", label: "Small", cm: 10, price: 8 },
      { id: "m", label: "Medium", cm: 14, price: 14 },
      { id: "l", label: "Large", cm: 20, price: 24 },
      { id: "xl", label: "Floor", cm: 30, price: 42 },
    ],
    glazes: [
      { id: "natural", label: "Natural", body: "#B85C38", rim: "#9C4B2C" },
      { id: "cream", label: "Cream dip", body: "#EADFCB", rim: "#B85C38" },
      { id: "olive", label: "Olive dip", body: "#5D6B3E", rim: "#B85C38" },
      { id: "soil", label: "Soil", body: "#3B302A", rim: "#2B2420" },
    ],
    note: "Thrown on a wheel at the studio on Kiln Lane; each one has a drainage hole and a saucer. Sample prices.",
  },

  care: ["monstera", "snake", "aloe", "fern", "maidenhair", "zz"],

  visit: {
    address: "8 Kiln Lane",
    town: "Harbour Quarter (sample address)",
    // 0 = Sunday. Closed days have no hours.
    hours: [
      { day: 1, label: "Monday", hours: "" },
      { day: 2, label: "Tuesday", hours: "10:00 to 18:00" },
      { day: 3, label: "Wednesday", hours: "10:00 to 18:00" },
      { day: 4, label: "Thursday", hours: "10:00 to 19:00" },
      { day: 5, label: "Friday", hours: "10:00 to 18:00" },
      { day: 6, label: "Saturday", hours: "09:00 to 17:00" },
      { day: 0, label: "Sunday", hours: "11:00 to 15:00" },
    ],
    delivery: "Local delivery on Thursdays within three miles, in a crate, no plastic.",
  },

  news: {
    title: "One letter a season",
    body: "When to repot, what is arriving, and the plants we cannot keep on the shelves. Four emails a year.",
  },

  footer: {
    line: "A small plant and pot shop. Sample site built with the Fern and Clay template.",
    columns: [
      { title: "Shop", links: [{ label: "All plants", href: "shop.html" }, { label: "By light", href: "index.html#light" }, { label: "Pots", href: "index.html#pots" }] },
      { title: "Help", links: [{ label: "Care guide", href: "index.html#care" }, { label: "Visit", href: "index.html#visit" }, { label: "hello@fernandclay.example", href: "mailto:hello@fernandclay.example" }] },
    ],
    small: "Fern and Clay is a sample shop. Its prices, stock, address and hours are invented for this template.",
  },
};
