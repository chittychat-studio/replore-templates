/*
  Content types for the whole site. Every page is generated from the files next to this one:

    event.ts      the event itself: name, dates, place, navigation, tickets, FAQ, newsletter
    speakers.ts   every speaker, with bio and links
    sessions.ts   every session on the schedule (talks, workshops, panels, breaks)
    sponsors.ts   sponsors by tier and the prospectus
    venue.ts      the venue, the map, hotels and travel

  Edit those files; the pages, the schedule, the calendar files and the countdown follow.
*/

/** A day of the event, counted from 1. */
export type DayNumber = 1 | 2;

/** "HH:MM" in the event's own time zone (see event.timezone). */
export type ClockTime = `${number}:${number}`;

export interface Link {
  label: string;
  href: string;
}

export interface EventDay {
  day: DayNumber;
  /** ISO date, "YYYY-MM-DD". */
  date: string;
  /** Short name used on tabs, e.g. "Thursday". */
  name: string;
}

export interface Track {
  id: string;
  name: string;
  /** One sentence shown on the schedule and on talk pages. */
  summary: string;
}

export interface Room {
  id: string;
  name: string;
  /** Seats, shown on the venue page. */
  capacity?: number;
  /** Where it is in the building, e.g. "Ground floor". */
  where: string;
}

export type SessionFormat = "keynote" | "talk" | "workshop" | "panel" | "break";

export type Level = "All levels" | "Intermediate" | "Advanced";

export interface Session {
  /** URL part: /talks/<slug>/ and /talks/<slug>.ics. Breaks get no page. */
  slug: string;
  title: string;
  format: SessionFormat;
  day: DayNumber;
  start: ClockTime;
  end: ClockTime;
  room: Room["id"];
  /** Breaks have no track. */
  track?: Track["id"];
  /** Speaker slugs, in billing order. The first one hosts a panel. */
  speakers: string[];
  level?: Level;
  /** Paragraphs. */
  abstract: string[];
  /** What attendees leave with. Optional. */
  takeaways?: string[];
  /** Workshops only: seats in the room and what to bring. */
  seats?: number;
  bring?: string;
}

export interface SpeakerLink {
  kind: "website" | "mastodon" | "bluesky" | "github" | "linkedin";
  href: string;
  /** Visible text, e.g. "inesvarga.example". */
  label: string;
}

export interface Speaker {
  slug: string;
  name: string;
  pronouns?: string;
  role: string;
  company: string;
  city: string;
  /** Paragraphs. */
  bio: string[];
  links: SpeakerLink[];
  /** Shown on the home page. */
  featured?: boolean;
  /**
   * A real portrait, e.g. "/speakers/ines-varga.jpg" in public/ (4:5, at least 800 by 1000).
   * Leave it out and an art-directed placeholder is drawn instead.
   */
  photo?: string;
  /** Placeholder colour: 0 stone, 1 graphite, 2 signal. */
  tone?: 0 | 1 | 2;
}

export type TicketStatus = "on-sale" | "few-left" | "sold-out" | "coming-soon";

export interface TicketTier {
  id: string;
  name: string;
  /** Whole euros, before VAT. */
  price: number;
  /** One line under the price. */
  note: string;
  status: TicketStatus;
  /** Shown with few-left, e.g. "38 workshop seats left". */
  statusNote?: string;
  includes: string[];
  /** The tier given the full colour field. One per page. */
  highlight?: boolean;
  /** Button label. */
  cta: string;
}

export interface Faq {
  q: string;
  /** Paragraphs. Plain text. */
  a: string[];
}

export type SponsorTier = "lead" | "partner" | "supporter";

export interface Sponsor {
  name: string;
  tier: SponsorTier;
  href: string;
  /** One sentence on the sponsors page. */
  blurb: string;
  /**
   * A real logo in public/, e.g. "/sponsors/halyard.svg". Leave it out and a sample wordmark
   * is drawn from the name and `mark`.
   */
  logo?: string;
  /** Sample wordmark shape. */
  mark?: "disc" | "ring" | "square" | "diamond" | "bars" | "half";
}

export interface SponsorPackage {
  tier: SponsorTier;
  name: string;
  price: number;
  /** e.g. "2 available" */
  availability: string;
  includes: string[];
}

export interface Hotel {
  name: string;
  /** Walking minutes to the venue. */
  walk: number;
  /** Lowest nightly rate in euros. */
  from: number;
  note: string;
  href: string;
}

export interface TravelOption {
  mode: string;
  /** Paragraphs. */
  detail: string[];
}
