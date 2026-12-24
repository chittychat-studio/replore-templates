/*
  content.js: the one place to edit Crumb and Co's words and sample data: menu, today's board, the week, how a
  loaf happens, photographs, the order slip, opening hours, the full menu and the footer. Rendered by
  js/site.js, js/home.js and js/menu.js. Page-only copy sits in the HTML, marked with EDIT: comments.
  Crumb and Co, Pell Street, the prices and times are sample content.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Crumb and Co",
  nav: [
    { label: "Today", href: "index.html#today", page: "" },
    { label: "The week", href: "index.html#week", page: "" },
    { label: "How it's made", href: "index.html#loaf", page: "" },
    { label: "Visit", href: "index.html#visit", page: "" },
    { label: "Everything we bake", href: "menu.html", page: "menu" }
  ],
  cta: { label: "Order for tomorrow", href: "index.html#order" },

  // today's board (prices in pounds, sample). sold: written as sold out on the board.
  board: {
    updated: "06:52",
    fired: "04:15", // when the oven was lit (sample)
    items: [
      { name: "Country sourdough", price: "4.80" },
      { name: "Seeded rye", price: "5.20" },
      { name: "Milk loaf", price: "3.60", sold: true },
      { name: "Butter croissant", price: "2.40" },
      { name: "Cardamom bun", price: "2.80", sold: true },
      { name: "Rhubarb danish", price: "3.20" },
      { name: "Olive fougasse", price: "4.20" },
      { name: "Brown butter cookie", price: "1.90" }
    ]
  },

  // the week: which loaf on which day. special: circled on the page.
  days: ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  week: [
    { loaf: "Country sourdough", on: [1, 1, 1, 1, 1, 1] },
    { loaf: "Seeded rye", on: [1, 0, 1, 0, 1, 0] },
    { loaf: "Milk loaf", on: [0, 1, 0, 1, 1, 0] },
    { loaf: "Spelt and honey", on: [0, 0, 1, 0, 0, 1], special: 2 },
    { loaf: "Olive fougasse", on: [0, 0, 0, 1, 1, 0], special: 3 },
    { loaf: "Porridge loaf", on: [1, 0, 0, 0, 0, 1], special: 5 }
  ],

  // how a loaf happens: time on the clock, a short handwritten note
  steps: [
    { time: "21:00", title: "Mix", note: "flour, water, a scoop of starter. Then leave it alone for an hour.", art: "bowl", aside: "starter fed at six, bubbly by nine" },
    { time: "22:30", title: "Fold", note: "four folds, half an hour apart. The dough gets stronger each time.", art: "fold", aside: "wet hands, never more flour" },
    { time: "00:30", title: "Shape", note: "tight rounds, seam up, into baskets dusted with rice flour.", art: "shape", aside: "rice flour: it does not stick" },
    { time: "01:00", title: "Rest", note: "all night in the cold room. This is where the flavour comes from.", art: "basket", aside: "4 degrees, at least twelve hours" },
    { time: "04:15", title: "Bake", note: "scored, then 40 minutes in the deck oven. Out by six.", art: "oven", aside: "listen for the crust crackling" }
  ],

  photos: [
    { src: "assets/img/crumb.webp", w: 1280, h: 791, alt: "A sourdough loaf cut open to show an open crumb", note: "the crumb we're after" },
    { src: "assets/img/croissants.webp", w: 960, h: 1280, alt: "A tray of glazed croissants", note: "croissants, two days of folding" },
    { src: "assets/img/shelf.webp", w: 1280, h: 921, alt: "Wooden shelves stacked with dark-crusted loaves", note: "the shelf at 6:30" },
    { src: "assets/img/shaping.webp", w: 1280, h: 853, alt: "Two floured hands shaping a long loaf on a wooden bench", note: "shaping, half past midnight" },
    { src: "assets/img/baguettes.webp", w: 1280, h: 853, alt: "Baguettes on a linen cloth", note: "Saturday baguettes" }
  ],

  // the bake log card pinned among the photographs (sample notes)
  log: {
    title: "Bake log, Saturday",
    lines: ["dough at 24 degrees, good", "oven lit 04:15, first loaves in at 04:40", "steam ten minutes, then vent", "rye a touch tight: more water next week"],
    sign: "Ada"
  },

  // the order slip: pick-up days and what can be ordered (pounds, sample)
  order: {
    max: 4, // most of any one thing per order (so there is some left for the shop)
    slice: ["Keep it whole", "Slice it, thick", "Slice it, thin"],
    days: ["Tue", "Wed", "Thu", "Fri", "Sat"],
    items: [
      { id: "sour", name: "Country sourdough", price: 4.8 },
      { id: "rye", name: "Seeded rye", price: 5.2 },
      { id: "milk", name: "Milk loaf", price: 3.6 },
      { id: "croi", name: "Butter croissant", price: 2.4 },
      { id: "card", name: "Cardamom bun", price: 2.8 }
    ]
  },

  // opening hours: day index 0 = Sunday
  hours: [
    { d: 0, label: "Sunday", time: "8 till 1" },
    { d: 1, label: "Monday", time: "closed, we sleep" },
    { d: 2, label: "Tuesday", time: "7 till 2" },
    { d: 3, label: "Wednesday", time: "7 till 2" },
    { d: 4, label: "Thursday", time: "7 till 2" },
    { d: 5, label: "Friday", time: "7 till 3" },
    { d: 6, label: "Saturday", time: "7 till 3" }
  ],

  // everything we bake (menu.html). tags: vegan, nuts, dairy
  menu: [
    { group: "Bread", items: [
      { name: "Country sourdough", price: "4.80", note: "white and a little wholemeal, 24 hours", tags: ["vegan"] },
      { name: "Seeded rye", price: "5.20", note: "sunflower, pumpkin, linseed", tags: ["vegan"] },
      { name: "Spelt and honey", price: "5.00", note: "Thursdays and Sundays", tags: ["dairy"] },
      { name: "Milk loaf", price: "3.60", note: "soft, for toast and sandwiches", tags: ["dairy"] },
      { name: "Olive fougasse", price: "4.20", note: "Friday and Saturday", tags: ["vegan"] },
      { name: "Porridge loaf", price: "4.60", note: "oats cooked the night before", tags: ["vegan"] }
    ] },
    { group: "Pastry", items: [
      { name: "Butter croissant", price: "2.40", note: "laminated over two days", tags: ["dairy"] },
      { name: "Pain au chocolat", price: "2.70", note: "two sticks of dark chocolate", tags: ["dairy"] },
      { name: "Cardamom bun", price: "2.80", note: "the one that sells out", tags: ["dairy"] },
      { name: "Rhubarb danish", price: "3.20", note: "whatever fruit is good, really", tags: ["dairy"] },
      { name: "Almond twice-baked", price: "3.40", note: "yesterday's croissant, made better", tags: ["dairy", "nuts"] }
    ] },
    { group: "Sweet things", items: [
      { name: "Brown butter cookie", price: "1.90", note: "sea salt on top", tags: ["dairy"] },
      { name: "Hazelnut brownie", price: "2.60", note: "very dark, slightly gooey", tags: ["dairy", "nuts"] },
      { name: "Olive oil cake", price: "3.00", note: "lemon and rosemary, by the slice", tags: ["vegan"] }
    ] },
    { group: "To drink", items: [
      { name: "Filter coffee", price: "2.20", note: "refills while you're here", tags: ["vegan"] },
      { name: "Flat white", price: "3.00", note: "oat milk if you ask", tags: ["dairy"] },
      { name: "Pot of tea", price: "2.40", note: "black, green or mint", tags: ["vegan"] }
    ] }
  ],

  footer: {
    line: "Crumb and Co, 14 Pell Street. Baked at four, gone by two.",
    columns: [
      { title: "Bread", links: [{ label: "Today's board", href: "index.html#today" }, { label: "The week", href: "index.html#week" }, { label: "Everything we bake", href: "menu.html" }] },
      { title: "Shop", links: [{ label: "Order for tomorrow", href: "index.html#order" }, { label: "Opening hours", href: "index.html#visit" }] },
      { title: "Write", links: [{ label: "hello@crumbandco.example", href: "mailto:hello@crumbandco.example" }] }
    ],
    small: "Sample site made with the Crumb and Co template. The bakery, the street, prices and times are fictional. Photographs from Pixabay."
  }
};
