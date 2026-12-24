/*
  content.js: the one place to edit Tumble's shared words and products. The header, footer, age blocks,
  bestsellers, gift finder, shop page and basket all read from here (js/site.js, js/home.js, js/shop.js).
  Page-specific copy sits in the HTML, marked with EDIT: comments.
  Tumble is a sample brand; prices are sample prices and the basket is a demo (no checkout).
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Tumble",
  currency: "$",
  nav: [
    { label: "Shop", href: "shop.html", page: "shop" },
    { label: "By age", href: "index.html#ages", page: "" },
    { label: "Gift finder", href: "index.html#finder", page: "" },
    { label: "Workshop", href: "index.html#workshop", page: "" }
  ],

  ages: [
    { key: "0-1", label: "0 to 1", note: "Rattles, roly-polys and soft blocks", tone: "pink" },
    { key: "1-3", label: "1 to 3", note: "Stackers, pull-alongs and arches", tone: "sun" },
    { key: "3-5", label: "3 to 5", note: "Sorting, building and pretend play", tone: "pist" },
    { key: "5+", label: "5 and up", note: "Bigger builds and space trips", tone: "sky" }
  ],

  // img: a render in assets/toys/ (made by tools/render.html from js/toys.js)
  products: [
    { id: "stacker", name: "Tumble Stacker", price: 34, age: "1-3", tone: "sun", img: "assets/toys/stacker-bright.webp", line: "Five fat rings and a peg. The one that started the shop.", best: true },
    { id: "rainbow", name: "Rainbow Arch", price: 42, age: "1-3", tone: "pist", img: "assets/toys/rainbow-bright.webp", line: "Four arches that nest, stand, rock and become a tunnel.", best: true },
    { id: "car", name: "Pull-along Car", price: 29, age: "1-3", tone: "sky", img: "assets/toys/car-bright.webp", line: "Fat wheels that roll straight on rugs and floorboards.", best: true },
    { id: "roly", name: "Roly-Poly", price: 22, age: "0-1", tone: "pink", img: "assets/toys/rolypoly-berry.webp", line: "Push it over. It always comes back up.", best: true },
    { id: "blocks", name: "Soft Block Tower", price: 26, age: "0-1", tone: "tomato", img: "assets/toys/blocks-bright.webp", line: "Rounded corners for small hands and bare feet.", best: true },
    { id: "stacker-sea", name: "Sea Stacker", price: 34, age: "3-5", tone: "sky", img: "assets/toys/stacker-sea.webp", line: "The stacker in deep water colours, with a tighter peg." },
    { id: "rainbow-berry", name: "Berry Arch", price: 42, age: "3-5", tone: "pink", img: "assets/toys/rainbow-berry.webp", line: "The arch in warm berry tones." },
    { id: "car-sea", name: "Sea Car", price: 29, age: "1-3", tone: "pist", img: "assets/toys/car-sea.webp", line: "The pull-along in sky blue with a cream roof." },
    { id: "roly-sea", name: "Roly-Poly, Sky", price: 22, age: "0-1", tone: "sky", img: "assets/toys/rolypoly-sea.webp", line: "The same wobble in sky blue." },
    { id: "rocket", name: "Little Rocket", price: 38, age: "5+", tone: "sun", img: "assets/toys/rocket-bright.webp", line: "Three fins, one round window, endless trips to the kitchen." }
  ],

  budgets: [
    { key: "low", label: "Under $25", min: 0, max: 24.99 },
    { key: "mid", label: "$25 to $35", min: 25, max: 35 },
    { key: "high", label: "Over $35", min: 35.01, max: 9999 }
  ],

  footer: {
    line: "Chunky toys, made in a small workshop, built to be handed down.",
    columns: [
      { title: "Shop", links: [{ label: "All toys", href: "shop.html" }, { label: "By age", href: "index.html#ages" }, { label: "Gift finder", href: "index.html#finder" }] },
      { title: "Tumble", links: [{ label: "Workshop", href: "index.html#workshop" }, { label: "Returns", href: "index.html#workshop" }] },
      { title: "Contact", links: [{ label: "hello@tumble.example", href: "mailto:hello@tumble.example" }] }
    ],
    small: "Sample site made with the Tumble template. Tumble is a fictional shop; prices are samples and the basket does not take payment."
  }
};
