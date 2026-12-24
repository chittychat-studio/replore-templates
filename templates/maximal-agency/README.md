# Racket: a maximalist creative agency site

Racket is a website for a loud creative studio, in the Maximalism style: five flat solids that clash on purpose
(tomato, mint, butter, sky, bubblegum) on paper or on deep indigo with a dot pattern; a heavy grotesk (Bricolage
Grotesque) and a black soft serif (Fraunces) shouting in the same line; stickers with thick ink outlines and hard
shadows; panels with scalloped edges; overlapping layers. The sample studio, Hullabaloo, and every client,
project and quote are invented sample content.

## What you get

- **Home** (`index.html`): a hero that is a sticker sheet (headline words in five colours and two faces, eight
  stickers you can drag, fling, shuffle or tidy, keyboard moves too); selected work as a giant stacked index where
  hovering or focusing a client floods the section with its colour and shows its photo in a cut-out shape (arch,
  circle, scallop, ticket, blob, star); services as four tilted scalloped panels; client quotes as speech bubbles;
  a dark "Say hullo" form with colour chips for project type and budget, validation and a sent state; a checker
  strip and a giant outlined wordmark.
- **Case study** (`case.html`): tags, a big mixed headline, a wide photo, facts, the idea, colour swatches that
  copy their hex, shaped photos, and a link on.
- **404** (`404.html`).
- Light (paper) and dark (indigo) themes, phone to desktop. On phones the stickers live under the headline and
  the work rows show their photos inline.

## Motion

- Signature: the headline words drop in one by one, then the stickers slap down on top in turn (anime.js
  timeline). Every sticker is an anime.js draggable: drag and fling it, it springs to rest inside the hero.
  "Shuffle the stickers" throws them all to new places; "Tidy up" sends them home. Arrow keys move a focused
  sticker (shift for bigger steps).
- Work index: the colour flood is five flat colour layers crossfading (opacity); the shaped photo swaps with a
  small scale and twist (Motion).
- Buttons press into their shadow. Sections arrive once. Transform and opacity only.
- Reduced motion: no drop-ins or throws; stickers still move when you drag them or use the keys.

## Quick start

1. Edit `content.js`: work (client, line, year, colour, shape, photo), services, quotes and the contact chips.
   The headline, sticker words and case study copy are in the HTML.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "racket", type "racket"). The five solids keep their values in both
  themes; change them all at the top of the palette. Layout and stickers: `css/site.css`.
- A sticker's home position and tilt are the `--x`, `--y` and `--r` values on it in `index.html`.
- The contact form only shows a sent state. Post it to your inbox or CRM.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0
and anime.js 4.5.0 vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Bricolage Grotesque and Fraunces (SIL Open Font License 1.1). Photos: Pixabay (demo content, see
`IMAGES.md`). Stickers, shapes and favicon: our own SVG and CSS. Template by Cardzo, released under the MIT licence in
`LICENSE`.
