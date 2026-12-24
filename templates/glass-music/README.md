# Driftline: glass music player template

A landing site for a music player app, in frosted glass over a living colour field. The hero is a working player:
switch the record and the whole page (the colour field behind the glass, the cover's glow, the accent on lyrics,
equaliser and section labels) fades to that cover's light. Sample brand: Driftline, a player for people who own
their music (invented; every artist, album, lyric and price is sample content).

Style: Glassmorphism (family: Tech and future). Light and dark: a pale day field under milk glass, and the record's
colours over ink at night. Glass sits over colour, never glass on glass, with solid panels where the browser has no
backdrop blur.

## Pages

- `index.html`: hero player (four records, play, previous and next, live spectrum, scrubber), lyrics that keep time
  (timestamped lines, the current one lit in the record's colour as you scroll), gapless and crossfade (drag to set
  the overlap and watch the next song move under the last), a real ten-band equaliser with presets, the library
  shelf, Free and Plus plans, and Get the app.
- `album.html`: one album with a tracklist that plays, a record picker and more records. `album.html?id=red-signal`
  opens one.
- `404.html`: a waveform with a gap where the song never finished.

## Edit the content

- `js/content.js` is the one file for records (title, artist, cover, the three colours of its light, the loop's
  key and tempo, tracklist), the lyrics, equaliser presets and the library shelf.
- Colours and type: `css/theme.css`. Layout: `css/site.css` and `css/pages.css`.
- Covers: `assets/img/`, square WebP about 720 px. See `IMAGES.md`.

## Motion

- Signature: every record brings its own light. Switching record crossfades the colour field (opacity only) and the
  accent, and the cover swaps with a short scale and fade (Motion).
- Sound: press play and a short loop generated in the browser (Web Audio, `js/synth.js`) drives the spectrum bars
  from a live analyser; the ten equaliser sliders are real peaking filters on that sound.
- Scroll (Motion `scroll`): the lyric panel pins and the current line walks down it with the scroll; the library
  shelf slides sideways as its section passes; on the album page the sticky cover turns slightly as the tracklist
  passes under it.
- Sections (Motion `inView`): each section rises 20 px and fades in once (400 ms, children 60 ms apart).
- Load (anime.js): the hero text and player arrive in one short sequence.
- `prefers-reduced-motion: reduce`: no intro, no pinning (all lyric lines shown), the shelf and cover stay put.
  Sound only plays when asked.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) so the ES modules load; opened from disk the
pages still read in full without the motion. Deploy the folder to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`), Motion 14.6.0 and anime.js 4.5.0
(vendored, MIT), Instrument Serif, Albert Sans and Atkinson Hyperlegible Mono (OFL, self-hosted). Covers from
Pixabay, demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
