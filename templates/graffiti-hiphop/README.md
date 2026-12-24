# Shutter: hip-hop artist template

A site for a rapper, producer or band with an album to push. The page is a street at night: a roll-down shop
shutter that goes up on the record, a throw-up title with drips, a setlist taped to the wall, wheatpasted tour
posters and stickers. Sample artist: Dez Mako, debut album "Night Bus Hymns" (invented; every name, venue, date
and price is sample content).

Style: Graffiti (family: Bold and expressive). **One theme by design:** the street at night. The white sections
are posters pasted on that wall, not a light mode, so there is no theme toggle.

## Pages

- `index.html`: hero with the shutter, tape band, tracklist with beat previews and credits, video, tour posters,
  merch with a sample bag, story, mailing list, footer tag.
- `tour.html`: every date with doors and ticket links, filter by region, empty state (North America has no dates
  yet, on purpose, so you can see it).
- `404.html`: "Wrong stop".

## Edit the content

- Copy lives in the HTML, one commented block per section. Search for "Dez Mako" and "Night Bus Hymns".
- Tracks: each `<li data-bpm="...">` in the setlist. `data-bpm` sets the beat preview's tempo. To use real audio
  previews, replace the `beats()` function in `js/enhance.js` with an `<audio>` per row.
- Tour posters: `<li class="poster poster--white|red|yellow|black">`, add `poster--tall` or `poster--wide`; keep the
  wide ones in pairs so the wall fills. Ticket stickers: `stk--out` (sold out), `stk--low` (last few).
- Colours and fonts: `css/theme.css`. Layout: `css/street.css`.
- Images and video: `assets/img/`, `assets/video/` (see `IMAGES.md`).
- The bag and the mailing list are samples: the bag counts and shows a note; the form checks the email and shows a
  thank-you state. Wire them to your shop and email service.

## Motion

- Signature, the shutter (anime.js 4.5.0): a steel shutter with "14.11" sprayed on it covers the hero, judders as
  the lock lets go and rolls up; the red drips run down under the title, the yellow sticker slaps onto the sleeve
  and a faint "Mako" tag appears on the wall.
- Tour posters are pasted up as they reach the screen (Motion 14.6.0 `inView` and `animate`).
- Setlist, credits, video, merch and story rise in once (Motion `inView` with a CSS transition).
- The tape band scrolls slowly; buttons press onto their offset shadow.
- Beat previews: the play buttons make a two-bar drum loop at the track's tempo with the Web Audio API; the row's
  red bar fills while it plays. Press again to stop.
- `prefers-reduced-motion: reduce`: no shutter, no travel, the tape band stands still. The video never autoplays.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) for the motion and audio, or open
`index.html` for a static view. Deploy the folder to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`), Motion 14.6.0 and anime.js 4.5.0
(vendored, MIT), Dela Gothic One, Space Grotesk and Rubik Spray Paint (OFL, self-hosted). Photos and video from
Pixabay, demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
