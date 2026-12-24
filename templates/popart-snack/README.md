# Popshot: a Pop Art drink brand template

Popshot is a brand and shop site for a snack or drink in the Pop Art style: comic panels with heavy black
keylines, Ben-Day dots, caption boxes, speech balloons, starbursts and flat print primaries (red, yellow,
blue). The cans are drawn in code from each flavour's colours. The sample brand is invented: flavours,
prices, nutrition figures and quotes are sample content.

## What you get

- **Home** (`index.html`): comic hero (headline panel and can panel with a POW burst, a speech balloon and a
  flavour picker); three flavour panels; a four-panel "how it's made" strip; quotes as speech balloons; three
  crates with "Add to basket" and a live basket count; a sign-up panel with a working form state; footer.
- **Flavour** (`flavour.html`): product page with the can, price, quantity stepper, add to basket, a nutrition
  table and ingredients, plus the other flavours.
- **404** (`404.html`).
- Light (newsprint) and dark (black stock) themes, phone to desktop.
- Signature motion: POW. The burst punches in, the can jumps and shakes, the balloon pops, and bubbles keep
  fizzing out of the can while it is on screen. The flavour picker squashes the can into new colours; the
  basket count jumps when you add a crate.
- Reduced motion: no fizz and no travel; everything in its final place.

## Quick start

1. Edit `content.js`: flavours (with can colours), crates, prices and copy live there.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000). From disk, every page still
   reads in full.
3. Deploy as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "print": `--red`, `--yellow`, `--blue`; type "pop": Bricolage
  Grotesque and Archivo).
- The basket is kept in this browser only (localStorage) as a demo; connect `wireAdd` in `js/render.js` to
  your shop.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion
14.6.0 and anime.js 4.5.0 vendored (no CDN). Licences and checksums: `NOTICE.md`. Images: `IMAGES.md`.

## Credits

Fonts: Bricolage Grotesque and Archivo (SIL Open Font License 1.1). One Pixabay photo (demo content). Template
by Cardzo, released under the MIT licence in `LICENSE`.
