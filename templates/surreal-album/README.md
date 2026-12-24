# Salt Hours: a Surreal album site template

A landing site for one album, in the Surreal style: calm, uncanny, one impossible object. A giant record stands in a
real salt-flat photograph exactly where the sun goes down, lit only at its rim and throwing a long shadow across
the salt. Switch to the dark theme and it stands half sunk in a still lake under the Milky Way, and the water
completes its circle. Sample artist: Mira Vale (fictional).

## What you get
- `index.html`: hero scene, statement, tracklist with twenty-second browser-made sketches (the sky behind the list
  changes per track), vinyl pre-order with three editions (the record slides back into the sleeve and comes out in
  the new colour), liner-notes teaser, tour table with ticket states, lyric band, mailing list with states.
- `notes.html`: liner notes: an essay, track by track with lyric lines and a side list that follows your reading,
  credits.
- `404.html`: "This hour is not on the record".
- Light (dusk) and dark (night) themes, phone to desktop, reduced motion respected, keyboard friendly.

## Quick start
No build step. Serve the folder with any static server, for example `python -m http.server 8080`, and open
http://localhost:8080. Deploy by uploading the folder to any static host.

## Edit content
- Words and sample data (menu, tracks with their sky colours, sketch chords, places, notes and lyric lines,
  editions, tour, credits, footer): `content.js`.
- Page-only copy sits in the HTML, marked with `EDIT:` comments.
- Colours: `css/palette.css`. Type: `css/type.css`. Layout and look: `css/site.css`.
- The hero: `js/record-scene.js` (IMAGES.md says how to move the record onto your own photograph).
- Real audio: replace `play()` in `js/sketch-audio.js` with an audio element per track; the progress line and
  sky change keep working through the same callbacks.

## Stack
Plain HTML, CSS and ES modules. Motion 14.6.0 and anime.js 4.5.0 vendored in `vendor/` (MIT); Canvas 2D for the
hero (a backlit record is a silhouette, so a carefully lit flat disc reads as real where a 3D material would look
pasted on); self-hosted OFL fonts (Instrument Serif, Hanken Grotesk, IBM Plex Mono); Cardzo engine tokens in
`engine/`. No trackers, no CDN at runtime.

## Credits and licence
Template code: MIT licence (`LICENSE`). Libraries, fonts and photographs: see `NOTICE.md` and
`IMAGES.md`. The photographs are Pixabay demo content; replace them with your own before launch. Mira Vale, the
album, the label, venues, people and prices are sample content. Nothing is sent or charged by the forms.
