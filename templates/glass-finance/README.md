# Tidepool: personal finance app landing

A landing site for a money app: frosted glass panels, one layer deep, over slow soft colour fields in teal, mint,
sea glass and one warm sand, with a clear 3D sea-glass pebble resting on the app card. Sample product: Tidepool,
an app that splits each payday into pots (invented; every amount, price and feature is sample content).

Style: Glassmorphism (family: Tech and future). Light ("sea glass") and dark ("deep tide") themes, following the
OS or the toggle (remembered). Glass falls back to solid panels in browsers without `backdrop-filter`.

## Pages

- `index.html`: hero with the sample app card and the pebble, how pots work (flow diagram and three steps),
  spending at a glance (donut and categories), goals, card controls (working sample switches), pricing, questions,
  final call.
- `help.html`: help centre FAQ and a contact form (sample).
- `404.html`: "This page drifted off".

## Edit the content

- Copy lives in the HTML pages, one commented block per section. Product name: search for "Tidepool".
- Colours and the colour fields: the `:root` blocks at the top of `css/tidepool.css` (`--blob-1` to `--blob-4`
  colour the fields; `--accent` is the sand action colour).
- Amounts: the app card, donut and goals are plain HTML and SVG. In the donut, each slice's `stroke-dasharray`
  is its share of 289 (the ring's length).
- Forms are samples (they show a confirmation and send nothing); the switches change only the sample screen.

## Motion

- Signature, the pebble (three.js 0.186.1): a clear sea-glass pebble settles onto the app card, rocks gently and
  tilts toward the pointer. Lazy loaded, pixel ratio capped at 2, paused off screen, a still frame under reduced
  motion, a still image without WebGL.
- The payday fill (anime.js 4.5.0): the app card rises in and the three pot bars fill one after another.
- The flow diagram draws its lines from payday into the pots (anime.js svg draw).
- Cards arrive as they reach the screen (Motion 14.6.0 `inView`); the colour fields drift slowly (CSS).
- `prefers-reduced-motion: reduce`: the fields stop, nothing travels, the pebble is a single still frame.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) for the 3D and motion; opened from disk the
page shows the still pebble. Deploy the folder to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (tokens and the three.js scene runner), three.js 0.186.1, Motion
14.6.0 and anime.js 4.5.0 (vendored, MIT), Sora (OFL, self-hosted). Licences and checksums: `NOTICE.md`.
Template licence: `LICENSE` (MIT licence).
