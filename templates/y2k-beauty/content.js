/*
  content.js: every word, product, shade, price and image on the site lives here.
  Edit this file and reload; nothing else needs to change.

  A classic script (not a module), so the pages also render when opened straight from disk.

  Everything below is SAMPLE CONTENT. Gloss Lab, its products, shades, prices and reviews are
  fictional. Replace them before you publish. Photos are Pixabay demo media (see IMAGES.md).

  Shades: `hex` is the colour of the swatch and of the tube drawn for it; `name` shows on the tube.
*/
window.GLOSSLAB = {
  site: {
    name: "Gloss Lab",
    description: "Gloss Lab makes high-shine lip glosses, cooling face mists and glitter balms in refillable tubes.",
    sampleNotice: "Sample content. Gloss Lab, its products, prices and reviews are fictional.",
    email: "hi@glosslab.example",
    year: 2026,
  },

  nav: [
    { label: "Shop", href: "shop.html" },
    { label: "Shades", href: "index.html#shades" },
    { label: "Formula", href: "index.html#formula" },
    { label: "Club", href: "index.html#club" },
  ],
  bagLabel: "Bag",

  hero: {
    title: ["Shine like it's", "the year", "2000."],
    chromeWord: "2000.",
    intro: "Juicy, non-sticky gloss in twelve candy shades, cooling face mists and glitter balm. Vegan, cruelty free, and every tube refills.",
    primary: { label: "Shop the gloss", href: "shop.html" },
    secondary: { label: "Find your shade", href: "#shades" },
    tubes: [
      { name: "Bubble", hex: "#FF8CC6" },
      { name: "Ice Pop", hex: "#9FD8FF" },
      { name: "Melon", hex: "#FFB08A" },
    ],
  },

  ticker: ["Vegan formulas", "Cruelty free", "Refillable tubes", "Free returns for 30 days", "Ships in recycled bubble mailers"],

  bestsellers: {
    title: "Best sellers",
    chromeWord: "Best",
    link: { label: "Shop everything", href: "shop.html" },
    items: [
      { id: "gloss-bubble", name: "Jelly Gloss", shade: "Bubble", price: 18, hex: "#FF8CC6", band: "pink", kind: "tube", note: "Our best seller" },
      { id: "mist-ice", name: "Cloud Mist", shade: "Ice", price: 22, hex: "#9FD8FF", band: "ice", kind: "mist" },
      { id: "balm-star", name: "Star Balm", shade: "Glitter", price: 16, hex: "#FFE08A", band: "peach", kind: "pot" },
      { id: "gloss-melon", name: "Jelly Gloss", shade: "Melon", price: 18, hex: "#FFB08A", band: "mint", kind: "tube" },
    ],
    add: "Add to bag",
    added: "Added",
  },

  shades: {
    title: "Find your shade",
    chromeWord: "shade",
    intro: "Tap a drop to try it on the tube. Every shade is sheer enough to layer.",
    items: [
      { name: "Bubble", hex: "#FF8CC6", note: "Bubblegum pink, sheer" },
      { name: "Melon", hex: "#FFB08A", note: "Juicy coral" },
      { name: "Ice Pop", hex: "#9FD8FF", note: "Clear with blue shimmer" },
      { name: "Kiwi", hex: "#A8E6A1", note: "Clear with green flecks" },
      { name: "Toffee", hex: "#D9926B", note: "Warm caramel nude" },
      { name: "Berry", hex: "#E0457F", note: "Deep raspberry" },
      { name: "Halo", hex: "#F3E9DA", note: "Pearl topcoat" },
      { name: "Cherry", hex: "#D8243E", note: "Glossy red" },
    ],
    cta: "Add this shade",
  },

  formula: {
    title: "What's inside",
    chromeWord: "inside",
    image: { src: "assets/gloss-texture.webp", alt: "Close-up of pink gloss with tiny bubbles", width: 1000, height: 1000 },
    points: [
      { n: "01", title: "Jojoba and shea", text: "Soft, cushiony shine that never feels sticky." },
      { n: "02", title: "No mica from mines", text: "Our shimmer is made from synthetic pearl, traced from the lab." },
      { n: "03", title: "Refill, don't toss", text: "Pop the tip off, slot in a refill, keep the chrome case." },
    ],
  },

  club: {
    title: "The Gloss Club",
    chromeWord: "Club",
    intro: "Free to join. Points on every order and first dibs on new drops.",
    card: { label: "Member", name: "Your name here", number: "GL 0000 2000" },
    perks: ["A free mini on your birthday", "Early access to limited shades", "Free refills after five orders"],
    cta: "Join the club",
  },

  reviews: {
    title: "Said in the comments",
    note: "Sample reviews",
    items: [
      { text: "Not sticky at all, and Ice Pop over anything is my new personality.", who: "Sample customer" },
      { text: "The chrome tube is so cute I keep it on my desk.", who: "Sample customer" },
      { text: "Bought Melon for summer and never took it off.", who: "Sample customer" },
    ],
  },

  newsletter: {
    title: "Get the drop first",
    text: "One email when a new shade lands. That's it.",
    label: "Email address",
    placeholder: "you@example.com",
    button: "Count me in",
    success: "You're on the list. Watch your inbox for the next drop.",
    error: "That email looks incomplete. Check it and try again.",
  },

  infobar: [
    { k: "Shipping", v: "Free over $40" },
    { k: "Returns", v: "30 days, any reason" },
    { k: "Formula", v: "Vegan, cruelty free" },
    { k: "Refills", v: "Slot in, keep the case" },
  ],
  margin: "GLOSS LAB · JUICY SHINE · REFILL DON'T TOSS · ",

  footer: {
    columns: [
      { title: "Shop", links: [{ label: "Gloss", href: "shop.html" }, { label: "Mists", href: "shop.html" }, { label: "Balms", href: "shop.html" }] },
      { title: "Help", links: [{ label: "Shipping", href: "https://example.com/shipping" }, { label: "Returns", href: "https://example.com/returns" }, { label: "hi@glosslab.example", href: "mailto:hi@glosslab.example" }] },
    ],
  },

  shop: {
    title: "Shop everything",
    intro: "Glosses, mists and balms. Filter by type, or sort by price.",
    filters: [
      { key: "all", label: "All" },
      { key: "tube", label: "Gloss" },
      { key: "mist", label: "Mists" },
      { key: "pot", label: "Balms" },
    ],
    sortLabel: "Sort",
    sorts: [
      { key: "featured", label: "Featured" },
      { key: "low", label: "Price, low to high" },
      { key: "high", label: "Price, high to low" },
    ],
    items: [
      { name: "Jelly Gloss", shade: "Bubble", price: 18, hex: "#FF8CC6", kind: "tube" },
      { name: "Jelly Gloss", shade: "Melon", price: 18, hex: "#FFB08A", kind: "tube" },
      { name: "Jelly Gloss", shade: "Ice Pop", price: 18, hex: "#9FD8FF", kind: "tube" },
      { name: "Jelly Gloss", shade: "Cherry", price: 18, hex: "#D8243E", kind: "tube" },
      { name: "Halo Topcoat", shade: "Pearl", price: 20, hex: "#F3E9DA", kind: "tube" },
      { name: "Cloud Mist", shade: "Ice", price: 22, hex: "#9FD8FF", kind: "mist" },
      { name: "Cloud Mist", shade: "Rose", price: 22, hex: "#FFB3D4", kind: "mist" },
      { name: "Star Balm", shade: "Glitter", price: 16, hex: "#FFE08A", kind: "pot" },
      { name: "Star Balm", shade: "Clear", price: 14, hex: "#E8F4FF", kind: "pot" },
      { name: "Refill Duo", shade: "Any two", price: 24, hex: "#FFC4E1", kind: "tube" },
    ],
    add: "Add to bag",
    added: "Added",
    bagTitle: "Your bag",
    bagEmpty: "Your bag is empty. Add a shade to see it here.",
    subtotal: "Subtotal",
    checkout: "Check out (demo)",
    note: "Sample prices in US dollars.",
  },

  notFound: {
    title: ["Oops,", "wrong", "page."],
    text: "This page got lost in the bubble wrap. Head back and keep shopping.",
    home: "Back to Gloss Lab",
    shop: "Shop everything",
  },
};
