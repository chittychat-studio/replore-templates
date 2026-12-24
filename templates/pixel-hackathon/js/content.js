/*
  content.js: Shipyard 48's event data in one place. Edit the dates, the schedule, the tracks, the kit list and the
  questions here; the hero countdown, the 48-hour clock, the cartridges, the inventory, the form and the schedule
  page all read from this file. Shipyard 48 is an invented sample event; every name, prize and address is sample.
*/

/* The event. `start` is local time at the venue; the countdown and the 48-hour clock count from it. */
export const EVENT = {
  name: "Shipyard 48",
  start: "2027-03-12T18:00:00",
  hours: 48,
  venue: "Shed 4, North Quay, Harlow Bay",
  email: "crew@shipyard48.example",
};

/*
  The schedule. `h` is hours since doors open (0 is Friday 18:00, 48 is Sunday 18:00).
  `kind` drives the filters on the schedule page: meal, talk, deadline or hack.
*/
export const SCHEDULE = [
  { h: 0, title: "Doors open, dinner on the quay", kind: "meal", where: "Quayside", note: "Find your table, grab a badge and a bowl of chowder." },
  { h: 1, title: "Kick-off and the four tracks", kind: "talk", where: "Main stage", note: "Ten minutes per track. The challenge briefs are printed and pinned to the wall." },
  { h: 2, title: "Team forming", kind: "talk", where: "Hall A", note: "Come alone, leave with a team. Hosts pair people by what they want to build." },
  { h: 3, title: "Hacking starts", kind: "hack", where: "Hall A", note: "Desks, power and a strong network. The clock on the wall starts now." },
  { h: 6, title: "Midnight noodles", kind: "meal", where: "Galley", note: "Hot noodles and tea. Vegetarian and vegan pots too." },
  { h: 9, title: "Quiet hours in the loft", kind: "hack", where: "Quiet loft", note: "Lights low, sleeping mats out. Hall A stays open for night owls." },
  { h: 14, title: "Breakfast on the quay", kind: "meal", where: "Quayside", note: "Bacon rolls, porridge and fruit, served from the old harbour office." },
  { h: 16, title: "Mentor rounds", kind: "talk", where: "Mentor bench", note: "Mentors walk the tables. Book a longer slot on the board by the door." },
  { h: 19, title: "Lunch", kind: "meal", where: "Galley", note: "Soup, sandwiches and a cake from the bakery on Ropewalk." },
  { h: 21, title: "Workshop: shipping on a small server", kind: "talk", where: "Main stage", note: "Put your project online for the cost of a coffee a month." },
  { h: 25, title: "Dinner and a walk on the pier", kind: "meal", where: "Quayside", note: "Fish, chips or the bean stew. Get some air before night two." },
  { h: 30, title: "Halfway check-in", kind: "deadline", where: "Hall A", note: "One line per team on the board: what works, what does not yet." },
  { h: 38, title: "Last breakfast", kind: "meal", where: "Quayside", note: "Coffee urns on full. Twelve hours left." },
  { h: 42, title: "Code freeze", kind: "deadline", where: "Hall A", note: "Push what you have. Nothing new after the bell, only the demo." },
  { h: 43, title: "Demos, three minutes each", kind: "talk", where: "Main stage", note: "One laptop on the stage cable. Show it working; slides are optional." },
  { h: 46, title: "Judging", kind: "deadline", where: "Mentor bench", note: "Judges talk to every team at their table for five minutes." },
  { h: 47, title: "Awards", kind: "talk", where: "Main stage", note: "One winner per track, plus the town's pick." },
  { h: 48, title: "Lights out", kind: "hack", where: "Quayside", note: "Help us stack the chairs. See you next spring." },
];

/* The four challenge tracks, shown as cartridges. `sprite` picks a drawing in js/pixels.js. */
export const TRACKS = [
  { id: "ferry", n: "01", name: "Ferry", color: "#FF5A3C", sprite: "ferry",
    challenge: "Timetables that still work on the pier with no signal.",
    detail: "The island ferry changes times with the tide. Build something a visitor can check offline, in the rain, with one hand.",
    prize: "A sample prize: a year of hosting and a season ferry pass." },
  { id: "market", n: "02", name: "Market", color: "#FFC93C", sprite: "market",
    challenge: "Saturday market, online by Friday night.",
    detail: "Forty stallholders, no shared website. Help them say what they are bringing, and help shoppers find it.",
    prize: "A sample prize: a hamper from the market and a mentor for three months." },
  { id: "townhall", n: "03", name: "Town hall", color: "#46C25A", sprite: "townhall",
    challenge: "Make the council minutes searchable.",
    detail: "Ten years of minutes as scanned PDFs. Turn them into something a resident can search by street name.",
    prize: "A sample prize: a seat at the council's next digital meeting and new laptops for the team." },
  { id: "lighthouse", n: "04", name: "Lighthouse", color: "#8FD3FF", sprite: "lighthouse",
    challenge: "Storm and flood alerts people actually read.",
    detail: "The harbour master sends warnings by email. Find a way to reach the people on the sea wall in time.",
    prize: "A sample prize: a weekend at the old lighthouse keeper's cottage." },
];

/* What to bring: eight inventory slots. `sprite` picks a drawing in js/pixels.js. */
export const KIT = [
  { id: "laptop", name: "Laptop", sprite: "laptop", note: "Any laptop that runs a browser and an editor. We have six spares to lend." },
  { id: "charger", name: "Charger", sprite: "charger", note: "Every desk has four sockets. Label your plug: there will be thirty the same." },
  { id: "bag", name: "Sleeping bag", sprite: "sleepingbag", note: "The quiet loft has mats and blankets, but a bag is warmer by the water." },
  { id: "bottle", name: "Water bottle", sprite: "bottle", note: "Refill taps in the galley. No plastic cups on the quay." },
  { id: "headphones", name: "Headphones", sprite: "headphones", note: "Hall A gets loud around midnight." },
  { id: "jumper", name: "Warm jumper", sprite: "jumper", note: "It is a warehouse by the sea in March. Bring a layer." },
  { id: "toothbrush", name: "Toothbrush", sprite: "toothbrush", note: "There are showers in the harbour office from 07:00." },
  { id: "id", name: "Photo ID", sprite: "idcard", note: "Needed once, at the door, to collect your badge." },
];

export const FAQ = [
  { q: "Who can come?", a: "Anyone over 18 who wants to build something for a small town: students, people in their first job, career changers. You do not need to have been to a hackathon before." },
  { q: "Does it cost anything?", a: "No. Entry is free and every meal from Friday dinner to Sunday breakfast is included." },
  { q: "What if I do not have a team?", a: "Come alone. Team forming is the third hour of the event, and the hosts make sure nobody is left out." },
  { q: "Who owns what we build?", a: "Your team does. We only ask that the winning projects stay open source for a year so the town can use them." },
  { q: "Can I sleep at the venue?", a: "Yes. The quiet loft has mats and blankets, and Hall A stays open all night. You can also go home and come back." },
  { q: "Is the venue accessible?", a: "Shed 4 has step-free access from the quay, a lift to the loft and an accessible toilet on each floor. Tell us what else you need on the form." },
];
