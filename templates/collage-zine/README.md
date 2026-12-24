# Foldover: photocopy zine template

A site for a zine, small press or indie magazine. The page is a cutting table: a photocopied cover with a
ransom-note masthead, halftone photos with riso pink and yellow overprints slightly out of register, torn sheets,
tape, staples and a typewriter voice. Sample zine: Foldover, a quarterly about walking a city slowly, issue 07
"Bus Stops" (invented; every name, shop, date and price is sample content).

Style: Collage Art (family: Bold and expressive). Light and dark themes: the cutting table by day and the copy shop
after closing. The paper objects keep their newsprint and inks in both, like real paper would.

## Pages

- `index.html`: hero (intro, the issue 07 cover, a contents slip), a spread viewer with six spreads, the full
  contents table, back issues shelf, call for submissions, stockists, subscribe slips and form, footer.
- `archive.html`: every issue with stories and stock, filter by in stock or sold out (with an empty state).
- `404.html`: "This page came loose from the staples".

## Edit the content

- Copy lives in the HTML, one commented block per section (`<!-- p.03 Inside -->` and so on). Search for
  "Foldover" to find the name.
- Spreads: each `<article class="spread" data-spread>` has a left and a right `.page`. Add or remove articles; the
  counter updates itself.
- Ransom letters: each letter is a `<span class="rl rl--a">` (styles `a` to `e`: black slab, serif outline, pink,
  yellow, white with a hard shadow), tilted by `--r`.
- Riso overprint: put a `<span class="print__over">` before an image with the same file as its `mask-image`; add
  `print__over--y` for yellow.
- Colours and fonts: `css/theme.css`. Torn edges: `css/edges.css` (`tear-b1` to `tear-b3`, `tear-t1`, `tear-t2`,
  `tear-r1`, `tear-all1` to `tear-all3`).
- Images: `assets/img/` (see `IMAGES.md`). The halftone is baked into the image: black dots on a transparent
  background, so the paper colour shows through.
- The subscribe form is a sample: it checks the email, shows a thank-you state and sends nothing. Point its
  `action` at your checkout or form service and remove `data-sample-form`.

## Motion

- Signature, cut and stamp (anime.js 4.5.0): the crosswalk scrap and the bus ticket slide in under and over the
  cover, the eight letters of FOLDOVER drop on one by one at their own angles, the tape goes on, and the pink
  "Issue 07" stamp thumps down and nudges the cover.
- The spread viewer (Motion 14.6.0): Previous and Next turn the spread with a small page-turn tilt; arrow keys and
  swipes work. Without scripts every spread is shown in a column.
- Sheets, slips, covers and stockists rise in once as they reach the screen (Motion `inView` with a CSS transition).
- Hover: covers straighten and lift; buttons press flat onto their pink shadow.
- `prefers-reduced-motion: reduce` turns all of it off; the viewer swaps spreads instantly. Opened from disk
  (`file://`) the page shows the finished cover with no motion.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) to see the motion, or open `index.html` for a
static view. Deploy the folder as is to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`), Motion 14.6.0 and anime.js 4.5.0
(vendored, MIT), Anton, Courier Prime, Young Serif and Bricolage Grotesque (OFL, self-hosted). Photos from Pixabay,
demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
