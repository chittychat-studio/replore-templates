/*
  worst-case.ts: a stress test, never for production. With PUBLIC_SAMPLE_DATA=worst in `.env`,
  every page renders this data instead of the sample, so you can see what your real content
  will do to the layout before you publish: long names, a long email, a German compound word,
  an empty menu section, a one-seat party limit, a price in the thousands, one quote only.
*/
import type { Site, MenuSection } from "./site";

export function worstCase(base: Site): Site {
  const s: Site = structuredClone(base);
  s.brand.name = "Alder & Hearth Northbridge";
  s.contact.street = "Unit 14B, The Old Kiln Works, 212 Kiln Street";
  s.contact.email = "reservations.and.private.events@alder-and-hearth-northbridge.example";
  s.contact.bookingsEmail = s.contact.email;
  s.home.title = "Cooked over alder, oak and cherry";
  s.home.chef.title = "Aleksandra Wiśniewska-Kowalczyk, chef";
  s.about.title = s.home.chef.title;
  s.home.press.quotes = s.home.press.quotes.slice(0, 1);
  s.reservations.maxParty = 1;

  const sections: MenuSection[] = s.menu.sections.map((sec) => ({ ...sec, dishes: [...sec.dishes] }));
  const fire = sections.find((x) => x.id === "from-the-fire");
  if (fire) {
    fire.dishes.unshift({
      id: "tomahawk",
      name: "Rindfleischspezialitätenauswahl: dry-aged tomahawk on the bone, cooked in the embers",
      description: "Bone marrow, roasted shallots, beef-fat potatoes, watercress, horseradish cream and pickled walnut",
      price: 1250,
      diet: [],
      note: "For six to share, order 48 hours ahead",
    });
  }
  const sides = sections.find((x) => x.id === "sides");
  if (sides) sides.dishes = [];
  s.menu.sections = sections;
  s.about.team.people.push({ name: "Christopher Alexander Montgomery III", role: "Senior sommelier and cellar buyer, natural and low-intervention wine" });
  return s;
}
