/*
  content.js: the data that more than one page uses. Edit here; the map, the "open now" line, the bowl builder and
  the menu page all read it. Everything is sample content (invented truck, streets and prices).
  Original work for Cardzo. MIT licence.
*/
window.NR = {
  // one pitch per weekday. x, y are positions on the drawn street map (800 x 560 box).
  // open / close are 24h "HH:MM"; null means closed that day.
  spots: [
    { day: "Sun", name: "Closed", street: "We are at the kitchen, pulling dough for the week", open: null, close: null, note: "Back on Canal Street tomorrow at 11:30.", x: 96, y: 470 },
    { day: "Mon", name: "Canal Street", street: "By the lock gates, opposite the boat yard", open: "11:30", close: "15:00", note: "The queue is usually short after 14:00.", x: 214, y: 352 },
    { day: "Tue", name: "Printworks Yard", street: "Inside the gates, next to the bike racks", open: "12:00", close: "15:00", note: "Covered seating when it rains.", x: 352, y: 168 },
    { day: "Wed", name: "Market Square", street: "North side, under the clock", open: "11:30", close: "14:30", note: "We share the square with the flower stalls.", x: 520, y: 256 },
    { day: "Thu", name: "Hospital Road", street: "Staff gate B, two doors from the bus stop", open: "11:00", close: "14:00", note: "Night shift: back from 21:00 to 23:30.", x: 660, y: 112 },
    { day: "Fri", name: "Riverside Steps", street: "The Friday night market, bottom of the steps", open: "17:00", close: "23:00", note: "Busiest night. Order ahead by text from 16:00.", x: 690, y: 412 },
    { day: "Sat", name: "Old Tram Depot", street: "Flea market, yard entrance on Rail Lane", open: "10:00", close: "16:00", note: "Kids' bowls half price before noon.", x: 448, y: 470 }
  ],
  // the bowl builder (prices in EUR)
  bowl: {
    widths: [
      { id: "thin", label: "Hair-thin", stroke: 2 },
      { id: "round", label: "Round", stroke: 4 },
      { id: "belt", label: "Wide belt", stroke: 9 }
    ],
    styles: [
      { id: "broth", label: "In broth", price: 11.5 },
      { id: "dry", label: "Dry, tossed", price: 10.5 }
    ],
    toppings: [
      { id: "lamb", label: "Cumin lamb", price: 3.5 },
      { id: "egg", label: "Soy egg", price: 1.5 },
      { id: "tofu", label: "Smoked tofu", price: 2.5 },
      { id: "greens", label: "Wok greens", price: 2 },
      { id: "peanut", label: "Crushed peanuts", price: 0.5 }
    ],
    heatNames: ["No heat", "Warm", "Medium", "Hot", "Riot", "Ask twice"]
  },
  // the full menu (menu page)
  menu: [
    { name: "Biang biang chilli oil", desc: "Wide belt noodles, sizzling chilli oil, garlic, black vinegar, spring onion.", price: 11.5, heat: 3, veg: true, allergens: "Wheat, soy, sesame" },
    { name: "Cumin lamb", desc: "Wok-tossed lamb with cumin, chilli flakes and red onion over round noodles.", price: 13.5, heat: 2, veg: false, allergens: "Wheat, soy", soldOut: true },
    { name: "Smacked cucumber", desc: "Cold cucumber, garlic, black vinegar, chilli crisp. A side for two.", price: 5, heat: 1, veg: true, allergens: "Soy, sesame" },
    { name: "Sesame cold noodles", desc: "Thin noodles, sesame paste, cucumber, peanuts. Summer only.", price: 10.5, heat: 1, veg: true, allergens: "Wheat, sesame, peanuts" },
    { name: "Mushroom broth", desc: "Clear shiitake broth, round noodles, wok greens, soy egg.", price: 12, heat: 0, veg: true, allergens: "Wheat, soy, egg" },
    { name: "Beef and star anise", desc: "Slow beef broth with star anise, brisket, coriander, pickled mustard greens.", price: 13.5, heat: 1, veg: false, allergens: "Wheat, soy, celery" },
    { name: "Plain for kids", desc: "Round noodles, a little butter and soy, a soy egg on the side.", price: 6, heat: 0, veg: true, allergens: "Wheat, soy, egg, milk" },
    { name: "Iced barley tea", desc: "Roasted barley, brewed every morning, no sugar.", price: 3, heat: 0, veg: true, allergens: "Barley" }
  ]
};
