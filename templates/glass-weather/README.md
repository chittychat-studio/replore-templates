# Fairweather: weather app template

A landing site for a weather app, or any app whose product is a calm piece of data. The page is a big sky behind
frosted glass: one layer of glass, always over the photo, never stacked. The hero is seen through a rainy window,
and the forecast panels are working pieces: minute rain bars, ten days on one scale, an hour scrubber and a radar
you can play. Sample app: Fairweather, forecasting for Bergen (invented; every forecast, city line and price is
sample data).

Style: Glassmorphism (family: Tech and future). Light and dark themes: day sky and night sky (the photos crossfade).
Gradients appear only in the sky and the ten-day temperature bars. No violet, no pink.

## Pages

- `index.html`: hero (temperature, the one-line answer, the now card with minute bars and hours), next hour,
  ten days, hour scrubber, rain radar, widgets, plans, get the app, footer.
- `forecast.html`: three sample cities in tabs, each with its own line and an hourly table.
- `404.html`: "Visibility zero. This page is lost in the fog."

## Edit the content

- The forecast lives in `js/forecast.js` (`hours`, `minutes`, `days`) for the scripts. The same numbers are written
  into the HTML, so the page reads without JavaScript. When you wire a weather API, fill `window.FORECAST` from it
  and render the panels from that object.
- Copy: in the HTML, one block per section. Search for "Bergen" and "Fairweather".
- Colours and glass strength: `css/theme.css` (`--glass`, `--glass-edge`, `--glass-line` per theme).
- Rain look: `js/rain.js` (bead count, sizes, runner speed). Intensity follows the first minute of the forecast.
- Radar: the SVG map in `index.html`; frame logic in `js/site.js` (`radar()`).
- Images: `assets/img/` (see `IMAGES.md`).

## Motion

- Signature, rain on the window (canvas 2D): beads gather on the pane and bigger drops run down, collecting beads
  and leaving a clear trail. "Play the next hour" time-lapses the 60 minutes in about 6 s (anime.js 4.5.0): the
  minute bars light in turn, the rain thins and stops at 15:40, and the beads evaporate.
- The next-hour bars grow from the baseline once as the panel arrives (anime.js stagger).
- The hour scrubber darkens the little sky window toward night and warms it at dusk; the radar plays 13 frames.
- Widgets and plans rise in once (Motion 14.6.0 `inView`). The sky crossfades when you switch theme.
- Paused off screen and in hidden tabs. `prefers-reduced-motion: reduce`: one still frame of beads, bars in place,
  the time-lapse jumps straight to dry, no crossfade.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) for the motion, or open `index.html` for a
static view (scrubber, radar, tabs and theme work either way). Deploy the folder to any static host. Browsers without
`backdrop-filter` get a solid frosted colour instead of blur.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`), Motion 14.6.0 and anime.js 4.5.0
(vendored, MIT), Outfit (OFL, self-hosted). Photos from Pixabay, demo content (see `IMAGES.md`). Licences and
checksums: `NOTICE.md`. Template licence: `LICENSE`.
