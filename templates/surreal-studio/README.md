# Oblique: a Surreal design template for a creative studio

A studio site for designers, motion studios and small agencies, in the Surreal design style: calm, uncanny,
plaster and deep green. The hero is an impossible staircase in three.js whose four flights climb forever while a
small clay ball hops up them. Scroll and the plate turns away from the one angle where the stair works, and the gap
in the loop opens. Oblique, its clients and its projects are sample content.

## Pages

- `index.html`: hero with the staircase, statement with inset photographs, a pinned colonnade of five projects with
  filters, disciplines, the four-flight process (the same stair drawn flat, lit as you scroll), the studio with
  today's visiting day, and a brief form with validation, sending and sent states.
- `work.html?p=<slug>`: case study, filled from the project list (brief, angle, what we made, credits, next room).
- `404.html`: the stair seen from the wrong side.

Light and dark themes (system preference, or the toggle in the header, remembered per browser).

## Quick start

No build step. Serve the folder with any static server, for example `python -m http.server 8080`, and open
http://localhost:8080. Deploy the folder as it is to any static host.

## Editing content

All words, links and image paths live in `content.js` (`window.SITE`): the hero, statement, projects (each one also
makes a case study page), filters, disciplines, the four flights, the studio facts and visiting days, the brief form
options and the footer.

- Projects: add or remove items in `projects`; `tags` must match a filter `id`.
- Photographs: replace the files in `assets/img/` (see `IMAGES.md`) and keep the paths, or change them in
  `content.js`.
- The staircase: `js/stair-geom.js` holds the flight lengths (7, 10, 4, 2) and the camera elevation; any lengths work
  as long as the first flight is longer than the third and the second longer than the fourth. Colours per theme are
  in `THEMES` at the top of `js/stair-scene.js`. After changing them, re-render the four `stair-*.webp` fallbacks.
- Colours and type: `css/palette.css` and `css/type.css`.

## The brief form

The form validates in the browser and then shows a sent state; it does not post anywhere yet. In `js/home.js`
(`brief()`), replace the `setTimeout` with a `fetch()` to your form service or your own endpoint.

## Motion

Motion (vendored, `vendor/motion/`) drives one scroll behaviour per section: the hero plate turns, the statement's
photographs open between the words, the work section pins and the colonnade walks past, rules draw under each
discipline, the process stair lights flight by flight, photographs drift in their frames and the footer wordmark
settles letter by letter. The three.js scene is paused off screen and on hidden tabs, its pixel ratio is capped at 2,
and timing uses the wall clock. With reduced motion, every section shows its final state and the stair is a still.

## Stack and credits

HTML, CSS and ES modules; three.js 0.186.1, Motion 14.6.0 and anime.js 4.5.0 (shipped for your own timelines), all
MIT and vendored. Fonts: Source Serif 4, Albert Sans and Martian Mono (SIL OFL 1.1), self-hosted. Photographs are
Pixabay demo content. Every file with its licence and SHA-256 is listed in `NOTICE.md` and `IMAGES.md`.

Template code: MIT licence (`LICENSE`).
