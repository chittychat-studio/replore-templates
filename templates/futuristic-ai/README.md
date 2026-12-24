# Kepler: AI product landing

A landing site for an AI product: void black with a visible hairline grid, an extended display face, one ice cyan
accent and a live 3D core that the visitor can turn with the pointer. Sample product: Kepler Nine, a research
assistant that reads hardware teams' specs, drawings and test logs and answers with sources (invented; all copy,
prices and file names are sample content).

Style: Futuristic (family: Tech and future). Dark by default; a light "lab" theme from the toggle (remembered).

## Pages

- `index.html`: hero (3-column frame: headline, 3D core, a sample answer card with three questions), how it works,
  live console, what it reads, security, pricing, final call.
- `pricing.html`: plans, comparison table, FAQ.
- `404.html`: "Nothing on this page".

## Edit the content

- Copy lives in the HTML pages, one commented block per section. Brand: search for "Kepler Nine".
- The hero's sample questions and answers: `js/answers.js`.
- Colours and fonts: the `:root` block (dark) and `:root[data-theme="light"]` at the top of `css/kepler.css`.
  The 3D core takes its colours from those variables (`--ink` for the wire, `--accent` for the rim and stream).
- The core itself: `js/scene-core.js` (number of points, ring sizes, speeds).

## Motion

- Signature, the core (three.js 0.186.1): a faceted core in two orbit rings; points stream in and fall into it, like
  sources being read; it leans toward the pointer. Lazy loaded, pixel ratio capped at 2, paused off screen and in a
  hidden tab, one still frame under reduced motion, a still image without WebGL.
- The console (anime.js 4.5.0): each step lights up in turn, the sources slide in and the answer appears; "Run it
  again" replays it.
- The answer card fades and rises when you change question, and sections arrive as they reach the screen
  (Motion 14.6.0).
- `prefers-reduced-motion: reduce`: nothing travels; the console shows its finished state.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) for the 3D and motion; opened from disk the
page shows the still image. Deploy the folder to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (tokens and the three.js scene runner), three.js 0.186.1, Motion
14.6.0 and anime.js 4.5.0 (vendored, MIT), Unbounded, Manrope and JetBrains Mono (OFL, self-hosted). Licences and
checksums: `NOTICE.md`. Template licence: `LICENSE` (MIT licence).
