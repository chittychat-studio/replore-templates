# Hothouse: a maximalist music festival template

Hothouse is a festival site in the Maximalism style: poster type at full width, four clashing flat brights
(hot pink, acid lime, electric blue, signal orange) on cream or night black, star stickers, tickers, rotated
photo cut-outs and a lineup set like a printed poster. The sample festival is invented: every act, stage,
price and place is sample content. Photos and video are Pixabay demo media, turned into duotones.

## What you get

- **Home** (`index.html`): ticker; the poster hero (giant HOT HOUSE, italic strap, stage-light video, star
  stickers, dates, two calls to action); a tilted act band; the lineup as a poster with Friday, Saturday and
  Sunday tabs; four stages in a bento of colour blocks; a collage of last year; ticket stubs with a tear line;
  good-to-know facts; a sign-up block with a working form state; a footer with a giant wordmark.
- **Lineup** (`lineup.html`): every act A to Z, filterable by day, with headliners in their day's colour and
  an empty state.
- **404** (`404.html`).
- Light (cream) and dark (night) themes, phone to desktop.
- Signature motion: the poster slams together on load (HOT drops in, HOUSE slides across, the strap stamps on,
  the stickers punch in); stickers lean toward the pointer; tickers run (paused on hover); the new day's
  poster pops in; videos play only on screen.
- Reduced motion: no slam, no tickers, no video playback; everything in its final place.

## Quick start

1. Edit `content.js`: acts, days, stages, prices and media live there.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000). From disk, every page still
   reads in full.
3. Deploy as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "riot": `--pink`, `--acid`, `--blue`, `--orange`; type "riot":
  Archivo at 62% width and Instrument Serif italic).
- Layout: `css/site.css`. Media: `IMAGES.md`.
- Ticket buttons open an email; point them at your ticket shop.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion
14.6.0 and anime.js 4.5.0 vendored (no CDN). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Archivo and Instrument Serif (SIL Open Font License 1.1). Photos and video: Pixabay (demo content).
Template by Cardzo, released under the MIT licence in `LICENSE`.
