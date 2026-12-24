/*
  "For": every catalog category ("Bakery", "B2B SaaS", "Music festival", ...) folded into a few
  plain-language groups, so the filter shows one row of choices instead of a chip per category.
  Rules run in order and the first match wins, so every template lands in exactly one group
  (tests/use-groups.test.mjs checks that every category in the catalog matches a rule, not the
  fallback). Exact categories stay reachable through the search box's suggestions.
*/
export const USE_GROUPS = [
  { slug: "ai", short: "AI", name: "AI products", test: /\bai\b|agent|assistant/i },
  { slug: "food", short: "Food", name: "Food and drink", test: /restaurant|bakery|coffee|\btea\b|diner|food|\bbar\b|\bgin\b|snack/i },
  { slug: "places", short: "Places", name: "Places and community", test: /hotel|gym|yoga|barbershop|wedding|architecture|school|nonprofit|youth|museum/i },
  { slug: "shops", short: "Shops", name: "Shops and brands", test: /shop|store|brand|perfume|streetwear|fashion|collectible|drop|toy/i },
  { slug: "culture", short: "Culture", name: "Events, music and culture", test: /conference|festival|event|party|band|musician|album|podcast|pop artist|esports|game/i },
  { slug: "creative", short: "Creative", name: "Creative and portfolio", test: /digital art|portfolio|studio|agency|artist|author|gallery|magazine|zine|newsletter|blog|journal|book/i },
  { slug: "apps", short: "Apps", name: "Apps", test: /\bapp\b|onboarding|mobile|social|chat|edtech/i },
  { slug: "dev", short: "Dev and docs", name: "Developer and docs", test: /developer|docs|documentation|dashboard|security|hackathon/i },
  { slug: "business", short: "Business", name: "Business and SaaS", test: /saas|b2b|fintech|finance|startup|launch|space|robotics|electric car|smart home|product|waitlist|crypto|web3/i },
];

/** The fallback for a category no rule knows yet (a new template); the test keeps it unused today. */
export const FALLBACK_GROUP = USE_GROUPS[USE_GROUPS.length - 1];

/** { slug, name, matched } for a category name. matched is false when only the fallback applied. */
export function useGroup(category) {
  const hit = USE_GROUPS.find((g) => g.test.test(String(category)));
  return hit ? { slug: hit.slug, name: hit.name, matched: true } : { slug: FALLBACK_GROUP.slug, name: FALLBACK_GROUP.name, matched: false };
}
