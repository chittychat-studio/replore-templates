# Perigee: space startup template

A landing site for a rideshare-to-orbit company: the sample brand Perigee Rideshare books small satellites onto
shared launches. Futuristic style: deep-space black or a clean-room light theme, hairline frames with corner
crosshairs, very wide Archivo capitals, mono telemetry and one foil-gold accent.

Every company name, ride, date, price and spec is sample content. The orbit numbers (period, speed, laps a day,
sun-synchronous tilt, ground track) are computed and real.

## Pages
- `index.html`: hero on the edge of the Earth at orbital sunrise with the next ride and a live countdown;
  manifest; Pick your orbit (three.js globe, altitude and mass sliders, orbit family, sample price); ground track
  over the night map; ninety-day countdown timeline; dispenser drawing and spec list; price-per-kilogram table;
  reserve form with errors and a done state.
- `manifest.html`: every ride as an open-able row (site, paperwork deadline, period, port map), filters by orbit
  family and open ports, empty state.
- `404.html`: loss of signal.

Light and dark: dark by default for a dark OS setting, light otherwise; the sun/moon button switches and remembers.

## Quick start
No build step. Serve the folder with any static server, for example `python -m http.server 8080`, and open
http://localhost:8080. Opening the file directly works too, without the intro motion.

## Edit content
- `js/content.js`: the next launch time (`nextWindow`, the countdown target), every ride, the per-kilogram rates,
  minimums, orbit notes and size classes. The home manifest, the picker, the form and the manifest page all read it.
- Copy on the pages is plain HTML in `index.html` and `manifest.html`.
- Colours and fonts: `css/theme.css` (dark roles in `:root`, light roles under `[data-theme="light"]`).
- Physics: `js/orbit-math.js` (circular two-body orbit; the sun-synchronous tilt uses cos i = -(a / 12352 km)^3.5).
- Photos: see `IMAGES.md`.

## Motion
- three.js globe (`js/scene-orbit.js`, mounted by `engine/three/runner.js`): land points rise in from the poles,
  the orbit draws, the satellite laps at one screen second to 150 orbit seconds; eases to each new orbit in 0.7 s.
  Lazy loaded, pixel ratio capped at 2, paused off screen, one still frame under reduced motion, still image
  without WebGL.
- anime.js: hero intro, ground-track draw, dispenser line drawing.
- Motion: section arrivals and the scroll-linked timeline rail.
All motion uses transform and opacity, wall-clock timing, and respects `prefers-reduced-motion`.

## Stack and credits
HTML, CSS and ES modules; three.js 0.186.1, Motion 14.6.0 and anime.js 4.5.0 vendored (MIT); Archivo, Instrument
Sans and DM Mono self-hosted (OFL). Full list with SHA-256 in `NOTICE.md`. Template code: MIT licence 
(`LICENSE`).
