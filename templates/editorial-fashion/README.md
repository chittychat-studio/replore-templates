# Issue: an editorial fashion site

Issue is a website for a fashion label, set as a magazine issue, in the Editorial style: bone paper, ink black, warm
grey and one lacquer red taken from the photographs, kept for the issue number, the look numbers, the drop cap, the
thread and the sold-out marks. A high-contrast Didone (Bodoni Moda, roman and italic) does the shouting; a quiet sans
(Rethink Sans) sets everything else, with hairline rules and a caption under every picture. The sample label, Oriel in
Antwerp, its pieces, mills, prices and dates are invented sample content. Photographs are cropped at the collar so no
face shows.

## What you get

- **Home** (`index.html`): a cover with the masthead set edge to edge, the issue line, the collection title and five
  cover lines with page numbers that jump to their sections, beside the cover photograph; a pinned lookbook of six
  looks; the editor's letter with a pull quote and a red drop cap; three cloths with a red thread stitched across
  them; eight pieces as a ruled list with filters, sizes, few-left and sold-out states, a waiting list and a size guide
  in centimetres or inches; a fittings form (piece, size, day, time) with error, sending and booked states; footer
  with stockists and a newsletter field with states.
- **Look** (`look.html?l=02`): one look as a product page: main photograph, a cloth detail and the next look, number,
  name, price and stock, notes, cloth and mill, size choice, "Book a fitting" (opens the home form with the piece
  chosen) and "Keep for my fitting" (remembered in the browser), previous and next looks, and a not-in-this-issue
  state for an unknown number.
- **404** (`404.html`): "This page was torn out before print", with a 0 that keeps slipping.
- Light and night edition (dark) themes: follows the system, with a toggle that remembers the choice. Phone to desktop.

## Motion (scroll-driven, Motion 14.6.0 and anime.js 4.5.0)

- Cover: the masthead rises letter by letter (anime.js); as you scroll the letters lift at slightly different speeds
  and the photograph drifts in its frame (Motion `scroll()`).
- Lookbook (signature, pinned): each look's photograph lays down over the last as you scroll and the one beneath
  settles back; the red look number rolls to the next digit, the details change, and the six ticks under the frame
  follow and jump to a look when pressed.
- Letter: the pull quote is read word by word as it passes the middle of the screen.
- Cloth: a lacquer red thread stitches across the three swatches (anime.js line drawing driven by Motion `scroll()`),
  and the swatches drift at three speeds.
- Pieces: the filter chips refilter the list and the rows rise again. Other blocks rise once (Motion `inView`).
- Look page: the photograph settles from 110% as you scroll.
- Transform and opacity only (plus the thread's line drawing). Under reduced motion and on phones nothing pins: the
  looks become a two-column list, the quote and the thread show in full.

## Quick start

1. Edit `content.js`: brand, issue, season, cover lines, the six looks, the letter, the cloths, the pieces (sizes,
   stock: `in`, `low` or `out`), the size chart, stockists and fitting times. Section headings are in `index.html`.
2. Serve the folder (`python -m http.server 8000`, then open http://localhost:8000). Opened from disk the page still
   reads, but the scripted parts need a server.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "oriel", type "oriel"). Layout: `css/site.css`.
- The masthead fits its width automatically, so a longer brand name still runs edge to edge.
- The fittings form and newsletter only show their states. Connect them to your booking tool and mailing list in
  `fittings()` and `shared()` in `js/site.js`. The waiting list opens an email to the studio.
- Photos are Pixabay demo content (see `IMAGES.md`); replace them with your own before you publish.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and theme toggle (`engine/`), Motion 14.6.0 (UMD)
and anime.js 4.5.0 (ESM) vendored, no CDN, no trackers. Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Bodoni Moda and Rethink Sans (SIL OFL 1.1). Photos: Pixabay (IDs in `IMAGES.md`). The thread and favicon: our
own SVG. Template by Cardzo, released under the MIT licence (`LICENSE`).
