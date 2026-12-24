/*
  content.js: every word, price, tea, opening hour and image on the site lives here.
  Edit this file and reload; nothing else needs to change.

  A classic script (not a module), so the pages also render when opened straight from disk.

  Everything below is SAMPLE CONTENT. The Gilded Kettle, its address, teas, prices and guests are
  fictional. Replace them before you publish. Photos are Pixabay demo media (see IMAGES.md); the
  frames, teapot, fleurons and leaves are engravings drawn in SVG (js/ornaments.js).
*/
window.KETTLE = {
  site: {
    name: "The Gilded Kettle",
    monogram: "GK",
    description: "The Gilded Kettle is a tea room and loose-leaf tea merchant on Market Square, serving afternoon tea on three tiers.",
    sampleNotice: "Sample content. The Gilded Kettle, its teas, prices and guests are fictional.",
    email: "parlour@gildedkettle.example",
    phone: "01632 960 418",
    year: 2026,
    cta: { label: "Book a table", href: "index.html#visit" },
  },

  nav: [
    { label: "Afternoon Tea", href: "index.html#fare" },
    { label: "Teas", href: "teas.html" },
    { label: "The Room", href: "index.html#room" },
    { label: "Visit", href: "index.html#visit" },
  ],
  basketLabel: "Basket",

  hero: {
    kicker: "Tea room and loose-leaf merchant",
    title: "The Gilded Kettle",
    line: "Afternoon tea in the age of steam",
    intro: "Three tiers of sandwiches, warm scones and small cakes, with a pot of leaf tea brewed to the minute. Served daily from half past two on Market Square.",
    primary: { label: "Book a table", href: "#visit" },
    secondary: { label: "Our teas", href: "teas.html" },
    foot: ["Market Square", "Tuesday to Sunday", "Sittings from half past two"],
  },

  fare: {
    numeral: "I",
    title: "Bill of Fare",
    line: "Served daily from half past two until six",
    card: "Afternoon tea on three tiers",
    tiers: [
      { name: "The First Tier", note: "Sandwiches, cut this afternoon", items: ["Cucumber and mint on white", "Smoked trout with horseradish cream", "Egg and cress on brown"] },
      { name: "The Second Tier", note: "Scones, warm from the oven", items: ["Buttermilk scone with clotted cream", "Sultana scone steeped in Earl Grey", "Strawberry preserve made in the kitchen"] },
      { name: "The Third Tier", note: "Small cakes from the pastry bench", items: ["Victoria sponge with damson jam", "Lemon posset tart", "Dark chocolate and black tea ganache"] },
    ],
    services: [
      { name: "The Classic Tea", price: "32", note: "Per guest, with a pot of any house tea" },
      { name: "The Celebration Tea", price: "44", note: "Per guest, with a glass of sparkling wine" },
    ],
    note: "Sample prices in pounds. Tell us of any dietary needs when you book.",
    image: { src: "assets/scones.webp", alt: "Scones with clotted cream and strawberry jam on a lace doily", width: 1000, height: 1000, caption: "Plate the second: scones, cream and jam." },
  },

  teas: {
    numeral: "II",
    title: "The Tea Merchant",
    line: "Leaf weighed by hand and sealed in tins",
    link: { label: "See all our teas", href: "teas.html" },
    add: "Add to basket",
    added: "In your basket",
    labels: { origin: "Origin", steep: "Steep", water: "Water" },
    items: [
      { no: "No. 1", name: "Assam Breakfast", kind: "black", origin: "Assam, India", steep: "4 to 5 minutes", water: "100 degrees", price: "14.50", note: "Malty and bright. Takes milk well.", featured: true },
      { no: "No. 2", name: "Earl Grey", kind: "black", origin: "Ceylon, with bergamot", steep: "3 to 4 minutes", water: "95 degrees", price: "16.00", note: "Black tea scented with bergamot peel.", featured: true },
      { no: "No. 3", name: "Darjeeling First Flush", kind: "black", origin: "Darjeeling, India", steep: "3 minutes", water: "85 degrees", price: "19.50", note: "Light, floral, a little muscat.", featured: true },
      { no: "No. 4", name: "Smoked Lapsang", kind: "black", origin: "Fujian, China", steep: "4 minutes", water: "100 degrees", price: "15.50", note: "Pine-smoked leaf. Strong and warming.", featured: true },
      { no: "No. 5", name: "Gunpowder Green", kind: "green", origin: "Zhejiang, China", steep: "2 minutes", water: "80 degrees", price: "12.00", note: "Rolled pellets that open in the pot." },
      { no: "No. 6", name: "Jasmine Pearls", kind: "green", origin: "Fujian, China", steep: "2 to 3 minutes", water: "80 degrees", price: "21.00", note: "Hand-rolled, scented with night jasmine." },
      { no: "No. 7", name: "Garden Chamomile", kind: "herbal", origin: "Whole flowers", steep: "5 minutes", water: "100 degrees", price: "10.50", note: "For the last cup of the evening." },
      { no: "No. 8", name: "Peppermint Leaf", kind: "herbal", origin: "Whole leaf", steep: "5 minutes", water: "100 degrees", price: "9.50", note: "Clean and sharp after a heavy tier." },
    ],
    filters: [
      { key: "all", label: "All teas" },
      { key: "black", label: "Black" },
      { key: "green", label: "Green" },
      { key: "herbal", label: "Herbal" },
    ],
    note: "Sample prices in pounds, per 100 g tin.",
  },

  room: {
    numeral: "III",
    title: "The Parlour",
    line: "A room for long conversations",
    image: { src: "assets/teapot.webp", alt: "A blue and white porcelain teapot and cup on a dark wooden table", width: 900, height: 1200, caption: "The house pot, warmed before every brew." },
    paragraphs: [
      "The Gilded Kettle keeps the front room of an old corn merchant's on Market Square. The shelves that once held sacks of grain now hold a hundred tins of tea, and the long counter is where we weigh it.",
      "Afternoon tea is served at small tables by the bay window, on mismatched china collected from markets across the county. Every pot is warmed first and every tea is timed, so the second cup is as good as the first.",
    ],
    quote: "Time does not hurry here. It waits in the cup until you have finished your thought.",
  },

  visit: {
    numeral: "IV",
    title: "Visit and Reserve",
    line: "Directions to the parlour, and a table for you",
    hoursTitle: "Parlour hours",
    hours: [
      { day: "Tuesday to Friday", time: "11 until 5.30" },
      { day: "Saturday", time: "10.30 until 6" },
      { day: "Sunday", time: "12 until 5" },
      { day: "Monday", time: "Closed" },
    ],
    addressTitle: "Find us",
    address: ["The Old Corn Exchange", "14 Market Square", "Sample Town"],
    form: {
      title: "Book afternoon tea",
      note: "We keep two tables for guests without a booking.",
      date: "Date",
      time: "Sitting",
      times: ["2.30", "3.00", "3.30", "4.00", "4.30"],
      guests: "Guests",
      guestOptions: ["1 guest", "2 guests", "3 guests", "4 guests", "5 or 6 guests"],
      service: "Service",
      name: "Your name",
      email: "Email",
      button: "Request this table",
      sending: "Sending your request...",
      done: "Thank you. Your table is pencilled in; we will write to confirm within the day.",
      error: "Please add your name, a valid email and a date.",
      demo: "Demo form: nothing is sent.",
    },
  },

  epigraph: {
    text: "With rain against the window, steam from the spout and cream on a warm scone, the afternoon put itself right.",
    who: "A sample guest",
  },

  footer: {
    line: "Tea room and loose-leaf merchant, Market Square.",
    links: [
      { label: "Afternoon Tea", href: "index.html#fare" },
      { label: "Teas", href: "teas.html" },
      { label: "Visit", href: "index.html#visit" },
      { label: "parlour@gildedkettle.example", href: "mailto:parlour@gildedkettle.example" },
    ],
  },

  teasPage: {
    title: "The Tea Merchant",
    line: "Eight leaves, weighed to order",
    intro: "Every tea we pour in the parlour is here to take home, sealed in a tin with its steeping time on the label.",
    image: { src: "assets/loose-leaf.webp", alt: "Loose leaf tea and a metal tea infuser on dark wood", width: 1200, height: 800 },
    basketTitle: "Your basket",
    basketEmpty: "Your basket is empty. Add a tin to begin.",
    total: "Total",
    checkout: "Proceed to pay (demo)",
    demo: "Demo shop: connect your payments to take orders.",
    empty: "No teas of that kind today.",
  },

  notFound: {
    title: "This page has gone astray",
    line: "Like a teaspoon in the sugar bowl",
    text: "The page you asked for is not on the shelf. Perhaps it was moved, or never brewed.",
    home: "Return to the parlour",
    teas: "Browse the teas",
  },
};
