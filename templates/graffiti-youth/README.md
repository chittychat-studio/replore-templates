# Fresh Coat: a graffiti youth club site

Fresh Coat is a website for a youth club, community centre or after-school project, in the Graffiti style but in
daylight: a freshly whitewashed wall with a faint texture, rollered paint bands with dry ragged edges, halftone
paste-up posters held by tape, round stickers and painted court lines, with sections alternating whitewash and tarmac.
League Gothic for headings, Caveat Brush for short marker notes only, Atkinson Hyperlegible Next for everything people
read. The sample club, Open Wall, and every session, crew, time and phone number are invented sample content.

## What you get

- **Home** (`index.html`): a yellow roller band carrying the headline with a coral sticker and a paste-up poster
  showing how many wall panels are free; "Open tonight" built from the visitor's clock (on now, done, or the next open
  day); four rooms as paste-ups; the wall rota of twelve panels (painted, booked, free) with a claim form that books a
  free panel and remembers it in the browser; the week as five paper slips with an age switch and today marked;
  parents and carers facts with the duty desk; a join form for a young person or a parent with error, sending and
  pass states.
- **What's on** (`whats-on.html`): every session, filtered by day, room and age, with on-now rows and an empty state.
- **404** (`404.html`): "This bit of wall got buffed", the 404 painted over and back again.
- Light (daylight) and dark (after six, strip lights on) themes; follows the system, with a remembered toggle.

## Motion (scroll-driven, Motion 14.6.0 and anime.js 4.5.0)

- Hero (signature): a paint roller sweeps a fresh yellow coat across the wall, then the headline is sprayed on
  letter by letter and the sticker slaps on (anime.js timeline); scrolling away, the poster drifts up and turns
  (Motion `scroll()`).
- Tonight: a green court line paints itself under the heading as you scroll; rows rise in (Motion `inView`).
- Rooms: each paste-up starts tilted and settles flat at its own rate as it crosses the screen (Motion `scroll()`).
- Wall rota: painted panels are rollered in one by one as the wall arrives; a claimed panel pops in yellow.
- This week: the age switch refilters and the sessions rise in again. Other blocks rise once.
- Transform and opacity only. Under reduced motion the wall is already painted and nothing moves.

## Quick start

1. Edit `js/content.js`: club name, hours, address, phone, the four rooms, the parents' facts, the week of sessions
   (day, times, room, ages) and the twelve wall panels. Headlines are in the HTML.
2. Serve the folder (`python -m http.server 8000`, then open http://localhost:8000).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css`. Layout: `css/site.css`. Panel art: `art()` in `js/site.js`.
- The panel booking is saved in the visitor's browser only; the join form only shows its states. Connect both to
  your booking or sign-up tool in `rota()` and `join()` in `js/site.js`.
- Posters are Pixabay demo photos printed as halftones (see `IMAGES.md`); replace them before you publish.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and theme toggle (`engine/`), Motion 14.6.0 (UMD)
and anime.js 4.5.0 (ESM) vendored, no CDN, no trackers. Licences and checksums: `NOTICE.md`.

## Credits

Fonts: League Gothic, Caveat Brush and Atkinson Hyperlegible Next (SIL OFL 1.1). Photos: Pixabay (IDs in
`IMAGES.md`). Panel art, roller and favicon: our own SVG. Template by Cardzo, released under the MIT licence.
