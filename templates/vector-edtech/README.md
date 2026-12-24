# Okapi: a Vector Art template for an edtech platform

A landing site for an online maths and science school, drawn in flat vector art: crisp shapes,
solid outlines and flat offset blocks instead of blurred shadows. The sample brand, Okapi Learn,
is fictional.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): hero with the classroom illustration, how a lesson works, five subject
  tracks as an illustrated bento, a working fraction lesson, the parent report, plans, questions
  and a closing band.
- **Sample lesson** (`lesson.html`): a four-step lesson with a sticky step list, the fraction bars,
  a quick check with feedback and an explain-back note saved in the browser.
- **404** (`404.html`).
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to
  wide desktop, visible focus, reduced motion respected.

## Signature motion

- The hero illustration assembles shape by shape (anime.js timeline), then the loose shapes drift
  on slow, out-of-step loops that pause when the hero leaves the screen.
- The fraction lesson works: "Cut into twelfths" draws the new cut lines, "Add the pieces" fills
  the total bar piece by piece (anime.js).
- The algebra balance settles level and the ramp cart rolls in when they reach the screen
  (anime.js); the parent report meters fill and sections rise in (Motion).
- With reduced motion on, everything is drawn in its final state.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`):
   `python -m http.server 8080`, then open http://localhost:8080.
2. Edit the words (see below) and the colours in `css/palette.css`.
3. Deploy the folder as a static site: Cloudflare Pages, Netlify or GitHub Pages, no build step.

## Editing content

- `content.js`: brand name, logo, menu, header button, plans, questions and footer.
- Page sections keep their words in the HTML, each marked with an `EDIT:` comment, so the pages
  read without JavaScript.
- Colours: `css/palette.css` (light and dark roles plus the four illustration fills).
- Type: `css/type.css` (Lexend for headings and text).
- The drawings are inline SVG in the pages; IMAGES.md lists each one.

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 (UI motion) and anime.js 4.5.0
(sequences) are vendored in `vendor/`. The Cardzo engine's base tokens and theme toggle are in
`engine/`. Lexend is self-hosted. No trackers, no runtime CDN. See NOTICE.md for every
third-party file with its licence and SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own
licences (NOTICE.md). All copy and names are sample content.
