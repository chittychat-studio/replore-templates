/*
  content.js: the one place to edit Oneiro's shared words. The header, footer, notes, sizes and launch date
  are read from here by js/site.js, js/home.js and js/notes.js. Page-specific copy sits in the HTML, marked
  with EDIT: comments. Oneiro and Low Cloud are a sample brand; prices are samples.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Oneiro",
  scent: "Low Cloud",
  nav: [
    { label: "The scent", href: "index.html#scent", page: "" },
    { label: "Notes", href: "notes.html", page: "notes" },
    { label: "Sizes", href: "index.html#sizes", page: "" },
    { label: "Launch", href: "index.html#launch", page: "" }
  ],
  cta: { label: "Join the list", href: "index.html#launch" },

  // ISO date and time of the launch (local time). The countdown and the hero line read it.
  launch: "2027-03-12T10:00:00",
  launchLabel: "12 March",

  notes: [
    {
      key: "top", tier: "Top", name: "Rain on warm stone", img: "assets/photos/note-stone.webp",
      alt: "A cairn of smooth grey stones on a shore, graded to dusk",
      line: "The first minute: mineral, bright, the air just before a summer storm breaks.",
      long: "We wanted the smell of a dry path a second before the first drop lands on it. Mineral accords, a little ozone and a trace of pink pepper give the opening its lift; it fades into the heart within ten minutes or so, like a shower that never quite arrives.",
      caption: "Plate 01. Stones, shore, late afternoon."
    },
    {
      key: "heart", tier: "Heart", name: "Fig leaf in fog", img: "assets/photos/note-fig.webp",
      alt: "Young fig leaves against a dark background, softly graded",
      line: "Green and milky at once, the way a fig tree smells on a damp morning.",
      long: "The heart sits close to the skin for most of the day. Fig leaf, a soft coconut milk note and green tea make it feel cool rather than sweet. It is the part people lean in to ask about.",
      caption: "Plate 02. Fig, first leaves, fog."
    },
    {
      key: "base", tier: "Base", name: "Cedar smoke", img: "assets/photos/note-smoke.webp",
      alt: "Two ribbons of pale smoke curling against black",
      line: "What stays on a scarf the next day: dry cedar and a thread of smoke.",
      long: "Cedarwood, a whisper of incense and musks hold the cloud down. It is quiet by evening and still there on fabric the next morning, never heavy, never loud.",
      caption: "Plate 03. Smoke, still air."
    }
  ],

  sizes: [
    { key: "10", ml: 10, price: 38, label: "Travel", scale: 0.42 },
    { key: "50", ml: 50, price: 118, label: "The bottle", scale: 0.78, pick: true },
    { key: "100", ml: 100, price: 168, label: "The tall one", scale: 1 }
  ],

  footer: {
    line: "Oneiro. Scents for the minute before something happens.",
    columns: [
      { title: "Low Cloud", links: [{ label: "The scent", href: "index.html#scent" }, { label: "Notes", href: "notes.html" }, { label: "Sizes", href: "index.html#sizes" }] },
      { title: "House", links: [{ label: "Launch list", href: "index.html#launch" }, { label: "hello@oneiro.example", href: "mailto:hello@oneiro.example" }] }
    ],
    small: "Sample site made with the Oneiro template. Oneiro and Low Cloud are fictional; prices are samples. Photographs and film: Pixabay, graded."
  }
};
