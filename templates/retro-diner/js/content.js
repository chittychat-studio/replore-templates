/*
  content.js: The Lucky Spoon's menu, pies and hours. Edit here; the pages read it.
  Headlines and paragraphs live in the HTML pages. Every name and price is sample content for a fictional diner.
  Original work for Cardzo. MIT licence.
*/

/* Opening hours, by weekday (0 = Sunday). close after midnight is written as 26 (2:00 the next morning). */
export const HOURS = [
  { day: "Sunday", open: 7, close: 22 },
  { day: "Monday", open: 6, close: 26 },
  { day: "Tuesday", open: 6, close: 26 },
  { day: "Wednesday", open: 6, close: 26 },
  { day: "Thursday", open: 6, close: 26 },
  { day: "Friday", open: 6, close: 26 },
  { day: "Saturday", open: 7, close: 26 }
];
export const KITCHEN_CLOSES_BEFORE = 0.5; /* hours before closing that the grill stops */
export const TAX_RATE = 0.08; /* sample sales tax */

/* The menu. veg: no meat or fish. tag: a small printed note. */
export const MENU = {
  breakfast: {
    label: "Breakfast",
    note: "All day, every day",
    items: [
      { id: "b1", name: "Short stack", desc: "Three buttermilk pancakes, whipped butter, warm syrup", price: 7.5, veg: true },
      { id: "b2", name: "Tall stack", desc: "Five pancakes, blueberries folded in, syrup on the side", price: 9.75, veg: true, tag: "House" },
      { id: "b3", name: "Two eggs any style", desc: "Hash browns, toast and a strip of bacon", price: 8.25 },
      { id: "b4", name: "Route 9 skillet", desc: "Potatoes, peppers, onions, cheddar, two eggs on top", price: 11.5, veg: true },
      { id: "b5", name: "French toast", desc: "Thick-cut, cinnamon, powdered sugar, berries", price: 8.75, veg: true },
      { id: "b6", name: "Biscuits and gravy", desc: "Two biscuits, sausage gravy, black pepper", price: 7.95 }
    ]
  },
  lunch: {
    label: "Lunch",
    note: "From 11:00 until the grill closes",
    items: [
      { id: "l1", name: "Counter burger", desc: "Smashed patty, American cheese, pickles, griddled bun", price: 10.5 },
      { id: "l2", name: "Patty melt", desc: "Rye, Swiss, slow onions, the grill's favourite", price: 11.25, tag: "Late" },
      { id: "l3", name: "Grilled cheese and tomato soup", desc: "Sourdough, three cheeses, a cup of soup", price: 9.5, veg: true },
      { id: "l4", name: "Club sandwich", desc: "Turkey, bacon, lettuce, tomato, three layers of toast", price: 11.75 },
      { id: "l5", name: "Meatloaf plate", desc: "Mashed potatoes, gravy, green beans", price: 13.5 },
      { id: "l6", name: "Basket of fries", desc: "Crinkle cut, salted at the window", price: 4.5, veg: true }
    ]
  },
  pie: {
    label: "Pie and shakes",
    note: "Pie by the slice until it runs out",
    items: [
      { id: "p1", name: "Cherry pie", desc: "Lattice top, sour cherries", price: 5.25, veg: true, tag: "Since day one" },
      { id: "p2", name: "Lemon meringue", desc: "Tall meringue, sharp curd", price: 5.25, veg: true },
      { id: "p3", name: "Chocolate cream", desc: "Cookie crust, whipped cream", price: 5.5, veg: true },
      { id: "p7", name: "Key lime", desc: "Graham crust, lime zest", price: 5.25, veg: true },
      { id: "p8", name: "Apple", desc: "Double crust, cinnamon", price: 5.0, veg: true },
      { id: "p9", name: "Blueberry", desc: "Wild berries, lattice top", price: 5.25, veg: true },
      { id: "p4", name: "Vanilla shake", desc: "Hand-spun, a cherry on top", price: 6.25, veg: true },
      { id: "p5", name: "Chocolate malt", desc: "Malted milk, chocolate, the steel cup on the side", price: 6.75, veg: true },
      { id: "p6", name: "Bottomless coffee", desc: "Diner blend, refilled until you say stop", price: 2.5, veg: true }
    ]
  }
};

/* The pie case (index.html). fill and top are the drawn colours of each slice. */
export const PIES = [
  { id: "p1", name: "Cherry", price: 5.25, fill: "#C2302A", top: "#E7B66A", lattice: true, note: "Lattice top, sour cherries" },
  { id: "p2", name: "Lemon meringue", price: 5.25, fill: "#F4C34F", top: "#FBF3E4", meringue: true, note: "Sharp curd, tall peaks" },
  { id: "p7", name: "Key lime", price: 5.25, fill: "#C9DB86", top: "#FBF3E4", cream: true, note: "Graham crust, lime zest" },
  { id: "p3", name: "Chocolate cream", price: 5.5, fill: "#5A3426", top: "#FBF3E4", cream: true, note: "Cookie crust, whipped cream" },
  { id: "p8", name: "Apple", price: 5.0, fill: "#D9A55B", top: "#E7B66A", lattice: false, note: "Double crust, cinnamon" },
  { id: "p9", name: "Blueberry", price: 5.25, fill: "#3E4A84", top: "#E7B66A", lattice: true, note: "Wild berries, lattice top" }
];
