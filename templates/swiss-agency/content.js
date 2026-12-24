/*
  content.js: every repeated piece of copy on the Kontur site lives here. Edit it to make the template yours;
  index.html and work.html read it as window.CONTENT. Posters and covers are drawn by js/art.js from the
  "art" key of each item.
  Kontur, its clients, people, dates and projects are invented sample content.
*/
window.CONTENT = {
  site: {
    name: "kontur",
    email: "studio@kontur.example",
    phone: "+41 61 000 00 00",
    address: ["Rheingasse 00", "4058 Basel"],
    footnote: "Kontur is an invented studio. Every client, name, date and project on this site is sample content for the Raster template by Cardzo."
  },

  /* The hero poster cycle (four posters for one client season, each drawn in code). */
  posters: [
    { art: "season", title: "Rheinorchester, season 26/27", meta: "Poster, 2026" },
    { art: "ferry", title: "Rhine ferry 4, timetable 2027", meta: "Poster and timetable, 2026" },
    { art: "line", title: "Kunsthalle Nord, Linie", meta: "Exhibition identity, 2025" },
    { art: "fair", title: "Book days Olten 27", meta: "Poster, 2026" }
  ],

  /* Selected work: size is the tile's place on the 12-column grid (see .work__item--* in site.css). */
  work: [
    { slug: "rheinorchester", client: "Rheinorchester Basel", what: "Season identity", year: "2026", art: "programme", size: "a" },
    { slug: "u4", client: "City transit, line U4", what: "Signage", year: "2025", photo: "assets/img/yellow-wall.webp", alt: "Yellow tiled platform wall with a green rail, an orange seat and a green bin.", size: "b" },
    { slug: "kunsthalle-nord", client: "Kunsthalle Nord", what: "Exhibition identity", year: "2025", art: "mark", size: "c" },
    { slug: "edition-fluss", client: "Edition Fluss", what: "Book series, 12 titles", year: "2024", art: "books", size: "d" },
    { slug: "kanal", client: "Kanal Grotesk", what: "Typeface specimen", year: "2024", art: "specimen", size: "e" },
    { slug: "ferry", client: "Rhine ferries", what: "Timetables and posters", year: "2026", art: "pier", size: "f" }
  ],

  /* Disciplines: a ruled table. */
  disciplines: [
    { name: "Identity", gets: "Mark, typeface choice, colour, grid, and a rules book your team can follow", weeks: "10 to 14" },
    { name: "Posters and print", gets: "A season or series system, the first set printed, templates for the rest", weeks: "4 to 8" },
    { name: "Books", gets: "Series design, cover system, page grid, typesetting and print supervision", weeks: "8 to 16" },
    { name: "Signage", gets: "Wayfinding plan, sign family, pictograms, drawings for the fabricator", weeks: "16 to 30" }
  ],

  /* Process charts: phases with a start week and a length in weeks, on a total of weeks. */
  plans: [
    { id: "identity", label: "Identity", weeks: 12, phases: [
      { name: "Listen", start: 0, len: 2, note: "Interviews, archive, the brief rewritten" },
      { name: "Sketch", start: 2, len: 3, note: "Three routes, all on real material" },
      { name: "Decide", start: 5, len: 1, note: "One route, one meeting, one decision", key: true },
      { name: "Build", start: 6, len: 4, note: "Type, colour, grid, the rules book" },
      { name: "Hand over", start: 10, len: 2, note: "Templates, training, files" } ] },
    { id: "signage", label: "Signage", weeks: 24, phases: [
      { name: "Listen", start: 0, len: 3, note: "Walk the site at three times of day" },
      { name: "Sketch", start: 3, len: 5, note: "Routes, sign family, mock-ups on site" },
      { name: "Decide", start: 8, len: 2, note: "Full-size tests, then sign-off", key: true },
      { name: "Build", start: 10, len: 10, note: "Drawings, fabrication, checks" },
      { name: "Hand over", start: 20, len: 4, note: "Install, snag list, maintenance guide" } ] },
    { id: "book", label: "Book", weeks: 16, phases: [
      { name: "Listen", start: 0, len: 2, note: "Read the manuscript, meet the author" },
      { name: "Sketch", start: 2, len: 3, note: "Page grid, covers, type tests" },
      { name: "Decide", start: 5, len: 1, note: "Cover and grid approved", key: true },
      { name: "Build", start: 6, len: 7, note: "Typesetting, image edit, proofs" },
      { name: "Hand over", start: 13, len: 3, note: "Press check, files to the printer" } ] }
  ],

  /* Studio: nine people. */
  people: [
    ["Lea Brunner", "Partner, identity"],
    ["Jonas Imhof", "Partner, signage"],
    ["Mira Okafor", "Designer, books"],
    ["Tomas Keller", "Designer, type"],
    ["Ana Ribeiro", "Designer, posters"],
    ["Felix Vogt", "Designer, signage"],
    ["Sanna Lund", "Developer, web"],
    ["Nils Graber", "Production, print"],
    ["Ida Meier", "Studio manager"]
  ],

  /* The case study page (work.html). */
  study: {
    client: "Rheinorchester Basel",
    title: "One season, fourteen concerts, one grid.",
    lead: "The orchestra wanted posters people would stop for on a tram platform, and a system its own team could set for every concert after the first four.",
    meta: [["Client", "Rheinorchester Basel"], ["Year", "2026"], ["Work", "Season identity, posters, programme books"], ["Team", "Lea Brunner, Ana Ribeiro, Nils Graber"]],
    sections: [
      { h: "The brief", p: "Fourteen concerts, three halls, one season. The old posters changed style with every concert, so nobody could tell they came from the same orchestra." },
      { h: "The idea", p: "Every poster sets the name of the piece over and over until it fills the sheet, stepping right like a score. The yellow field and the black circle stay; only the words change." },
      { h: "The system", p: "A six-column grid, one weight of one grotesk, two colours and paper. The orchestra's team sets new posters from a template in under an hour." }
    ],
    specs: [["Typeface", "Host Grotesk, 800 and 400"], ["Colours", "Signal yellow, black, paper"], ["Grid", "6 columns, 24 mm margins"], ["Formats", "A1, A3, F4 tram panel, web"]]
  }
};
