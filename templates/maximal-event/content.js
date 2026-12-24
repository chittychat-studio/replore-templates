/*
  content.js: every word, number and photo on the site lives here. Edit this file, not the HTML.
  Late Lot is an invented sample night market. Stalls, acts, prices, times and dates are sample data.
  Photographs are Pixabay demo content (see IMAGES.md); replace them with your own before you publish.
  Original work for Cardzo. MIT licence.
*/
window.CONTENT = {
  event: {
    name: "Late Lot",
    tag: "night market",
    place: "Top deck, Station Road car park, level 5",
    city: "Sample City",
    hours: "17:00 to midnight",
    entry: "Free entry",
    email: "hello@latelot.example",
    footnote: "Late Lot is an invented event. Every stall, act, price, time and date on this site is sample content; the photographs are Pixabay demo images."
  },

  // The four Fridays. Month is 0-based (6 = July). Year is the sample season.
  nights: [
    { id: "n1", y: 2027, m: 6, d: 2, label: "Opening night" },
    { id: "n2", y: 2027, m: 6, d: 9, label: "Brass night" },
    { id: "n3", y: 2027, m: 6, d: 16, label: "Makers night" },
    { id: "n4", y: 2027, m: 6, d: 23, label: "Last night" }
  ],

  marquee: ["Smoke and Bun", "Squid Row", "The Corn Exchange", "Kebab Kiosk", "Chestnut Joe", "Straw Bar", "Second Spin records", "Glaze Days ceramics", "Spice Rack", "Hot Dog Stand-Up", "The Late Lot Brass Band"],

  // When night falls: the deck from 17:00 to midnight, scrolled.
  evening: [
    { at: 17, time: "17:00", what: "Gates open", note: "The shutters roll up and the grills light." },
    { at: 18.5, time: "18:30", what: "Golden hour", note: "Best light for photos over the rail." },
    { at: 20, time: "20:00", what: "Bulbs on", note: "Four hundred bulbs across the deck." },
    { at: 21, time: "21:00", what: "Brass on the ramp", note: "The band marches up from level 4." },
    { at: 22.5, time: "22:30", what: "Car park quiz", note: "Teams of four, prizes from the stalls." },
    { at: 24, time: "00:00", what: "Lights out", note: "Last orders at 23:30. See you next Friday." }
  ],

  stalls: [
    { name: "Smoke and Bun", kind: "Food", price: "6 to 9", src: "assets/img/bun.webp", tags: ["Grill", "Cash and card"], shape: "circle", color: "tangerine", text: "Charred sausages in soft buns with burnt onion and mustard." },
    { name: "Squid Row", kind: "Food", price: "7 to 11", src: "assets/img/squid.webp", tags: ["Seafood"], shape: "scallop", color: "cyan", text: "Whole squid on skewers, glazed on the grill until sticky." },
    { name: "The Corn Exchange", kind: "Food", price: "4 to 6", src: "assets/img/corn.webp", tags: ["Vegan", "Gluten free"], shape: "ticket", color: "butter", text: "Blackened corn with lime, chilli salt and too much butter (or none)." },
    { name: "Kebab Kiosk", kind: "Food", price: "8 to 12", src: "assets/img/kebab.webp", tags: ["Till midnight"], shape: "arch", color: "magenta", text: "Flatbread wraps and chips, the queue that never ends." },
    { name: "Chestnut Joe", kind: "Food", price: "3 to 5", src: "assets/img/chestnuts.webp", tags: ["Vegan", "Cash only"], shape: "circle", color: "butter", text: "Roasted in a drum over coals, a paper cone at a time." },
    { name: "Straw Bar", kind: "Drink", price: "4 to 8", src: "assets/img/drinks.webp", tags: ["Alcohol free"], shape: "circle", color: "magenta", text: "Fruit sodas and slushes in every colour on this page." },
    { name: "Hot Dog Stand-Up", kind: "Food", price: "5 to 8", src: "assets/img/hotdog.webp", tags: ["Comedy at 22:00"], shape: "scallop", color: "tangerine", text: "Hot dogs with crispy onions, and a comedian on a crate." },
    { name: "Second Spin", kind: "Makers", price: "5 to 30", src: "assets/img/vinyl.webp", tags: ["Records"], shape: "circle", color: "cyan", text: "Crates of used records, sorted badly on purpose." },
    { name: "Glaze Days", kind: "Makers", price: "12 to 60", src: "assets/img/ceramics.webp", tags: ["Ceramics", "Card only"], shape: "arch", color: "butter", text: "Mugs, jugs and small plates from a kiln in the next street." },
    { name: "Spice Rack", kind: "Makers", price: "3 to 12", src: "assets/img/spices.webp", tags: ["Weighed to order"], shape: "star", color: "tangerine", text: "Thirty spices by the scoop, recipes on the back of the bag." },
    { name: "Ring Toss Ramp", kind: "Games", price: "2 a go", art: "rings", tags: ["All ages"], shape: "ticket", color: "cyan", text: "Hoops over traffic cones on the ramp. Prizes from the stalls." },
    { name: "Car Park Quiz", kind: "Games", price: "Free", art: "quiz", tags: ["22:30", "Teams of four"], shape: "scallop", color: "magenta", text: "Forty questions read from the lift lobby. Pens provided." }
  ],

  // Programme: the same shape each Friday, with a headline that changes per night.
  programme: {
    n1: [
      { t: "17:00", act: "Gates open, grills on", where: "Whole deck", color: "butter" },
      { t: "18:30", act: "DJ Lot Attendant", where: "Ramp stage", color: "cyan" },
      { t: "20:00", act: "Switching on the bulbs", where: "Whole deck", color: "tangerine" },
      { t: "21:00", act: "The Late Lot Brass Band", where: "Marching up from level 4", color: "magenta" },
      { t: "22:30", act: "Car Park Quiz", where: "Lift lobby", color: "butter" }
    ],
    n2: [
      { t: "17:00", act: "Gates open, grills on", where: "Whole deck", color: "butter" },
      { t: "19:00", act: "Horns of Level 3", where: "Ramp stage", color: "cyan" },
      { t: "20:00", act: "Switching on the bulbs", where: "Whole deck", color: "tangerine" },
      { t: "21:00", act: "Brass battle: two bands, one ramp", where: "Ramp stage", color: "magenta" },
      { t: "22:30", act: "Car Park Quiz", where: "Lift lobby", color: "butter" }
    ],
    n3: [
      { t: "17:00", act: "Gates open, makers' row doubles", where: "Whole deck", color: "butter" },
      { t: "18:00", act: "Throwing demo with Glaze Days", where: "Bay 14", color: "cyan" },
      { t: "20:00", act: "Switching on the bulbs", where: "Whole deck", color: "tangerine" },
      { t: "21:00", act: "The Late Lot Brass Band", where: "Ramp stage", color: "magenta" },
      { t: "22:00", act: "Record swap, bring five take five", where: "Second Spin", color: "butter" }
    ],
    n4: [
      { t: "17:00", act: "Gates open, grills on", where: "Whole deck", color: "butter" },
      { t: "18:30", act: "Kids' chalk drawing on bay lines", where: "Bays 1 to 6", color: "cyan" },
      { t: "20:00", act: "Switching on the bulbs", where: "Whole deck", color: "tangerine" },
      { t: "21:00", act: "Brass band farewell march", where: "Level 5 to the street", color: "magenta" },
      { t: "23:00", act: "Lights out, one bulb at a time", where: "Whole deck", color: "butter" }
    ]
  },

  pitch: {
    kinds: [
      { id: "hot", label: "Hot food", fee: 120 },
      { id: "dry", label: "Makers and dry goods", fee: 60 },
      { id: "bar", label: "Drinks", fee: 110 },
      { id: "game", label: "Games", fee: 40 }
    ],
    sizes: [
      { id: "s", label: "3 x 3 m bay", extra: 0 },
      { id: "m", label: "Double bay, 6 x 3 m", extra: 45 },
      { id: "van", label: "Van or trailer", extra: 70 }
    ],
    allDiscount: 0.1,
    note: "Sample pitch fees per night in euros. Book all four Fridays and save 10%. Power is included on hot food and drinks pitches."
  },

  levels: [
    { no: "5", name: "Top deck: the market", note: "Stalls, ramp stage, lift lobby quiz", here: true },
    { no: "4", name: "Covered deck", note: "Seating if it rains, accessible toilets" },
    { no: "3", name: "Bike racks and blue badge bays", note: "Free bike parking, 12 blue badge bays" },
    { no: "2", name: "Car parking", note: "Pay on exit, 4 euros for the evening (sample)" },
    { no: "1", name: "Street level", note: "Two lifts and the ramp from Station Road" }
  ],

  questions: [
    { q: "What if it rains?", a: "The market moves down to the covered deck on level 4 and the band plays under the concrete. It has never been cancelled (sample)." },
    { q: "Is it step free?", a: "Yes. Two lifts from street level go straight to level 5, and the ramp is gentle enough for buggies and wheelchairs." },
    { q: "Can I bring my dog?", a: "Dogs on short leads are welcome. There is a water bowl at Straw Bar." },
    { q: "Do stalls take cards?", a: "Most do. A few, like Chestnut Joe, are cash only and say so on their sticker." }
  ]
};
