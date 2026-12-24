# Cut-up: indie band template

A site for an indie band with a record and a tour to sell. The page is a cut-and-paste record sleeve: photo strips
glued slightly out of line, the band name on torn paper strips, a ticket stub, tape, a lined lyric scrap, a setlist,
a kraft-paper merch table and an envelope for the mailing list. Sample band: Saltmarsh Radio, a four-piece from the
salt marsh coast, with a second album "Weather for Two" and twelve winter dates (invented: every name, town, venue,
date and price is sample content).

Style: Collage Art (family: Bold and expressive). Light and dark themes: sugar paper on a kitchen table by day,
black card under one lamp at night. The paper objects keep their own cream, black and orange in both.

## Pages

- `index.html`: the poster hero (sleeve, band name strips, next-show stub), the next six dates as taped paper
  strips, the record with its re-cuttable sleeve, tracklist and first verses, the live clip with a taped setlist,
  the band (instruments, not faces), the merch table with a sample bag, Letters from the van (sign-up), footer.
- `tour.html`: all twelve dates with filters (tickets left, few left, sold out, festivals, with an empty state)
  and past shows as ticket stubs.
- `404.html`: "This page fell out of the sleeve".

## Edit the content

- **One file for the band's details:** `js/content.js`. Tour dates (with status and kind), past shows, the ten
  songs (title, length, first verse and the four photo strips that make each song's sleeve), the band members and
  the merch. Both pages read it; `js/render.js` builds the lists.
- Page copy (hero, section heads, intros, the setlist) is in the HTML, one commented block per section.
- Colours and fonts: `css/theme.css`. Torn edges: `css/edges.css` (`torn-strip1` to `4` for strips torn top and
  bottom, `torn-all1` to `4` for scraps torn all round, `torn-bot1` and `2` for a torn bottom only).
- Images: `assets/img/` (see `IMAGES.md`). Sleeve strips are 1040 x 280; band photos 720 x 860.
- Tickets links point to `#`: set each one to your ticket seller. The mailing list form is a sample: it checks the
  email, shows a thank-you state and sends nothing. Point its `action` at your list provider and remove
  `data-sample-form`. The merch bag is a sample too: it remembers picks in this browser and charges nothing.

## Motion

- Signature, the cut-up (anime.js 4.5.0): on load the four photo strips slide in from alternating sides and land
  out of register to make the sleeve, SALTMARSH and RADIO are slapped down on their torn strips, the tape goes on,
  the ticket stub drops in and a pen arrow draws itself toward the sleeve.
- The re-cut (Motion 14.6.0): choose a song and the old strips slide out sideways while that song's own strips
  slide in from the other side at new offsets; its first verse appears on the lyric scrap.
- Tour strips, band photos and merch fade in once as they reach the screen (engine `reveal.js`).
- The live clip plays muted only while it is on screen, with a Play / Pause button.
- `prefers-reduced-motion: reduce` turns all of it off: strips swap instantly and the clip waits for its button.
  Opened from disk (`file://`) the page shows the finished poster with no motion; the lists still render.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) to see the motion, or open `index.html` for a
static view. Deploy the folder as is to any static host (Cloudflare Pages, Netlify, GitHub Pages).

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/`), Motion 14.6.0 and
anime.js 4.5.0 (vendored, MIT), Archivo and Instrument Serif (OFL, self-hosted). Photos and the clip from Pixabay,
demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
