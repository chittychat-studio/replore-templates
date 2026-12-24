/*
  content.js: every word, number and photo on the site lives here. Edit this file, not the HTML.
  Wren Achterberg is an invented sample photographer. Prices, dates and editions are sample data.
  Photographs are Pixabay demo content (see IMAGES.md); replace them with your own before you publish.
  Original work for Cardzo. MIT licence.
*/
window.CONTENT = {
  person: {
    name: "Wren Achterberg",
    city: "Rotterdam",
    email: "studio@wrenachterberg.example",
    availability: "Booking commissions from February 2027",
    availShort: "Booking from Feb 2027",
    footnote: "Wren Achterberg is an invented photographer. Every name, price and date on this site is sample content; the photographs are Pixabay demo images."
  },

  hero: {
    caption: "No. 014 / Harbour groyne, 06:12 / from Low Water",
    full: "Low Water, frame 14. North Sea coast, March 2025. Sample caption."
  },

  series: [
    {
      slug: "low-water", no: "01", title: "Low Water", place: "North Sea coast", years: "2024 to 2025",
      format: "Medium format film, scanned", cover: "assets/img/lw-01-groyne.webp", shape: "land",
      intro: "For two winters I walked the same stretch of coast at the lowest tide of each month. The posts that hold the beach in place stand out of the water for an hour, then go back under. These are the hours.",
      frames: [
        { src: "assets/img/lw-01-groyne.webp", cap: "Groyne at slack water, 06:12", w: 1280, h: 854, lay: "full" },
        { src: "assets/img/lw-02-twin-rows.webp", cap: "Two rows, ebb tide", w: 1280, h: 853, lay: "left" },
        { src: "assets/img/lw-07-sand.webp", cap: "Three posts and the ripple marks", w: 1280, h: 960, lay: "right" },
        { src: "assets/img/lw-03-breakwater.webp", cap: "Breakwater blocks, long exposure", w: 1280, h: 820, lay: "wide" },
        { src: "assets/img/lw-04-posts.webp", cap: "Posts in fog, March", w: 1280, h: 853, lay: "pairA" },
        { src: "assets/img/lw-06-pier.webp", cap: "The old pier at noon", w: 1280, h: 853, lay: "pairB" },
        { src: "assets/img/lw-05-line.webp", cap: "One line to the horizon", w: 1280, h: 853, lay: "small" },
        { src: "assets/img/lw-08-dusk.webp", cap: "Last light on the stumps", w: 1280, h: 960, lay: "wide" },
        { src: "assets/img/lw-09-stumps.webp", cap: "Weathered heads, high water mark", w: 1280, h: 853, lay: "left" }
      ]
    },
    {
      slug: "concrete-hours", no: "02", title: "Concrete Hours", place: "Housing estates and civic halls", years: "2023 to 2026",
      format: "Digital, tilt-shift lens", cover: "assets/img/ch-corridor.webp", shape: "port",
      intro: "Concrete holds light the way paper holds ink. I photograph post-war buildings at the times their architects drew them for: the long shadow of a winter morning, the flat bright of noon.",
      frames: [
        { src: "assets/img/ch-corridor.webp", cap: "Stair shadow, 11:40", w: 1279, h: 853, lay: "full" },
        { src: "assets/img/ch-balconies.webp", cap: "Balconies from below", w: 1280, h: 960, lay: "left" },
        { src: "assets/img/ch-stair.webp", cap: "Civic hall stair", w: 1280, h: 798, lay: "right" }
      ]
    },
    {
      slug: "salt-rooms", no: "03", title: "Salt Rooms", place: "Interiors, empty before handover", years: "2025 to 2026",
      format: "Digital, available light only", cover: "assets/img/sr-room.webp", shape: "land",
      intro: "The day after the builders leave and the day before anyone moves in, a room is only proportion and window. I photograph it then, with no lamps and no styling.",
      frames: [
        { src: "assets/img/sr-room.webp", cap: "Tower room, one window", w: 1278, h: 852, lay: "full" },
        { src: "assets/img/sr-doorway.webp", cap: "Doorway, farmhouse", w: 856, h: 1280, lay: "small" },
        { src: "assets/img/sr-chair.webp", cap: "Parquet room, west sun", w: 1280, h: 720, lay: "wide" }
      ]
    },
    {
      slug: "orchard-in-fog", no: "04", title: "Orchard in Fog", place: "Old orchards, Betuwe", years: "2022 to 2024",
      format: "Medium format film", cover: "assets/img/of-tree.webp", shape: "port",
      intro: "Fog takes away the background, so a tree has to stand on its own shape. Three autumns of the same orchard, from first frost to the morning they were cut back.",
      frames: [
        { src: "assets/img/of-tree.webp", cap: "Single tree, first frost", w: 1280, h: 622, lay: "full" },
        { src: "assets/img/of-row.webp", cap: "The middle row", w: 1280, h: 960, lay: "left" },
        { src: "assets/img/of-snow.webp", cap: "Five trees in snow", w: 1280, h: 853, lay: "right" }
      ]
    },
    {
      slug: "night-platforms", no: "05", title: "Night Platforms", place: "Small stations after the last train", years: "2026",
      format: "Digital, tripod, long exposure", cover: "assets/img/np-lamp.webp", shape: "land",
      intro: "A platform after the last train is a stage with the lights left on. Work in progress: one station a month, always after midnight.",
      frames: [
        { src: "assets/img/np-lamp.webp", cap: "Station lamp, 00:40", w: 1280, h: 960, lay: "full" },
        { src: "assets/img/np-canopy.webp", cap: "Canopy, 01:15", w: 1280, h: 924, lay: "wide" }
      ]
    }
  ],

  sheet: {
    roll: "Roll 7, Low Water, 14 March 2025",
    picks: [5, 9],
    frames: ["cs-01", "cs-02", "cs-03", "cs-04", "cs-05", "cs-06", "cs-07", "cs-08", "cs-09", "cs-10", "cs-11", "cs-12"]
  },

  steps: [
    { no: "01", name: "Recce", time: "Half a day", text: "On site with the drawings. I note where the light falls hour by hour and which rooms want morning or evening." },
    { no: "02", name: "Shoot", time: "1 to 2 days", text: "Early and late, with the lights you actually live with. No added lamps unless we agree them first." },
    { no: "03", name: "Edit", time: "5 working days", text: "A first selection of about forty frames. Lines straightened, colour matched to the materials, nothing invented." },
    { no: "04", name: "Delivery", time: "2 working days", text: "Full-resolution files and print-ready TIFFs, with a licence for web, print and award entries." }
  ],

  rates: [
    ["Day rate", "€1,400"],
    ["Half day", "€800"],
    ["Licence", "Web, print and awards included"],
    ["Travel", "At cost, outside the Randstad"]
  ],

  prints: {
    edition: 25,
    items: [
      { id: "snow", title: "Five Trees in Snow", series: "Orchard in Fog", src: "assets/img/of-snow.webp", ratio: 1.5, left: 11 },
      { id: "groyne", title: "Groyne at Slack Water", series: "Low Water", src: "assets/img/lw-01-groyne.webp", ratio: 1.5, left: 4 },
      { id: "stair", title: "Stair Shadow, 11:40", series: "Concrete Hours", src: "assets/img/ch-corridor.webp", ratio: 1.5, left: 0 }
    ],
    sizes: [
      { id: "a3", label: "A3", long: 42, cm: "42 x 29.7 cm", price: 240 },
      { id: "m", label: "50 x 70", long: 70, cm: "70 x 50 cm", price: 480 },
      { id: "l", label: "70 x 100", long: 100, cm: "100 x 70 cm", price: 860 }
    ],
    note: "Archival pigment print on cotton rag, signed and numbered on the back. Sample prices in euros, framing not included."
  },

  kinds: ["Architecture", "Interiors", "Editorial", "A print"]
};
