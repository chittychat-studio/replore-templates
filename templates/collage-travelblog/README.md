# Far Margins: travel journal template

A site for a travel blog, slow-travel writer or trip newsletter. The page is a writing desk: a torn paper map with
photo postage stamps along a dotted route, red postmarks, a train ticket and a luggage tag; a postcard you can turn
over; trips as kraft luggage tags on a line; a ruled journal; a packing list that slides out of an envelope.
Sample blog: Far Margins, two writers who travel without flying (invented; every name, trip, price and figure is
sample content).

Style: Collage Art (family: Bold and expressive). Light and dark themes: the desk by day and the same desk under a
lamp at night. Paper objects keep their paper colours in both, as real paper would.

## Pages

- `index.html`: hero (intro and the trip collage), 01 latest dispatch (postcard with a "Turn it over" control and
  key figures), 02 trips (six luggage tags with filters and an empty state), 03 journal (six ruled entries),
  04 packing (a working checklist that adds up weight), 05 postcard club (sign-up with states), footer.
- `journal.html`: one trip story: title, figures, torn lead photo, the route as nine day stamps, long text with a
  drop cap and taped pull quote, a sticky cost receipt, a photo pair, previous and next links, reading progress line.
- `404.html`: "This page missed its connection", with a departures board.

## Edit the content

- Copy lives in the HTML, one commented block per section. Search for "Far Margins" to change the name.
- Hero collage: three `<figure class="fm-stamp">` (photo, caption, day), three postmark `<svg>` (town round the
  ring in the `textPath`, date in `.fm-postmark__date`), the `.fm-ticket` and the `.fm-tag`. The dotted route is one
  SVG path in `.fm-route`; if you move a stamp, move the path through it too (both use the 740x640 box).
- Trips: each `<li class="fm-ltag">` has `data-kind` (any of `rail sea foot africa`, space separated) used by the
  filter chips, `--drop` (string length) and `--r` (tilt). Add a chip with a matching `data-filter` for a new kind.
- Packing list: each checkbox's `value` is its weight in grams; the totals update themselves.
- Colours and fonts: `css/theme.css`. Torn edges: `css/edges.css` (`fm-strip1` to `4`, `fm-all1` to `4`, `fm-bot1`
  and `2`).
- Images: `assets/img/` (see `IMAGES.md` for sizes and sources).
- The sign-up form is a sample: it checks the email, shows a thank-you state and sends nothing. Point its `action` at
  your form service and remove `data-sample-form`.

## Motion

- Signature, route and postmarks (anime.js 4.5.0, `js/hero.js`): the red dotted route draws itself across the map
  from the bottom left, reaching the three stamps in trip order; as it reaches each one the postmark thumps down and
  the stamp gives under it. About three seconds, once, on wall-clock time.
- The postcard rises in as it reaches the screen and lifts as it turns over (Motion 14.6.0); the turn itself is a
  3D flip in CSS. Trip tags lift away when filtered out; journal rows and texts reveal once (engine `reveal.js`).
- Reading progress on the story page uses Motion `scroll`.
- `prefers-reduced-motion: reduce` turns all of it off and shows the finished collage. Opened from disk
  (`file://`) the page shows the finished collage with no motion.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) to see the motion, or open `index.html` for a
static view. Deploy the folder as is to any static host.

## Stack and credits

Plain HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/`). Motion 14.6.0 and
anime.js 4.5.0 (MIT), vendored in `engine/vendor/`. Fonts (OFL): DM Serif Display, DM Mono, Figtree. Photos:
Pixabay demo content. Full list with SHA-256 in `NOTICE.md`. Template code: MIT licence (`LICENSE`).
