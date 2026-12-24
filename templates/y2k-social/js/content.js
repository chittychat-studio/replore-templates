/*
  content.js: every list on the glintpal pages. Edit here; the pages read it.
  Headlines and paragraphs live in the HTML, one commented block per section.
  Every name, message, song and price is sample content for a fictional app.
  Original work for Cardzo. MIT licence.
*/

/* The hero card cycles through these away messages, typing each one. */
export const HERO_MESSAGES = [
  { who: "mo", text: "brb, band practice till 9. nudge if it's pizza related" },
  { who: "ines", text: "at the lake all weekend, phone in the car" },
  { who: "dev", text: "studying for the driving test. do not distract me (distract me)" },
  { who: "kit", text: "night shift at the bakery. leftovers tomorrow" }
];

/* The buddy list. status: on (online), away, off (signed off). since: shown in mono beside the status. */
export const GROUPS = [
  {
    name: "Besties",
    friends: [
      { id: "mo", name: "Mo", status: "away", since: "18:42", away: "brb, band practice till 9. nudge if it's pizza related", mood: "busy", song: "Static Summer, The Paper Kites Club (sample)", top: ["ines", "dev", "ari"] },
      { id: "ines", name: "Ines", status: "on", since: "19:05", away: "", mood: "sunny", song: "Mall Lights, Juniper Arcade (sample)", top: ["mo", "kit", "sol"] },
      { id: "dev", name: "Dev", status: "away", since: "17:30", away: "studying for the driving test. do not distract me (distract me)", mood: "study", song: "Left Lane, Night Bus Choir (sample)", top: ["mo", "ari", "ines"] },
      { id: "ari", name: "Ari", status: "on", since: "19:11", away: "", mood: "party", song: "Glitter Tape, Hi-Lo Hearts (sample)", top: ["ines", "sol", "mo"] }
    ]
  },
  {
    name: "Band",
    friends: [
      { id: "sol", name: "Sol", status: "on", since: "18:58", away: "", mood: "sunny", song: "Cassette Weather, The Laundromats (sample)", top: ["ari", "mo", "kit"] },
      { id: "june", name: "June", status: "off", since: "15:20", away: "drums are at mine if anyone needs them", mood: "sleepy", song: "Basement Tapes, Pocket Comet (sample)", top: ["sol", "mo", "dev"] }
    ]
  },
  {
    name: "Home",
    friends: [
      { id: "kit", name: "Kit", status: "away", since: "21:00", away: "night shift at the bakery. leftovers tomorrow", mood: "sleepy", song: "Flour Moon, Oven Light (sample)", top: ["ines", "june", "sol"] },
      { id: "nan", name: "Nan", status: "off", since: "11:02", away: "gone to the garden centre. call the landline", mood: "sunny", song: "Sunday Radio, The Kettles (sample)", top: ["kit", "ines", "dev"] }
    ]
  }
];

/* The mood orbs in the composer and on profiles. */
export const MOODS = [
  { id: "sunny", label: "Sunny", color: "#FFE15A" },
  { id: "busy", label: "Busy", color: "#FF3B5C" },
  { id: "study", label: "Studying", color: "#7FA8FF" },
  { id: "party", label: "Out", color: "#3DEBC4" },
  { id: "sleepy", label: "Sleepy", color: "#C9CFD8" }
];

/* "Show until" chips in the composer. */
export const UNTIL = ["1 hour", "Tonight", "Tomorrow morning", "This weekend"];

/* Plans. Prices are sample prices. yearly is the price for the whole year. */
export const PLANS = {
  free: { name: "Free", monthly: 0, yearly: 0, items: ["Buddy list up to 150 friends", "Away messages and auto-replies", "Nudges", "Group rooms for up to 6"] },
  plus: { name: "Plus", monthly: 3, yearly: 30, items: ["Everything in Free", "Group rooms for up to 12", "Profile song and custom sounds", "Sticker sheets, a new one every month", "Message history kept for a year"] }
};

/* Questions. */
export const FAQ = [
  { q: "Who can see my away message?", a: "Only people on your buddy list. There is no public profile and no search by name: friends add you with your handle or a code you share." },
  { q: "Is there a feed?", a: "No. You see who is on, who is away and what they wrote. That is the whole home screen." },
  { q: "Are there likes or follower counts?", a: "No counts of any kind, anywhere. A friend can nudge you, and that is it." },
  { q: "What happens in a group room?", a: "Up to six people (twelve on Plus) chat while the room is open. When the last person leaves, the room and its messages are gone." },
  { q: "How old do I need to be?", a: "Sixteen or over for the beta. The safety page explains blocking, reporting and what we keep." },
  { q: "When does the beta open?", a: "In small waves, friend groups first. Join the list and invite your group with one code." }
];

/* Safety page: what each person can see. */
export const VISIBILITY = [
  { what: "Your handle and display name", friends: "Yes", others: "Only if you share your code" },
  { what: "Online, away or signed off", friends: "Yes", others: "No" },
  { what: "Your away message", friends: "Yes", others: "No" },
  { what: "Your profile song and mood", friends: "Yes", others: "No" },
  { what: "Group room messages", friends: "People in the room, while it is open", others: "No" },
  { what: "Who your friends are", friends: "Only your top three, if you pick them", others: "No" }
];
