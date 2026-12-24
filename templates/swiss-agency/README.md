# Raster: a Swiss design studio site

Raster is a website for a design agency, in the Swiss Design style: paper white, black hairlines, one grotesk (Host
Grotesk) from 400 to 800, a strict 12-column grid held with empty columns, captions and index numbers on everything,
and one signal yellow used only as flat fields (a full stop, a bar, a row highlight, the contact band). The sample
studio, Kontur in Basel, its clients, people, dates and projects are invented sample content.

## What you get

- **Home** (`index.html`): the lowercase wordmark across seven columns with a yellow square for its full stop; an
  "On the wall now" index of four posters beside the poster itself, which changes column by column; the studio
  statement and a meta list; six projects on an asymmetric grid, each with a caption row; a ruled disciplines table
  with weeks; a week-by-week process chart with tabs for Identity, Signage and Book; a statement with an outline word
  running under it; the studio with a photo and a numbered list of nine people; a yellow contact band with a brief form.
- **Case study** (`work.html`): title, lead, meta table, the four-poster set with captions, brief, idea, system and a
  specification table.
- **404** (`404.html`): a full-width 404 with the yellow full stop and four ways back.
- Form states: missing fields named in one line, invalid email, sending, sent. Visible focus everywhere; the tabs
  work with arrow keys; the poster carousel has Prev, Next and Pause.
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to desktop.

## Motion

- Signature: the hero poster changes by grid column. The next poster rises in six column strips, left to right, each
  70 ms after the last (anime.js, wall clock). Every 4.5 seconds, or from the index list, Prev and Next; Pause stops
  it, and it stops by itself off screen and in a hidden tab.
- The wordmark's letters rise from their baseline, then the yellow square drops into place (anime.js).
- Process chart: bars grow from their start week; switching the tab moves and resizes every bar (Motion).
- The outline word under the statement runs sideways with the scroll (Motion scroll).
- Sections arrive once (engine reveal). Transform and opacity only. Under reduced motion posters change only when
  asked, bars and words are in place and nothing runs sideways.

## Quick start

1. Edit `content.js`: posters, projects, disciplines, process plans, people, contact details and the case study all
   live there. The posters and covers are drawn by `js/art.js` (SVG in code); swap a project's `art` for a `photo`
   path to use your own image.
2. Serve the folder (`python -m http.server 8000`, then open http://localhost:8000).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "kontur", type "kontur"). Layout and the grid: `css/site.css`.
- The brief form shows its states only. Post it to your form service or inbox in `brief()` in `js/site.js`.
- Poster timing: `4500` (interval) and `stagger(70)` (column delay) in `posters()` in `js/site.js`.
- Photos are demo content from Pixabay (see `IMAGES.md`); replace them before you publish.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0 and
anime.js 4.5.0 vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Font: Host Grotesk (SIL OFL 1.1). Photos: Pixabay (IDs in `IMAGES.md`). Posters, covers, signs, the specimen and the
mark: our own SVG. Template by Cardzo, released under the MIT licence (`LICENSE`).
