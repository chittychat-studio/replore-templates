/*
  content.js: every word, price, bean, opening hour and image on the site lives here.
  Edit this file and reload; nothing else needs to change.

  A classic script (not a module), so the pages also render when opened straight from disk.

  Everything below is SAMPLE CONTENT. Marigold Coffee Co., its address, beans and prices are
  fictional. Replace them before you publish. Photos and the video loop are Pixabay demo media
  (see IMAGES.md); swap them for your own.
*/
window.MARIGOLD = {
  site: {
    name: "Marigold",
    full: "Marigold Coffee Co.",
    description: "Marigold Coffee Co. is a neighbourhood coffee shop and small-batch roaster: slow mornings, honest cups and fresh beans to take home.",
    sampleNotice: "Sample content. Marigold Coffee Co., its address, beans and prices are fictional.",
    email: "hello@marigold.example",
    phone: "(555) 014 1972",
    year: 2026,
    cta: { label: "Order ahead", href: "menu.html" },
  },

  nav: [
    { label: "Menu", href: "menu.html" },
    { label: "Beans", href: "index.html#beans" },
    { label: "Visit", href: "index.html#visit" },
    { label: "Our story", href: "index.html#story" },
  ],

  hero: {
    badge: ["Roasted", "every", "Tuesday"],
    title: ["Good mornings,", "slow roasted."],
    intro: "A corner coffee shop with a little roaster in the back. Pull up a stool, take your time, and take a bag of this week's beans home with you.",
    primary: { label: "See the menu", href: "menu.html" },
    secondary: { label: "Order beans", href: "#beans" },
    video: { src: "assets/pour.mp4", poster: "assets/pour-poster.webp", alt: "Coffee poured into an orange cup, steam rising" },
    hours: "Open today 7:00 to 17:00",
  },

  strip: ["Small-batch roasting", "Oat, whole and soy milk", "Refills for a dollar", "Beans ground to order", "Dogs welcome on the patio"],

  board: {
    number: "No. 01",
    title: "Today on the board",
    note: "Sample prices",
    groups: [
      {
        name: "Hot",
        items: [
          { name: "Espresso", price: "3.00" },
          { name: "Flat white", price: "4.20" },
          { name: "Drip of the day", price: "3.20" },
          { name: "Orange cardamom latte", price: "5.10", house: true },
        ],
      },
      {
        name: "Cold",
        items: [
          { name: "Cold brew", price: "4.40" },
          { name: "Espresso tonic", price: "4.80", house: true },
          { name: "Iced oat cortado", price: "4.60" },
          { name: "Marigold lemonade", price: "3.80" },
        ],
      },
    ],
    link: { label: "The full menu", href: "menu.html" },
  },

  beans: {
    number: "No. 02",
    title: "This week's beans",
    intro: "Roasted on Tuesday in twelve-kilo batches. Every bag is dated, and we grind it to order for your brewer.",
    items: [
      { name: "Sunday Best", origin: "Huila, Colombia", roast: 3, notes: "Brown sugar, red apple, cocoa", price: "16", weight: "340 g", color: "orange" },
      { name: "Slow Dance", origin: "Sidama, Ethiopia", roast: 1, notes: "Peach, jasmine, black tea", price: "19", weight: "340 g", color: "marigold" },
      { name: "Night Owl", origin: "Minas Gerais, Brazil", roast: 5, notes: "Dark chocolate, walnut, molasses", price: "15", weight: "340 g", color: "brown" },
    ],
    roastLabel: "Roast",
    roastScale: ["Light", "Dark"],
    cta: "Add to bag",
    added: "In your bag",
  },

  story: {
    number: "No. 03",
    title: "A roaster in the back room",
    image: { src: "assets/roaster.webp", alt: "Coffee beans turning in the cooling tray of a drum roaster", width: 1200, height: 900 },
    paragraphs: [
      "Marigold started as a market stall with a camping stove and one grinder. These days the roaster lives behind the counter, and on Tuesdays the whole street smells of it.",
      "We buy green coffee from a handful of importers who can tell us which farm it came from, and we roast it lighter than you might expect, so you can taste where it grew.",
      "The shop is small on purpose: twelve stools, a long window bench, and records on the turntable.",
    ],
    quote: "Coffee should taste like the place it came from, not like the fire.",
    quoteBy: "The roaster",
  },

  visit: {
    number: "No. 04",
    title: "Come say hello",
    address: ["418 Juniper Street", "Old Mill District"],
    hours: [
      { day: "Monday to Friday", time: "7:00 to 17:00" },
      { day: "Saturday", time: "8:00 to 17:00" },
      { day: "Sunday", time: "8:00 to 14:00" },
    ],
    notes: "Bike rack out front. Step-free entrance on the side street.",
    mapLabel: "Drawn map of the streets around the shop",
    streets: { main: "Juniper St", cross: "Mill Rd", park: "Willow Park" },
  },

  newsletter: {
    title: "Fresh roast news, once a month",
    text: "New beans, guest roasts and the odd record night. Nothing else.",
    label: "Email address",
    placeholder: "you@example.com",
    button: "Sign me up",
    success: "Thanks. The next letter goes out on the first Tuesday.",
    error: "That email looks incomplete. Check it and try again.",
  },

  footer: {
    columns: [
      { title: "Shop", links: [{ label: "Menu", href: "menu.html" }, { label: "Beans", href: "index.html#beans" }, { label: "Gift cards", href: "https://example.com/gift-cards" }] },
      { title: "Visit", links: [{ label: "418 Juniper Street", href: "index.html#visit" }, { label: "hello@marigold.example", href: "mailto:hello@marigold.example" }, { label: "(555) 014 1972", href: "tel:5550141972" }] },
    ],
    line: "Roasted with care in the Old Mill District.",
  },

  menu: {
    title: "The whole menu",
    intro: "Everything we pour, bake and bag. Order at the counter, or order ahead and we'll have it waiting.",
    image: { src: "assets/filter-cup.webp", alt: "Filter coffee brewing straight into a red cup", width: 1000, height: 1000 },
    note: "Sample prices in US dollars. Oat, soy or whole milk at no extra cost.",
    tabs: [
      {
        key: "coffee", label: "Coffee",
        items: [
          { name: "Espresso", desc: "Our house blend, pulled short.", price: "3.00" },
          { name: "Macchiato", desc: "Espresso with a spoon of foam.", price: "3.40" },
          { name: "Cortado", desc: "Equal parts espresso and warm milk.", price: "3.90" },
          { name: "Flat white", desc: "A double shot, silky milk.", price: "4.20" },
          { name: "Latte", desc: "Mild and milky, 12 oz.", price: "4.50" },
          { name: "Drip of the day", desc: "Batch brew from this week's single origin. Refills one dollar.", price: "3.20" },
          { name: "Pour over", desc: "Any bean on the shelf, brewed by hand.", price: "5.00" },
        ],
      },
      {
        key: "house", label: "House drinks",
        items: [
          { name: "Orange cardamom latte", desc: "House syrup from orange peel and green cardamom.", price: "5.10" },
          { name: "Espresso tonic", desc: "Tonic water, ice, a shot poured over the top.", price: "4.80" },
          { name: "Honey oat cortado", desc: "Oat milk and a little wildflower honey.", price: "4.40" },
          { name: "Marigold lemonade", desc: "Lemon, ginger and a sprig of thyme.", price: "3.80" },
        ],
      },
      {
        key: "bakery", label: "Bakery",
        items: [
          { name: "Brown butter cookie", desc: "Sea salt on top.", price: "2.80" },
          { name: "Cardamom bun", desc: "Baked here every morning until they're gone.", price: "3.60" },
          { name: "Olive oil cake", desc: "A slice, with orange zest.", price: "4.20" },
          { name: "Toast and jam", desc: "Sourdough, salted butter, apricot jam.", price: "4.00" },
        ],
      },
      { key: "seasonal", label: "Seasonal", items: [] },
    ],
    empty: "Nothing seasonal on the board right now. Ask at the counter, the next one is usually a week away.",
    order: {
      title: "Order ahead",
      text: "Pick a drink and a time. We'll call your name.",
      timeLabel: "Pickup time",
      times: ["7:30", "8:00", "8:30", "9:00", "9:30"],
      nameLabel: "Your name",
      button: "Place order",
      sending: "Sending...",
      done: "Got it. See you soon.",
      error: "Add your name so we know whose cup it is.",
      demo: "Demo mode: nothing is sent.",
    },
  },

  notFound: {
    title: "This cup is empty",
    text: "The page you wanted has gone cold, or it never was. Let's get you a fresh one.",
    home: "Back to the shop",
    menu: "See the menu",
  },
};
