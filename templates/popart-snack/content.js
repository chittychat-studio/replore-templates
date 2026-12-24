/*
  content.js: every word, price, flavour and link on the site lives here. Edit this file only.
  All of it is SAMPLE content for the template: Popshot, its flavours, prices, shops and quotes are
  invented. The cans are drawn in code from the colours below; photos are Pixabay demo images turned into
  halftone dots (see IMAGES.md). Replace everything before you publish.
*/
window.CONTENT = {
  site: {
    name: "Popshot",
    tagline: "Sparkling fruit soda",
    email: "hello@popshot.example",
    sampleNote: "Sample content: Popshot is an invented drink brand for this template.",
  },

  nav: [
    { label: "Flavours", href: "index.html#flavours" },
    { label: "How it's made", href: "index.html#made" },
    { label: "Shop", href: "index.html#shop" },
  ],
  cta: { label: "Buy a crate", href: "index.html#shop" },

  hero: {
    burst: "Pow!",
    title: ["Soda that", "hits back."],
    intro: "Real fruit, loud bubbles and a third of the sugar of a normal soda. Three flavours, one can, zero apologies.",
    primary: { label: "Buy a crate", href: "#shop" },
    secondary: { label: "Meet the flavours", href: "#flavours" },
    bubble: "Only 45 kcal a can!",
    note: "Sample brand. Nutrition figures are sample values.",
  },

  // Each flavour draws its own can: body, band and text colours.
  flavours: [
    {
      id: "cherry", name: "Cherry Crash", line: "Sour cherry and a squeeze of lime.", say: "Crash!",
      can: { body: "#E8262B", band: "#FFD400", ink: "#111111" }, kcal: 45, sugar: "9 g", href: "flavour.html",
    },
    {
      id: "lemon", name: "Lemon Zap", line: "Sharp lemon, a little ginger.", say: "Zap!",
      can: { body: "#FFD400", band: "#1F5BD8", ink: "#111111" }, kcal: 40, sugar: "8 g", href: "flavour.html",
    },
    {
      id: "blue", name: "Blue Razz Boom", line: "Blueberry and raspberry, no blue dye.", say: "Boom!",
      can: { body: "#1F5BD8", band: "#E8262B", ink: "#FFFFFF" }, kcal: 45, sugar: "9 g", href: "flavour.html",
    },
  ],

  made: {
    title: "How a can gets made",
    panels: [
      { n: "1", cap: "We press whole fruit.", say: "Squish!", image: { src: "assets/fruit-dots.webp", w: 800, h: 800, alt: "Cherries printed as red and black halftone dots" } },
      { n: "2", cap: "A little cane sugar, a lot of fizz.", say: "Fssst!" },
      { n: "3", cap: "Into a can that recycles forever.", say: "Clack!" },
      { n: "4", cap: "Cold, on your shelf, in a week.", say: "Ahh." },
    ],
  },

  quotes: [
    { text: "Tastes like the cherry sweets I was not allowed as a kid.", who: "Sample reviewer, Leeds" },
    { text: "The lemon one wakes me up better than coffee.", who: "Sample reviewer, Bristol" },
    { text: "My kids fight over the blue can. I buy two crates.", who: "Sample reviewer, Cardiff" },
  ],

  shop: {
    title: "Pick a crate",
    intro: "Free delivery on every crate. Sample prices in pounds.",
    packs: [
      { id: "mix12", name: "Mixed crate", size: "12 cans", price: 16, note: "Four of each flavour", colour: "yellow" },
      { id: "mix24", name: "Big mixed crate", size: "24 cans", price: 29, note: "Eight of each flavour", colour: "red", flag: "Best deal" },
      { id: "one12", name: "One-flavour crate", size: "12 cans", price: 16, note: "Pick your favourite", colour: "blue" },
    ],
    add: "Add to basket",
    added: "Added",
    basket: "Basket",
    empty: "Your basket is empty.",
  },

  signup: {
    title: "New flavour drops first",
    text: "One email when a new flavour lands. That is it.",
    placeholder: "Your email",
    button: "Tell me",
    success: "You are in. Watch the skies (sample form, nothing is sent).",
    error: "Hmm, that email looks off. Try name@example.com.",
  },

  footer: {
    links: [["Flavours", "index.html#flavours"], ["Shop", "index.html#shop"], ["Cherry Crash", "flavour.html"], ["Contact", "mailto:hello@popshot.example"]],
    legal: "Popshot. Sample brand for the Popshot template by Cardzo. Photos: Pixabay demo images, printed as dots.",
  },

  // Inner page: one flavour in detail.
  product: {
    id: "cherry",
    name: "Cherry Crash",
    say: "Crash!",
    line: "Sour cherry and a squeeze of lime, with enough fizz to make your nose itch.",
    price: 16,
    size: "Crate of 12 cans, 330 ml each",
    facts: [
      ["Energy", "45 kcal"], ["Sugar", "9 g"], ["Fruit juice", "12%"], ["Caffeine", "None"], ["Sweeteners", "None"],
    ],
    ingredients: "Sparkling water, cherry juice from concentrate (10%), cane sugar, lime juice (2%), natural cherry flavouring.",
    factsNote: "Per 330 ml can. Sample values for the template.",
    others: "Other flavours",
  },

  notFound: {
    burst: "Oops!",
    title: "This can is empty.",
    text: "The page you wanted is not here. The flavours are, though.",
    links: [["Back to the start", "index.html"], ["See Cherry Crash", "flavour.html"]],
  },
};
