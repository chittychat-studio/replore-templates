# Nightjar: security product template

A product site for a security tool, a monitoring service or any B2B product that watches something on the
customer's behalf. The page is a night operations console: notched panels, hairlines, mono labels, a faint scanline,
one signal amber for everything live and a threat red kept for open findings. Sample brand: Nightjar Security and
its product Sentinel, which maps a small company's internet-facing doors every night (invented; every finding,
price, name and time is sample content).

Style: Cyberpunk (family: Tech and future). **One theme by design:** the style is a dark console, so there is no
light theme or theme switch.

## Pages

- `index.html`: hero with the domain field, three readouts and the live 3D radar; 01 Tonight (severity tabs and a
  findings inbox: open a row for evidence and the fix, mark it fixed); 02 The sweep (a circuit with four stages);
  03 One night (a minute-by-minute log over a rainy city video); 04 Coverage table; 05 Pricing slider; 06 What it
  never does; 07 Free sweep form with error, progress and done states; footer.
- `report.html`: the sample morning report: summary readouts and an asset table with search, type filter,
  severity sort and an empty state.
- `404.html`: "Nothing behind this door", with a terminal knock that returns 404.

## Edit the content

- `js/content.js` is the one file for the product's details: radar assets (angle, distance, height, which one is
  open), findings, the sweep stages, the night log, checks, pricing maths, the never list and the sample report.
  `js/render.js` builds everything from it.
- Section headlines and paragraphs live in the HTML, one commented block per section.
- Colours and fonts: `css/theme.css`. Layout and components: `css/sentinel.css`.
- Forms are samples: they validate, show their states and send nothing. Post them to your own endpoint in
  `js/render.js` (`sweepForm`).
- "Last sweep" and the top bar clock show the visitor's own time, rounded to the last quarter hour.

## Motion

- Signature, the sweep finds the open door (three.js 0.186.1, `js/radar.js`): the amber sweep turns once every six
  seconds, each tower flashes as it passes, the open tower stays red with a pulse ring; the first pass over it cuts
  in the critical alert card (anime.js). Mark that finding fixed in the inbox and the tower closes on the radar.
  Drag to turn the plate. Pixel ratio capped at 2, paused off screen and in hidden tabs, wall-clock timing, a still
  image before WebGL starts and where it is missing.
- Load (anime.js 4.5.0): the radar's corner brackets draw, the headline decodes line by line from scrambled glyphs
  (about 0.8 s; the real text is the accessible name throughout), the readouts count up.
- The sweep circuit: the amber trace draws along the circuit and each stage's node lights as it arrives.
- What it never does: a red line strikes through each item in turn.
- Finding rows, log lines and table rows fade up once (engine `reveal.js`); the night video plays only on screen
  (Motion 14.6.0 `inView`). Buttons press to 0.97.
- `prefers-reduced-motion: reduce`: no decode or strike travel, the radar is a single still frame with the alert
  shown, the video waits on its poster.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`): ES modules and WebGL need it. Opened from disk,
everything reads in full and the radar shows its still image. Deploy the folder to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/`), three.js 0.186.1, Motion
14.6.0 and anime.js 4.5.0 (vendored, MIT), Tomorrow and Martian Mono (OFL, self-hosted). Video from Pixabay, demo
content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
