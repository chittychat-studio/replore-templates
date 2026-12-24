/*
  content.js: Sorrel’s menu, journal, hours and booking options live here. Edit this file to make
  the site yours. All of it is SAMPLE content for the template: Sorrel, its suppliers, dishes, prices
  and hours are invented. Replace them before you publish.
*/
window.CONTENT = {
  site: {
    name: "Sorrel",
    address: "17 Tanner’s Row, Old Town",
    phone: "+00 1234 5678",
    email: "table@sorrel.example",
    sample: "Sorrel is an invented restaurant. Dishes, suppliers, prices and hours are sample content for the Folio template by Cardzo. Photos and film are Pixabay demo content.",
  },

  issue: { n: 214, day: "Thursday" },
  price: { menu: 72, pairing: 48, currency: "EUR" },

  // Tonight’s six courses. `photo` is the tall frame on the home page; `diet` drives the menu page filter.
  courses: [
    { n: "I", name: "Bread and cultured butter", from: "Hollin mill, stoneground rye", note: "A sour rye baked at four, butter we culture for three days, a pinch of smoked salt.", photo: "assets/img/course-bread.webp", alt: "Two dark loaves stacked on a shelf, one cut open, in low light.", diet: ["veg"], wine: "Pale cider, Brannagh orchard" },
    { n: "II", name: "Squash broth", from: "Keld farm, crown prince squash", note: "Roasted squash broth, brown butter, toasted seeds and a spoon of whey.", photo: "assets/img/course-broth.webp", alt: "A cup of orange squash soup on a saucer beside wedges of squash.", diet: ["veg", "gf"], wine: "Dry white, skin contact" },
    { n: "III", name: "The market", from: "Whatever came in before nine", note: "Raw, pickled and charred: today carrots, cabbage, apples and the last runner beans.", photo: "assets/img/course-market.webp", alt: "A basket of apples, carrots, greens and squash on burlap, painted with low light.", diet: ["veg", "gf"], wine: "Light red, served cool" },
    { n: "IV", name: "Mushrooms on embers", from: "Gathered in the north woods", note: "Field and wood mushrooms cooked over embers, a broth of their trimmings, crisp rye.", photo: "assets/img/course-mushrooms.webp", alt: "White mushrooms in a dark pan beside a folded black cloth.", diet: ["veg"], wine: "Aged white, oxidative" },
    { n: "V", name: "Goat’s cheese and fig", from: "Carrow dairy, soft goat’s cheese", note: "Young goat’s cheese, a roasted fig, honey from the roof and a leaf of basil.", photo: "assets/img/course-fig.webp", alt: "Halved figs with soft cheese and basil on toasted bread on a wooden board.", diet: ["veg"], wine: "Sweet chenin, small pour" },
    { n: "VI", name: "Plums", from: "Brannagh orchard, the last of them", note: "Plums baked in their own syrup, cold cream, a shard of burnt sugar.", photo: "assets/img/course-plums.webp", alt: "Dark grapes, plums and a fallen glass on a black ground.", diet: ["veg", "gf"], wine: "Plum eau de vie, optional" },
  ],

  journal: [
    { kicker: "The room", title: "Why we kept the pewter jug", dek: "It came with the building. It pours badly. It stays.", time: "6 min", photo: "assets/img/journal-jug.webp", alt: "A pewter jug and a bowl of fruit on an old oak table, lit from one side.", lead: true,
      body: "The jug was on the windowsill when we took the lease, full of dead tulips and a receipt from 1987. It pours in two directions at once and dents if you look at it. We tried three new ones in the first month. Guests asked where the old one had gone. It now holds the water for table four, and it will until it splits." },
    { kicker: "Suppliers", title: "Five in the morning at Hollin mill", dek: "Where our rye comes from, and why it is grey.", time: "8 min", photo: "assets/img/journal-miller.webp", alt: "Loaves of dark and light bread on a black ground." },
    { kicker: "Letters", title: "On writing the menu at nine", quote: "Every menu is a first draft. By the second sitting it is a better one.", time: "4 min" },
  ],

  hours: [
    ["Tuesday to Thursday", "18:00 to 23:00"],
    ["Friday and Saturday", "12:30 to 15:00, 18:00 to 23:30"],
    ["Sunday", "12:30 to 16:00"],
    ["Monday", "Closed, we are at the market"],
  ],

  booking: {
    times: ["18:00", "18:30", "19:00", "20:30", "21:00", "21:30"],
    full: ["19:00"], // sample: shows the "fully booked" state for this sitting
    maxGuests: 8,
    deposit: "We hold tables with a EUR 20 deposit per guest, taken off your bill. Cancel up to 24 hours ahead and it comes back in full.",
  },
};
