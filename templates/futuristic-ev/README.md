# Arc: electric car template

A launch site for an electric car, scooter or any hardware product with options. The page is a calm design
studio: a hairline frame, a huge extended wordmark, and the product turning on a floor ring in front of it,
rendered live in three.js. Sample brand: Halden Arc, a four-seat electric coupe (invented; every figure, price and
date is sample content).

Style: Futuristic (family: Tech and future). Light and dark themes: the white studio by day and the night garage.
Glow is used once, on purpose: the car's orange rear light bar.

## Pages

- `index.html`: hero with the live car, specs and paint swatches; range slider; three drawn design details;
  charging timeline over a night road; cabin; model comparison table; reservation form; footer.
- `configure.html`: the configurator: version, paint, wheels and interior, with live specs, a price summary and
  the car repainted and re-wheeled as you choose. `?model=arc|long|perf` preselects a version.
- `404.html`: "This road is not on the map".

## Edit the content

- Copy lives in the HTML, one commented block per section. Search for "Halden" and "Arc".
- Range maths: `js/site.js`, `range()` (610 km at 100 percent; motorway and city factors; 18 minutes from 10 to
  80 percent).
- Configurator prices and specs: the `data-price` and `data-specs` attributes on each radio in `configure.html`
  (`range|0-100|battery|drive`).
- Paints: the radios named `paint` (hex value and `data-name`); the car takes the hex directly.
- The car: `js/scene-car.js`. `bodyShape()` and `cabinShape()` are the side profiles; change the curves to make a
  different vehicle. Re-capture `assets/img/arc-still.webp` afterwards (any screenshot of the canvas, background
  transparent).
- Colours and fonts: `css/theme.css`. Layout: `css/arc.css`.
- The reservation form is a sample: it checks the fields, shows a confirmation and sends nothing.

## Motion

- Signature, the turntable (three.js 0.186.1): the car rises a few centimetres into place while its front and rear
  light bars sweep on, then turns slowly on the floor ring and leans toward the pointer. Paint swatches repaint it
  over 0.6 s while the ring pulses. Lazy loaded, pixel ratio capped at 2, paused when off screen or in a hidden
  tab, one still frame under reduced motion, a still image where WebGL is missing.
- The design drawings draw themselves once (anime.js 4.5.0 svg draw); the charging rail fills from plug-in to
  80 percent and the three stops light in order (anime.js timeline).
- Details and photos rise in once (Motion 14.6.0 `inView` with a CSS transition). Buttons press to 0.97.
- `prefers-reduced-motion: reduce`: the car is a still frame, drawings and rail show finished, nothing travels.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`): ES modules and WebGL need it. Opened from
disk, the page shows the still image of the car and everything else works. Deploy the folder to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/three/`), three.js 0.186.1,
Motion 14.6.0 and anime.js 4.5.0 (vendored, MIT), Michroma, Hanken Grotesk and Martian Mono (OFL, self-hosted).
Photos from Pixabay, demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence:
`LICENSE`.
