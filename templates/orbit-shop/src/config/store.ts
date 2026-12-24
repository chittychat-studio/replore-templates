/*
  store.ts: the one file to edit. Every product, variant, price and line of copy in the store
  lives here. Components only read from it.

  SAMPLE CONTENT. "Pleat" is a fictional brand. The products, prices, reviews, press quotes,
  people and places below are sample content written for the template demo. Replace them with
  your own before you launch; never publish the sample reviews or press quotes as real.

  Money is in cents (6800 is $68.00), so sums never pick up floating point errors.
*/

export type ArtKind = "set" | "filters" | "tumblers" | "kettle" | "scale" | "grinder";
export type Category = "brewing" | "tools" | "drinkware" | "paper";
export type Stock = "in" | "low" | "out";

export interface Colour {
  id: string;
  name: string;
  /** Main colour of the product (the glaze, the body), #rrggbb. */
  hex: string;
  /** Second colour (a collar, a lid, a handle), #rrggbb. */
  trim: string;
  /** Glaze roughness for the 3D set, 0 gloss to 1 matte. */
  roughness?: number;
}

export interface Size {
  id: string;
  name: string;
  detail: string;
  /** Added to the base price, in cents. */
  priceDelta: number;
  /** Scale of the 3D set for this size (1 is the largest). */
  scale?: number;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  short: string;
  description: string;
  category: Category;
  art: ArtKind;
  /** Base price in cents. */
  price: number;
  colours: Colour[];
  sizes?: Size[];
  stock: Stock;
  /** Shown with low stock, e.g. "Only 4 left". */
  stockNote?: string;
  rating: { average: number; count: number };
  /** Lower comes first in the default sort. */
  featured: number;
  highlights: string[];
  specs: Spec[];
  details: { title: string; body: string }[];
  /** True for the hero product: it gets the live 3D viewer. */
  hero?: boolean;
}

/* Brand and settings ------------------------------------------------------------------- */

export const store = {
  name: "Pleat",
  title: "Pleat: the pleated pour-over set",
  description:
    "A hand-glazed stoneware dripper on a glass server, for slow pour-over at home. Sample store built with the Orbit template.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  locale: "en-US",
  currency: "USD",
  email: "hello@example.com",
  announcement: "Free shipping on orders over $80. This is a sample store: nothing is charged.",
  sampleNotice:
    "Pleat is a fictional brand. Products, reviews, press quotes and people on this site are sample content for the Orbit template.",

  nav: [
    { label: "Shop", href: "/shop" },
    { label: "The set", href: "/products/pleat-set" },
    { label: "About", href: "/about" },
    { label: "Shipping", href: "/shipping-returns" },
  ],

  footer: {
    columns: [
      {
        title: "Shop",
        links: [
          { label: "The Pleat set", href: "/products/pleat-set" },
          { label: "Accessories", href: "/shop?category=tools" },
          { label: "Filters", href: "/products/paper-filters" },
          { label: "All products", href: "/shop" },
        ],
      },
      {
        title: "Help",
        links: [
          { label: "Shipping and returns", href: "/shipping-returns" },
          { label: "Your cart", href: "/cart" },
          { label: "Questions", href: "/#faq" },
          { label: "Email us", href: "mailto:hello@example.com" },
        ],
      },
      {
        title: "Studio",
        links: [
          { label: "About", href: "/about" },
          { label: "Brew guide", href: "/#newsletter" },
        ],
      },
    ],
    legal: "Sample store built with Orbit, a Cardzo template.",
  },

  /** Orders at or above this (after discounts, in cents) ship free with standard shipping. */
  freeShippingThreshold: 8000,
  /** Working days to pack an order before it ships. */
  processingDays: 1,
  shippingMethods: [
    { id: "standard", name: "Standard", detail: "3 to 5 working days", price: 600, freeOverThreshold: true, minDays: 3, maxDays: 5 },
    { id: "express", name: "Express", detail: "1 to 2 working days", price: 1400, freeOverThreshold: false, minDays: 1, maxDays: 2 },
  ],
  countries: ["United States", "Canada", "United Kingdom", "Australia"],

  /*
    Promo codes for the demo. In production, check codes on the server (Stripe promotion
    codes do this for you); anything in this file ships to the browser.
  */
  promoCodes: [
    { code: "SAMPLE10", percentOff: 10, label: "10% off (sample code)" },
    { code: "FIRSTBREW", percentOff: 15, label: "15% off your first order (sample code)" },
  ],

  /** Set to your email tool's form endpoint. Empty: the form shows its success state only. */
  newsletterEndpoint: "" as string,
} as const;

export type ShippingMethod = (typeof store.shippingMethods)[number];

/* Products ----------------------------------------------------------------------------- */

const GLAZES: Colour[] = [
  { id: "chalk", name: "Chalk", hex: "#E8E2D6", trim: "#B08A5E", roughness: 0.42 },
  { id: "basalt", name: "Basalt", hex: "#2F2E2C", trim: "#6B4A33", roughness: 0.5 },
  { id: "celadon", name: "Celadon", hex: "#A8BFAE", trim: "#B08A5E", roughness: 0.28 },
  { id: "ash-blue", name: "Ash blue", hex: "#7D93A8", trim: "#B08A5E", roughness: 0.36 },
];

export const products: Product[] = [
  {
    slug: "pleat-set",
    name: "The Pleat set",
    short: "Stoneware dripper and glass server",
    description:
      "A pleated stoneware dripper on a borosilicate glass server with an oak collar. Twenty folds keep the water moving, so a four-minute brew comes out clear and sweet.",
    category: "brewing",
    art: "set",
    price: 6800,
    colours: GLAZES,
    sizes: [
      { id: "two-cup", name: "Two-cup", detail: "300 ml server", priceDelta: 0, scale: 0.86 },
      { id: "four-cup", name: "Four-cup", detail: "600 ml server", priceDelta: 1400, scale: 1 },
    ],
    stock: "in",
    rating: { average: 4.7, count: 214 },
    featured: 0,
    hero: true,
    highlights: [
      "Hand-glazed stoneware, fired once at 1,240 °C",
      "Borosilicate server marked at 300 and 600 ml",
      "Oiled white oak collar, tied with waxed cotton",
      "Takes standard cone filters",
    ],
    specs: [
      { label: "Capacity", value: "Two-cup: 300 ml. Four-cup: 600 ml." },
      { label: "Height, assembled", value: "Two-cup: 19 cm. Four-cup: 22 cm." },
      { label: "Dripper width", value: "Two-cup: 11 cm. Four-cup: 12.5 cm." },
      { label: "Weight", value: "Two-cup: 780 g. Four-cup: 960 g." },
      { label: "Filter", value: "Cone filters, size two-cup or four-cup" },
      { label: "Care", value: "Dripper and server: dishwasher. Collar: hand wash, oil twice a year." },
    ],
    details: [
      {
        title: "What is in the box",
        body: "The pleated dripper, the glass server with its oak collar, and a starter pack of 20 unbleached filters.",
      },
      {
        title: "Materials and care",
        body: "The dripper is stoneware, glazed inside and out and fired once at 1,240 °C, so it is dense, holds heat and goes in the dishwasher. The server is borosilicate glass. Lift the collar off before washing the server, and wipe it with a drop of food-safe oil twice a year.",
      },
      {
        title: "How to brew",
        body: "Rinse the filter with hot water. Add 15 g of medium-fine coffee per 250 ml of water at 94 °C. Pour 50 ml to bloom, wait 30 seconds, then pour the rest in slow circles. The brew should finish at about four minutes.",
      },
      {
        title: "Shipping and returns",
        body: "Packed within one working day. Free standard shipping over $80. Return anything within 60 days, used or not; we send the label.",
      },
    ],
  },
  {
    slug: "paper-filters",
    name: "Unbleached filters",
    short: "Cone filters, 100 per pack",
    description:
      "Oxygen-free unbleached paper, creped on one side so it drains evenly against the pleats. Rinse once with hot water and the paper taste is gone.",
    category: "paper",
    art: "filters",
    price: 900,
    colours: [{ id: "natural", name: "Natural", hex: "#D9C7A7", trim: "#B59C74" }],
    sizes: [
      { id: "two-cup", name: "Two-cup", detail: "Fits the two-cup dripper", priceDelta: 0 },
      { id: "four-cup", name: "Four-cup", detail: "Fits the four-cup dripper", priceDelta: 100 },
    ],
    stock: "in",
    rating: { average: 4.8, count: 96 },
    featured: 3,
    highlights: ["100 filters per pack", "Unbleached, oxygen-free paper", "Compostable"],
    specs: [
      { label: "Count", value: "100 per pack" },
      { label: "Paper", value: "Unbleached, 55 gsm, creped one side" },
      { label: "Fits", value: "Pleat drippers and most cone drippers of the same size" },
    ],
    details: [
      { title: "Which size", body: "Pick the size that matches your dripper. The two-cup filter fits the two-cup Pleat set; the four-cup filter fits the four-cup set." },
      { title: "After brewing", body: "The paper and the grounds go straight into a home compost." },
    ],
  },
  {
    slug: "stoneware-tumblers",
    name: "Stoneware tumblers",
    short: "A pair of 200 ml cups",
    description:
      "Thrown on the same wheel and dipped in the same glazes as the dripper. No handle, a thick rolled lip and a foot left bare so you can feel the clay.",
    category: "drinkware",
    art: "tumblers",
    price: 3600,
    colours: GLAZES,
    stock: "in",
    rating: { average: 4.6, count: 58 },
    featured: 1,
    highlights: ["A pair of 200 ml cups", "Glazes that match the set", "Dishwasher and microwave safe"],
    specs: [
      { label: "Capacity", value: "200 ml each" },
      { label: "Size", value: "8 cm wide, 7.5 cm tall" },
      { label: "Care", value: "Dishwasher and microwave safe" },
    ],
    details: [
      { title: "Made by hand", body: "Each cup is thrown and glazed by hand, so no two are quite the same height. Small specks in the glaze are iron in the clay." },
    ],
  },
  {
    slug: "gooseneck-kettle",
    name: "Gooseneck kettle",
    short: "900 ml stovetop kettle",
    description:
      "A narrow spout for a slow, steady pour, and a lid with a thermometer port. Works on gas, electric and induction hobs.",
    category: "brewing",
    art: "kettle",
    price: 7800,
    colours: [
      { id: "matte-black", name: "Matte black", hex: "#2A2A2A", trim: "#A87E52" },
      { id: "brushed-steel", name: "Brushed steel", hex: "#B9BBBD", trim: "#A87E52" },
    ],
    stock: "low",
    stockNote: "Only 4 left",
    rating: { average: 4.5, count: 41 },
    featured: 2,
    highlights: ["900 ml, fills the four-cup set", "Works on induction", "Oak handle"],
    specs: [
      { label: "Capacity", value: "900 ml" },
      { label: "Hobs", value: "Gas, electric, induction" },
      { label: "Material", value: "Stainless steel, oak handle" },
    ],
    details: [
      { title: "Pouring", body: "Fill to the inside line for the best flow. A full kettle pours fast; at two thirds it pours at about 6 ml a second." },
    ],
  },
  {
    slug: "brew-scale",
    name: "Brew scale",
    short: "Scale with a built-in timer",
    description:
      "Weighs to a tenth of a gram and starts its timer on the first drop. A silicone top keeps the server from sliding and wipes clean.",
    category: "tools",
    art: "scale",
    price: 5400,
    colours: [
      { id: "ink", name: "Ink", hex: "#23262A", trim: "#9FB7A9" },
      { id: "bone", name: "Bone", hex: "#E6E0D3", trim: "#1F4D49" },
    ],
    stock: "in",
    rating: { average: 4.7, count: 77 },
    featured: 4,
    highlights: ["0.1 g to 2 kg", "Timer starts on the first drop", "USB-C, a month per charge"],
    specs: [
      { label: "Range", value: "0.1 g to 2 kg" },
      { label: "Size", value: "15 by 15 by 2.6 cm" },
      { label: "Battery", value: "USB-C rechargeable, about a month per charge" },
    ],
    details: [
      { title: "Auto timer", body: "Tare with the dripper on, then pour: the timer starts when the scale feels water." },
    ],
  },
  {
    slug: "hand-grinder",
    name: "Hand grinder",
    short: "Steel burrs, 30 g hopper",
    description:
      "Conical steel burrs and a click dial with 40 settings. Grinds enough for the four-cup set in about a minute.",
    category: "tools",
    art: "grinder",
    price: 9600,
    colours: [
      { id: "black", name: "Black", hex: "#1F1F1F", trim: "#A87E52" },
      { id: "steel", name: "Steel", hex: "#A9ACAF", trim: "#A87E52" },
    ],
    stock: "out",
    rating: { average: 4.8, count: 33 },
    featured: 5,
    highlights: ["Conical steel burrs", "40 click settings", "30 g hopper"],
    specs: [
      { label: "Burrs", value: "38 mm conical, hardened steel" },
      { label: "Hopper", value: "30 g" },
      { label: "Settings", value: "40 clicks" },
    ],
    details: [
      { title: "For the Pleat set", body: "Start at 18 clicks from closed for medium-fine, and go finer if the brew finishes before three and a half minutes." },
    ],
  },
];

export const categories: { id: Category; label: string }[] = [
  { id: "brewing", label: "Brewing" },
  { id: "tools", label: "Tools" },
  { id: "drinkware", label: "Drinkware" },
  { id: "paper", label: "Paper" },
];

/* Home page ---------------------------------------------------------------------------- */

export const home = {
  hero: {
    title: "Twenty pleats. One clear cup.",
    lead: "A hand-glazed stoneware dripper on a glass server, for slow pour-over at home. The set starts at $68.",
    secondary: { label: "See every detail", href: "/products/pleat-set" },
  },
  values: {
    title: "Made for the mornings you actually have",
    items: [
      {
        title: "Four minutes, kettle to cup",
        body: "Pour, wait, pour again. The pleats keep the water moving, so the brew finishes on time without fuss.",
      },
      {
        title: "Fired once, at 1,240 °C",
        body: "Dense stoneware holds its heat through the whole brew, then goes in the dishwasher.",
      },
      {
        title: "Sixty days to decide",
        body: "Brew with it for two months. If it is not for you, send it back and we pay the label.",
      },
    ],
  },
  story: {
    title: "Every curve has a job",
    steps: [
      {
        title: "Pleats that keep water moving",
        body: "Twenty folds stand the paper off the wall, so air escapes and the water drains evenly. No channels, no stalled bed, no bitter tail.",
        figure: "20 pleats",
      },
      {
        title: "A handle you can hold mid-pour",
        body: "The loop sits low, away from the steam, so you can steady the dripper while you swirl the bed.",
        figure: "Cool to hold",
      },
      {
        title: "A server you can read",
        body: "Borosilicate glass marked at 300 and 600 ml. Watch the brew land and stop when it reaches the line.",
        figure: "600 ml",
      },
      {
        title: "An oak collar that stays cool",
        body: "Oiled white oak, tied on with waxed cotton. Lift the server straight off the warmer and pour.",
        figure: "White oak",
      },
      {
        title: "Two sizes, one shape",
        body: "The two-cup and four-cup sets share every proportion, so the recipe scales and the pour feels the same.",
        figure: "1 to 4 cups",
      },
    ],
  },
  materials: {
    title: "What it is made of",
    lead: "Four materials, each chosen for the part it plays in the brew, and each one able to last for years of mornings.",
    items: [
      { name: "Stoneware", body: "A grogged clay body, thrown on the wheel and trimmed by hand. Dense enough to hold heat, light enough to lift with one finger." },
      { name: "Glaze", body: "Four glazes mixed in the studio and dipped by hand. Food safe, lead free, and tested for crazing after every firing." },
      { name: "Borosilicate glass", body: "The same glass as lab beakers, so it takes boiling water from cold without a crack." },
      { name: "White oak", body: "Offcuts from a furniture maker, turned into collars and finished with a food-safe oil." },
    ],
  },
  reviews: { title: "What people brew with it", note: "Sample reviews for the template demo." },
  accessories: { title: "Finish the set", link: { label: "Shop everything", href: "/shop" } },
  press: {
    title: "Written about it",
    note: "Sample press quotes for the template demo.",
    quotes: [
      {
        quote: "The most forgiving pour-over I have tested. The pleats do half the work for you.",
        source: "Morning Column",
      },
      { quote: "Looks like a sculpture, brews like a lab instrument.", source: "The Kettle Review" },
      { quote: "The oak collar alone is worth the price of entry.", source: "Slow Table Quarterly" },
    ],
  },
  faq: {
    title: "Before you buy",
    items: [
      {
        q: "Which size should I choose?",
        a: "The two-cup set makes one large mug or two small cups. The four-cup set makes up to 600 ml, enough for two people to have seconds.",
      },
      {
        q: "Does it work with other filters?",
        a: "Yes. Any cone filter of the matching size fits. Our unbleached filters are creped on one side, which drains a little faster against the pleats.",
      },
      {
        q: "Is the dripper dishwasher safe?",
        a: "The dripper, the server and the tumblers all go in the dishwasher. Take the oak collar off the server first and wash it by hand.",
      },
      {
        q: "Why does my glaze look different from the photos?",
        a: "Every piece is dipped by hand, so glaze thickness varies a little. Small dark specks are iron in the clay and are part of the material.",
      },
      {
        q: "What if it arrives broken?",
        a: "Send a photo within 14 days and we will post a replacement the same day. You do not need to return the broken piece.",
      },
      {
        q: "Can I buy a replacement server or collar?",
        a: "Yes. Email us with your order number and the part you need, and we will send a price and a payment link.",
      },
    ],
  },
  newsletter: {
    title: "One brew guide a month",
    body: "A recipe for the set, a new glaze before anyone else sees it, and nothing more. Leave whenever you like.",
    button: "Subscribe",
    success: "You are on the list. The next guide arrives at the start of the month.",
  },
};

/* Reviews (sample) --------------------------------------------------------------------- */

export interface Review {
  id: string;
  product: string;
  name: string;
  place: string;
  date: string; // ISO date
  rating: number;
  title: string;
  body: string;
  variant?: string;
}

export const reviewSummary: Record<string, { average: number; count: number; distribution: [number, number, number, number, number] }> = {
  // distribution: counts for 5, 4, 3, 2 and 1 stars
  "pleat-set": { average: 4.7, count: 214, distribution: [172, 31, 7, 3, 1] },
};

export const reviews: Review[] = [
  {
    id: "r1",
    product: "pleat-set",
    name: "Maya R.",
    place: "Leeds",
    date: "2026-09-28",
    rating: 5,
    title: "Finally, the same cup every morning",
    body: "I used to fight my old cone dripper every day. With this one the brew finishes at four minutes whether I pour well or not. The Celadon is softer in person, a pale sage.",
    variant: "Celadon, four-cup",
  },
  {
    id: "r2",
    product: "pleat-set",
    name: "Tomasz W.",
    place: "Chicago",
    date: "2026-09-14",
    rating: 5,
    title: "Heavy in the best way",
    body: "It feels like it will outlive me. The server marks are useful, and the collar never gets hot.",
    variant: "Basalt, two-cup",
  },
  {
    id: "r3",
    product: "pleat-set",
    name: "Aleksandra Wiśniewska-Kowalczyk",
    place: "Toronto",
    date: "2026-08-30",
    rating: 4,
    title: "Lovely, but buy the matching filters",
    body: "Generic filters worked but drained slowly. The Pleat filters fixed that. One star off because the two-cup is smaller than I expected; check the capacity.",
    variant: "Chalk, two-cup",
  },
  {
    id: "r4",
    product: "pleat-set",
    name: "Jo",
    place: "Melbourne",
    date: "2026-08-11",
    rating: 5,
    title: "A gift that got used daily",
    body: "Bought it for my partner. It now lives on the counter instead of in a cupboard.",
    variant: "Ash blue, four-cup",
  },
  {
    id: "r5",
    product: "pleat-set",
    name: "Priya S.",
    place: "Austin",
    date: "2026-07-22",
    rating: 5,
    title: "Clean, sweet, no bitterness",
    body: "Light roasts taste like fruit again. I grind a touch finer than the guide says.",
    variant: "Chalk, four-cup",
  },
  {
    id: "r6",
    product: "pleat-set",
    name: "Ólafur D.",
    place: "Manchester",
    date: "2026-07-03",
    rating: 3,
    title: "Beautiful, slow to arrive",
    body: "The set itself is excellent. Shipping to me took the full five days, so order early if it is a gift.",
    variant: "Basalt, four-cup",
  },
];

/* Pages -------------------------------------------------------------------------------- */

export const about = {
  title: "Made slowly, by two people",
  lead: "Pleat is a two-person studio that makes one thing: a pour-over set that brews a clear cup without asking you to be an expert.",
  sections: [
    {
      title: "Why pleats",
      body: "Most cone drippers clog when the paper sticks to a smooth wall. We spent a winter throwing cones with folds, ribs and grooves, and brewing with each. Twenty soft pleats drained the most evenly, so that is the shape we kept.",
    },
    {
      title: "How each set is made",
      body: "Every dripper is thrown on the wheel, trimmed when leather hard, dipped in glaze by hand and fired once. A set takes eleven days from clay to box.",
    },
  ],
  process: [
    { title: "Thrown", body: "Each cone is thrown on the wheel from 700 g of clay." },
    { title: "Trimmed and pleated", body: "When leather hard, the pleats are pressed in with a wooden former." },
    { title: "Dipped", body: "Glazed by hand in one of four glazes mixed in the studio." },
    { title: "Fired", body: "Fired once to 1,240 °C, then cooled slowly over two days." },
  ],
};

export const shippingPage = {
  title: "Shipping and returns",
  lead: "Every order is packed by hand within one working day. Here is how it reaches you, and how to send it back.",
  regions: [
    { region: "United States", standard: "3 to 5 working days", express: "1 to 2 working days" },
    { region: "Canada", standard: "5 to 8 working days", express: "2 to 4 working days" },
    { region: "United Kingdom", standard: "5 to 8 working days", express: "3 to 4 working days" },
    { region: "Australia", standard: "7 to 12 working days", express: "4 to 6 working days" },
  ],
  returns: [
    { title: "Sixty days, used or not", body: "Return anything within 60 days of delivery for a full refund. Brew with it as much as you like first." },
    { title: "We pay the label", body: "Email us your order number and we send a prepaid label. Pack it in the box it came in if you still have it." },
    { title: "Refunds in five working days", body: "Once the parcel reaches the studio, the refund goes back to your card within five working days." },
    { title: "Broken in transit", body: "Send a photo within 14 days. We post a replacement the same day and you keep the pieces." },
  ],
};
