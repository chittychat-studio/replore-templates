/*
  content.js: Signal Candy's shop data in one place. Edit case colours, beads, products and prices here; the
  hero phone, the strap studio, the best sellers, the bead library and the shop page all read from this file.
  Sample content for an invented brand. Prices are examples in pounds.
*/
export const CURRENCY = "£";

/* Jelly case colours (the glossy orbs). `ink` is the colour used for the case's rim. */
export const CASES = [
  { id: "aqua", name: "Pool Aqua", fill: "#22C3E6", ink: "#0B6E86" },
  { id: "lime", name: "Lime Fizz", fill: "#B6F03C", ink: "#4E7A06" },
  { id: "tangerine", name: "Tangerine", fill: "#FF8A1F", ink: "#A04A00" },
  { id: "cobalt", name: "Cobalt Pop", fill: "#2F6BFF", ink: "#12318F" },
  { id: "sun", name: "Sunflower", fill: "#FFD23F", ink: "#8E6A00" },
  { id: "clear", name: "Ice Clear", fill: "#D7E7F2", ink: "#6F8698" },
];

/* Beads for the strap. `shape` picks the drawing in js/beads.js. Prices per bead. */
export const BEADS = [
  { id: "pearl", name: "Pearl", shape: "pearl", color: "#F4F7FB", price: 1 },
  { id: "star", name: "Star", shape: "star", color: "#FFD23F", price: 1.5 },
  { id: "heart", name: "Heart", shape: "heart", color: "#FF8A1F", price: 1.5 },
  { id: "flower", name: "Daisy", shape: "flower", color: "#B6F03C", price: 1.5 },
  { id: "drop", name: "Glass drop", shape: "drop", color: "#22C3E6", price: 2 },
  { id: "cube-s", name: "Letter S", shape: "cube", letter: "S", color: "#2F6BFF", price: 1 },
  { id: "cube-k", name: "Letter K", shape: "cube", letter: "K", color: "#FF8A1F", price: 1 },
  { id: "cube-y", name: "Letter Y", shape: "cube", letter: "Y", color: "#22C3E6", price: 1 },
  { id: "round-lime", name: "Lime bead", shape: "round", color: "#B6F03C", price: 0.5 },
  { id: "round-aqua", name: "Aqua bead", shape: "round", color: "#22C3E6", price: 0.5 },
];
export const STRAP = { cord: 6, maxBeads: 12, start: ["round-aqua", "cube-s", "cube-k", "cube-y", "round-aqua", "star", "pearl", "heart"] };
export const CASE_PRICE = 22;

/* Products for the best sellers and the shop. `art` picks a drawing in js/beads.js; `tone` a case colour id. */
export const PRODUCTS = [
  { id: "jelly-aqua", name: "Jelly case, Pool Aqua", type: "Cases", price: 22, art: "case", tone: "aqua", best: true, note: "Soft see-through TPU, raised lip round the camera." },
  { id: "strap-sky", name: "Sky letter strap", type: "Straps", price: 12, art: "strap", tone: "cobalt", best: true, note: "Your three letters, pearls and a star." },
  { id: "grip-star", name: "Star grip ring", type: "Grips", price: 9, art: "grip", tone: "sun", best: true, note: "Folds flat, turns all the way round." },
  { id: "jelly-tangerine", name: "Jelly case, Tangerine", type: "Cases", price: 22, art: "case", tone: "tangerine", best: true, note: "Glows a little in sunlight." },
  { id: "wallet-lime", name: "Card pocket", type: "Grips", price: 11, art: "wallet", tone: "lime", best: true, note: "Sticks on the back, holds two cards." },
  { id: "strap-daisy", name: "Daisy chain strap", type: "Straps", price: 14, art: "strap", tone: "lime", best: true, note: "Lime daisies on a wrist loop." },
  { id: "jelly-clear", name: "Jelly case, Ice Clear", type: "Cases", price: 20, art: "case", tone: "clear", note: "Shows off your sticker underneath." },
  { id: "jelly-cobalt", name: "Jelly case, Cobalt Pop", type: "Cases", price: 22, art: "case", tone: "cobalt", note: "Deep blue, still see-through." },
  { id: "grip-heart", name: "Heart grip ring", type: "Grips", price: 9, art: "grip", tone: "tangerine", note: "Tangerine heart, chrome hinge." },
  { id: "strap-pearl", name: "Pearl wrist strap", type: "Straps", price: 16, art: "strap", tone: "clear", note: "Twenty glass pearls on a soft cord." },
];
