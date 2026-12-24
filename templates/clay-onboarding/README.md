# Hearth: a Clay Style template for an app onboarding flow

A landing site whose centrepiece is a working onboarding flow, for a shared-home app (chores, groceries and
bills for housemates). Clay Style: soft matte 3D clay objects, pillowy surfaces with a soft top highlight,
28 px radii, buttons pressed into clay that squish when pressed, pastels (peach, mint, powder blue, butter) with
one deep plum anchor. The sample brand, Hearth, its housemates, prices and dates are fictional.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): the headline over a powder-blue stage where the setup card is the real five-step flow
  and a clay house builds beside it as you answer. Then how setup works (five clay pebbles in a groove), chores
  (a clay spinner that picks who takes the bonus job, and a rota you can tick), a shared grocery list with
  validation and an empty state, a plum bills card that splits equally or by room size with shares that add up
  to the penny, two plans, questions and a peach closing band with the finished house.
- **Set up your home** (`setup.html`): the full flow with a move-in date, room sizes, rota cadence and a review,
  beside a large sticky house. Answers carry over from the home hero and stay in the visitor's own browser.
- **404** (`404.html`): an empty clay plot with a "Plot available" sign.
- Light and dark themes (a deep plum evening; the clay keeps its colours). The toggle remembers the choice;
  otherwise the system setting is followed. Phone to wide desktop, visible focus, reduced motion respected.

## Signature motion

- The house (three.js): stage by stage, each piece drops in and squashes like dough when it lands: walls, roof
  and the name sign (the sign shows the name you typed), one pebble per housemate, a window per room, the door,
  bush and flag, then the chimney puffs. It turns slowly, leans toward a fine pointer, and turns further as the
  hero scrolls away (Motion `scroll()`). Paused off screen, pixel ratio capped at 2; a rendered still stays if
  WebGL is missing.
- Scroll-driven sections (Motion): the setup groove fills with the scroll and each pebble presses in as the fill
  reaches it; the hero's clay ring and pill drift; the bills coin rolls; other sections rise in with `inView`.
- The spinner (anime.js): a small wind-up, a long ease-out spin and a settle on the chosen housemate.
- With reduced motion on, the house shows its final pose for each step and nothing travels.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`):
   `python -m http.server 8080`, then open http://localhost:8080.
2. Edit the words in `content.js` and the colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: brand, logo, menu, housemate colours, the setup defaults and chore list, the five steps, the
  sample house (rota, bonus job, groceries, bills and room sizes), plans, questions and footer.
- The flow's steps and checks live in `js/flow.js`; the house's pieces and colours in `js/house.js` (`C`).
- Page-only copy sits in the HTML, marked with `EDIT:` comments.
- Type: `css/type.css` (Rubik display, Figtree text).

## Stack

Plain HTML, CSS and ES modules, no build step. three.js 0.186.1 (the house), Motion 14.6.0 (UI and scroll
motion) and anime.js 4.5.0 (the spinner) are vendored in `vendor/`. The Cardzo engine's base tokens and theme
toggle are in `engine/`. Fonts are self-hosted. No trackers, no runtime CDN, no account code (the flow keeps
answers in the browser and creates nothing). NOTICE.md lists every third-party file.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences
(NOTICE.md). All names, prices and dates are sample content.
