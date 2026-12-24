# Raster: a Swiss Design architecture studio site

Raster is a site for an architecture practice, in the Swiss Design style (the International Typographic
Style): paper, ink and one cobalt blue, a single neo-grotesk in regular and medium only, a strict 12-column
grid with deliberate asymmetry, caption rows under every image and hairline rules that show the grid rows.
The sample studio, Kanten in Bergen, and every project, person, place and quote are invented sample content.

## What you get

- **Home** (`index.html`): a stair-stepped uppercase headline beside a full-height facade photo with its
  caption row, a studio paragraph and a meta column; six projects placed asymmetrically on the grid; a
  position statement; the process block with a building section that draws itself and four numbered steps;
  a current-work table with phase bars; a cobalt closing band with contact details.
- **Project** (`project.html`): Fjordhus, with a facts row, a wide plate, the brief set in two columns, a
  photo pair with a client quote, a particulars table and a link on.
- **404** (`404.html`).
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to desktop.

## Motion

- Signature: Section A-A through the house draws itself as the Process block scrolls up the screen (anime.js
  line drawing, scroll-linked): cut lines first, then detail, grid axes and labels; once complete, the low
  sun's light swings in through the high window. The row head counts the drawing from 0% to 100%. A line
  once drawn stays drawn.
- Hero: the facade photo arrives as six vertical louvres rising in turn, then the stepped headline slides
  in from its columns (anime.js timeline, once).
- The statement rises line by line, plates and steps arrive once, linked plates lean their photo in on
  hover (Motion).
- Transform and opacity only, plus SVG stroke drawing. Reduced motion: the drawing is complete, no louvres,
  no travel.

## Quick start

1. Edit the copy in `index.html`, `project.html` and `404.html`. The section drawing is plain SVG in
   `index.html` (look for `data-section`): change the paths and labels to your own building.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000) to see the motion. Opened from
   disk, every page still reads in full.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "raster", type "raster"). Change `--accent` to rebrand; the
  closing band uses `--field`.
- Grid and layout: `css/site.css`. Each project plate has its own column span (`.plate--a` to `.plate--f`).
- Photos: `IMAGES.md` lists every slot and how the photos were graded.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion
14.6.0 and anime.js 4.5.0 vendored (no CDN). Licences and checksums: `NOTICE.md`.

## Credits

Font: Instrument Sans (SIL Open Font License 1.1). Photos: Pixabay (demo content, see `IMAGES.md`).
Template by Cardzo, released under the MIT licence in `LICENSE`.
