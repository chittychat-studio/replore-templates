# Clay and Fern: a Bohemian template for a yoga studio

A site for a small yoga studio in a converted pottery, in an earthy Bohemian style: flat cut-paper
shapes in clay, terracotta and olive that frame the type, photographs in tall arches, a flared
calligraphic display serif and wide-tracked labels, and one woven stripe above the footer. The
studio, its teachers and prices are fictional sample content.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): hero with the cut-paper composition, three ways to practise (arch
  cards), this week's classes, the room, three teachers (shown by their hands and objects, never
  faces), prices on a clay band, and a visit section with a drawn map.
- **Timetable** (`timetable.html`): the week as a real table with class filters and a sample
  booking toggle, plus an empty state for filters with no classes.
- **404** (`404.html`).
- Light and dark (follows the system; the toggle remembers), phone to wide desktop, keyboard
  friendly, reduced motion respected.

## Signature motion

- **The cut-paper hero (anime.js):** the arch photo rises in, the three rainbow arcs draw on, the
  half sun rises from behind the arch, the leaf is laid down with a turn and the pebble drops into
  place. Then each shape breathes very slowly (scale 1 to 1.025) on its own period.
- **Motion:** the small cut shapes drift a little with scroll, sections rise in, timetable rows
  fade when a filter changes.
- Reduced motion: every shape is placed at once and stays still.

## Quick start

1. Serve the folder over http: `python -m http.server 8080`, open http://localhost:8080.
2. Edit the words (below) and colours (`css/palette.css`).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: studio name, menu, the classes, the weekly timetable (used on both pages),
  prices and footer.
- Page sections keep their words in the HTML, each marked with an `EDIT:` comment.
- `css/palette.css`: light and dark roles plus the four cut-paper colours.
- `css/type.css`: Italiana (display) and Karla (text).
- Photographs: `assets/photos/` (see IMAGES.md).

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 and anime.js 4.5.0 vendored in
`vendor/`; the Cardzo engine's base tokens and theme toggle in `engine/`. Fonts self-hosted. No
trackers, no runtime CDN. Photographs are Pixabay demo content, recorded with their IDs in
IMAGES.md and NOTICE.md. NOTICE.md lists every third-party file with its SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own
licences (NOTICE.md). The photographs are demo content: replace them with your own.
