/*
  content.js: the house's words and numbers in one place. Pellow & Thorne is an invented sample perfume house;
  every scent, price, date, time and address here is sample content. Edit this file to make the site yours.
*/
export const HOUSE = {
  name: "Pellow & Thorne",
  address: ["12 Lantern Row", "Bath BA1 2QT"],
  email: "shop@pellowandthorne.example",
  phone: "01225 000 412",
  hours: "Thursday to Saturday, 11 until 6",
  currency: "£",
};

/* The three eaux de parfum. Sizes in ml, prices in pounds. kind picks the engraved bottle. */
export const SCENTS = [
  {
    id: "lamplight", n: "I", name: "Lamplight", kind: "tall",
    line: "Bergamot struck like a match, then warm wood.",
    notes: ["Bergamot", "Orris", "Cedar"],
    prices: { 30: 54, 50: 82, 100: 124 },
  },
  {
    id: "night-rose", n: "II", name: "Night Rose", kind: "globe", house: true,
    line: "A damask rose after dark, on a bed of sandalwood.",
    notes: ["Pink pepper", "Damask rose", "Sandalwood"],
    prices: { 30: 62, 50: 92, 100: 138 },
  },
  {
    id: "smoke-sandal", n: "III", name: "Smoke & Sandal", kind: "hex",
    line: "Cardamom and tobacco leaf by a banked fire.",
    notes: ["Cardamom", "Tobacco leaf", "Benzoin"],
    prices: { 30: 58, 50: 86, 100: 130 },
  },
];

/* The house scent's pyramid: what you smell, in order, and roughly when (a sample wear guide, not a test). */
export const PYRAMID = [
  { tier: "Top", roman: "I", art: "bergamot", title: "Bergamot and pink pepper", when: "The first quarter hour", hour: 0.25,
    text: "Cold-pressed bergamot peel, bright and a little bitter, with pink pepper to make it fizz. It is meant to go, and it does." },
  { tier: "Heart", roman: "II", art: "rose", title: "Damask rose and orris", when: "From the first hour to the fourth", hour: 4,
    text: "Rose absolute picked at dawn and orris butter from three-year-old roots: powdery, cool, the reason the bottle exists." },
  { tier: "Base", roman: "III", art: "sandalwood", title: "Sandalwood and benzoin", when: "Until the next morning", hour: 11,
    text: "Creamy sandalwood from replanted groves and a resin that smells of vanilla pods. This is what stays on a scarf." },
];

/* Six miniatures for the discovery case (10 ml each). ink is the liquid colour token. */
export const VIALS = [
  { id: "lamplight", n: "I", name: "Lamplight", ink: "var(--ink-amber)" },
  { id: "night-rose", n: "II", name: "Night Rose", ink: "var(--ink-rose)" },
  { id: "smoke-sandal", n: "III", name: "Smoke & Sandal", ink: "var(--ink-smoke)" },
  { id: "fig-leaf", n: "IV", name: "Fig Leaf Study", ink: "var(--ink-fig)" },
  { id: "vetiver", n: "V", name: "Vetiver Ledger", ink: "var(--ink-vetiver)" },
  { id: "winter-orris", n: "VI", name: "Winter Orris", ink: "var(--ink-orris)" },
];
export const CASE_PRICE = 26; // three vials; credited against a full bottle within a month (sample policy)

/* From the perfumer's ledger: short dated notes (sample). */
export const LEDGER = [
  { date: "2026-03-14", tag: "Delivery", title: "Rose absolute, this year's", text: "Two kilos from the same family farm as last spring. Greener than 2025, with a pepper edge. Night Rose will be a shade brighter until the autumn batch." },
  { date: "2026-05-02", tag: "Bottling", title: "Lamplight, batch 18", text: "Four hundred and twenty bottles, rested ten weeks. The cedar is louder in the 30 ml than the 100 ml; I cannot explain it and have stopped trying." },
  { date: "2026-09-21", tag: "Workroom", title: "Winter Orris goes back in the drawer", text: "Retired from the shelf until December. The orris butter is too dear this year to make more than the discovery vials." },
];

/* Appointments: open days of the week (0 Sunday) and times. */
export const OPEN_DAYS = [4, 5, 6];
export const TIMES = ["11:00", "13:00", "15:00", "17:00"];
export const TAKEN = ["13:00"]; // sample: the first open day's 1 o'clock is already booked

/* The house scent page (scent.html). */
export const NIGHT_ROSE = {
  wear: [
    ["On skin", "Two sprays on the inside of the wrist and one at the collarbone. Do not rub it in: the rose bruises."],
    ["On cloth", "One spray on a wool scarf lasts the week. Silk and linen keep it less long."],
    ["By season", "Lovely in cold weather; in August, wear it after dark and use half as much."],
  ],
  formula: [
    ["Alcohol", "Organic wheat spirit, 82%"],
    ["Concentration", "Eau de parfum, about 18%"],
    ["Rose", "Rosa damascena absolute and otto"],
    ["Orris", "Orris butter from aged roots"],
    ["Woods", "Sandalwood (replanted), benzoin resin"],
    ["Rested", "Ten weeks before bottling"],
  ],
};
