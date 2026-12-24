/*
  content.js: the shop's series, this week's rack, events and staff picks live here. Edit this file
  to make the site yours. All of it is SAMPLE content for the template: Panel & Pulp, every series,
  creator, price and event is invented, and the covers are drawn by the template from these fields
  (title, colours and a motif), so no real characters or publishers appear anywhere.
*/
window.CONTENT = {
  site: {
    name: "Panel & Pulp",
    address: "12 Moss Lane, behind the market",
    email: "pull@panelandpulp.example",
    sample: "Panel & Pulp is an invented shop. Every series, creator, price and event here is sample content for the Inkwell template by Cardzo. Covers are drawn in code; photos are Pixabay demo images printed as dots.",
  },
  currency: "GBP",

  // Every series the shop carries. `bg`, `fg`: cover colours (red, mustard, teal, pink, ink, paper).
  // `motif`: moth, rocket, wave, robot, planet, cat, bolt, eye. `monthly`: issues a month.
  series: [
    { id: "moth", title: "Moth Signal", issue: 14, price: 4.5, bg: "ink", fg: "mustard", motif: "moth", genre: "Hero", monthly: 1, creators: "Ivo Rask and Dee Penn", blurb: "A night-shift nurse who can talk to every light in the city." },
    { id: "rocket", title: "Tin Rocket", issue: 3, price: 4, bg: "teal", fg: "red", motif: "rocket", genre: "Sci-fi", monthly: 1, creators: "Saba Ortiz", blurb: "Two kids, one scrapyard rocket, a very long weekend." },
    { id: "tide", title: "High Tide Club", issue: 27, price: 3.5, bg: "mustard", fg: "teal", motif: "wave", genre: "Kids", monthly: 2, creators: "Lou Marsh", blurb: "Seaside detectives who only work when the tide is in." },
    { id: "bolt", title: "Bolt & Bramble", issue: 1, price: 4.5, bg: "red", fg: "mustard", motif: "bolt", genre: "Hero", monthly: 1, creators: "Kit Abara and June Holt", blurb: "A retired hero and her very unretired garden. New this week." },
    { id: "orbit", title: "Small Orbit", issue: 9, price: 4, bg: "pink", fg: "ink", motif: "planet", genre: "Sci-fi", monthly: 1, creators: "Mira Venn", blurb: "Life on a moon with one cafe and forty residents." },
    { id: "cat", title: "The Cat Who Owed Money", issue: 6, price: 3.5, bg: "paper", fg: "red", motif: "cat", genre: "Indie", monthly: 1, creators: "Otto Brand", blurb: "Noir, with whiskers. Every issue ends in a different alley." },
    { id: "unit", title: "Unit Nine", issue: 41, price: 4, bg: "teal", fg: "mustard", motif: "robot", genre: "Sci-fi", monthly: 1, creators: "Ade Kole and Rin Sato", blurb: "A maintenance robot keeps a dying space station polite." },
    { id: "eye", title: "Night Clerk", issue: 12, price: 4.5, bg: "ink", fg: "pink", motif: "eye", genre: "Horror", monthly: 1, creators: "Fen Lowe", blurb: "A hotel where the night clerk sees every guest twice." },
  ],

  // This Wednesday's rack: ids from `series` (first six).
  rack: ["bolt", "moth", "tide", "orbit", "eye", "cat"],

  // Events print as one comic strip, a panel each. `colour`: panel fill. `motif`: pencil, pen or box.
  events: [
    { day: "Thursday", date: "30 October", time: "18:30", title: "Sketch night", text: "Bring a pencil. We bring the tea, the paper and a model in a cape.", cost: "Free, twenty seats", colour: "mustard", motif: "pencil", sfx: "Scritch!" },
    { day: "Saturday", date: "8 November", time: "12:00", title: "Signing: Bolt & Bramble", text: "Kit Abara and June Holt sign issue 1. One sketch each while the pens last.", cost: "Free with issue 1", colour: "pink", motif: "pen", sfx: "Swish!" },
    { day: "Wednesday", date: "12 November", time: "10:00", title: "Back-issue dig", text: "Forty longboxes out on the floor. Every issue one pound.", cost: "Free entry", colour: "teal", motif: "box", sfx: "Rummage!" },
  ],

  picks: [
    { id: "cat", who: "Dee, behind the till", text: "Read issue 6 standing up. The alley chase is four pages with no words and you will not miss them." },
    { id: "tide", who: "Ravi, kids' shelf", text: "My niece asked for the next one before she had finished this one. High praise from a nine-year-old." },
    { id: "eye", who: "Mo, the back room", text: "The scariest page this year is a hotel corridor with nothing in it. Trust me." },
  ],

  hours: [["Monday", "Closed"], ["Tuesday", "11:00 to 18:00"], ["Wednesday", "10:00 to 20:00, new comics day"], ["Thursday to Saturday", "11:00 to 18:00"], ["Sunday", "12:00 to 16:00"]],
};
