# Margin: a minimal developer portfolio

Margin is a portfolio for an independent engineer, in the Minimalism style: paper white, ink and one vermilion
accent, one grotesk in two weights with a small monospace for labels, a 12-column grid and a lot of empty
paper. The name sits at the foot of the first screen; the work is a typographic index, not a card grid. The
sample person, Ines Varga, and every client, project, date and quote are invented sample content.

## What you get

- **Home** (`index.html`): a hero anchored to the bottom of the screen (the name at poster size, a role line,
  two text links, social links in the left margin) with a "Now" panel showing live local time and
  availability; a five-row work index; a black band of three working principles; writing; about with an
  experience table and tools; a contact block with the address at display size and a copy button (copied and
  blocked states).
- **Case study** (`tidewater.html`): facts row, a wide photo, sticky contents that follow the section in view,
  code, a pull statement, outcomes, and a link on to the notes. Reading progress bar.
- **Notes** (`note.html?n=merge|clocks|queue|estimate`): one article page for all four notes, with the others
  listed beside it and a not-found state for an unknown note.
- **404** (`404.html`).
- Light and dark themes (follows the system, with a toggle that remembers the choice; the principles band
  flips to paper in dark), phone to desktop.

## Motion

- Signature: in the work index, a black and white preview trails a mouse pointer on a soft spring, leans a
  little with the pointer's speed, and wipes to the next project's photo as you move between rows (Motion).
  Touch screens show the photo inline under each row instead.
- Hero: the Now panel's lines arrive in order, the availability dot lands with one beat, the side copy and
  margin links follow (anime.js timeline, once); the name rises line by line (engine split-text).
- Sections arrive once as they scroll in; inner pages have a reading progress bar and live contents.
- Transform and opacity only. Reduced motion: no trailing preview, no travel, everything in its final state.

## Quick start

1. Edit the copy in the HTML pages (`index.html`, `tidewater.html`, `404.html`); the four notes live in
   `js/notes.js`. The live clock's time zone is the `data-tz` attribute on the clock in `index.html`.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000) to see the motion. Opened from
   disk, every page still reads in full except the extra notes.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "margin", type "margin"). Change `--accent` and `--accent-text`
  to rebrand; keep the accent for small things.
- Layout: `css/site.css`. Photos: `IMAGES.md` lists every slot and how the photos were toned.
- To add a case study, copy `tidewater.html`, then turn the project's row in the index into a link like row 01.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion
14.6.0 and anime.js 4.5.0 vendored (no CDN). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Host Grotesk and Martian Mono (SIL Open Font License 1.1). Photos: Pixabay (demo content, see
`IMAGES.md`). Template by Cardzo, released under the MIT licence in `LICENSE`.
