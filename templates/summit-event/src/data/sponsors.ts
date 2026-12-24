/*
  sponsors.ts: sponsors by tier and the prospectus. SAMPLE companies: these are invented. Replace
  them, and add `logo: "/sponsors/<name>.svg"` for each real logo (put the files in public/sponsors/,
  single colour SVG works best; it is drawn in the page's ink colour).
*/
import type { Sponsor, SponsorPackage, SponsorTier } from "./types";

export const sponsorTiers: { tier: SponsorTier; name: string }[] = [
  { tier: "lead", name: "Lead partners" },
  { tier: "partner", name: "Partners" },
  { tier: "supporter", name: "Supporters" },
];

export const sponsors: Sponsor[] = [
  {
    name: "Halyard",
    tier: "lead",
    href: "https://halyard.example",
    mark: "half",
    blurb: "Booking software for ferries and small airlines. Hiring design engineers in Budapest and Lisbon.",
  },
  {
    name: "Marlin Pay",
    tier: "lead",
    href: "https://marlinpay.example",
    mark: "disc",
    blurb: "Card payments for small shops across South Asia. Sponsors the student and community tickets.",
  },
  {
    name: "Lumen Grid",
    tier: "partner",
    href: "https://lumengrid.example",
    mark: "square",
    blurb: "Retail displays and the design system that drives them.",
  },
  {
    name: "Keystone Fonts",
    tier: "partner",
    href: "https://keystonefonts.example",
    mark: "diamond",
    blurb: "An independent type foundry. Every attendee gets a desktop licence for one family.",
  },
  {
    name: "Wren Systems",
    tier: "partner",
    href: "https://wrensystems.example",
    mark: "bars",
    blurb: "Logistics software for warehouses. Hosts the Thursday drinks on the quay.",
  },
  {
    name: "Oxbow",
    tier: "partner",
    href: "https://oxbow.example",
    mark: "ring",
    blurb: "Accessibility testing with disabled users. Sponsors live captions in every room.",
  },
  { name: "Brightwork", tier: "supporter", href: "https://brightwork.example", mark: "disc", blurb: "Motion and interface studio, Valencia." },
  { name: "Dovetail Maps", tier: "supporter", href: "https://dovetailmaps.example", mark: "diamond", blurb: "Mapping tools for planners and dispatchers." },
  { name: "Fennel Health", tier: "supporter", href: "https://fennelhealth.example", mark: "ring", blurb: "Patient apps for clinics and hospitals." },
  { name: "Tessellate", tier: "supporter", href: "https://tessellate.example", mark: "square", blurb: "Accounting for small businesses." },
  { name: "Kade Digital", tier: "supporter", href: "https://kadedigital.example", mark: "bars", blurb: "Digital agency on the Rotterdam waterfront." },
  { name: "Havenlicht", tier: "supporter", href: "https://havenlicht.example", mark: "half", blurb: "Light and media installations for public spaces." },
];

export const prospectus = {
  heading: "Sponsor Quorum 27",
  text: "Put your team in front of 1,200 people who design and build interfaces for a living. Every package is limited, and every sponsor follows the same code of conduct as everyone else.",
  /**
   * Your prospectus PDF, e.g. "/sponsor-prospectus.pdf" in public/. Empty: the download link is
   * hidden and the email button is the only call to action.
   */
  pdf: "",
  /** Replace with your own sponsorship contact. */
  email: "partners@quorum.example.com",
  packages: [
    {
      tier: "lead",
      name: "Lead partner",
      price: 24000,
      availability: "2 available, 1 left",
      includes: [
        "Logo on the stage screens between talks",
        "Booth in the foyer, 6 by 3 metres",
        "Ten conference tickets",
        "Name a room or the drinks",
        "A 20-minute slot at the Friday lunch break",
      ],
    },
    {
      tier: "partner",
      name: "Partner",
      price: 9500,
      availability: "6 available, 2 left",
      includes: ["Logo on the website and stage screens", "Table in the foyer", "Four conference tickets", "Sponsor one workshop or the captions"],
    },
    {
      tier: "supporter",
      name: "Supporter",
      price: 3000,
      availability: "12 available, 6 left",
      includes: ["Logo on the website", "Two conference tickets", "Mention in the opening and closing"],
    },
  ] satisfies SponsorPackage[],
};
