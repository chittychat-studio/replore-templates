/*
  content.js: the one place to edit Ochre and Ash's shared words and pieces. The header, footer, shelves,
  glazes, workshop dates, shop page and basket read from here (js/site.js, js/home.js, js/shop.js).
  Page-specific copy sits in the HTML, marked with EDIT: comments.
  Ochre and Ash is a sample studio; prices, stock and dates are samples and the basket takes no payment.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Ochre and Ash",
  nav: [
    { label: "Shop the batch", href: "shop.html", page: "shop" },
    { label: "Glazes", href: "index.html#glazes", page: "" },
    { label: "Making", href: "index.html#making", page: "" },
    { label: "Workshops", href: "index.html#workshops", page: "" }
  ],

  glazes: [
    { key: "ash", name: "Ash", line: "Wood ash and clay slip. Soft grey, never twice the same." },
    { key: "iron", name: "Iron red", line: "Rust brown where it pools, almost orange on the rims." },
    { key: "celadon", name: "Celadon", line: "Pale sea green that crackles as it cools." },
    { key: "oat", name: "Oat", line: "Warm cream over raw clay, satin to the touch." },
    { key: "tenmoku", name: "Tenmoku", line: "Deep brown black that breaks to blue at the edges." }
  ],

  // shelf: 1 or 2 on the home page; h: display height on the shelf in px (desktop); mask: blob 1 to 6
  pieces: [
    { id: "vase", name: "Tall vase", glaze: "celadon", type: "Vases", price: 96, left: 2, img: "assets/photos/vase-celadon.webp", w: 800, h: 1000, shelf: 1, size: 380, mask: 1 },
    { id: "mug", name: "Morning mug", glaze: "tenmoku", type: "Cups", price: 38, left: 6, img: "assets/photos/mug-tenmoku.webp", w: 800, h: 800, shelf: 1, size: 210, mask: 2 },
    { id: "bowls", name: "Nesting bowls, set of three", glaze: "iron", type: "Bowls", price: 74, left: 3, img: "assets/photos/bowls-iron.webp", w: 800, h: 1000, shelf: 1, size: 300, mask: 3 },
    { id: "tea", name: "Tea set for two", glaze: "celadon", type: "Cups", price: 128, left: 1, img: "assets/photos/tea-moss.webp", w: 1000, h: 800, shelf: 2, size: 250, mask: 4 },
    { id: "bottle", name: "Bud bottle", glaze: "ash", type: "Vases", price: 42, left: 4, img: "assets/photos/bottle-ash.webp", w: 800, h: 1000, shelf: 2, size: 330, mask: 5 },
    { id: "mugs", name: "Pair of oat mugs", glaze: "oat", type: "Cups", price: 64, left: 0, img: "assets/photos/mugs-oat.webp", w: 800, h: 800, shelf: 2, size: 230, mask: 6 }
  ],

  workshops: [
    { id: "w1", date: "Saturday 8 November", title: "First time on the wheel", time: "10:00 to 13:00", price: 65, seats: 3 },
    { id: "w2", date: "Saturday 22 November", title: "Throwing a set of cups", time: "10:00 to 15:00", price: 90, seats: 1 },
    { id: "w3", date: "Saturday 6 December", title: "Glazing with ash", time: "11:00 to 14:00", price: 55, seats: 0 }
  ],

  footer: {
    line: "Two people, one kiln, small batches. Made by hand, used every day.",
    columns: [
      { title: "Shop", links: [{ label: "This batch", href: "shop.html" }, { label: "Glazes", href: "index.html#glazes" }] },
      { title: "Studio", links: [{ label: "Making", href: "index.html#making" }, { label: "Workshops", href: "index.html#workshops" }] },
      { title: "Write", links: [{ label: "hello@ochreandash.example", href: "mailto:hello@ochreandash.example" }] }
    ],
    small: "Sample site made with the Ochre and Ash template. The studio is fictional; prices, stock and dates are samples. Photographs: Pixabay, graded."
  }
};
