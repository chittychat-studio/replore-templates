/*
  content.js: Starcharm's words and numbers in one place. Starcharm is an invented sample collectible series;
  every charm, edition, date and price here is sample content. Edit this file to make it yours.
*/
export const DROP = {
  name: "Starcharm",
  series: "Series One",
  edition: 250,          // each charm is made in 250 numbered copies
  price: 18,             // per charm, enamel pin and postage in the UK included
  setPrice: 180,         // all twelve
  currency: "£",
  email: "drop@starcharm.example",
};

/* The twelve charms. shape picks the drawing; tone picks the enamel colour on the pin. */
export const CHARMS = [
  { id: "star", name: "Star", no: "01", shape: "star", tone: "lime", line: "The first one. Four points, one for each season of the series." },
  { id: "heart", name: "Heart", no: "02", shape: "heart", tone: "orange", line: "Slightly lopsided on purpose, like the ones you drew in margins." },
  { id: "flame", name: "Flame", no: "03", shape: "flame", tone: "orange", line: "Three tongues, polished until they look wet." },
  { id: "moon", name: "Moon", no: "04", shape: "moon", tone: "lime", line: "A thin crescent with a star caught on the tip." },
  { id: "bolt", name: "Bolt", no: "05", shape: "bolt", tone: "lime", line: "Two zigs, one zag. The heaviest charm in the set." },
  { id: "butterfly", name: "Butterfly", no: "06", shape: "butterfly", tone: "orange", line: "Wings cut through, so the light shows between them." },
  { id: "cherry", name: "Cherry", no: "07", shape: "cherry", tone: "orange", line: "A pair on one stem. The pin version is enamel red-orange." },
  { id: "shell", name: "Shell", no: "08", shape: "shell", tone: "lime", line: "Seven ridges, a scallop from a beach that does not exist." },
  { id: "key", name: "Key", no: "09", shape: "key", tone: "lime", line: "Opens nothing. Looks like it opens everything." },
  { id: "ring", name: "Ring", no: "10", shape: "ring", tone: "orange", line: "A ring with a tiny star set in it, small enough for a charm." },
  { id: "wing", name: "Wing", no: "11", shape: "wing", tone: "lime", line: "One wing only. Pair it with a friend's." },
  { id: "drop", name: "Drop", no: "12", shape: "drop", tone: "orange", line: "A single drop of chrome, the last of the series." },
];

/* What you get. */
export const GET = [
  { k: "digital", title: "The digital charm", text: "A 3D chrome charm with its edition number, kept in your own wallet. You can show it, send it or keep it. We never hold it for you." },
  { k: "pin", title: "The enamel pin", text: "The same charm as a hard enamel pin, 32 mm, posted in a padded card. Pins ship after the draw, whether or not you ever open a wallet." },
  { k: "cert", title: "The certificate", text: "A printed card with your charm, its number out of 250 and a short code that proves which one is yours." },
];

/* How the drop works (sample dates). */
export const STEPS = [
  { date: "2027-02-03", title: "The list opens", text: "Join with an email. No wallet needed yet." },
  { date: "2027-02-17", title: "The draw", text: "Everyone on the list is drawn in a random order; you pick your charms when your turn comes." },
  { date: "2027-02-24", title: "Charms are made", text: "Your digital charm is made into the wallet you choose, or kept on a claim link until you have one." },
  { date: "2027-03-10", title: "Pins are posted", text: "Pins and certificates leave the studio in the order of the draw." },
];

/* Postage by region (sample). */
export const POSTAGE = [
  { region: "United Kingdom", one: 0, set: 0, days: "2 to 4 working days" },
  { region: "Europe", one: 4, set: 8, days: "5 to 9 working days" },
  { region: "North America", one: 6, set: 11, days: "7 to 12 working days" },
  { region: "Rest of the world", one: 7, set: 13, days: "8 to 15 working days" },
];

/* Questions. */
export const FAQ = [
  ["Do I need a crypto wallet?", "Not to join the list, and not to get the pin. When the charms are made you can claim yours into any wallet that holds collectibles, or leave it on a claim link for up to a year."],
  ["Are there network fees?", "We pay the fee to make each charm. If you later send your charm to someone, that transfer has its own small network fee, paid by whoever sends it."],
  ["Can I get a refund?", "Before the draw, yes, in full. After your charm is made, we will take the pin back unworn within 30 days and refund the price; the digital charm stays yours."],
  ["How is the draw fair?", "Everyone on the list is shuffled once, in public, with the shuffle's seed published the day before. Joining early does not move you up."],
  ["Will there be a Series Two?", "Maybe, and never with the same twelve shapes. Series One numbers stay at 250 for ever."],
];
