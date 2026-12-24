# Fernbank: a Vector Art template for a beginner money app

A landing site for a money app that teaches people with their first job how to split a paycheck,
build a safety fund and understand investing. Flat vector art throughout: one dark outline on every
drawn shape, flat fills, hard offset shadows instead of blur. The sample brand, Fernbank, is fictional,
and every amount on the site is an example, not financial advice.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): a two-line headline over an edge-to-edge panorama (envelope, coin arcs,
  three jars), a working three-jar split tool, a ten-stop lesson road, a jargon-to-plain-English list,
  a compound-growth coin chart with real maths, two plans, questions and a coral closing band.
- **Safety fund planner** (`fund.html`): essentials, months, savings and monthly amount in; goal,
  months to goal and a jar that fills out. Every field validates (empty, not a number, zero).
- **404** (`404.html`).
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to wide
  desktop, visible focus, reduced motion respected.

## Signature motion

- Hero (anime.js timeline): the pieces pop in, the envelope flap opens, three coins fly along their
  dotted arcs into Bills, Life and Later, each jar fills to its share and bumps, then a sapling unfurls
  from Later. After that a coin flies every few seconds; the loop pauses off screen.
- Split tool (Motion): the sliders always add up to 100%; the jars fill on a spring.
- Lesson road stops pop in order; coin stacks drop onto the chart when it comes into view or when you
  change the years (Motion).
- With reduced motion on, everything is drawn in its final state.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`):
   `python -m http.server 8080`, then open http://localhost:8080.
2. Edit the words (see below) and the colours in `css/palette.css`.
3. Deploy the folder as a static site: Cloudflare Pages, Netlify or GitHub Pages, no build step.

## Editing content

- `content.js`: brand, logo, menu, header button, the ten lessons, the jargon list, plans, questions
  and footer.
- Page sections keep their words in the HTML, each marked with an `EDIT:` comment.
- The chart's example ($100 a month at 5%) is in `js/home.js` (`patience`); the hero jar levels are
  `LEVELS` in the same file.
- Colours: `css/palette.css`. Type: `css/type.css` (Gabarito display, Rethink Sans text).

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 (UI motion) and anime.js 4.5.0
(sequences) are vendored in `vendor/`. The Cardzo engine's base tokens and theme toggle are in
`engine/`. Fonts are self-hosted. No trackers, no runtime CDN. NOTICE.md lists every third-party file
with its licence and SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences
(NOTICE.md). All copy and names are sample content.
