# Grid: a Swiss Design conference template

Grid is a one-track conference site in the Swiss (International Typographic) style: a strict 12-column grid,
flush-left grotesk type at poster size, red and black on paper, numbered sections and no divider lines.
The sample event, Grid 27, is invented: every name, time, price and figure is sample content.

## What you get

- **Home** (`index.html`): poster hero with date block, intro and live seat bar; 8 speakers with drawn
  geometric portraits; two-day timetable; venue with a drawn site plan, building notes and a photo;
  three ticket tiers; FAQ; contact strip; footer.
- **Programme** (`programme.html`): every session with a short abstract, filterable by kind of session,
  with an empty state, plus the code of conduct.
- **404** (`404.html`).
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to desktop.
- Signature motion: the poster sets itself on load (columns rise, headline lines slide up out of their
  slots, the date block wipes in, the seat bar fills). Speaker portraits assemble as they arrive and shift
  apart on hover. Press **G** (or "Show the grid" in the footer) to lay the 12 columns over any page.
- Reduced motion: everything appears in its final place, no travel.

## Quick start

1. Edit `content.js`: every word, number, link and portrait lives there.
2. Serve the folder over http to see the motion (`python -m http.server 8000`, then open
   http://localhost:8000). Opened straight from disk, every page still reads in full without motion.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command,
   output folder is the template root).

## Customising

- Colours and type: `css/theme.css` (palette "grid" in the engine's role names; Archivo for poster type,
  Hanken Grotesk for text, Martian Mono for labels). Contrast is AA in both themes.
- Layout: `css/site.css`. The grid is 12 columns (`.grid12`); sections place their parts on it.
- Portraits: each speaker's `portrait` in `content.js` is a list of shapes on a 4 x 4 grid (see the comment
  at the top of the file).
- Ticket buttons open an email to the address in `content.js`; point them at your ticket shop instead.

## Stack

Plain HTML, CSS and ES modules, no build step. Engine tokens and motion helpers from the Cardzo engine
(`engine/`), Motion 14.6.0 for UI motion, anime.js 4.5.0 for the hero timeline and portrait staggers, both
vendored (no CDN). Licences and checksums: `NOTICE.md`. Images: `IMAGES.md`.

## Credits

Fonts: Archivo, Hanken Grotesk and Martian Mono (SIL Open Font License 1.1). Venue photo from Pixabay
(demo content, see `IMAGES.md`). Template by Cardzo, released under the MIT licence in `LICENSE`.
