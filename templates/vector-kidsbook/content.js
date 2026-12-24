/*
  content.js: every shared word and sample number for Little Lantern Books lives here (EDIT this file first).
  Little Lantern Books, "Pip and the Night Kite", its author, illustrator, bookshops, dates and prices are sample
  content for the template. The story is original sample text.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Little Lantern",
  logo: '<svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path d="M11 6h10l2 4H9z" fill="var(--ink)"/><rect x="8" y="10" width="16" height="16" rx="4" fill="var(--sun)" stroke="var(--ink)" stroke-width="2.5"/><path d="M16 14c2 2 2 5 0 7-2-2-2-5 0-7z" fill="var(--kite)" stroke="var(--ink)" stroke-width="1.6"/><path d="M10 26h12" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/></svg>',
  nav: [
    { label: "The book", href: "index.html#book", page: "" },
    { label: "Look inside", href: "index.html#inside", page: "" },
    { label: "Characters", href: "index.html#characters", page: "" },
    { label: "Colour in", href: "colour.html", page: "colour" },
    { label: "Story time", href: "index.html#readings", page: "" }
  ],
  cta: { label: "Order the hardback", href: "index.html#order" },

  book: {
    title: "Pip and the Night Kite",
    line: "A small mouse, a big wind, and the kite that would not come down.",
    author: "Words by Hana Ellery",
    illustrator: "Pictures by Tomas Reyne",
    facts: [
      { k: "Ages", v: "3 to 6" },
      { k: "Pages", v: "32" },
      { k: "Hardback", v: "24 x 28 cm" },
      { k: "Out", v: "5 March 2027" }
    ]
  },

  // Look inside: four spreads of the story (sample text). Each spread has a left and a right page.
  spreads: [
    { pages: "4 to 5", scene: "hill", left: "Pip lived at the top of Bramble Hill, where the wind was always busy.", right: "Every evening she flew her red kite until the first star came out." },
    { pages: "10 to 11", scene: "wind", left: "One night the wind blew bigger than ever. The kite pulled, and pulled, and pulled.", right: "And up went Pip, holding on with both paws." },
    { pages: "18 to 19", scene: "harbour", left: "They sailed over the harbour, over the sleeping boats, over Grandpa Owl's chimney.", right: "\"Good evening,\" said Grandpa Owl. \"Lovely night for it.\"" },
    { pages: "28 to 29", scene: "home", left: "The wind grew tired, and so did Pip. The kite carried her home, slow as a leaf.", right: "And the kite slept by her bed, with its tail tucked in." }
  ],

  characters: [
    { id: "pip", name: "Pip", role: "A small mouse with a big kite", text: "Brave in small steps. Counts the stars out loud and always loses count at eleven.", say: "\"Hold on, kite. I've got you.\"" },
    { id: "kite", name: "The Night Kite", role: "Red, diamond, a little stubborn", text: "Loves the wind more than the ground. Comes home in the end, mostly.", say: "\"Just one more loop.\"" },
    { id: "owl", name: "Grandpa Owl", role: "Lives in the harbour chimney", text: "Has seen every kind of wind. Keeps a spare cup of cocoa for anyone flying past.", say: "\"Lovely night for it.\"" }
  ],

  readings: [
    { date: "2027-03-06", time: "10:30", shop: "The Reading Nook", town: "Harrowgate", note: "Launch reading, kite-making table" },
    { date: "2027-03-13", time: "11:00", shop: "Quayside Books", town: "Port Allan", note: "With the illustrator, drawing Pip" },
    { date: "2027-03-20", time: "14:00", shop: "Bramble Library", town: "Easton Vale", note: "Pyjama story time" },
    { date: "2027-04-03", time: "10:00", shop: "Paper Moon", town: "Linfield", note: "Colour-in and a reading" }
  ],

  // Order: sample prices (GBP). The total is worked out in js/home.js.
  formats: [
    { id: "hb", name: "Hardback", detail: "32 pages, sewn binding, 24 x 28 cm", price: 12.99 },
    { id: "pb", name: "Paperback", detail: "32 pages, 21 x 25 cm", price: 7.99 },
    { id: "bundle", name: "Signed bundle", detail: "Signed hardback, a fold-out poster and a paper kite kit", price: 21.50 }
  ],
  shipping: { free_from: 20, price: 2.95 },

  faq: [
    { q: "What age is it for?", a: "It is written to be read aloud to children of three to six. Early readers of five and six can read the short right-hand pages on their own." },
    { q: "How long does it take to read?", a: "About seven minutes at a bedtime pace, a little longer if someone stops to count the stars." },
    { q: "Can our school or library book a reading?", a: "Yes. Write to us with your town and a few dates; readings are free for schools and libraries in this sample." },
    { q: "Is the colouring page free to print?", a: "Yes. Print it as many times as you like for home, school or library use." },
    { q: "When will it ship?", a: "Orders placed now ship on publication day, 5 March 2027. You can change or cancel before then." }
  ],

  footer: {
    line: "Picture books to read aloud, one at a time. Sample brand.",
    columns: [
      { title: "The book", links: [{ label: "Look inside", href: "index.html#inside" }, { label: "Characters", href: "index.html#characters" }, { label: "Colour in", href: "colour.html" }, { label: "Order", href: "index.html#order" }] },
      { title: "Little Lantern", links: [{ label: "About", href: "https://example.com/about" }, { label: "For schools", href: "https://example.com/schools" }, { label: "Contact", href: "https://example.com/contact" }] }
    ],
    small: "Little Lantern Books is a sample brand. The story, names, dates and prices are sample content."
  }
};
