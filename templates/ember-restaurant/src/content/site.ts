/*
  site.ts: every word, price, hour and picture on the site lives here. Edit this file and the
  pages follow. Nothing else needs changing to make the template yours.

  Everything below is SAMPLE CONTENT for a fictional restaurant called Alder. Replace the names,
  dishes, prices, hours, quotes and contact details before you publish.

  Pictures: each `shot` is a drawn placeholder until you add a real photograph. To use a photo,
  put the file in `public/images/` and set `src` (plus `width` and `height` in pixels) on that
  shot. IMAGES.md lists every slot with the photograph it was designed for.
*/

/* Types ------------------------------------------------------------------------------------ */

/** Drawn placeholder artworks, see src/components/art.ts. */
export type ArtId =
  | "trout" | "leeks" | "shortrib" | "plums" | "chef" | "table" | "counter" | "room" | "wood" | "map";

export interface Shot {
  /** The drawn placeholder shown until a photograph exists. */
  art: ArtId;
  /** Describes the picture for screen readers. Describe the photo once you add it. */
  alt: string;
  /** The intended photograph, shown as a caption under the placeholder. */
  brief: string;
  /** A real photograph in public/images/, e.g. "/images/trout.webp". Leave empty for the drawing. */
  src?: string;
  width?: number;
  height?: number;
}

/** Dietary marks. Vegan dishes also count as vegetarian when guests filter the menu. */
export type Diet = "v" | "vg" | "gf" | "df";

export interface Dish {
  id: string;
  name: string;
  description: string;
  /** In the currency below, without the symbol. */
  price: number;
  diet: Diet[];
  /** Short extra line, e.g. "For two to share". */
  note?: string;
  shot?: Shot;
}

export interface MenuSection {
  id: string;
  title: string;
  intro?: string;
  dishes: Dish[];
}

export interface Service {
  name: string;
  /** 24-hour "HH:MM" in the restaurant's own time zone. */
  opens: string;
  closes: string;
  /** The latest table we seat, also the last slot offered on the booking form. */
  lastSeating: string;
}

export interface Day {
  /** 0 is Sunday, 6 is Saturday. */
  day: number;
  name: string;
  /** When the oven is lit, for the live status line. */
  fireLit?: string;
  services: Service[];
}

export interface Quote {
  text: string;
  source: string;
}

export interface Space {
  id: string;
  name: string;
  seats: string;
  description: string;
  minimum: string;
  shot: Shot;
}

/* Content ---------------------------------------------------------------------------------- */

export const site = {
  brand: {
    name: "Alder",
    description:
      "Alder is a 38-seat restaurant on Kiln Street, Northbridge, cooking everything over one wood-fired oven. Sample site.",
    /** Shown in the footer and on every page, so nobody takes the sample for a real business. */
    sampleNotice:
      "Alder is a fictional restaurant. Names, dishes, prices, hours, quotes and contact details are sample content, and the pictures are drawn placeholders until photographs are ready.",
  },

  locale: "en-GB",
  currency: "GBP",
  /** The restaurant's time zone. The live "open now" line and the booking form use it. */
  timeZone: "Europe/London",

  contact: {
    street: "14 Kiln Street",
    area: "Northbridge",
    postcode: "NB1 4KS",
    phone: "020 7946 0018",
    phoneHref: "tel:+442079460018",
    email: "hello@alder.example",
    bookingsEmail: "bookings@alder.example",
    eventsEmail: "events@alder.example",
    /** A link to your place on a map service. */
    mapUrl: "https://www.openstreetmap.org/",
    instagram: "https://www.instagram.com/",
  },

  nav: [
    { href: "/menu/", label: "Menu" },
    { href: "/about/", label: "Chef" },
    { href: "/private-dining/", label: "Private dining" },
    { href: "/gift-cards/", label: "Gift cards" },
  ],
  bookLabel: "Book a table",

  hours: [
    { day: 3, name: "Wednesday", fireLit: "15:00", services: [{ name: "Dinner", opens: "17:30", closes: "22:30", lastSeating: "21:30" }] },
    { day: 4, name: "Thursday", fireLit: "15:00", services: [{ name: "Dinner", opens: "17:30", closes: "22:30", lastSeating: "21:30" }] },
    { day: 5, name: "Friday", fireLit: "15:00", services: [{ name: "Dinner", opens: "17:00", closes: "23:00", lastSeating: "22:00" }] },
    {
      day: 6, name: "Saturday", fireLit: "10:00", services: [
        { name: "Lunch", opens: "12:00", closes: "15:00", lastSeating: "13:30" },
        { name: "Dinner", opens: "17:30", closes: "23:00", lastSeating: "22:00" },
      ],
    },
    { day: 0, name: "Sunday", fireLit: "10:00", services: [{ name: "Lunch", opens: "12:00", closes: "16:30", lastSeating: "14:30" }] },
    { day: 1, name: "Monday", services: [] },
    { day: 2, name: "Tuesday", services: [] },
  ] as Day[],
  hoursNote: "Closed Monday and Tuesday, when the oven is cleaned and the wood comes in.",

  home: {
    title: "Cooked over alder and oak",
    lead:
      "Alder is a 38-seat restaurant on Kiln Street. One wood-fired oven, lit every afternoon, cooks the whole menu.",
    secondaryLabel: "See the menu",
    /**
      What fills the right of the first screen:
        "scene"   the drawn wood-fired oven (three.js), the default
        "photo"   your photograph replaces the oven
        "beside"  your photograph fills the space and the oven sits as a tile in its lower corner
      Set heroPhoto.src (with width and height) before choosing "photo" or "beside";
      until then the slot shows its drawn placeholder. See IMAGES.md, slot `home.heroPhoto`.
    */
    heroMedia: "beside" as "scene" | "photo" | "beside",
    heroPhoto: {
      art: "chef",
      alt: "Flames rising from glowing coals under the brick arch of the oven.",
      brief: "A signature plate or the oven at service, low key, warm side light, portrait crop.",
      src: "/images/hero-oven.webp",
      width: 656,
      height: 821,
    } as Shot,
    dishes: {
      title: "From the fire this week",
      intro: "Four plates that show what the oven does best. The menu moves with the season and the wood.",
      ids: ["trout", "leeks", "short-rib", "plums"],
    },
    chef: {
      title: "Ines Varga, chef",
      body:
        "Ines spent eight years cooking over open fires on the coast before she built this oven with her own hands. She cooks by heat, not by the clock: fish when the flames are high, slow cuts in the last of the embers.",
      quote: "The fire tells you what it wants to cook. My job is to listen early enough.",
      linkLabel: "Read her story",
      shot: {
        art: "chef",
        alt: "Drawing of a wooden peel sliding a loaf into the oven mouth.",
        brief: "Ines at the oven mouth, three-quarter view, lit only by the fire.",
      } as Shot,
    },
    menuTeaser: {
      title: "Tonight's menu",
      intro: "A short menu, written each morning. These are a few of the plates on it now.",
      sections: ["small-plates", "from-the-fire", "desserts"],
      perSection: 2,
      linkLabel: "Full menu and prices",
    },
    booking: {
      title: "Book a table",
      body:
        "Tables open 60 days ahead. The ten seats at the fire counter are kept for walk-ins every night, so there is usually a place if you come early.",
      phoneLabel: "Or call us",
    },
    press: {
      title: "What people say",
      note: "Sample quotes from fictional publications. Replace them with your own press.",
      quotes: [
        { text: "The short rib alone is worth the walk across the river. Book the counter and watch it come out of the embers.", source: "The Northbridge Courier (sample)" },
        { text: "A dining room that smells of oak smoke and cares about every plate on the pass.", source: "Table Notes (sample)" },
        { text: "Small, warm and completely sure of itself.", source: "City Eats Weekly (sample)" },
      ] as Quote[],
    },
    visit: {
      title: "Hours and how to find us",
      transport: [
        "Six minutes on foot from Northbridge station, exit 2.",
        "Buses 14 and 61 stop on Quarry Road, at the end of Kiln Street.",
        "Step-free entrance and an accessible toilet on the ground floor.",
      ],
      shot: {
        art: "map",
        alt: "Drawn street plan of Kiln Street with the restaurant marked near the river.",
        brief: "Street plan of Kiln Street. Swap for your own map image or keep the drawing.",
      } as Shot,
    },
    privateDining: {
      title: "The long table",
      body:
        "Sixteen guests at one oak table beside the woodstore, or the whole restaurant for up to 38. A set menu from the fire, built with you.",
      linkLabel: "Private dining and events",
      shot: {
        art: "table",
        alt: "A wooden dining table set for dinner, lit by two candles in a dark room.",
        src: "/images/dining-room.webp",
        width: 1280,
        height: 720,
        brief: "The long table set for sixteen, from above, candles lit, late evening.",
      } as Shot,
    },
  },

  menu: {
    title: "Menu",
    intro:
      "Everything is cooked in or over the one oven. Order a few plates each and share, or let the kitchen cook for the table.",
    season: {
      title: "Autumn menu",
      body:
        "From October. Plums from the orchard at Hollins Farm, the first leeks, and trout while the river runs cold. Dishes change through the week as the farms bring them.",
    },
    filterLabel: "Show dishes that are",
    /** Shown when no dish matches the chosen filters. */
    emptyFiltered:
      "No dish matches every filter you chose. Remove one, or tell us when you book: the kitchen adapts most plates.",
    allergens:
      "Tell us about any allergy when you book. Our kitchen handles nuts, gluten, dairy, fish and shellfish, and every dish has full allergen notes on request.",
    serviceNote: "A discretionary 12.5% service charge goes in full to the kitchen and floor team.",
    printLabel: "Print the menu",
    sections: [
      {
        id: "snacks",
        title: "Snacks",
        dishes: [
          { id: "flatbread", name: "Fire-blistered flatbread", description: "Cultured butter, smoked salt", price: 6, diet: ["v"] },
          { id: "olives", name: "Gordal olives warmed in the embers", description: "Orange peel, thyme", price: 5, diet: ["vg", "gf", "df"] },
          { id: "cods-roe", name: "Smoked cod's roe", description: "Potato crisps, chive", price: 7, diet: ["gf"] },
          { id: "almonds", name: "Ember-roasted almonds", description: "Rosemary, sea salt", price: 4, diet: ["vg", "gf", "df"], note: "Contains nuts" },
        ],
      },
      {
        id: "small-plates",
        title: "Small plates",
        dishes: [
          {
            id: "leeks", name: "Leeks cooked in the ashes", description: "Hazelnut, brown butter, tarragon", price: 11, diet: ["v", "gf"], note: "Contains nuts",
            shot: { art: "leeks", alt: "Drawing from above of charred leeks split open on a round plate, with hazelnuts and brown butter.", brief: "Charred leeks split open, top-down on a dark stoneware plate, low window light from the left." },
          },
          { id: "scallop", name: "Hand-dived scallop in the shell", description: "Seaweed butter, lemon", price: 16, diet: ["gf"] },
          { id: "beetroot", name: "Beetroot from the coals", description: "Smoked curd, rye crumb, dill", price: 10, diet: ["v"] },
          { id: "squid", name: "Grilled squid", description: "Burnt lemon, chilli oil", price: 13, diet: ["gf", "df"] },
          { id: "pumpkin", name: "Delica pumpkin", description: "Whey, sage, toasted seeds", price: 11, diet: ["v", "gf"] },
        ],
      },
      {
        id: "from-the-fire",
        title: "From the fire",
        intro: "Larger plates, cooked to order. Allow twenty minutes.",
        dishes: [
          {
            id: "trout", name: "Whole trout over alder", description: "Brown shrimp, sorrel, burnt butter", price: 26, diet: ["gf"],
            shot: { art: "trout", alt: "Drawing from above of a whole grilled trout on an oval platter, scattered with brown shrimp.", brief: "Whole trout on an oval platter, top-down, grill marks visible, a knife at the edge, moody low light." },
          },
          {
            id: "short-rib", name: "Short rib from the last of the heat", description: "Cooked overnight in the cooling oven, onion, bone marrow", price: 34, diet: ["gf", "df"],
            shot: { art: "shortrib", alt: "Drawing from above of a glazed short rib on the bone in a shallow bowl with roasted onion halves.", brief: "Glazed short rib on the bone in a shallow bowl, three-quarter angle, steam just visible." },
          },
          { id: "mushroom", name: "Hen of the woods", description: "Celeriac, black garlic, hazelnut", price: 22, diet: ["vg", "gf", "df"], note: "Contains nuts" },
          { id: "pork", name: "Aged pork chop", description: "Fermented plum, mustard leaf", price: 29, diet: ["gf", "df"] },
          { id: "turbot", name: "Turbot on the bone", description: "Beurre blanc, sea herbs", price: 76, diet: ["gf"], note: "For two to share" },
        ],
      },
      {
        id: "sides",
        title: "Sides",
        dishes: [
          { id: "potatoes", name: "Potatoes roasted under the meat", description: "Beef dripping, rosemary", price: 6, diet: ["gf", "df"] },
          { id: "leaves", name: "Bitter leaves", description: "Pear, walnut, cider vinegar", price: 6, diet: ["vg", "gf", "df"], note: "Contains nuts" },
          { id: "cabbage", name: "Charred hispi cabbage", description: "Anchovy crumb, lemon", price: 7, diet: ["df"] },
        ],
      },
      {
        id: "desserts",
        title: "Desserts",
        dishes: [
          {
            id: "plums", name: "Plum crumble tart from the cooling oven", description: "Bay leaf custard, oat crumble", price: 9, diet: ["v"],
            shot: { art: "plums", src: "/images/plums.webp", width: 792, height: 792, alt: "A slice of plum crumble tart on a dark slate board.", brief: "Baked plum halves with bay custard, top-down, small plate, a spoon resting on the rim." },
          },
          { id: "honey-tart", name: "Burnt honey tart", description: "Crème fraîche", price: 9, diet: ["v"] },
          { id: "chocolate", name: "Smoked chocolate", description: "Malt, oat, sea salt", price: 10, diet: ["v"] },
          { id: "cheese", name: "Three British cheeses", description: "Oatcakes, quince", price: 12, diet: ["v"] },
        ],
      },
    ] as MenuSection[],
    tasting: {
      title: "The whole fire",
      description:
        "Seven courses that follow the oven through one evening, from the first high flames to the last embers. For the whole table, Wednesday to Saturday dinner.",
      price: 85,
      priceNote: "per guest",
      pairing: "Wine pairing 60",
      note: "A vegetarian version is always ready. Tell us when you book.",
    },
  },

  reservations: {
    title: "Book a table",
    intro:
      "Choose a day and a time and we hold the table. We confirm every booking by email within a day.",
    /**
      Where the form sends bookings. Paste a form endpoint here (Formspree, Basin, Getform, your
      own API) and bookings are posted to it as JSON. Leave it empty and the form opens the
      guest's email app with the booking written out, addressed to `contact.bookingsEmail`.
    */
    endpoint: "",
    bookingWindowDays: 60,
    slotMinutes: 30,
    maxParty: 8,
    largeGroupNote: "Nine or more guests?",
    largeGroupLink: "See private dining",
    notesMax: 500,
    practical: [
      { title: "Walk-ins", body: "The ten seats at the fire counter are kept for walk-ins every night." },
      { title: "Your table", body: "Tables are yours for two hours, or two and a half for the tasting menu." },
      { title: "Changes", body: "Cancel or move a booking up to 48 hours ahead at no charge by replying to your confirmation." },
      { title: "Allergies", body: "Tell us in the notes. The kitchen adapts most plates with a day's warning." },
    ],
    success: {
      title: "Thank you. Your request is in.",
      body: "We hold the table now and confirm by email within a day. If anything changes, reply to that email.",
    },
    mailtoSuccess: {
      title: "Your email is ready to send",
      body: "Your email app should have opened with the booking written out. Send it and we confirm within a day. If nothing opened, email us at the address below.",
    },
  },

  about: {
    title: "Ines Varga, chef",
    lead:
      "Alder is one room, one oven and one cook's idea of how food should taste when wood does the work.",
    shot: {
      art: "chef",
      alt: "Drawing of a wooden peel sliding a loaf into the oven mouth.",
      brief: "Portrait of Ines at the oven mouth, three-quarter view, fire as the only light.",
    } as Shot,
    story: [
      {
        title: "The fire",
        body: [
          "Ines grew up in a house with a wood stove and no other heating. She learned to judge an oven by holding her hand at the door before she could read a recipe.",
          "After culinary school she spent eight years cooking over open fires on the coast, first for other chefs and then for herself, in a beach kitchen that only opened when the weather allowed.",
        ],
      },
      {
        title: "The oven",
        body: [
          "She built Alder's oven with a mason over one winter: a brick dome two metres across, with a mouth wide enough for a whole turbot. It is lit at three each afternoon, ten at weekends, and never goes fully cold during the week.",
          "The menu follows its heat. Bread and fish go in when the flames are high, vegetables sit in the ashes, and the slow cuts cook overnight in what is left.",
        ],
      },
      {
        title: "The wood",
        body: [
          "We burn alder, oak and a little cherry, all from storm-felled trees within 40 kilometres, seasoned for two years in our own store. Alder burns hot and clean and gives fish a sweet smoke. Oak holds the long heat.",
        ],
      },
    ],
    woodShot: {
      art: "wood",
      alt: "Split logs stacked in the woodstore, bark and pale cut faces in low light.",
      src: "/images/woodstore.webp",
      width: 1280,
      height: 720,
      brief: "The woodstore, logs end-on filling the frame, side light, rings and cracks sharp.",
    } as Shot,
    team: {
      title: "The kitchen and the floor",
      people: [
        { name: "Ines Varga", role: "Chef and owner" },
        { name: "Tomas Reid", role: "Head chef" },
        { name: "Priya Nair", role: "Pastry and bread" },
        { name: "Sam Okafor", role: "General manager" },
        { name: "Lena Brandt", role: "Wine" },
      ],
    },
    suppliers: {
      title: "Where it comes from",
      intro: "Most of what we cook grows or swims within a morning's drive.",
      list: [
        { name: "Hollins Farm", what: "Plums, apples, leeks and squash", distance: "18 km" },
        { name: "Wyre Valley Dairy", what: "Butter, cream and curd", distance: "26 km" },
        { name: "Harbour Fish Co.", what: "Day-boat fish and hand-dived scallops", distance: "34 km" },
        { name: "Greystone Woodland", what: "Storm-felled alder and oak", distance: "40 km" },
        { name: "Marsh End", what: "Rare-breed pork and beef", distance: "52 km" },
      ],
    },
  },

  privateDining: {
    title: "Private dining",
    lead:
      "Birthdays, launches, a long lunch for the team. Three ways to have the fire to yourselves, with a set menu built with the chef.",
    /** Same as reservations.endpoint, for event enquiries. Empty opens an email to contact.eventsEmail. */
    endpoint: "",
    spaces: [
      {
        id: "counter",
        name: "The fire counter",
        seats: "Up to 10 seated",
        description: "Ten stools facing the oven. The chef cooks and serves each course across the counter.",
        minimum: "Minimum spend from £600",
        shot: { art: "counter", alt: "Drawing from above of a counter with ten stools facing the oven.", brief: "The fire counter from above or from behind the stools, oven glowing at the far end." },
      },
      {
        id: "long-table",
        name: "The long table",
        seats: "Up to 16 seated",
        description: "One oak table in the back room by the woodstore, with its own door to the courtyard.",
        minimum: "Minimum spend from £1,200",
        shot: { art: "table", alt: "Drawing from above of a long table set for sixteen.", brief: "The long table set for sixteen, from above, candles lit, late evening." },
      },
      {
        id: "whole-room",
        name: "The whole restaurant",
        seats: "Up to 38 seated, 60 standing",
        description: "Every table and the counter, for a dinner, a party or a wedding meal.",
        minimum: "From £4,500",
        shot: { art: "room", alt: "Drawing from above of the whole dining room with its tables and the counter.", brief: "The whole dining room from the mezzanine, tables set, before guests arrive." },
      },
    ] as Space[],
    formats: [
      { title: "Dinner from the fire", body: "Five or seven courses, served to the whole table." },
      { title: "Long lunch", body: "Saturday and Sunday, three courses and as long as you like." },
      { title: "Fire school", body: "A morning cooking with Ines at the oven, then lunch together. Up to eight guests." },
    ],
    occasions: ["Birthday or anniversary", "Work dinner", "Launch or party", "Wedding meal", "Fire school", "Something else"],
    minGuests: 9,
    maxGuests: 60,
    success: {
      title: "Thank you. We have your enquiry.",
      body: "Sam, our events manager, replies within two working days with dates and menus.",
    },
    mailtoSuccess: {
      title: "Your email is ready to send",
      body: "Your email app should have opened with the enquiry written out. Send it and Sam replies within two working days.",
    },
  },

  giftCards: {
    title: "Gift cards",
    lead: "Dinner from the fire, for someone else. Sent by email or printed at home, and valid for a year.",
    amounts: [50, 100, 150, 200],
    experience: { label: "The whole fire for two", price: 170 },
    min: 25,
    max: 500,
    messageMax: 200,
    /**
      Your payment page (Stripe Payment Link, Shopify, Square). The chosen amount and details are
      added as query parameters. Leave empty and the order opens an email to contact.email.
    */
    checkoutUrl: "",
    terms: [
      "Valid for 12 months from the day it is sent.",
      "Use it for food and drink at any service, including the tasting menu.",
      "Not exchangeable for cash. Any balance stays on the card.",
    ],
    mailtoSuccess: {
      title: "Your order email is ready",
      body: "Your email app should have opened with the order written out. Send it and we reply with a payment link within a day.",
    },
  },

  notFound: {
    title: "This page has gone out",
    body: "The address may be old, or the page moved when the menu changed. The fire is still lit.",
  },
};

export type Site = typeof site;

/* Helpers used by the pages ------------------------------------------------------------- */

export const dietLabels: Record<Diet, { short: string; long: string }> = {
  v: { short: "V", long: "Vegetarian" },
  vg: { short: "VG", long: "Vegan" },
  gf: { short: "GF", long: "Gluten-free" },
  df: { short: "DF", long: "Dairy-free" },
};

/** True when a dish suits a dietary filter. Vegan dishes count as vegetarian. */
export function suits(dish: Pick<Dish, "diet">, diet: Diet): boolean {
  if (diet === "v") return dish.diet.includes("v") || dish.diet.includes("vg");
  return dish.diet.includes(diet);
}
