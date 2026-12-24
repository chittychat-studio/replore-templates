/*
  speakers.ts: every speaker. SAMPLE people: these are invented, not real people. Replace them.

  Order here is the order on the speakers page. `featured: true` puts a speaker on the home page
  (eight is the designed number). Add `photo: "/speakers/<slug>.jpg"` once you have a portrait
  (4:5, put the file in public/speakers/); until then a placeholder is drawn.
*/
import type { Speaker } from "./types";

export const speakers: Speaker[] = [
  {
    slug: "ines-varga",
    name: "Ines Varga",
    pronouns: "she/her",
    role: "Principal design engineer",
    company: "Halyard",
    city: "Budapest",
    featured: true,
    tone: 1,
    bio: [
      "Ines leads the interface team at Halyard, where a booking flow she rebuilt in 2024 cut support tickets by a third. Before that she spent eight years building newsroom tools that had to work at two in the morning on a deadline.",
      "She writes about the gap between what a design promises and what the shipped interface does, and teaches a design engineering evening course in Budapest.",
    ],
    links: [
      { kind: "website", href: "https://inesvarga.example", label: "inesvarga.example" },
      { kind: "mastodon", href: "https://mastodon.example/@ines", label: "@ines@mastodon.example" },
    ],
  },
  {
    slug: "kwame-asante",
    name: "Kwame Asante",
    pronouns: "he/him",
    role: "Staff engineer, web platform",
    company: "Parcelwise",
    city: "London",
    featured: true,
    tone: 2,
    bio: [
      "Kwame looks after the web platform at Parcelwise, which tracks a few million deliveries a day on phones that are mostly not new. He set up the performance budget that now blocks a release when the tracking page gets slower.",
      "He has given up arguing about frameworks and now argues about who owns the budget.",
    ],
    links: [
      { kind: "website", href: "https://kwame.example", label: "kwame.example" },
      { kind: "github", href: "https://github.example/kasante", label: "kasante on GitHub" },
    ],
  },
  {
    slug: "aisha-bello",
    name: "Aisha Bello",
    pronouns: "she/her",
    role: "VP of design",
    company: "Tessellate",
    city: "Lagos",
    featured: true,
    tone: 0,
    bio: [
      "Aisha runs design at Tessellate, a small-business accounting product used across West Africa. Her team designs for the shop owner who opens the app once a month, under pressure, on a shared phone.",
      "She spends her spare time restoring a 1970s Lagos cinema sign, one letter at a time.",
    ],
    links: [
      { kind: "linkedin", href: "https://linkedin.example/in/aishabello", label: "Aisha Bello on LinkedIn" },
      { kind: "bluesky", href: "https://bsky.example/aishabello", label: "@aishabello" },
    ],
  },
  {
    slug: "clara-benedetti",
    name: "Clara Benedetti",
    pronouns: "she/her",
    role: "Design director",
    company: "Biblioteca Civica Digitale",
    city: "Turin",
    featured: true,
    tone: 1,
    bio: [
      "Clara directs digital services for a public library network that serves readers aged six to ninety-six. Her team replaced eleven separate catalogue sites with one that works with a screen reader, a slow connection and a library card.",
    ],
    links: [{ kind: "website", href: "https://clarabenedetti.example", label: "clarabenedetti.example" }],
  },
  {
    slug: "hana-sato",
    name: "Hana Sato",
    pronouns: "she/her",
    role: "Design systems lead",
    company: "Lumen Grid",
    city: "Osaka",
    featured: true,
    tone: 2,
    bio: [
      "Hana built the design system at Lumen Grid from a single Figma file into a token pipeline that ships to web, iOS and a fleet of in-store screens. She is strict about names and relaxed about almost everything else.",
    ],
    links: [
      { kind: "website", href: "https://hanasato.example", label: "hanasato.example" },
      { kind: "github", href: "https://github.example/hsato", label: "hsato on GitHub" },
    ],
  },
  {
    slug: "joaquin-ferrer",
    name: "Joaquín Ferrer",
    pronouns: "he/him",
    role: "Motion designer",
    company: "Brightwork Studio",
    city: "Valencia",
    featured: true,
    tone: 0,
    bio: [
      "Joaquín designs interface motion for banking and travel apps, and then writes the CSS for it himself so nothing gets lost in hand-off. He keeps a folder of every animation he has removed and why.",
    ],
    links: [
      { kind: "website", href: "https://joaquinferrer.example", label: "joaquinferrer.example" },
      { kind: "mastodon", href: "https://mastodon.example/@joaquin", label: "@joaquin@mastodon.example" },
    ],
  },
  {
    slug: "freya-lindqvist",
    name: "Freya Lindqvist",
    pronouns: "she/they",
    role: "Accessibility specialist",
    company: "Oxbow",
    city: "Gothenburg",
    featured: true,
    tone: 1,
    bio: [
      "Freya tests public-sector services with disabled users for a living, and has sat beside more than four hundred people using a screen reader. She trains product teams to run the same tests in an afternoon.",
    ],
    links: [
      { kind: "website", href: "https://freyalindqvist.example", label: "freyalindqvist.example" },
      { kind: "bluesky", href: "https://bsky.example/freyal", label: "@freyal" },
    ],
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    pronouns: "she/her",
    role: "Web performance engineer",
    company: "Marlin Pay",
    city: "Bengaluru",
    featured: true,
    tone: 2,
    bio: [
      "Priya made the Marlin Pay checkout load in under two seconds on a three-year-old Android phone over a 3G connection, and keeps it there. She profiles pages the way other people do crosswords.",
    ],
    links: [
      { kind: "website", href: "https://priyaraman.example", label: "priyaraman.example" },
      { kind: "github", href: "https://github.example/praman", label: "praman on GitHub" },
    ],
  },
  {
    slug: "samir-haddad",
    name: "Samir Haddad",
    pronouns: "he/him",
    role: "Senior product designer",
    company: "Fennel Health",
    city: "Lyon",
    tone: 0,
    bio: [
      "Samir designs the appointment and results screens at Fennel Health, where an empty state can mean a missing test result and a loading spinner can frighten someone. He collects error messages from hospital software.",
    ],
    links: [{ kind: "website", href: "https://samirhaddad.example", label: "samirhaddad.example" }],
  },
  {
    slug: "lotte-de-wit",
    name: "Lotte de Wit",
    pronouns: "she/her",
    role: "Frontend architect",
    company: "Kade Digital",
    city: "Rotterdam",
    tone: 1,
    bio: [
      "Lotte runs one component library that dresses four retail brands, from a discount supermarket to a furniture store. She has strong views on theming and stronger views on documentation nobody reads.",
    ],
    links: [
      { kind: "website", href: "https://lottedewit.example", label: "lottedewit.example" },
      { kind: "github", href: "https://github.example/lottedw", label: "lottedw on GitHub" },
    ],
  },
  {
    slug: "daniel-mensah",
    name: "Daniel Mensah",
    pronouns: "he/him",
    role: "Type designer",
    company: "Keystone Fonts",
    city: "Accra",
    tone: 2,
    bio: [
      "Daniel draws variable typefaces for screens and helps product teams ship them without layout shift. His latest family covers Latin and six West African alphabets.",
    ],
    links: [{ kind: "website", href: "https://danielmensah.example", label: "danielmensah.example" }],
  },
  {
    slug: "marek-novak",
    name: "Marek Novák",
    pronouns: "he/him",
    role: "Engineering manager, design system",
    company: "Wren Systems",
    city: "Brno",
    tone: 0,
    bio: [
      "Marek manages the team behind a design system used by forty product teams, and owns its release notes. He has broken production with a border radius exactly once.",
    ],
    links: [
      { kind: "linkedin", href: "https://linkedin.example/in/mareknovak", label: "Marek Novák on LinkedIn" },
    ],
  },
  {
    slug: "elena-popescu",
    name: "Elena Popescu",
    pronouns: "she/her",
    role: "Interaction designer",
    company: "Dovetail Maps",
    city: "Cluj-Napoca",
    tone: 1,
    bio: [
      "Elena designs dense interfaces for people who read maps for a living: dispatchers, surveyors and ferry planners. She believes most interfaces could show more, not less, if they were better organised.",
    ],
    links: [{ kind: "website", href: "https://elenapopescu.example", label: "elenapopescu.example" }],
  },
  {
    slug: "owen-gallagher",
    name: "Owen Gallagher",
    pronouns: "he/him",
    role: "Rendering engineer",
    company: "Northlight",
    city: "Dublin",
    tone: 2,
    bio: [
      "Owen works on the style and layout engine of an embedded browser that runs on cars, kiosks and televisions. He explains how CSS becomes pixels to anyone who stands still long enough.",
    ],
    links: [
      { kind: "website", href: "https://owengallagher.example", label: "owengallagher.example" },
      { kind: "mastodon", href: "https://mastodon.example/@owen", label: "@owen@mastodon.example" },
    ],
  },
  {
    slug: "noor-al-sayed",
    name: "Noor Al-Sayed",
    pronouns: "she/her",
    role: "Lead content designer",
    company: "Fennel Health",
    city: "Amman",
    tone: 0,
    bio: [
      "Noor writes the words in Fennel Health's product in English and Arabic, and runs its error-message review, where every failure state is read aloud before it ships.",
    ],
    links: [{ kind: "linkedin", href: "https://linkedin.example/in/nooralsayed", label: "Noor Al-Sayed on LinkedIn" }],
  },
  {
    slug: "ruben-achterberg",
    name: "Ruben Achterberg",
    pronouns: "he/him",
    role: "Creative technologist",
    company: "Havenlicht",
    city: "Rotterdam",
    tone: 1,
    bio: [
      "Ruben builds WebGL pieces for museums and harbour festivals, and tests every one on the cheapest phone he can buy at the station. His rule: if it drops a frame there, it does not ship.",
    ],
    links: [
      { kind: "website", href: "https://rubenachterberg.example", label: "rubenachterberg.example" },
      { kind: "github", href: "https://github.example/rubenach", label: "rubenach on GitHub" },
    ],
  },
  {
    slug: "lena-brandt",
    name: "Lena Brandt",
    pronouns: "she/her",
    role: "Programme chair",
    company: "Quorum",
    city: "Hamburg",
    tone: 2,
    bio: [
      "Lena chairs the Quorum programme committee and spent ten years before that leading design at a public broadcaster. She reads every proposal, including the ones written at midnight.",
    ],
    links: [{ kind: "website", href: "https://lenabrandt.example", label: "lenabrandt.example" }],
  },
];
