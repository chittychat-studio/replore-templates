/*
  event.ts: the event itself. Start here.

  Everything on this site is SAMPLE content for a fictional conference. Replace the names, dates,
  prices and copy with your own before you publish. Keep `sample: true` until you have, so the
  footer says so.
*/
import type { EventDay, Faq, Link, Room, TicketTier, Track } from "./types";

export const event = {
  /** Keep true while any sample content remains; the footer shows a notice. */
  sample: true,

  name: "Quorum",
  /** Short edition mark set next to the name. */
  edition: "27",
  /** Used in <title> and calendar files. */
  fullName: "Quorum 2027",
  /** One sentence: what it is and who it is for. */
  summary:
    "Two days of talks and workshops for the people who design and build interfaces, in a grain silo on the Rotterdam waterfront.",
  /** Meta description for search results. */
  description:
    "Quorum 2027: a two-day conference on interface craft, design systems and web performance. 15 and 16 April 2027, Silo Maashaven, Rotterdam.",

  city: "Rotterdam",
  country: "Netherlands",
  /** IANA time zone the schedule is written in. */
  timezone: "Europe/Amsterdam",
  /** The zone's UTC offset on the event days (CEST in April). Used to build exact times. */
  utcOffset: "+02:00",
  /** Shown next to event times. */
  timezoneLabel: "Rotterdam time",

  days: [
    { day: 1, date: "2027-04-15", name: "Thursday" },
    { day: 2, date: "2027-04-16", name: "Friday" },
  ] satisfies EventDay[],

  /** Doors on day 1: the countdown counts to this. */
  doors: "2027-04-15T08:30:00+02:00",
  /** When the last session on the last day ends. */
  ends: "2027-04-16T17:30:00+02:00",
  /** When tickets went on sale: the hero's seats start lighting from here. */
  onSale: "2026-09-01T10:00:00+02:00",

  /** Seats in the main hall, used in the key numbers. */
  capacity: 1200,

  /** Header links. Keep it to five. */
  nav: [
    { label: "Schedule", href: "/schedule/" },
    { label: "Speakers", href: "/speakers/" },
    { label: "Tickets", href: "/tickets/" },
    { label: "Venue", href: "/venue/" },
    { label: "Sponsors", href: "/sponsors/" },
  ] satisfies Link[],

  /** The one primary action. Same label everywhere. */
  primaryCta: { label: "Get tickets", href: "/tickets/" } satisfies Link,

  contact: {
    email: "hello@quorum.example.com",
    sponsorsEmail: "partners@quorum.example.com",
    /** Staffed during the event, for code of conduct reports. */
    safetyEmail: "safety@quorum.example.com",
    safetyPhone: "+31 10 000 0000",
  },

  social: [
    { label: "Mastodon", href: "https://mastodon.example/@quorum" },
    { label: "Bluesky", href: "https://bsky.example/quorum" },
    { label: "LinkedIn", href: "https://linkedin.example/company/quorum" },
  ] satisfies Link[],

  organiser: "Quorum Events B.V. (sample)",
};

export const tracks: Track[] = [
  {
    id: "craft",
    name: "Interface craft",
    summary: "Motion, type, states and the details people feel before they notice them.",
  },
  {
    id: "systems",
    name: "Design systems",
    summary: "Tokens, components and the teams that keep a shared library alive.",
  },
  {
    id: "access",
    name: "Performance and access",
    summary: "Fast pages, screen readers and interfaces that work for everyone who opens them.",
  },
];

export const rooms: Room[] = [
  { id: "hall", name: "Silo Hall", capacity: 1200, where: "Ground floor, under the old hoppers" },
  { id: "graanzaal", name: "Graanzaal", capacity: 320, where: "First floor, river side" },
  { id: "loft", name: "The Loft", capacity: 40, where: "Fourth floor, by lift or stairs" },
  { id: "foyer", name: "Foyer", where: "Ground floor, at the entrance" },
  { id: "quay", name: "Quay terrace", where: "Outside, on the water" },
];

export const tickets = {
  currency: "EUR",
  /** Every price is shown with this note. */
  vatNote: "Prices exclude 21% Dutch VAT.",
  /** Where every ticket button goes. Replace with your ticketing provider's checkout link. */
  checkoutUrl: "/tickets/#checkout",
  group: {
    minimum: 5,
    discount: 15,
    text: "Coming as a team of five or more? Every ticket in the order is 15% off, applied at checkout. For twenty or more, write to us and we will hold a block of seats.",
  },
  tiers: [
    {
      id: "early",
      name: "Early bird",
      price: 395,
      note: "Both days, until 31 October",
      status: "sold-out",
      includes: ["Both conference days", "Lunch and coffee", "Thursday drinks on the quay", "Talk recordings"],
      cta: "Sold out",
    },
    {
      id: "standard",
      name: "Standard",
      price: 545,
      note: "Both days, all talks",
      status: "on-sale",
      includes: ["Both conference days", "Lunch and coffee", "Thursday drinks on the quay", "Talk recordings"],
      highlight: true,
      cta: "Buy Standard",
    },
    {
      id: "workshop",
      name: "Standard and workshop",
      price: 745,
      note: "Both days plus one workshop",
      status: "few-left",
      statusNote: "38 workshop seats left",
      includes: [
        "Everything in Standard",
        "One half-day workshop of your choice",
        "Workshop materials to keep",
        "Seat held until 10 minutes after start",
      ],
      cta: "Buy with workshop",
    },
    {
      id: "community",
      name: "Student and community",
      price: 195,
      note: "Students, unwaged and non-profits",
      status: "on-sale",
      includes: ["Both conference days", "Lunch and coffee", "Thursday drinks on the quay", "Talk recordings"],
      cta: "Apply for this rate",
    },
  ] satisfies TicketTier[],
  /** Plain statements, shown on the tickets page. */
  policies: [
    { title: "Transfers", text: "Name changes are free until the doors open. Send us the new name and email." },
    { title: "Refunds", text: "Full refund until 1 March 2027, 50% until 1 April, then transfers only." },
    { title: "Invoices", text: "Every order gets a VAT invoice by email. Purchase orders are welcome for teams." },
    { title: "Online", text: "Recordings of every Silo Hall and Graanzaal talk reach ticket holders within two weeks." },
  ],
};

export const faq: Faq[] = [
  {
    q: "Who is Quorum for?",
    a: [
      "Designers who write code, engineers who care how things feel, and the people who lead them. Talks assume you build interfaces for a living; workshops say their level on the schedule.",
    ],
  },
  {
    q: "Will talks be recorded?",
    a: [
      "Every talk in Silo Hall and the Graanzaal is recorded and captioned. Ticket holders get the recordings within two weeks; they go public three months later. Workshops and panels are not recorded.",
    ],
  },
  {
    q: "Is the venue step-free?",
    a: [
      "Yes. Every room is reachable by lift, there are accessible toilets on each floor and reserved seating at the front of both talk rooms. Live captions run on the screens in Silo Hall and the Graanzaal.",
      "Tell us what you need when you book, or any time before the event, and we will plan around it.",
    ],
  },
  {
    q: "What food is there?",
    a: [
      "Breakfast, lunch and coffee on both days, and food at the Thursday drinks. Everything is vegetarian, with vegan, gluten-free and halal options marked. Tell us about allergies when you book.",
    ],
  },
  {
    q: "Can I swap my workshop?",
    a: [
      "Yes, until 1 April 2027 and while seats last. After that, any seat not taken ten minutes after a workshop starts is offered to the waiting list at the door.",
    ],
  },
  {
    q: "Do you offer speaker travel support?",
    a: [
      "Every speaker gets travel, three hotel nights and a fee. We publish the same terms for everyone in the speaker pack.",
    ],
  },
  {
    q: "Is there a quiet room?",
    a: [
      "Yes, on the second floor, with low light and no laptops. A prayer and parents' room is next to it.",
    ],
  },
  {
    q: "How do I get a visa invitation letter?",
    a: [
      "Write to us with your order number and passport name after you book. We send letters within three working days.",
    ],
  },
];

export const newsletter = {
  heading: "Hear it first",
  text: "One email when the full programme is out, one when workshop seats open, one a week before. Nothing else.",
  /**
   * Your email service's form endpoint (Buttondown, Mailchimp, a serverless function...). Leave
   * it empty and the form runs in demo mode: it validates and shows the success state, and sends
   * nothing.
   */
  action: "",
  /** Name of the email field your service expects. */
  field: "email",
};

/** Home page: the hero's supporting line and the sentence beside the countdown. */
export const home = {
  heroLine: event.summary,
  hallLine: "Seats light up as the doors get closer.",
  speakersHeading: "On stage",
  agendaHeading: "Two days, three rooms",
  ticketsHeading: "Tickets",
  venueHeading: "A grain silo on the Maas",
  sponsorsHeading: "Made possible by",
  faqHeading: "Questions",
};
