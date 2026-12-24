/*
  content.js: the album, the tour and the merch. Edit here; index.html and tour.html read it.
  Kiki Comet, her songs, guests, venues and prices are sample content: invented, not real.
*/
export const ALBUM = {
  title: "Hi-Fi Heart",
  out: "14 February 2027",
  tracks: [
    ["Satellite Love", "3:12"], ["Dial-Up Heartbeat", "2:58"], ["Long Distance (Call Me Back)", "3:31"],
    ["Pixel Kisses", "2:44"], ["Glow Stick", "3:05", "with Juno Park"], ["Away Message", "3:47"],
    ["Hi-Fi Heart", "4:02"], ["Burn Me a CD", "3:16"], ["Low Battery", "2:51"],
    ["Night Bus to You", "3:39", "with The Rinks"], ["Screensaver", "3:24"], ["See You on the Other Side", "4:30"],
  ],
};

export const TOUR = [
  { date: "2027-03-12", city: "Lisbon", venue: "Armazem 9", region: "Europe", status: "on" },
  { date: "2027-03-15", city: "Madrid", venue: "Sala Cometa", region: "Europe", status: "few" },
  { date: "2027-03-19", city: "Paris", venue: "Le Hangar Bleu", region: "Europe", status: "sold" },
  { date: "2027-03-23", city: "Berlin", venue: "Halle Nord", region: "Europe", status: "on" },
  { date: "2027-04-02", city: "Glasgow", venue: "The Tramshed", region: "UK", status: "on" },
  { date: "2027-04-05", city: "London", venue: "Riverside Ballroom", region: "UK", status: "sold" },
  { date: "2027-04-21", city: "Toronto", venue: "Harbour Hall", region: "North America", status: "few" },
  { date: "2027-04-25", city: "Chicago", venue: "The Lantern Room", region: "North America", status: "on" },
];
export const STATUS = { on: "On sale", few: "Few left", sold: "Sold out" };

export const MERCH = [
  { id: "tee", name: "Comet baby tee", note: "Sky blue, lime star, cropped cut", price: 32 },
  { id: "cd", name: "Hi-Fi Heart CD", note: "Jewel case, 16-page booklet", price: 14 },
  { id: "stickers", name: "Sticker sheet", note: "Nine stars and a little CD", price: 6 },
];
