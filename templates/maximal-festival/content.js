/*
  content.js: every word, link, photo and video on the site lives here. Edit this file only.
  All of it is SAMPLE content for the template: Hothouse, the acts, stages, prices and the venue are
  invented. Photos and video loops are Pixabay demo media (see IMAGES.md). Replace them before you publish.
*/
window.CONTENT = {
  site: {
    name: "Hothouse",
    edition: "27",
    dates: "21 to 23 May 2027",
    datesShort: "21.05 to 23.05",
    month: "May 2027",
    place: "Pier 9, Havenstad",
    email: "crew@hothouse.example",
    sampleNote: "Sample content: Hothouse is an invented festival for this template.",
  },

  ticker: ["Hothouse 27", "21 to 23 May", "Pier 9, Havenstad", "4 stages", "3 nights", "Tickets on sale now"],

  nav: [
    { label: "Lineup", href: "lineup.html" },
    { label: "Stages", href: "index.html#stages" },
    { label: "Tickets", href: "index.html#tickets" },
    { label: "Info", href: "index.html#info" },
  ],
  cta: { label: "Get tickets", href: "index.html#tickets" },

  hero: {
    words: ["Hot", "house"],
    over: "three loud nights at the docks",
    intro: "Sixty acts across four stages in a disused container yard. Bass on the water, brass in the warehouse, a choir on the crane at dawn.",
    primary: { label: "Get tickets", href: "#tickets" },
    secondary: { label: "See the lineup", href: "lineup.html" },
    stickers: ["3 nights", "4 stages", "60 acts"],
    video: { src: "assets/stage-11720.mp4", poster: "assets/stage-11720-poster.webp", label: "Stage lights over a crowd, in silhouette" },
  },

  marquee: ["Velvet Static", "Nora Kade", "Brass Riot", "The Low Tides", "Kiko Mara", "Sundial Choir", "Dockyard Sound System", "Pale Neon"],

  days: [
    {
      id: "fri", label: "Friday", date: "21 May",
      top: ["Velvet Static", "Nora Kade"],
      mid: ["Brass Riot", "Halflight", "Okapi Sun", "Lantern Club"],
      low: ["Mira Vos", "Tin Orchard", "Lagoon", "Juno Bell", "Rust & Ribbon", "Sixty Hz", "Odd Weather", "Seagrass"],
    },
    {
      id: "sat", label: "Saturday", date: "22 May",
      top: ["The Low Tides", "Kiko Mara"],
      mid: ["Sundial Choir", "Neon Harbour", "Fen Collective", "Bad Lantern"],
      low: ["Pip Ostra", "Glasshouse", "Morrow", "Teo Lund", "Cinder Club", "Ana Pell", "Wavelet", "Night Ferry"],
    },
    {
      id: "sun", label: "Sunday", date: "23 May",
      top: ["Dockyard Sound System", "Pale Neon"],
      mid: ["Ola Brandt", "Copper Moth", "Saltwater Strings", "Quay Kids"],
      low: ["Lumen", "Dusk Bureau", "Hollin Yard", "Reed & Rope", "Sleep Shift", "Marlowe Bay", "Static Bloom", "Last Tram"],
    },
  ],
  lineupNote: "More acts to come. All names are sample acts.",

  stages: [
    { name: "The Crane", kind: "Main stage", text: "Open air under the old gantry crane, with the harbour behind the band.", colour: "pink", image: { src: "assets/crowd-stage.webp", w: 1200, h: 800, alt: "A crowd with hands raised in front of a bright stage, in silhouette" } },
    { name: "Warehouse 4", kind: "Brass and big bands", text: "A brick shed with a sprung floor and a bar the length of the room.", colour: "acid" },
    { name: "Hull", kind: "Bass and club", text: "Inside a moored cargo ship. Doors close at 4.", colour: "blue", image: { src: "assets/decks.webp", w: 800, h: 800, alt: "A hand on the dials of a DJ mixer, in black and white" } },
    { name: "The Pier", kind: "Sunrise sets", text: "Small, acoustic and on the water. Bring a jumper for 5am.", colour: "orange" },
  ],

  scenes: {
    title: "Last year, roughly",
    caption: "Demo photos and video from Pixabay. Your own footage goes here.",
    items: [
      { type: "img", src: "assets/crowd-hands.webp", w: 900, h: 1125, alt: "Hands in the air in front of a smoky stage, in silhouette", cap: "Friday, The Crane, 23:40" },
      { type: "video", src: "assets/stage-330631.mp4", poster: "assets/stage-330631-poster.webp", w: 960, h: 540, alt: "Search lights sweeping through stage smoke", cap: "Hull, light check" },
      { type: "img", src: "assets/confetti.webp", w: 1200, h: 800, alt: "Bright confetti against a blue sky", cap: "Sunday, the last song" },
    ],
  },

  tickets: [
    { name: "Day ticket", price: "69", note: "One day, any stage", items: ["Entry from 14:00", "All four stages", "Free ferry from the city"], colour: "acid", cta: "Choose a day" },
    { name: "Weekend", price: "159", note: "All three nights", items: ["Entry all weekend", "Early entry Friday", "Free ferry, all weekend", "Re-entry any time"], colour: "pink", flag: "Best value", cta: "Get the weekend" },
    { name: "Weekend + camp", price: "219", note: "Tent pitch on the quay", items: ["Everything in Weekend", "Camping on the quay", "Showers and lockers", "Breakfast at The Pier"], colour: "blue", cta: "Get weekend + camp" },
  ],
  ticketsNote: "Sample prices in euros, including fees. Under-16s free with an adult.",

  info: [
    { q: "How do I get there?", a: "Free ferries run from the central station every 15 minutes, until 5am. There is no car park." },
    { q: "Is it accessible?", a: "Every stage has a raised viewing deck, the site is flat and paved, and carers come in free." },
    { q: "Can I bring food?", a: "Yes, for your own use. Glass and large speakers stay outside." },
    { q: "What if it rains?", a: "Two stages are indoors and the show goes on. Bring a coat; umbrellas block views." },
  ],

  signup: {
    title: "Get the drop",
    text: "Set times, last-minute acts and the secret Sunday show, by email. Nothing else.",
    placeholder: "Your email",
    button: "Sign me up",
    success: "You are on the list (sample form, nothing is sent).",
    error: "That email does not look right. Try name@example.com.",
  },

  footer: {
    links: [["Lineup", "lineup.html"], ["Tickets", "index.html#tickets"], ["Info", "index.html#info"], ["Contact", "mailto:crew@hothouse.example"]],
    legal: "Hothouse 27. Sample festival for the Hothouse template by Cardzo. Photos and video: Pixabay demo media.",
  },

  lineupPage: {
    title: "Full lineup",
    intro: "Every act, every night. Filter by day. Sample acts.",
    empty: "No acts on this day yet.",
  },

  notFound: {
    title: "Wrong stage.",
    text: "This page is not on the map. The lineup and tickets are this way.",
    links: [["Back to the start", "index.html"], ["Full lineup", "lineup.html"]],
  },
};
