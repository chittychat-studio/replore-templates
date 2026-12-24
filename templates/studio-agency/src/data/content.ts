/*
  content.ts: every word, link, image and project on the site lives in this one file.

  Edit, save, and the dev server reloads. You do not need to touch the components unless you
  want to change the design.

  - All names, clients, people, quotes, awards and figures below are SAMPLE CONTENT for a
    fictional studio. Replace them with your own before you publish. `sampleNotice` puts a small
    line in the footer saying so; set it to "" once your real content is in.
  - Images live in public/images/. Each slot says its size and aspect ratio; IMAGES.md lists
    every slot. Swap a file for a .jpg or .webp of the same aspect ratio and update src, width
    and height here.
  - Text is plain text. No HTML.
*/
import type { Discipline, Link, Person, Project, Studio } from "./types";
import { img } from "./paths";

/* Site and studio ------------------------------------------------------------------------- */

export const site = {
  /** The studio's name. Also the word the hero turns into a 3D object. Short names work best. */
  name: "Obra",
  /** Browser tab and search results. */
  title: "Obra, a design studio in Lisbon and Rotterdam",
  description:
    "Obra is an independent design studio in Lisbon and Rotterdam making identities, packaging, websites and signs for companies that make physical things.",
  /** Language of the page, for screen readers and search engines. */
  lang: "en",
  /** Engine palette (src/engine/tokens/themes/<name>.css) and type pairing. See README. */
  palette: "obra",
  type: "poster",
  /** Absolute URL of a 1200x630 PNG or JPG for link previews, or "" for none. */
  ogImage: "",
  email: "hello@obra.example",
  /** Shown in the footer while this is still sample content. Set to "" when it is yours. */
  sampleNotice:
    "Sample content. Obra, its clients, people, quotes, awards and figures are fictional, made to show this template.",
};

export const studios: Studio[] = [
  {
    city: "Lisbon",
    street: "Rua da Boavista 84, 2nd floor",
    postcode: "1200-066 Lisboa",
    country: "Portugal",
    phone: "+351 21 000 0184",
    hours: "Monday to Friday, 9:30 to 18:30",
  },
  {
    city: "Rotterdam",
    street: "Van Nelleweg 1, Fabriek 3",
    postcode: "3044 BC Rotterdam",
    country: "The Netherlands",
    phone: "+31 10 000 0412",
    hours: "Monday to Friday, 9:00 to 18:00",
  },
];

export const socials: Link[] = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Are.na", href: "https://www.are.na/" },
];

export const nav: Link[] = [
  { label: "Work", href: "/work" },
  { label: "Studio", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const navAction: Link = { label: "Start a project", href: "/contact" };

/* Home ------------------------------------------------------------------------------------- */

export const hero = {
  /** Two lines at most on every screen: about 32 characters. */
  headline: "We design brands people can hold",
  lead: "Obra is an independent design studio in Lisbon and Rotterdam. We make identities, packaging, websites and signs for companies that make physical things.",
  primary: { label: "Start a project", href: "/contact" },
  secondary: { label: "See selected work", href: "#work" },
  /** The 3D word. Uses the studio name in capitals unless you set your own. */
  sceneWord: "OBRA",
  /** Still images shown before the 3D loads, without WebGL, and from disk. Same framing. */
  fallbackLight: img("images/scene/obra-light.svg", "", 1800, 1100),
  fallbackDark: img("images/scene/obra-dark.svg", "", 1800, 1100),
};

export const workStrip = {
  heading: "Selected work",
  intro: "Six recent projects, from a pottery's shipping box to the signs on a ferry pier.",
  allLabel: "All projects",
  endHeading: "See every project",
};

export const services = {
  heading: "What we do",
  intro:
    "Four disciplines in one room. Most projects use two or three of them, and the same people stay on your project from the first workshop to the day it ships.",
  items: [
    {
      name: "Brand identity",
      text: "Names, marks, type and colour systems that hold up on a van door, a price label and a phone screen.",
      deliverables: ["Strategy and naming", "Logo and type system", "Brand guidelines", "Templates your team can use"],
    },
    {
      name: "Packaging",
      text: "Boxes, labels and tins designed with the factory floor, so they survive the line, the truck and the shelf.",
      deliverables: ["Structural design", "Labels and print finishes", "Production files", "Supplier liaison"],
    },
    {
      name: "Websites and shops",
      text: "Designed and built in house: fast, accessible, and simple for your own team to update.",
      deliverables: ["Content and UX design", "Web design", "Front-end build", "Care plans after launch"],
    },
    {
      name: "Signs and spaces",
      text: "Wayfinding, shopfronts and exhibitions that people find their way with, in any weather.",
      deliverables: ["Wayfinding plans", "Sign families", "Shop interiors", "Exhibition graphics"],
    },
  ],
};

export const process = {
  heading: "How a project runs",
  intro: "A typical identity and website project takes eleven to fourteen weeks. Here is where the time goes.",
  steps: [
    {
      name: "Listen",
      when: "Week 1",
      text: "We spend the first week with you and your customers: a workshop, a visit to the floor or the kitchen, and an afternoon reading your support emails.",
      image: img("images/process/listen.svg", "Sticky notes and a floor plan pinned to a studio wall", 1600, 1200),
    },
    {
      name: "Make it real",
      when: "Weeks 2 to 4",
      text: "Early ideas arrive as real things: a printed label on a real jar, a folded box, a working page on your phone. Decisions get easier when you can hold them.",
      image: img("images/process/prototype.svg", "Cardboard box prototypes and a printed label on a cutting mat", 1600, 1200),
    },
    {
      name: "Build the system",
      when: "Weeks 5 to 10",
      text: "The chosen direction becomes a kit: logo files, type, colour, templates, the website and the guidelines that tie them together.",
      image: img("images/process/system.svg", "A brand guidelines spread with colour swatches and type specimens", 1600, 1200),
    },
    {
      name: "Hand over and stay",
      when: "Week 11 onwards",
      text: "We train your team, launch together, and stay on call for ninety days. Most clients keep us on a small monthly plan after that.",
      image: img("images/process/handover.svg", "A finished shop window with the new sign and packaging on display", 1600, 1200),
    },
  ],
};

export const clients = {
  heading: "Clients",
  intro: "Companies we have worked with since 2014. The underlined ones have a case study.",
  /** Set `project` to a project slug to link the name to its case study. */
  names: [
    { name: "Tilde Ceramics", project: "tilde-ceramics" },
    { name: "Casa Ribeira Hotels" },
    { name: "Nordhavn Ferries", project: "nordhavn-ferries" },
    { name: "Mondego Olive Oil" },
    { name: "Marisco Conservas", project: "marisco-conservas" },
    { name: "Lumen Opticians" },
    { name: "Kade Coffee Roasters" },
    { name: "Field Library", project: "field-library" },
    { name: "Harbour Theatre" },
    { name: "Halvard Bikes", project: "halvard-bikes" },
    { name: "Atlas Climbing" },
    { name: "Pátio Bakery" },
    { name: "Sora Type Festival", project: "sora-type-festival" },
    { name: "Oostkade Architects" },
    { name: "Rua Records" },
    { name: "Vela Sailmakers" },
  ] as { name: string; project?: string }[],
};

export const testimonials = {
  heading: "What clients say",
  items: [
    {
      quote: "They spent a day packing orders with us before they drew a single thing. The new box is the reason our pots now arrive in one piece.",
      name: "Inês Moura",
      role: "Founder, Tilde Ceramics",
      project: "tilde-ceramics",
    },
    {
      quote: "Passengers stopped asking our crew where to stand. That was the whole brief, and they got there in eleven weeks.",
      name: "Jonas Brandt",
      role: "Head of Operations, Nordhavn Ferries",
      project: "nordhavn-ferries",
    },
    {
      quote: "Our librarians update the site themselves now, every day. Nobody has had to call a developer since launch.",
      name: "Femke de Wit",
      role: "Director, Field Library",
      project: "field-library",
    },
  ],
};

export const recognition = {
  heading: "Awards and press",
  caption: "Recent awards, shortlists and features",
  items: [
    { year: 2026, title: "Packaging of the Year", source: "Iberian Design Awards", project: "Tilde Ceramics" },
    { year: 2025, title: "Gold, Wayfinding", source: "Nordic Signage Review", project: "Nordhavn Ferries" },
    { year: 2025, title: "Feature: The new tin can", source: "Grafik Monthly", project: "Marisco Conservas" },
    { year: 2024, title: "Site of the Day", source: "Web Craft Awards", project: "Field Library" },
    { year: 2024, title: "Shortlist, Digital Commerce", source: "Euro Brand Annual", project: "Halvard Bikes" },
    { year: 2023, title: "Best Event Identity", source: "Type and Image Prize", project: "Sora Type Festival" },
  ],
};

export const cta = {
  heading: "Tell us what you are making",
  text: "A short note is enough. We reply within two working days with questions, a rough timeline and a fee range.",
  button: { label: "Start a project", href: "/contact" },
};

/* Work ------------------------------------------------------------------------------------- */

export const work = {
  heading: "Work",
  intro: "Identity, packaging, websites and signs for companies that make physical things. Filter by discipline, or scroll the lot.",
  allLabel: "All",
  emptyHeading: "Nothing here yet",
  emptyText: "No projects in this discipline at the moment.",
  emptyAction: "Show all projects",
};

/** The filters on the work page, in this order. Disciplines with no projects show as disabled. */
export const disciplines: Discipline[] = ["Identity", "Packaging", "Digital", "Spatial", "Campaign"];

export const projects: Project[] = [
  {
    slug: "tilde-ceramics",
    title: "Tilde Ceramics",
    client: "Tilde Ceramics",
    year: 2026,
    location: "Porto, Portugal",
    disciplines: ["Identity", "Packaging"],
    summary: "A new identity and a shipping box for a family pottery that moved from market stalls to online orders.",
    cover: img("images/tilde-ceramics/cover.svg", "Three glazed cups and a jug on a shelf beside a box printed with the Tilde wave mark", 1600, 1200),
    hero: img("images/tilde-ceramics/hero.svg", "Stacked Tilde shipping boxes in glaze colours with the wave mark on each lid", 1920, 1080),
    services: ["Brand identity", "Packaging", "Photography direction"],
    duration: "12 weeks",
    challenge: [
      "Tilde had sold at weekend markets for twenty years. When orders moved online, one cup in nine arrived broken, and customers could not tell the glazes apart from the photographs.",
      "The family wanted a brand that felt as handmade as the pots, and a box that a single person could pack in under a minute.",
    ],
    approach: {
      intro: [
        "We spent two days in the workshop throwing, trimming and packing. The mark came from the line a trimming tool leaves on the foot of every pot.",
      ],
      steps: [
        { title: "The wave mark", text: "Drawn from the trim line, stamped into clay, printed on boxes and embroidered on aprons." },
        { title: "Named glazes", text: "Twelve glazes got names and a colour code, printed on the box end so the picker never guesses." },
        { title: "One insert for every cup", text: "A die-cut card cradle that folds around any piece from espresso cup to small jug." },
      ],
    },
    outcomes: [
      { value: "-82%", label: "Breakages in transit in the first six months" },
      { value: "3.4x", label: "Online orders compared with the season before" },
      { value: "12", label: "Glazes named and colour coded" },
    ],
    gallery: [
      { ...img("images/tilde-ceramics/g1.svg", "The Tilde wave mark stamped into raw clay", 1920, 1080), caption: "The mark, stamped into the foot of every piece.", layout: "wide" },
      { ...img("images/tilde-ceramics/g2.svg", "A box end label listing the glaze name and colour code", 1200, 1500), caption: "Glaze labels on the box end.", layout: "tall" },
      { ...img("images/tilde-ceramics/g3.svg", "A flat die-cut cardboard insert beside a folded one holding a cup", 1600, 1200), caption: "One insert folds around any piece.", layout: "half" },
      { ...img("images/tilde-ceramics/g4.svg", "The Tilde market stall banner and price cards", 1920, 1080), caption: "The market stall, still open every Saturday.", layout: "wide" },
    ],
    quote: {
      text: "They spent a day packing orders with us before they drew a single thing.",
      name: "Inês Moura",
      role: "Founder, Tilde Ceramics",
    },
    credits: [
      { role: "Creative direction", names: "Rita Lourenço" },
      { role: "Design", names: "Tomás Pereira, Aiko Tanaka" },
      { role: "Structural packaging", names: "Tomás Pereira" },
      { role: "Production", names: "Wiktoria Wiśniewska-Kowalczyk" },
    ],
    featured: true,
  },
  {
    slug: "nordhavn-ferries",
    title: "Nordhavn Ferries",
    client: "Nordhavn Ferries",
    year: 2025,
    location: "Copenhagen, Denmark",
    disciplines: ["Spatial", "Digital"],
    summary: "Wayfinding for six piers and a live departures board that works on the quay and in your pocket.",
    cover: img("images/nordhavn-ferries/cover.svg", "A yellow pier sign with a large arrow and the letter C above the harbour", 1600, 1200),
    hero: img("images/nordhavn-ferries/hero.svg", "A ferry at the quay beside a departures board in navy and yellow", 1920, 1080),
    services: ["Wayfinding", "Sign family", "Departures app"],
    duration: "11 weeks",
    challenge: [
      "Six piers, three operators and signs from four different decades. Crews spent the first minutes of every sailing pointing passengers to the right gangway.",
      "Any new sign had to read in sideways rain, at night, and in Danish, English and German.",
    ],
    approach: {
      intro: ["We timed passengers from the tram stop to the gangway and drew every decision point on a single map of the quay."],
      steps: [
        { title: "One letter per pier", text: "Piers A to F, each with its own letter at a size you can read from the tram stop." },
        { title: "A board that speaks plainly", text: "Departures show the pier letter first and the time second, the way people actually scan." },
        { title: "The same board in your pocket", text: "A web app with the live board, no download and no account." },
      ],
    },
    outcomes: [
      { value: "38s", label: "Average time from tram stop to the right pier, down from two minutes" },
      { value: "6", label: "Piers signed with one family" },
      { value: "71%", label: "Of passengers now check departures on their phone" },
    ],
    gallery: [
      { ...img("images/nordhavn-ferries/g1.svg", "Pier letter totems lined along the quay", 1920, 1080), caption: "Pier totems, readable from the tram stop.", layout: "wide" },
      { ...img("images/nordhavn-ferries/g2.svg", "The departures web app open on a phone", 1200, 1500), caption: "The live board on a phone.", layout: "tall" },
      { ...img("images/nordhavn-ferries/g3.svg", "A ticket and boarding card in navy with a yellow pier letter", 1600, 1200), caption: "Tickets carry the pier letter too.", layout: "half" },
      { ...img("images/nordhavn-ferries/g4.svg", "The departures board at night above the waiting hall", 1920, 1080), caption: "The waiting hall board after dark.", layout: "wide" },
    ],
    credits: [
      { role: "Design direction", names: "Daan Vermeer" },
      { role: "Wayfinding", names: "Daan Vermeer, Tomás Pereira" },
      { role: "Web app", names: "Noor El Amrani, Aiko Tanaka" },
      { role: "Production", names: "Jo Silva" },
    ],
    featured: true,
  },
  {
    slug: "marisco-conservas",
    title: "Marisco Conservas",
    client: "Marisco Conservas",
    year: 2025,
    location: "Matosinhos, Portugal",
    disciplines: ["Packaging", "Identity"],
    summary: "Fourteen tins for a third-generation cannery, drawn for the export shelf without losing the harbour they come from.",
    cover: img("images/marisco-conservas/cover.svg", "A stack of sardine tins in coral and teal with fish drawn on the lids", 1600, 1200),
    hero: img("images/marisco-conservas/hero.svg", "Marisco tins laid out in a grid by flavour", 1920, 1080),
    services: ["Packaging", "Identity refresh", "Illustration"],
    duration: "14 weeks",
    challenge: [
      "Marisco's tins were beloved at home and invisible abroad. Buyers in Berlin and Tokyo could not tell sardines from mackerel at a glance.",
      "The cannery prints on a lithography line from 1971, so every colour had to work in four flat inks.",
    ],
    approach: {
      intro: ["We drew each fish from the morning catch at the harbour market and built a colour per species that the old press can hit every time."],
      steps: [
        { title: "A fish per species", text: "One drawing per fish, in two inks, sized to fill the lid." },
        { title: "Colour by catch", text: "Coral for sardine, teal for mackerel, mustard for tuna: readable from across a shop." },
        { title: "Four inks, no more", text: "Every tin prints on the cannery's own press without plates being remade." },
      ],
    },
    outcomes: [
      { value: "14", label: "Tins redesigned across five species" },
      { value: "9", label: "Countries now stocking the range" },
      { value: "+65%", label: "Export sales in the first year" },
    ],
    gallery: [
      { ...img("images/marisco-conservas/g1.svg", "Fish drawings for sardine, mackerel and tuna", 1920, 1080), caption: "One drawing per species.", layout: "wide" },
      { ...img("images/marisco-conservas/g2.svg", "A single sardine tin standing upright", 1200, 1500), caption: "The sardine tin in coral.", layout: "tall" },
      { ...img("images/marisco-conservas/g3.svg", "Four flat ink swatches with their colour codes", 1600, 1200), caption: "Four inks for the 1971 press.", layout: "half" },
      { ...img("images/marisco-conservas/g4.svg", "Tins on a shop shelf grouped by colour", 1920, 1080), caption: "On the shelf in Berlin.", layout: "wide" },
    ],
    credits: [
      { role: "Creative direction", names: "Rita Lourenço" },
      { role: "Illustration", names: "Tomás Pereira" },
      { role: "Packaging design", names: "Tomás Pereira, Rita Lourenço" },
    ],
    featured: true,
  },
  {
    slug: "field-library",
    title: "Field Library",
    client: "Field Library",
    year: 2024,
    location: "Rotterdam, The Netherlands",
    disciplines: ["Digital", "Identity"],
    summary: "A new identity and website for a public library with nine branches, built so librarians can run it themselves.",
    cover: img("images/field-library/cover.svg", "The Field Library website on a laptop beside a row of book spines", 1600, 1200),
    hero: img("images/field-library/hero.svg", "The Field Library home page with the catalogue search", 1920, 1080),
    services: ["Identity", "Website", "Content design"],
    duration: "16 weeks",
    challenge: [
      "Nine branches, nine logos and a website that needed a developer for every opening-hours change.",
      "Half the library's members visit on a phone, many with screen readers or large text.",
    ],
    approach: {
      intro: ["We rewrote the site around the three things people come for: find a book, check opening hours, and see what is on this week."],
      steps: [
        { title: "One mark, nine branches", text: "A single wordmark with a branch line underneath, set in the city's own street-sign type." },
        { title: "Search first", text: "Catalogue search sits at the top of every page, and works with a keyboard alone." },
        { title: "Editable by librarians", text: "Every page is built from a few blocks the branch staff update themselves." },
      ],
    },
    outcomes: [
      { value: "2.1x", label: "E-book loans in the first year" },
      { value: "18,000", label: "New members since launch" },
      { value: "340", label: "Pages meeting WCAG 2.2 AA" },
    ],
    gallery: [
      { ...img("images/field-library/g1.svg", "The catalogue search results page", 1920, 1080), caption: "Search, at the top of every page.", layout: "wide" },
      { ...img("images/field-library/g2.svg", "A branch page on a phone with opening hours", 1200, 1500), caption: "Opening hours, first thing on a phone.", layout: "tall" },
      { ...img("images/field-library/g3.svg", "Library cards in nine branch colours", 1600, 1200), caption: "Member cards for the nine branches.", layout: "half" },
      { ...img("images/field-library/g4.svg", "Event posters for the library's autumn programme", 1920, 1080), caption: "The autumn programme posters.", layout: "wide" },
    ],
    quote: {
      text: "Our librarians update the site themselves now, every day.",
      name: "Femke de Wit",
      role: "Director, Field Library",
    },
    credits: [
      { role: "Design direction", names: "Daan Vermeer" },
      { role: "Digital design", names: "Aiko Tanaka" },
      { role: "Development", names: "Noor El Amrani" },
      { role: "Content design", names: "Jo Silva" },
    ],
    featured: true,
  },
  {
    slug: "halvard-bikes",
    title: "Halvard Bikes",
    client: "Halvard Bikes",
    year: 2024,
    location: "Utrecht, The Netherlands",
    disciplines: ["Digital", "Campaign"],
    summary: "An online shop and launch campaign for a steel city bike you build to order.",
    cover: img("images/halvard-bikes/cover.svg", "An orange steel city bike in profile against a pale wall", 1600, 1200),
    hero: img("images/halvard-bikes/hero.svg", "The Halvard bike builder with frame colour and size options", 1920, 1080),
    services: ["Online shop", "Bike builder", "Launch campaign"],
    duration: "13 weeks",
    challenge: [
      "Halvard makes one frame in five sizes and eleven colours. Buyers wanted to see their exact bike before paying a deposit, and the old shop showed one photo per size.",
    ],
    approach: {
      intro: ["We photographed every part separately so the shop could put any combination together, then built the builder around fit, not colour."],
      steps: [
        { title: "Fit first", text: "Your height and inside leg pick the frame size before any colour is shown." },
        { title: "Every combination, drawn true", text: "Parts layer in the browser, so the bike you see is the bike you get." },
        { title: "A campaign on the street", text: "Posters on Utrecht's bike parks, each showing a bike locked in that exact spot." },
      ],
    },
    outcomes: [
      { value: "+48%", label: "Shop conversion against the old site" },
      { value: "1,200", label: "Pre-orders in launch week" },
      { value: "3 min", label: "Average time from first click to a built bike" },
    ],
    gallery: [
      { ...img("images/halvard-bikes/g1.svg", "The frame size step of the bike builder", 1920, 1080), caption: "Size comes first.", layout: "wide" },
      { ...img("images/halvard-bikes/g2.svg", "A launch poster at a bike park", 1200, 1500), caption: "Launch posters at the station bike park.", layout: "tall" },
      { ...img("images/halvard-bikes/g3.svg", "Eleven frame colour swatches", 1600, 1200), caption: "Eleven frame colours.", layout: "half" },
      { ...img("images/halvard-bikes/g4.svg", "The order confirmation page with the built bike", 1920, 1080), caption: "Your bike, as ordered.", layout: "wide" },
    ],
    credits: [
      { role: "Design direction", names: "Daan Vermeer" },
      { role: "Digital design", names: "Aiko Tanaka" },
      { role: "Development", names: "Noor El Amrani" },
      { role: "Campaign", names: "Rita Lourenço, Tomás Pereira" },
    ],
    featured: true,
  },
  {
    slug: "sora-type-festival",
    title: "Sora Type Festival",
    client: "Sora Type Festival",
    year: 2023,
    location: "Lisbon, Portugal",
    disciplines: ["Identity", "Campaign"],
    summary: "A poster system for a three-day type festival: one grid, one rule, fifty-six posters.",
    cover: img("images/sora-type-festival/cover.svg", "Three festival posters with giant geometric letters in black and magenta", 1600, 1200),
    hero: img("images/sora-type-festival/hero.svg", "A wall of Sora festival posters pasted side by side", 1920, 1080),
    services: ["Event identity", "Poster system", "Signage"],
    duration: "8 weeks",
    challenge: [
      "Every talk, workshop and party needed its own poster, and the festival had two weeks of designer time to make them all.",
    ],
    approach: {
      intro: ["We designed a rule instead of a poster: every letter is cut from the same four shapes, placed on the same nine-square grid."],
      steps: [
        { title: "Four shapes", text: "A square, a quarter circle, a half circle and a bar build every letter of the alphabet." },
        { title: "One grid", text: "Every poster, badge and sign sits on the same nine squares." },
        { title: "Made by the team", text: "A simple template let festival volunteers make new posters in minutes." },
      ],
    },
    outcomes: [
      { value: "56", label: "Posters made from one system" },
      { value: "9 days", label: "For 2,400 tickets to sell out" },
      { value: "3", label: "Awards for the identity" },
    ],
    gallery: [
      { ...img("images/sora-type-festival/g1.svg", "The four shapes and the nine-square grid", 1920, 1080), caption: "Four shapes, one grid.", layout: "wide" },
      { ...img("images/sora-type-festival/g2.svg", "A tall poster with the letter S in magenta", 1200, 1500), caption: "The opening night poster.", layout: "tall" },
      { ...img("images/sora-type-festival/g3.svg", "Festival lanyards and badges", 1600, 1200), caption: "Badges for speakers and crew.", layout: "half" },
      { ...img("images/sora-type-festival/g4.svg", "A tote bag and programme on a table", 1920, 1080), caption: "Programme and tote.", layout: "wide" },
    ],
    credits: [
      { role: "Creative direction", names: "Rita Lourenço" },
      { role: "Design", names: "Rita Lourenço, Aiko Tanaka" },
      { role: "Motion", names: "Aiko Tanaka" },
    ],
    featured: true,
  },
];

/* About ------------------------------------------------------------------------------------ */

export const about = {
  heading: "Fourteen people, two studios",
  lead: "We are designers, writers and developers in Lisbon and Rotterdam. We started Obra in 2014 to work for the companies we admired most: the ones that make real things, by hand or by machine.",
  photos: {
    lisbon: img("images/studio/lisbon.svg", "The Lisbon studio: a long work table under tall windows", 1800, 1200),
    rotterdam: img("images/studio/rotterdam.svg", "The Rotterdam workshop with a plotter and paper samples", 1200, 1500),
    table: img("images/studio/table.svg", "Box prototypes, print proofs and laptops on the shared table", 1920, 1080),
  },
  photoCaptions: {
    lisbon: "Lisbon, Rua da Boavista. Where the packaging work happens.",
    rotterdam: "Rotterdam, in the old factory on Van Nelleweg. Where the signs and sites happen.",
    table: "Friday reviews: everything on one table, both studios on one call.",
  },
  valuesHeading: "How we work",
  values: [
    { title: "Make the real thing early", text: "A printed label on a real jar settles more arguments than a slide deck. We prototype in week two." },
    { title: "Small teams, senior hands", text: "Three or four people per project, and the people you meet are the people who do the work." },
    { title: "Design for year ten", text: "Systems your own team can run, with files and guidelines that make sense to the next designer." },
    { title: "Say what it costs", text: "A fixed fee for each phase, agreed before it starts. No surprise invoices." },
  ],
  teamHeading: "The team",
  teamIntro: "Partners, leads and the people who keep the studio running.",
  team: [
    { name: "Rita Lourenço", role: "Founder, creative director", city: "Lisbon", portrait: img("images/team/rita.svg", "Portrait of Rita Lourenço", 1200, 1500) },
    { name: "Daan Vermeer", role: "Founder, design director", city: "Rotterdam", portrait: img("images/team/daan.svg", "Portrait of Daan Vermeer", 1200, 1500) },
    { name: "Aiko Tanaka", role: "Design lead, digital", city: "Rotterdam", portrait: img("images/team/aiko.svg", "Portrait of Aiko Tanaka", 1200, 1500) },
    { name: "Tomás Pereira", role: "Senior designer, packaging", city: "Lisbon", portrait: img("images/team/tomas.svg", "Portrait of Tomás Pereira", 1200, 1500) },
    { name: "Noor El Amrani", role: "Developer", city: "Rotterdam", portrait: img("images/team/noor.svg", "Portrait of Noor El Amrani", 1200, 1500) },
    { name: "Wiktoria Wiśniewska-Kowalczyk", role: "Producer", city: "Lisbon", portrait: img("images/team/wiktoria.svg", "Portrait of Wiktoria Wiśniewska-Kowalczyk", 1200, 1500) },
    { name: "Jo Silva", role: "Studio manager", city: "Lisbon", portrait: img("images/team/jo.svg", "Portrait of Jo Silva", 1200, 1500) },
  ] as Person[],
  hiringHeading: "Working here",
  hiringText: "We hire a few people a year, usually by word of mouth. If you design packaging, build for the web, or produce print, send a short note and three projects you are proud of.",
  hiringAction: { label: "Send us your work", href: "mailto:jobs@obra.example?subject=Working%20at%20Obra" },
};

/* Contact ---------------------------------------------------------------------------------- */

export const contact = {
  heading: "Start a project",
  lead: "Tell us a little about what you are making. We reply within two working days, usually with a few questions and a rough fee range.",
  form: {
    /*
      Where the form sends. Two options:
      - endpoint: paste a form service URL that accepts JSON POSTs (Formspree, Basin, Getform,
        your own serverless function). Example: "https://formspree.io/f/abcd1234".
      - leave endpoint "" and the form opens the visitor's email app with everything filled in,
        addressed to `site.email`.
    */
    endpoint: "",
    subject: "New project enquiry",
    labels: {
      name: "Your name",
      email: "Email",
      company: "Company",
      companyHint: "Optional",
      types: "What do you need?",
      budget: "Budget",
      timeline: "When do you need it?",
      message: "About the project",
      messageHint: "What are you making, who is it for, and what is not working today?",
      submit: "Send message",
      sending: "Sending",
    },
    types: ["Brand identity", "Packaging", "Website or shop", "Signs and spaces", "Not sure yet"],
    budgets: ["Under 15,000 euros", "15,000 to 40,000 euros", "40,000 to 80,000 euros", "Over 80,000 euros", "Not sure yet"],
    timelines: ["Within a month", "In one to three months", "In three to six months", "Just exploring"],
    errors: {
      summary: "Please check the highlighted fields.",
      name: "Please tell us your name.",
      email: "Please enter an email address we can reply to, like name@company.com.",
      message: "A sentence or two is enough, but please write at least 20 characters.",
      network: "The message did not send. Your connection may have dropped, or the form service is down.",
      networkAction: "Email us instead",
    },
    success: {
      heading: "Thank you, your message is on its way",
      text: "We reply within two working days. If it is urgent, call the Lisbon studio.",
      again: "Send another message",
    },
    mailtoSuccess: {
      heading: "Your email app should now be open",
      text: "Your message is ready to send from there. If nothing opened, copy our address and write to us directly.",
      copy: "Copy email address",
      copied: "Copied",
    },
  },
  studiosHeading: "Studios",
  emailHeading: "Email",
  pressLabel: "Press and talks",
  pressEmail: "press@obra.example",
};

/* 404 -------------------------------------------------------------------------------------- */

export const notFound = {
  heading: "Page not found",
  text: "This page has moved or never existed. The work, the studio and the contact form are all still here.",
  links: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ] as Link[],
};

/* Footer ----------------------------------------------------------------------------------- */

export const footer = {
  heading: "Say hello",
  credit: "Site template by Cardzo",
};

/*
  Worst-case content, for testing only. Run `PUBLIC_WORST_CASE=1 npm run dev` (macOS, Linux) or
  `set PUBLIC_WORST_CASE=1 && npm run dev` (Windows cmd) to add these projects and a long-named
  client, and check that long titles, single disciplines and missing quotes still lay out well.
  Never set it for a real build.
*/
const worstCase: Project[] = [
  {
    ...projects[1]!,
    slug: "worst-case-long-title",
    title: "Gemeentelijke Havenbedrijf Rotterdam-Rijnmond Passagiersterminal Herinrichting",
    client: "Gemeentelijke Havenbedrijf Rotterdam-Rijnmond",
    disciplines: ["Spatial"],
    summary: "A deliberately long title and client name to test wrapping in the strip, the index and the case study header.",
    outcomes: [{ value: "1", label: "Outcome" }],
    quote: undefined,
    featured: true,
  },
  {
    ...projects[0]!,
    slug: "worst-case-short",
    title: "Jo",
    client: "Jo",
    disciplines: ["Campaign"],
    summary: "Short.",
    gallery: [],
    credits: [],
    featured: false,
  },
];

if (import.meta.env.PUBLIC_WORST_CASE === "1") {
  projects.push(...worstCase);
  clients.names.push({ name: "bartholomew.fitzgerald@northwind-industries-holdings.example.com" });
}
