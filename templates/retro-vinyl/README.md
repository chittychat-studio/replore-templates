# Side B: Retro 1970s record shop template

A site for an independent vinyl shop with listening booths and Saturday in-store sets, in a late-1970s Retro style:
a rounded geometric display face, inline-line numerals, cream paper with grain, petrol teal, tomato and mustard, hard
offset shadows like printed stickers, and a thin frame around the page. Light ("cream sleeve") and dark ("booth at
night") themes, phone to desktop. Sample brand: Side B Records (fictional).

## Pages

- `index.html`: a sleeve hero with the record sliding out and a rotating sticker; new in the crates (genre filter,
  add to basket); now spinning, a working turntable with a pile of four records, 33/45, play and stop, flip to side B
  and a live tracklist; three listening booths with free and taken hours and a hold state; sell us your records
  (three steps and a grading table); Saturday sets as a gig poster; visit and the Tuesday list (with error, sending
  and done states).
- `crates.html`: every record, filtered by genre and grade, sorted by price or year, with a count, an empty state and
  a basket with a total.
- `404.html`: "This groove skips", a record that jumps back on itself.

## Edit the content

Records, prices, grades, sleeve art and tracklists: **`js/records.js`** (one entry per record; the sleeve is drawn
from a pattern name and three colours). Page copy lives in the HTML, one commented block per section. Booths and
their hours live at the top of the booths block in `js/site.js`.
Colours and fonts: `css/theme.css`. Layout: `css/site.css`. Motion: `js/site.js`.

The basket and the booth hold are demo behaviour (no checkout, nothing is sent). The basket is kept in the visitor's
own browser only.

## Quick start

1. Edit `js/records.js` and the HTML pages.
2. Serve the folder over http (`python -m http.server 8000`, then open http://localhost:8000). The records and the
   deck are drawn by an ES module, which browsers don't load from `file://`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers.
- anime.js 4.5.0 (MIT) for sequences: the hero record sliding out, the sticker, the tonearm swing and needle drop,
  records lifted off and dropped on, the skipping 404 record.
- Motion 14.6.0 (MIT) for UI motion: first rise, entrances, the filter reflow, the basket bump.
- The platter spins on the wall clock at a true 33 or 45 rpm, with a spin-up and a slower run-down.
- The Cardzo engine (`engine/`): base tokens, reset, focus and the light/dark switch.
- Fonts: Righteous (display), Monoton (numerals and the footer word) and Work Sans (text), SIL Open Font License,
  self-hosted.

Motion is transform and opacity only. Under reduced motion nothing spins, slides or swings, and the deck still plays
(the tracklist and timer run).

## Credits

See `NOTICE.md` (libraries, fonts, Pixabay media with IDs and SHA-256) and `IMAGES.md` (every image slot). The photos
and video are demo content. Sample content: Side B, its records, artists, selectors and prices are fictional.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files keep their own licences.
