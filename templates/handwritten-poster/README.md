# Low Hum: a Handwritten template for an event poster site

A one-night music event site that looks like a scribbled gig poster: a huge red marker title,
pencil notes in the margins, marker circles and arrows that point at the ticket button, taped-on
photographs, paper ticket stubs and sticky-note questions. The event, bands and venue are
fictional sample content.

**One theme by design:** the poster is paper, so the template ships a single light theme (cream
paper, graphite ink, one marker red, one highlighter yellow). There is no dark mode toggle.

![Home](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): the poster hero, the running order with the headliner marked, what
  the night is (with margin notes and a crossing-out), two ticket stubs, getting there with a
  hand-drawn map, sticky-note questions and a sign-off.
- **Tickets** (`tickets.html`): pick a stub, set how many, add a name and email; the total updates
  and a paper stub appears. Sample only: nothing is charged or sent. Validation messages for a
  missing name or a broken email.
- **404** (`404.html`): "Wrong room".
- Phone to wide desktop, keyboard friendly, reduced motion respected.

## Signature motion

- **Drawn by hand (anime.js):** every marker and pencil mark draws itself the first time it
  reaches the screen: the underline under the title, the circle around the ticket button, the
  arrows, the crossings-out, the star by the headliner, the map. The two title words are slapped
  on first with a small overshoot.
- **Motion:** paper sheets, stubs, cards and sticky notes fade in as they arrive (opacity only,
  so they keep their tilt).
- Reduced motion: every mark is simply there.

## Quick start

1. Serve the folder over http: `python -m http.server 8080`, open http://localhost:8080.
2. Edit the words (below).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: event name, menu, the line-up, the ticket stubs, the sticky notes and the footer.
- Page sections keep their words in the HTML, each marked with an `EDIT:` comment.
- `css/palette.css`: paper, ink, marker red and highlighter yellow.
- `css/type.css`: Permanent Marker (titles), Caveat (notes), Archivo (body, labels, buttons).
- The marks are inline SVG paths with the class `ink`; any new path inside an `svg.mark` is drawn
  on automatically.

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 and anime.js 4.5.0 vendored in
`vendor/`; the Cardzo engine's base tokens in `engine/`. Fonts self-hosted. No trackers, no
runtime CDN. Photographs are Pixabay demo content, recorded with their IDs in IMAGES.md and
NOTICE.md. NOTICE.md lists every third-party file with its SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own
licences (NOTICE.md). The photographs are demo content: replace them with your own.
