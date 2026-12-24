/*
  content.js: Wren Lane School's words and dates in one place. Wren Lane is an invented sample village primary
  school; every name, time, menu and date here is sample content. Edit this file to make the site yours.
*/
export const SCHOOL = {
  name: "Wren Lane School",
  short: "Wren Lane",
  ages: "4 to 11",
  address: ["Wren Lane", "Little Wrenham", "WL1 0XX"],
  phone: "01632 960218",
  email: "office@wrenlane.example",
  office: "The office is open 8:15 to 4:00, Monday to Friday.",
};

/* A day at Wren Lane: the stops the paper aeroplane passes. */
export const DAY = [
  { t: "8:45", title: "Doors open, coats on pegs", text: "Teachers are at the classroom doors. Bags in trays, reading books in the box, hello to the class." },
  { t: "9:00", title: "Phonics and reading", text: "Twenty minutes of sounds every morning, then reading in small groups. Reception start with five letters." },
  { t: "10:30", title: "Maths", text: "Counting bears, number lines and a lot of talking it through before anything goes in a book." },
  { t: "12:00", title: "Lunch", text: "Cooked in our kitchen each morning. Juniors sit with infants on Fridays." },
  { t: "13:15", title: "Outdoor learning", text: "The garden, the pond and the field, in waterproofs if it rains. Every class, twice a week." },
  { t: "14:40", title: "Story time", text: "The whole class on the carpet with a chapter book. Year 6 read to Reception on Thursdays." },
  { t: "15:15", title: "Home time", text: "Infants are handed over at the classroom door; juniors meet you at the gate." },
];

/* Seven classes, one per coat peg. coat is the drawn coat's colour token. */
export const CLASSES = [
  { id: "hedgehogs", year: "Reception", name: "Hedgehogs", teacher: "Miss Hale", coat: "var(--sun)", topic: "Me and my village", learn: ["Writing their name", "Counting to twenty", "Planting beans in the garden"] },
  { id: "robins", year: "Year 1", name: "Robins", teacher: "Mr Okafor", coat: "var(--blue)", topic: "Toys, then and now", learn: ["Sentences with full stops", "Adding and taking away", "Old toys from grandparents"] },
  { id: "foxes", year: "Year 2", name: "Foxes", teacher: "Mrs Lund", coat: "var(--tomato)", topic: "Great fire, small town", learn: ["Writing a diary entry", "Times tables: 2, 5, 10", "Building a Tudor street"] },
  { id: "otters", year: "Year 3", name: "Otters", teacher: "Mr Beck", coat: "var(--grass)", topic: "Rivers and the Stone Age", learn: ["Paragraphs and speech marks", "Column addition", "Making a flint tool, carefully"] },
  { id: "badgers", year: "Year 4", name: "Badgers", teacher: "Ms Ferris", coat: "var(--plum)", topic: "Romans in our county", learn: ["Persuasive letters", "All the times tables", "A mosaic for the hall"] },
  { id: "owls", year: "Year 5", name: "Owls", teacher: "Mrs Dunn", coat: "var(--ink)", topic: "Space and the planets", learn: ["Writing a news report", "Fractions and decimals", "A model of the solar system"] },
  { id: "kestrels", year: "Year 6", name: "Kestrels", teacher: "Mr Ashby", coat: "var(--blue)", topic: "Our river, mapped", learn: ["Argument writing", "Ratio and algebra", "The leavers' play"] },
];

/* Lunch this week (sample). v: vegetarian. */
export const LUNCH = [
  { d: "Mon", main: "Cottage pie with peas", v: "Lentil cottage pie", pud: "Apple crumble and custard" },
  { d: "Tue", main: "Chicken and sweetcorn pasta", v: "Tomato and basil pasta", pud: "Yoghurt and fruit" },
  { d: "Wed", main: "Roast chicken, potatoes, carrots", v: "Cheese and onion pie", pud: "Sponge with jam" },
  { d: "Thu", main: "Beef meatballs with rice", v: "Chickpea curry with rice", pud: "Oat cookie" },
  { d: "Fri", main: "Fish fingers, chips and beans", v: "Vegetable fingers, chips and beans", pud: "Ice cream" },
];

/* Term dates 2026 to 2027 (sample). Holidays are ringed on the calendar strip. */
export const TERMS = [
  { name: "Autumn term", from: "2026-09-02", to: "2026-12-18", half: ["2026-10-26", "2026-10-30"] },
  { name: "Spring term", from: "2027-01-05", to: "2027-03-26", half: ["2027-02-15", "2027-02-19"] },
  { name: "Summer term", from: "2027-04-12", to: "2027-07-21", half: ["2027-05-31", "2027-06-04"] },
];
export const INSET = ["2026-09-01", "2027-01-04", "2027-04-09", "2027-07-22"];

/* Visits: open mornings run on these weekdays (4 = Thursday) at this time. */
export const VISIT_DAY = 4;
export const VISIT_TIME = "9:30";

/* Admissions page. */
export const STEPS = [
  { n: 1, title: "Come and look round", text: "Book an open morning. Bring your child if you like; the Hedgehogs love visitors." },
  { n: 2, title: "Apply through the council", text: "Reception places are applied for through the county council's admissions website by 15 January." },
  { n: 3, title: "Hear back in April", text: "Offers are sent on national offer day in April. Accept your place with the council, then ring us." },
  { n: 4, title: "Settling-in sessions", text: "Two short sessions in July: one with you, one without. A home visit if you would like one." },
  { n: 5, title: "First day in September", text: "Mornings only for the first week, full days from the second." },
];
export const BRING = ["A book bag (we sell them at the office, or bring your own)", "Wellies and a waterproof that stay at school", "A water bottle with their name on", "Spare pants and socks in a named bag", "PE kit in a drawstring bag"];
export const FAQ = [
  ["Is there breakfast club?", "Yes, from 7:45 in the hall, with toast, cereal and fruit. Book by the half term."],
  ["What about after school?", "Clubs until 4:15 most days, and childcare until 5:45 run by a local nursery in our hall."],
  ["Do you have a uniform?", "A green sweatshirt and grey or black below. Sweatshirts are on the second-hand rail in the office, free."],
  ["How big are the classes?", "One class per year group, up to thirty children, with a teaching assistant in every infant class."],
  ["My child has extra needs. Who do I talk to?", "Our special needs lead, Mrs Dunn. Ring the office and she will call you back the same week."],
  ["Can we walk to school?", "Please do. There is a walking bus from the village hall at 8:30 on Tuesdays and Fridays."],
];
