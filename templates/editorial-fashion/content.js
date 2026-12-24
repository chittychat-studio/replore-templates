/*
  content.js: every word, number and photo on the site lives here. Edit this file, not the HTML.
  Oriel is an invented sample fashion label. Pieces, prices, mills, sizes and dates are sample data.
  Photographs are Pixabay demo content, cropped so no faces show (see IMAGES.md); replace them before you publish.
  Original work for Cardzo. MIT licence.
*/
window.CONTENT = {
  brand: {
    name: "Oriel",
    city: "Antwerp",
    studio: "Kloosterstraat 31, 2000 Antwerp",
    email: "studio@oriel.example",
    issue: "Issue 07",
    season: "Autumn Winter 2027",
    collection: "Red Weather",
    currency: "EUR",
    footnote: "Oriel is an invented label. Every piece, price, mill and date on this site is sample content; the photographs are Pixabay demo images cropped for this template."
  },

  cover: [
    { page: "14", line: "The coat that waited a winter", href: "#looks" },
    { page: "28", line: "Cold cutting on Kloosterstraat", href: "#letter" },
    { page: "46", line: "Melton, barathea and a red thread", href: "#cloth" },
    { page: "72", line: "Eight pieces, made in runs of forty", href: "#pieces" },
    { page: "90", line: "The quiet room: fittings by appointment", href: "#fittings" }
  ],

  looks: [
    { no: "01", name: "Officer jacket", cloth: "Black wool barathea", mill: "Biella, Italy", made: "Antwerp", price: 690, src: "assets/img/look-01.webp", w: 750, h: 935, alt: "A black tailored jacket over black tights, against a lacquer red wall.", note: "Cut close at the waist, a high single button, the sleeve pitched forward so the arm rests where it should." },
    { no: "02", name: "Red Weather coat", cloth: "Lacquer red melton", mill: "Yorkshire, England", made: "Antwerp", price: 1180, src: "assets/img/look-02.webp", w: 853, h: 973, alt: "A short double-breasted red coat worn with sheer black tights against a stone wall.", note: "The coat the collection is named for. Double-breasted, dropped shoulder, a collar that stands up in wind." },
    { no: "03", name: "Car coat", cloth: "Boiled wool, lacquer red", mill: "Vorarlberg, Austria", made: "Antwerp", price: 840, src: "assets/img/look-03.webp", w: 853, h: 858, alt: "A short red coat and a black tote bag beside a red telephone box.", note: "Short enough to drive in, boiled so the edges need no hem. Unlined, so it packs flat." },
    { no: "04", name: "Evening slip and stole", cloth: "Silk satin, mohair", mill: "Como, Italy", made: "Antwerp", price: 960, src: "assets/img/look-04.webp", w: 853, h: 743, alt: "Two black dresses and a deep red satin slip with a red mohair stole, cropped at the shoulders.", note: "The one piece in the collection that is not for weather. Bias cut, the stole knitted in the studio." },
    { no: "05", name: "Spencer, puff sleeve", cloth: "Black lambskin", mill: "Tuscany, Italy", made: "Antwerp", price: 1350, src: "assets/img/look-05.webp", w: 989, h: 896, alt: "A cropped black leather jacket with puffed sleeves over a black bodysuit, photographed in black and white.", note: "A short jacket on the old riding pattern. The sleeve head is gathered by hand, eleven pleats a side." },
    { no: "06", name: "Long trench", cloth: "Sand cotton gabardine", mill: "Lancashire, England", made: "Antwerp", price: 920, src: "assets/img/look-06.webp", w: 576, h: 529, alt: "A long sand trench coat seen from behind on a balcony above a city street.", note: "The only light colour in the collection. Storm flap, throat latch, a back vent that reaches the knee." }
  ],

  letter: {
    kicker: "From the studio",
    title: ["A letter about", "weather"],
    quote: "A coat does not argue with the winter. It simply outlasts it, and keeps its shape.",
    body: [
      "We cut this collection in November, in the coldest week Antwerp had in ten years, with the studio heating off for two days. You learn quickly what a cloth is for when your hands are cold. The melton held. The silk did not want to be touched.",
      "Red Weather began with one bolt of lacquer red wool that sat on the shelf for a whole winter because nobody could decide what it should become. In the end it became three things: the coat on the cover, a car coat and the thread we use to mark every hem.",
      "Every piece is made in a run of forty or fewer, here, by the six of us. When a piece sells out we do not cut it again in the same cloth. If you want one, come and try it on."
    ],
    sign: "Ines Vael, for the studio. Sample letter."
  },

  cloth: [
    { name: "Houndstooth", text: "Brushed wool, woven in two colours that read as one from across a room.", src: "assets/img/cloth-hounds.webp", tag: "Wool / Scotland" },
    { name: "The red thread", text: "Every Oriel hem is marked inside with a single stitch of lacquer red.", src: "assets/img/cloth-thread.webp", tag: "Cotton / Studio" },
    { name: "Grey knit", text: "Lambswool rib, knitted on a hand-flat machine for the collars and the stole.", src: "assets/img/cloth-knit.webp", tag: "Lambswool / Antwerp" }
  ],

  pieces: [
    { name: "Red Weather coat", kind: "Coats", cloth: "Melton", sizes: ["34", "36", "38", "40", "42"], price: 1180, stock: "low", look: "02" },
    { name: "Car coat", kind: "Coats", cloth: "Boiled wool", sizes: ["36", "38", "40"], price: 840, stock: "in", look: "03" },
    { name: "Long trench", kind: "Coats", cloth: "Gabardine", sizes: ["34", "36", "38", "40", "42", "44"], price: 920, stock: "in", look: "06" },
    { name: "Officer jacket", kind: "Tailoring", cloth: "Barathea", sizes: ["34", "36", "38", "40", "42"], price: 690, stock: "in", look: "01" },
    { name: "Spencer, puff sleeve", kind: "Tailoring", cloth: "Lambskin", sizes: [], price: 1350, stock: "out", look: "05" },
    { name: "Wide flannel trouser", kind: "Tailoring", cloth: "Grey flannel", sizes: ["34", "36", "38", "40", "42", "44"], price: 380, stock: "in", img: "assets/img/trousers.webp" },
    { name: "Evening slip and stole", kind: "Evening", cloth: "Silk satin, mohair", sizes: ["36", "38"], price: 960, stock: "low", look: "04" },
    { name: "Rib collar knit", kind: "Knit", cloth: "Lambswool", sizes: ["S", "M", "L"], price: 420, stock: "in", img: "assets/img/cloth-knit.webp" }
  ],

  sizes: {
    note: "Oriel sizes follow European women's sizing. Measure over a thin layer.",
    head: ["EU", "Bust", "Waist", "Hip"],
    rows: [["34", 80, 63, 88], ["36", 84, 67, 92], ["38", 88, 71, 96], ["40", 92, 75, 100], ["42", 97, 80, 105], ["44", 102, 85, 110]]
  },

  stockists: ["Antwerp, the studio", "Ghent, Maison Lys (sample)", "Amsterdam, Kade Twee (sample)", "Copenhagen, Rum 4 (sample)"],

  fitting: {
    note: "Fittings last forty minutes, one person at a time, Tuesday to Saturday. Alterations to sleeve and hem are free.",
    times: ["10:00", "11:00", "14:00", "15:00", "16:30"]
  }
};
