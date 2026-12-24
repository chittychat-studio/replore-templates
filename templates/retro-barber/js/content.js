/*
  content.js: The Brass Chair's services, barbers and hours in one place. Edit prices, times and names here;
  the price board, the booking counter, the open-now strip, the door sign and the services page all read
  from this file. Sample content for an invented shop; prices are examples in pounds.
*/
export const CURRENCY = "£";

/* Opening hours, by day of the week (0 = Sunday). Times are 24-hour "HH:MM"; null = closed. */
export const HOURS = [
  null,                      // Sunday
  null,                      // Monday
  ["09:00", "19:00"],        // Tuesday
  ["09:00", "19:00"],        // Wednesday
  ["09:00", "20:00"],        // Thursday
  ["09:00", "19:00"],        // Friday
  ["08:00", "16:00"],        // Saturday
];
export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* Services: `group` is the price board tab. `mins` is the time the chair is booked. */
export const SERVICES = [
  { id: "cut", group: "Cuts", name: "Scissor cut", mins: 40, price: 30, note: "Wash, cut, finish. Any length." },
  { id: "fade", group: "Cuts", name: "Skin fade", mins: 45, price: 32, note: "Clipper fade, scissor top." },
  { id: "clipper", group: "Cuts", name: "Clipper all over", mins: 20, price: 18, note: "One grade, tidy neckline." },
  { id: "cut-beard", group: "Cuts", name: "Cut and beard shape", mins: 60, price: 42, note: "The two together, one sitting." },
  { id: "shave", group: "Shaves", name: "Hot towel shave", mins: 45, price: 34, note: "Two towels, straight razor, cold finish." },
  { id: "beard", group: "Shaves", name: "Beard shape", mins: 25, price: 18, note: "Line up, trim, hot towel." },
  { id: "head", group: "Shaves", name: "Head shave", mins: 30, price: 24, note: "Razor finish, balm after." },
  { id: "kids", group: "Little ones", name: "Under twelve", mins: 25, price: 16, note: "A booster seat and no rush." },
  { id: "first", group: "Little ones", name: "First haircut", mins: 30, price: 16, note: "We keep a lock for you in an envelope." },
  { id: "teen", group: "Little ones", name: "Twelve to sixteen", mins: 35, price: 22, note: "School-day friendly times." },
];

/* The three chairs. `days` uses day numbers as above. `img` is the photo of their chair or kit. */
export const BARBERS = [
  { id: "ray", name: "Ray", chair: "Chair one", known: "Scissor cuts with weight left in, and the slow hot towel shave.", days: [2, 3, 4, 6], img: "assets/chair-teal.webp", alt: "An old teal leather barber chair in an empty room", tone: "teal" },
  { id: "noor", name: "Noor", chair: "Chair two", known: "Fades that grow out well and sharp beard lines.", days: [2, 4, 5, 6], img: "assets/kit-shears.webp", alt: "A row of barber's shears hanging in a holder", tone: "mustard" },
  { id: "jem", name: "Jem", chair: "Chair three", known: "First haircuts, nervous sitters and quick clipper cuts.", days: [3, 5, 6], img: "assets/kit-pouch.webp", alt: "A leather pouch of scissors and a comb on a dark counter", tone: "oxblood" },
];
