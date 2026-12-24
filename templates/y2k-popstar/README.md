# Kiki Comet: Y2K pop artist template

A site for a pop artist's album campaign, in the print-poster side of Y2K: silver grid paper, a heavy wide name set
across the page, monospace running text up the margins, a black info bar, four-point sparkles, glossy candy pill
buttons and one iridescent CD. Cobalt, sky, lime and a little orange; no pink, no purple, and every word is solid
colour (no chrome or gradient text). Light ("silver poster") and dark ("club night") themes, phone to desktop.
Sample artist: Kiki Comet (fictional).

## Pages

- `index.html`: the poster hero (ticker, name, spinning CD, info bar); the single in a media player frame with a play
  orb and scrubber; the album, whose jewel case opens to show the disc and the liner notes, beside the tracklist and
  a pre-save button; tour dates with region tabs, status pills, tickets and waitlist; the merch table with a bag
  count; the Comet Club sign-up (validation, sending and done states).
- `tour.html`: every date, then doors, ages and access for each venue in expanding rows.
- `404.html`: "Hidden track", a CD on track 00.

## Edit the content

Tracks, tour dates and merch: **`js/content.js`**. Page copy lives in the HTML, one commented block per section. The
album cover is one SVG `<symbol id="cover">` at the top of each page: change it once per page.
Colours and fonts: `css/theme.css`. Layout: `css/site.css`. Motion: `js/site.js`.

Ticket links, pre-save and the club form are demo behaviour: point them at your ticketing, pre-save and mailing list
pages.

## Quick start

1. Edit `js/content.js` and the HTML pages.
2. Serve the folder over http (`python -m http.server 8000`, then open http://localhost:8000). The tracklist and dates
   are drawn by an ES module, which browsers don't load from `file://`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers.
- anime.js 4.5.0 (MIT) for sequences: the hero CD spinning in, the sparkles, the jewel case opening and closing.
- Motion 14.6.0 (MIT) for UI motion: first rise, entrances, tour rows on a region change, the bag bump.
- The Cardzo engine (`engine/`): base tokens, reset, focus and the light/dark switch.
- Fonts: Syne (display), Sora (text) and Space Mono (labels), SIL Open Font License, self-hosted.

Motion is transform and opacity only. Under reduced motion nothing spins or swings, the ticker stops, the case shows
open or closed straight away and the video waits for the play orb.

## Credits

See `NOTICE.md` (libraries, fonts, Pixabay media with IDs and SHA-256) and `IMAGES.md` (every image slot). The photos
and video are demo content. Sample content: Kiki Comet, her songs, guests, venues and prices are fictional.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files keep their own licences.
