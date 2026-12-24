# Arch: urban gym template

A site for a strength gym, boxing club or coached studio with a real timetable. The page is a whitewashed railway
arch: stencilled headlines, one sprayed tag, a paste-up poster, stickers and gaffer tape, a black rubber floor for
the bar loader, a chalkboard of personal bests and a drawn map of the viaduct. Sample gym: Arch 9 Barbell, a strength
club in a railway arch (invented: every name, time, price and best is sample content).

Style: Graffiti (family: Bold and expressive). Light and dark themes: the wall at six in the morning, and the same
wall at ten at night. Stickers, posters and plates keep their own colours in both.

## Pages

- `index.html`: the wall hero (headline, poster, stickers, the sprayed ARCH 9 tag), Load the bar, the week's
  timetable with class filters, four coaches, membership boards with a monthly or yearly switch, the PB wall, and
  Find the blue door (map with a passing train, hours, free session form).
- `classes.html`: the five classes with what happens, level, length, coach and every time in the week.
- `404.html`: "This arch is bricked up".

## Edit the content

- **One file for the gym's details:** `js/content.js`. Class types and descriptions, the weekly timetable, coaches,
  plans and prices (monthly and yearly), the plates for the loader, the PB wall and opening hours. Both pages read
  it; `js/render.js` builds the lists.
- Page copy (hero, section heads, address) is in the HTML, one commented block per section.
- Colours and fonts: `css/theme.css`. The ARCH 9 tag is SVG text in `index.html`: change the word in both `<text>`
  lines; `textLength` keeps it the width of the wall.
- Images: `assets/img/` (see `IMAGES.md`).
- The booking form is a sample: it checks the fields, shows a confirmation and sends nothing. Point its `action` at
  your booking tool and remove `data-sample-form`.

## Motion

- Signature, the spray pass (anime.js 4.5.0): the poster is pasted up, the stickers slap on, then ARCH 9 is sprayed
  across the wall in three passes of a rough-edged nozzle (an SVG mask drawn along a zigzag) and the drips run down.
- Load the bar (Motion 14.6.0): each plate button puts a plate on both sleeves with a heavy spring; the sprayed total
  counts up; undo slides the last pair off; buttons disable when a sleeve is full.
- The membership switch counts each price to its new value; a small train crosses the map every eleven seconds.
- Timetable stickers, coaches, price boards and PB rows fade in once (engine `reveal.js`).
- `prefers-reduced-motion: reduce` shows the tag already painted, changes plates and numbers instantly and stops the
  train. Opened from disk (`file://`) the page shows the finished wall; the lists still render.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) to see the motion, or open `index.html` for a
static view. Deploy the folder as is to any static host (Cloudflare Pages, Netlify, GitHub Pages).

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/`), Motion 14.6.0 and
anime.js 4.5.0 (vendored, MIT), Big Shoulders Stencil Display, Rubik Spray Paint and Barlow (OFL, self-hosted).
Photos from Pixabay, demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
