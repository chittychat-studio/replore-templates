/*
  content.js: every word, link and image path the Oblique template shows. Edit here; the pages read
  window.SITE. Oblique, its clients and its projects are invented sample content.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Oblique",
  tagline: "A design and motion studio",
  nav: [
    { label: "Work", href: "index.html#work", page: "work" },
    { label: "Studio", href: "index.html#studio", page: "studio" },
    { label: "Process", href: "index.html#process", page: "process" },
    { label: "Contact", href: "index.html#brief", page: "contact" },
  ],
  cta: { label: "Send a brief", href: "index.html#brief" },

  hero: {
    kicker: "A design and motion studio",
    titleA: "We find the angle",
    titleB: "where it works.",
    body: "Oblique is a studio of nine making identities, title sequences, exhibitions and books for museums, publishers and theatres. We look at a brief from every side until one view makes it click.",
    plate: "Plate 01, plaster, no scale",
    turned: "Plate 01, seen from anywhere else",
  },

  statement: {
    label: "On displacement",
    a: "We make ordinary things",
    b: "feel strange, and strange things feel",
    after: "inevitable.",
    foot: "Plate 02, a step that leads to a box. Plate 03, a window that only lights the floor.",
  },

  // Projects: the colonnade on the home page and the case study page (work.html?p=<slug>) both read this list.
  projects: [
    {
      slug: "archive", plate: "03", year: 2025, title: "Archive of the Unseen", client: "A regional antiquities museum",
      tags: ["identity", "spatial"], discipline: "Identity and wayfinding", image: "assets/img/work-archive.webp",
      alt: "A sunlit stone arcade with a staircase throwing long shadows across the floor",
      lead: "A museum with eleven thousand objects in store and four hundred on show asked for an identity that admits what it cannot show.",
      brief: "The collection lives mostly in the basement. Visitors left thinking they had seen it all.",
      angle: "Every sign carries two numbers: what is in the room, and what is in store behind the wall. The wordmark has a missing letter that only appears on the store doors.",
      made: ["Wordmark and type system", "Wayfinding for 14 rooms", "Store-door series", "Ticket and map"],
      team: "Four people", weeks: 14,
    },
    {
      slug: "metronome", plate: "04", year: 2025, title: "The Metronome", client: "A documentary about clockmakers",
      tags: ["motion"], discipline: "Title sequence", image: "assets/img/work-metronome.webp",
      alt: "Marble stairs and a carved figure in hard light, printed in green and plaster tones",
      lead: "An opening title for a slow film about the last three clockmakers in one valley, cut to a real escapement ticking at one beat a second.",
      brief: "The director wanted the titles to feel like waiting.",
      angle: "Each name appears only on the tick, and the camera climbs a staircase that never reaches the next floor for the full ninety seconds.",
      made: ["90-second opening title", "End credits", "Poster and trailer cards"],
      team: "Three people", weeks: 8,
    },
    {
      slug: "atlas", plate: "05", year: 2024, title: "Silent Atlas", client: "A pavilion of old maps",
      tags: ["spatial"], discipline: "Exhibition graphics", image: "assets/img/work-atlas.webp",
      alt: "A tall pointed window in a stone wall, light falling on the sill",
      lead: "Exhibition graphics for forty maps that disagree with each other about where the coast is.",
      brief: "Show the maps without telling visitors which one is right.",
      angle: "Wall texts set in two columns that argue, and a coastline drawn on the floor that moves a little in every room.",
      made: ["Wall texts and labels", "Floor line in six rooms", "Catalogue cover"],
      team: "Five people", weeks: 16,
    },
    {
      slug: "paper-weather", plate: "06", year: 2024, title: "Paper Weather", client: "A small literary press",
      tags: ["editorial"], discipline: "Editorial and monograph", image: "assets/img/work-tractatus.webp",
      alt: "An open book on a dark table with its pages fanned upward",
      lead: "A monograph on weather diaries, typeset so the margins change with the season of each entry.",
      brief: "Three hundred years of handwritten weather in one book that still feels light.",
      angle: "The text block drifts across the page through the year: wide margins in winter, almost none in August.",
      made: ["Book design, 312 pages", "Slipcase", "Set of six postcards"],
      team: "Two people", weeks: 10,
    },
    {
      slug: "third-shore", plate: "07", year: 2023, title: "The Third Shore", client: "A theatre's autumn season",
      tags: ["identity", "motion"], discipline: "Campaign and motion", image: "assets/img/work-shore.webp",
      alt: "Three concrete steps floating out of a grey wall, a glass resting on one of them",
      lead: "A season of five plays about leaving, sold with one image: steps that come out of a wall and go nowhere.",
      brief: "Five very different plays, one campaign, a small print budget.",
      angle: "One photograph, five crops. Each play gets the step it stands on, and the posters line up into the full stair on the theatre wall.",
      made: ["Season identity", "Five posters", "Trailer loops for the foyer screens"],
      team: "Four people", weeks: 9,
    },
  ],
  filters: [
    { id: "all", label: "All" },
    { id: "identity", label: "Identity" },
    { id: "motion", label: "Motion" },
    { id: "spatial", label: "Spatial" },
    { id: "editorial", label: "Editorial" },
  ],

  disciplines: [
    { n: "01", name: "Identity", body: "Wordmarks, type systems, museum wayfinding and the rules that keep them working after we leave.", out: "Guidelines, 10 to 14 weeks" },
    { n: "02", name: "Title sequences", body: "Opening titles, credits and motion languages for documentaries, films and stage productions.", out: "Masters and stills, 6 to 8 weeks" },
    { n: "03", name: "Exhibition", body: "Wall texts, labels, floor graphics and the order a visitor meets things in.", out: "Print-ready package, 12 to 16 weeks" },
    { n: "04", name: "Editorial", body: "Catalogues, monographs and artists' books, from the grid to the paper sample.", out: "Press-ready files, 8 to 10 weeks" },
  ],

  flights: [
    { n: "Flight I", name: "Walk round it", weeks: "Weeks 1 to 3", body: "We read the brief, the building and the archive, and talk to the people who will live with the work." },
    { n: "Flight II", name: "Find the angle", weeks: "Weeks 4 to 6", body: "Three directions, each one a single idea shown at full size. We keep the one that makes the rest obvious." },
    { n: "Flight III", name: "Build it", weeks: "Weeks 7 to 11", body: "Type, image and motion made for real, tested in the room or on the screen it is meant for." },
    { n: "Flight IV", name: "Hand it over", weeks: "Weeks 12 to 14", body: "Files, rules and a short film on how it works, so the next person can keep climbing." },
  ],

  studio: {
    image: "assets/img/studio-room.webp",
    alt: "A bright round white room with deep arched windows and a cobbled floor",
    caption: "Plate 08, the studio at 09:30",
    facts: [
      { label: "Address", value: "14 Kiln Yard", more: "Harbour Quarter (sample address)" },
      { label: "The studio", value: "Nine people", more: "Four designers, three in motion, one type designer, one producer" },
    ],
    hours: [
      { day: 2, label: "Tuesday" }, { day: 3, label: "Wednesday" }, { day: 4, label: "Thursday" }, { day: 5, label: "Friday" },
    ],
    hoursText: "10:00 to 17:00, by appointment",
  },

  brief: {
    types: ["Identity", "Title sequence", "Exhibition", "Book", "Something else"],
    budgets: ["Under 20k", "20k to 60k", "60k to 120k", "Over 120k"],
    timelines: ["As soon as possible", "In the next three months", "Later this year", "Not sure yet"],
  },

  footer: {
    line: "A design and motion studio. Sample site built with the Oblique template.",
    columns: [
      { title: "Studio", links: [{ label: "Work", href: "index.html#work" }, { label: "Process", href: "index.html#process" }, { label: "Visit", href: "index.html#studio" }] },
      { title: "Contact", links: [{ label: "Send a brief", href: "index.html#brief" }, { label: "hello@oblique.example", href: "mailto:hello@oblique.example" }] },
    ],
    small: "Oblique is a sample studio. Its clients, projects and address are invented for this template.",
  },
};
