# Quiet: a minimal SaaS landing template

Quiet is a landing page for a software product, in the Minimalism style: warm white, near-black text and one
ink-green accent, one type family in two weights, a strict 12-column grid and a lot of space. The product is
the only picture. The sample product, Quill (feedback in, one clear changelog out), is invented: every name,
quote and price is sample content.

## What you get

- **Home** (`index.html`): hero with headline, two calls to action and a drawn product window; three steps;
  a feature with a review panel; a dark quote band; pricing as a three-plan table with a monthly or yearly
  switch; questions (accordion); a sign-up panel with a working form state (empty, error, success); footer.
- **Changelog** (`changelog.html`): the product's own changelog, grouped by month with sticky month labels,
  filterable by New, Improved and Fixed, with an empty state.
- **404** (`404.html`).
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to desktop.
- Signature motion: in the product window, four notes lean toward the changelog and fade as they merge into
  one dated entry, which rises with its "4 sources" count; then the notes wake for the next round. Paused off
  screen and in background tabs. Everything else is quiet: headline words rise once, sections arrive once,
  prices roll when billing changes.
- Reduced motion: everything in its final state, no travel.

## Quick start

1. Edit `content.js`: every word, price and link lives there.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000) to see the motion. Opened from
   disk, every page still reads in full.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "quiet", type "quiet": Onest only). Change `--accent` to rebrand.
- Layout: `css/site.css`.
- The sign-up form is a front-end demo: point its `submit` handler in `js/render.js` (`wireHome`) at your
  email tool.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion
14.6.0 and anime.js 4.5.0 vendored (no CDN). Licences and checksums: `NOTICE.md`. Images: `IMAGES.md`.

## Credits

Font: Onest (SIL Open Font License 1.1). Template by Cardzo, released under the MIT licence in `LICENSE`.
