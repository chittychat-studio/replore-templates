# Sunfield: glass dashboard template

An operations dashboard in frosted glass over a real photo: a top bar with tabs and a range switch, a live
overview, a chart you can scrub, an energy flow map that follows it, a battery gauge, a grid of assets, a task queue
and a members' table. Sample brand: Sunfield, a community solar co-op with six arrays on farmland (invented; every
number is sample data). The same shell suits any operations or analytics product: swap the data in one file.

Style: Glassmorphism (family: Tech and future). Light and dark: the field by day under milk glass, and the field at
night as a navy and amber duotone under clear glass. One layer of glass over the photo, never glass on glass, and
solid panels where the browser has no backdrop blur.

## Pages

- `index.html`: Overview. Greeting that reads the data ("The arrays are making more than the village uses"), output
  now with the last twelve hours, four totals, today's curve (made against used, with the forecast after the Now
  line), the energy flow map, battery, six arrays, maintenance queue with done toggles, members' credit.
  The Today / 7 days / 30 days switch redraws the totals and the chart.
- `arrays.html`: pick an array; a heat map of every panel (a dead string shows at once), today's output per hour,
  the field team's note and a "Schedule a field visit" action with its done state. `arrays.html#A3` opens one.
- `404.html`: "This panel is in the shade".

## Edit the data

- `js/content.js` is the one file: hourly made and used for today, daily values for the last 7 and 30 days, battery
  size and rate, the carbon factor, arrays, maintenance and members. `clock` sets the dashboard's time: `"13:20"`
  shows the sample as a sunny afternoon; `"live"` follows the visitor's clock.
- `js/data.js` works out everything shown from that file: the battery through the day, where each hour's energy
  went (arrays to homes, battery or grid; battery or grid to homes), totals and carbon avoided. Nothing on screen is
  typed twice.
- `js/render.js` draws the panels and runs the controls. Colours and type: `css/theme.css`. Layout:
  `css/dashboard.css`. Swap the backdrop photos in `assets/img/` (the theme picks `field-day` or `field-night`).

## Motion

- Signature, the energy flow map: dots travel along each live line, as many and as fast as the megawatts on it.
  Scrub the chart (drag, hover or arrow keys) and the flows re-route: at 13:00 the arrays feed homes, battery and
  grid; at 21:00 the battery carries the homes; at 03:00 the grid does. Wall-clock loop, transform only, paused off
  screen and in hidden tabs.
- Scroll (Motion 14.6.0 `scroll`): the field photo drifts slower than the page and a thin sun-coloured progress line
  runs along the top bar.
- Sections (Motion `inView`): each glass panel rises 20 px and fades in once (400 ms), its cards and rows stagger
  50 ms; array output bars and members' share bars grow from zero as they arrive.
- Load (anime.js 4.5.0): the made line draws across the chart, the area fades up, the battery ring fills and the
  totals count up. Two soft light pools drift slowly behind the glass (CSS).
- `prefers-reduced-motion: reduce`: everything in its final state, no travelling dots (line weights still show the
  flows), no parallax, no drift.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) for the motion modules; opened from disk,
every panel, chart and control still works without the motion. Deploy the folder to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/`), Motion 14.6.0 and
anime.js 4.5.0 (vendored, MIT), Manrope (OFL, self-hosted). Photos from Pixabay, demo content (see `IMAGES.md`).
Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
