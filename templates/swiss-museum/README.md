# Raster: a Swiss museum site

Raster is a website for a museum or exhibition space, in the Swiss Design style: paper white, ink black, warm grey
and one signal green kept for the open-now block, the active room on the plan, one full stop and the membership band.
A bold neo-grotesk (Schibsted Grotesk) at poster sizes, a legible mono (Atkinson Hyperlegible Mono) for every label,
room and accession number, a strict 12-column grid held asymmetric, black rules and no radius. The sample museum,
Formhaus in Biel, its exhibitions, objects, prices and dates are invented sample content.

## What you get

- **Home** (`index.html`): a fact column (live open/closed status from the visitor's clock, address, admission,
  building) beside the giant year "1957." and the exhibition title, dates and intro, with a tall photograph and caption;
  a floor plan of five rooms with a room list; exhibitions as a typographic table with All / Now / Next / Past tabs
  and an empty state; five collection objects on an asymmetric grid, each opening its record in a dialog; visit
  information (hours with today marked, admission, tours) beside a timed-ticket booking with days, full and past
  slots, steppers, total, validation and a held state; a green membership band with two tiers; footer with today's
  hours and a newsletter field with states.
- **Room guide** (`exhibition.html`): the exhibition header, a sticky room number that changes as you read, a
  progress bar, each room with its text and a photograph or collection object, tours, access and tickets.
- **404** (`404.html`): "This room is closed for rehanging", with the 0 of 404 falling out of its line.
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to desktop.

## Motion (scroll-driven, Motion 14.6.0 and anime.js 4.5.0)

- Hero: the four numerals rise out of their baseline one by one and the green full stop lands last (anime.js); as you
  scroll away the digits part at four different speeds and the photograph drifts in its frame (Motion `scroll()`).
- Floor plan (signature, pinned): the visitor route draws itself across the plan as you scroll (anime.js line
  drawing driven by Motion `scroll()`); each room fills green while you are in it and greys once passed; the room
  list, "room 03 of 05" and the minutes counter follow.
- Exhibitions: the black rule above each row draws from left to right once, rows rise in turn and rise again when a
  tab refilters the table; on desktop a row's photograph follows the pointer.
- Collection: the objects drift at different speeds, so the asymmetric grid shifts as you pass (Motion `scroll()`).
- Membership: the bar under the green band fills as you scroll past it. Other blocks rise once (Motion `inView`).
- Room guide: the room number and progress bar follow the room you are reading.
- Transform and opacity only (plus the route's line drawing). Under reduced motion nothing pins, the plan shows room 03
  with the full dotted route, and every state shows at once. On phones the plan is not pinned.

## Quick start

1. Edit `content.js`: museum name, address, hours (per weekday), admission, the current exhibition, its five rooms,
   the exhibitions table, collection objects, membership tiers and tours. Headlines are in the HTML.
2. Serve the folder (`python -m http.server 8000`, then open http://localhost:8000). Opened from disk the page still
   reads, but the scripted parts need a server.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "formhaus", type "formhaus"). Layout: `css/site.css`.
- The floor plan is inline SVG in `index.html`: each room is a `rect` in `[data-fills]` (in visiting order), the walls
  are one path, and the route is `[data-route]`. Redraw them for your building; the scroll logic adapts to the
  number of rooms in `content.js`.
- Tickets and the newsletter only show their states. Connect the ticket form to your booking system (replace the
  timeout in `tickets()` in `js/site.js`) and the newsletter to your mailing list.
- Photos are Pixabay demo content (see `IMAGES.md`); replace them before you publish.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and theme toggle (`engine/`), Motion 14.6.0 (UMD)
and anime.js 4.5.0 (ESM) vendored, no CDN, no trackers. Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Schibsted Grotesk and Atkinson Hyperlegible Mono (SIL OFL 1.1). Photos: Pixabay (IDs in `IMAGES.md`). Floor
plan and favicon: our own SVG. Template by Cardzo, released under the MIT licence (`LICENSE`).
