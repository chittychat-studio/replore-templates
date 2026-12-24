# Teamhouse: a Vector Art template for a small-company HR app

A landing site for an HR app that covers hiring, onboarding, time off and payroll for companies of ten to two
hundred people. Flat vector art throughout: one 3 px ink outline on every drawn shape, flat fills in cobalt,
marigold, blush and mint on warm paper, and hard offset shadows instead of blur. The sample brand, Teamhouse,
its people, prices and dates are fictional.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): a small office drawn as a cut-away doll's house (meeting room, kitchen, three desks,
  stairs) beside the headline. Then five files you can close (struck through), a pinned first thirty days where
  a desk fills day by day, a working time-off calendar, an org chart with team filters, a payslip that feeds out
  of a slot with a sample pay run, per-person pricing with a team-size slider and a monthly/yearly switch,
  questions, and a marigold closing band whose door opens as you scroll.
- **Sample checklist** (`onboarding.html`): Rui's first week grouped by who does each task (People, IT, Manager,
  Buddy, Rui). Ticking lights one more window of a drawn house, moves the progress bar and names the next task.
  Filters with an empty state, an add-task form with validation, and a reset. Ticks stay in the visitor's own
  browser (localStorage) and the page works without it.
- **404** (`404.html`): an empty desk with a blank name card.
- Light and dark themes: in dark the page goes to a deep ink ground and the rooms stay lit. The toggle remembers
  the choice; otherwise the system setting is followed. Phone to wide desktop, visible focus, reduced motion
  respected.

## Signature motion

- Hero (anime.js timeline, once): the wall clock runs to nine, the new hire walks in through the door to the
  empty Monday desk and sits; the laptop, mug, plant and badge drop onto the desk while the checklist beside
  the drawing ticks. Scrolling on lifts the roof off the house (Motion `scroll()`).
- Scroll-driven sections (Motion): file names are struck through as the row arrives; the first thirty days pin
  while the desk collects day 1, 3, 10 and 30; org chart lines grow from the founder down; the closing door swings open. The payslip prints out of
  its slot when the section arrives, and other sections rise in with `inView`.
- With reduced motion on, everything is drawn in its final state and nothing travels.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`):
   `python -m http.server 8080`, then open http://localhost:8080.
2. Edit the words in `content.js` and the colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: brand, logo, menu, the five files, the thirty-day plan, the team (org chart), the sample
  time-off month, the payslip lines (net pay is worked out from them), plans, questions, the checklist and the
  footer.
- Page-only copy sits in the HTML, marked with `EDIT:` comments.
- The drawings are inline SVG; fills are palette roles (`--cobalt`, `--marigold`, `--blush`, `--mint`,
  `--wall-*`, `--line`), so recolouring `css/palette.css` recolours the art.
- Type: `css/type.css` (Bricolage Grotesque display, Onest text).

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 (UI and scroll motion) and anime.js 4.5.0 (the
hero sequence) are vendored in `vendor/`. The Cardzo engine's base tokens and theme toggle are in `engine/`.
Fonts are self-hosted. No trackers, no runtime CDN. NOTICE.md lists every third-party file.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences
(NOTICE.md). All copy, names, prices and dates are sample content.
