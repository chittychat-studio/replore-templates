/*
  content.js: the one place to edit Little Lump's words. The header, footer, the hero captions, the week of
  play, plans and questions are rendered from here by js/site.js and js/home.js. Page-only copy sits in the
  HTML, marked with EDIT: comments. Little Lump is a sample brand; the child's name in the weekly note is
  an example.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Little Lump",
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 26c-4-9 3-19 13-19s16 7 13 16c-2 7-9 11-16 10S10 31 8 26Z" fill="var(--tomato)"/><path d="M13 14c3-3 7-4 10-3" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/></svg>',
  nav: [
    { label: "Letters", href: "index.html#play", page: "" },
    { label: "The week", href: "index.html#week", page: "" },
    { label: "Try a lesson", href: "lesson.html", page: "lesson" },
    { label: "For grown-ups", href: "index.html#grown-ups", page: "" },
    { label: "Plans", href: "index.html#plans", page: "" }
  ],
  cta: { label: "Try a lesson", href: "lesson.html" },

  // What each clay piece in the hero says when pressed (same order as PIECES in js/shelf-scene.js).
  sounds: [
    { label: "A", say: "A, as in apple.", speak: "A. A for apple." },
    { label: "b", say: "b, as in boat.", speak: "B. B for boat." },
    { label: "3", say: "Three. One, two, three.", speak: "Three. One, two, three." },
    { label: "c", say: "c, as in cup.", speak: "C. C for cup." },
    { label: "5", say: "Five, like the fingers on one hand.", speak: "Five." }
  ],

  // A week of play (home). img is a clay render in assets/clay/.
  week: [
    { day: "Mon", letter: "s", num: 1, game: "Snake trace", img: "assets/clay/week-s.webp", tone: "mint" },
    { day: "Tue", letter: "a", num: 2, game: "Press and say", img: "assets/clay/week-a.webp", tone: "tomato" },
    { day: "Wed", letter: "t", num: 3, game: "Count the beads", img: "assets/clay/week-t.webp", tone: "butter" },
    { day: "Thu", letter: "p", num: 4, game: "Find the pair", img: "assets/clay/week-p.webp", tone: "sky" },
    { day: "Fri", letter: "i", num: 5, game: "Squish and sort", img: "assets/clay/week-i.webp", tone: "pink" }
  ],

  plans: [
    {
      name: "Free", price: "0", per: "for good",
      blurb: "Every letter and the numbers to ten, one child.",
      items: ["26 letters, 10 numbers", "Press, count and trace games", "Works offline", "No ads, ever"],
      action: "Start free", href: "lesson.html"
    },
    {
      name: "Family", price: "4", per: "a month",
      blurb: "Up to four children, and a short note for you each Sunday.",
      items: ["Everything in Free", "Up to four children", "Numbers to twenty, first words", "A weekly note for grown-ups", "Cancel in two taps"],
      action: "Try Family for 14 days", href: "#plans", featured: true
    }
  ],

  faq: [
    { q: "What age is it for?", a: "Three to six. The first games need no reading at all; the later ones bring in first words. Each child gets their own path, so siblings can play at their own pace." },
    { q: "How long is a session?", a: "About ten minutes. Then a clay pebble rolls on screen and says goodbye, and the app waits for tomorrow. You can change the length in settings." },
    { q: "Are there ads or things to buy?", a: "No. There are no ads, no coins, no buying inside the app and no links out. The only payment is the Family plan, made by a grown-up, behind a grown-up check." },
    { q: "Does it collect data about my child?", a: "Only what it needs to remember progress, kept on the device. No profiles, no tracking, nothing sold. (Sample policy: write your own.)" },
    { q: "Does it work in nurseries and classrooms?", a: "Yes. Family covers four children; for a class, write to us for the classroom plan." }
  ],

  footer: {
    line: "Letters and numbers made of clay, for ages 3 to 6.",
    columns: [
      { title: "Play", links: [{ label: "Letters", href: "index.html#play" }, { label: "The week", href: "index.html#week" }, { label: "Try a lesson", href: "lesson.html" }] },
      { title: "Grown-ups", links: [{ label: "What we never do", href: "index.html#grown-ups" }, { label: "Plans", href: "index.html#plans" }, { label: "Questions", href: "index.html#questions" }] },
      { title: "Contact", links: [{ label: "hello@littlelump.example", href: "mailto:hello@littlelump.example" }] }
    ],
    small: "Sample site made with the Little Lump template. Little Lump is a fictional app; prices and policies are examples."
  }
};
