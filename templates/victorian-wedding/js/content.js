/*
  content.js: Hollowmere Hall's venue data in one place. Edit the rooms, the order of the day, the tariff, the
  invitation wordings and the calendar here; the home page and the dates page read from this file.
  Hollowmere Hall is an invented sample venue. Every capacity, price, date and address is sample content.
*/

export const VENUE = {
  name: "Hollowmere Hall",
  place: "Hollowmere, near Ashcombe",
  address: ["Hollowmere Hall", "Mere Lane, Hollowmere", "near Ashcombe"],
  email: "weddings@hollowmerehall.example",
  phone: "01632 960 214",
};

/* The three rooms. `img` is in assets/; capacities are sample figures. */
export const ROOMS = [
  { id: "glasshouse", n: "I", name: "The Glasshouse", img: "assets/glasshouse-palms.webp", w: 853, h: 1280,
    alt: "Inside the glasshouse: palms and climbing plants under an iron and glass roof",
    note: "Cast-iron ribs, a lantern roof and the old palms. Ceremonies by daylight, dancing by lamplight.",
    caps: [["Ceremony", 140], ["Dinner, seated", 120], ["Evening, standing", 160]] },
  { id: "gallery", n: "II", name: "The Long Gallery", img: "assets/gallery-table.webp", w: 1280, h: 853,
    alt: "A long table laid with white flowers, glassware and candles",
    note: "Forty metres of oak floor and portraits. One long table, or rounds of ten.",
    caps: [["Dinner, seated", 110], ["Evening, standing", 150]] },
  { id: "garden", n: "III", name: "The Rose Garden", img: "assets/rose-bouquet.webp", w: 1280, h: 853,
    alt: "A bouquet of white and coral roses resting on an old wooden barrel",
    note: "A walled garden of old roses, at its best from June to August. Ceremonies under the arbour.",
    caps: [["Ceremony", 90], ["Drinks", 160]] },
];

/* The order of the day, as printed on the programme. */
export const DAY = [
  { t: "13:00", what: "The ceremony", where: "under the arbour in the rose garden" },
  { t: "13:40", what: "Confetti", where: "on the walk to the glasshouse" },
  { t: "14:00", what: "Drinks and photographs", where: "among the palms" },
  { t: "16:00", what: "The wedding breakfast", where: "in the long gallery" },
  { t: "18:30", what: "Speeches and the cake", where: "at the top table" },
  { t: "19:30", what: "Evening guests arrive", where: "by the lantern drive" },
  { t: "20:00", what: "The first dance", where: "under the glass" },
  { t: "23:30", what: "Lanterns on the terrace", where: "by the mere" },
  { t: "00:00", what: "Carriages", where: "at the front steps" },
];

/* Venue hire by season and day, in pounds (sample prices). */
export const SEASONS = [
  { id: "winter", name: "Winter", months: "November to March" },
  { id: "shoulder", name: "Spring and autumn", months: "April, May, September, October" },
  { id: "summer", name: "Summer", months: "June to August" },
];
export const DAYS = [
  { id: "midweek", name: "Monday to Thursday" },
  { id: "friday", name: "Friday and Sunday" },
  { id: "saturday", name: "Saturday" },
];
export const TARIFF = {
  winter: { midweek: 3200, friday: 4400, saturday: 5600 },
  shoulder: { midweek: 4100, friday: 5800, saturday: 7400 },
  summer: { midweek: 5200, friday: 7200, saturday: 8900 },
};
export const PER_GUEST = 68; // wedding breakfast and evening food, per guest (sample)

/* Invitation wordings. {a} and {b} are the two names, {date} the date, {room} the room. */
export const WORDINGS = [
  { id: "classic", name: "Classic", lines: ["Together with their families", "{a}", "and", "{b}", "request the pleasure of your company", "at their marriage", "on {date}", "in {room}", "Hollowmere Hall"] },
  { id: "plain", name: "Plain", lines: ["You are invited to the wedding of", "{a}", "and", "{b}", "{date}", "{room}, Hollowmere Hall"] },
  { id: "evening", name: "Evening", lines: ["{a}", "and", "{b}", "invite you to join them", "for dancing under the glass", "on the evening of {date}", "from half past seven"] },
];

/*
  Dates open for 2027 weddings. Status: "open", "held" (pencilled in by another couple) or "taken".
  Any date not listed is open. Fill this from your own diary.
*/
export const DIARY = {
  "2027-05-01": "taken", "2027-05-08": "held", "2027-05-15": "taken", "2027-05-22": "taken", "2027-05-29": "held",
  "2027-06-05": "taken", "2027-06-12": "taken", "2027-06-19": "held", "2027-06-26": "taken",
  "2027-07-03": "taken", "2027-07-10": "taken", "2027-07-17": "taken", "2027-07-24": "held", "2027-07-31": "taken",
  "2027-08-07": "taken", "2027-08-14": "held", "2027-08-21": "taken", "2027-08-28": "taken",
  "2027-09-04": "held", "2027-09-11": "taken", "2027-09-25": "held",
  "2027-06-11": "held", "2027-07-16": "taken", "2027-08-13": "taken",
};

export const VIEWINGS = [
  ["Tuesday and Thursday", "two until six"],
  ["First Saturday of the month", "ten until one"],
  ["Sunday open mornings", "by appointment"],
];
