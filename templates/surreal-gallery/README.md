# Hollow Moon: a Surreal design template for an art gallery

A site for a small contemporary art gallery, in a calm, uncanny Surreal style: ordinary things in
impossible places (a door standing in the sea, a staircase into a cloud, a chair on a ceiling),
big light serif type, tiny museum labels and long empty space. The gallery, the artist Ines Varga
and every work are fictional sample content.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): full-bleed hero with the live door in the sea, the exhibition
  statement and hours, an uneven hang of six works with museum captions, a full-bleed scene with
  a line from the artist, coming exhibitions, visit (hours, address, drawn map, booking dialog),
  membership and a newsletter field.
- **Exhibition** (`exhibition.html`): one room per painting with its note, year, medium and size.
- **404** (`404.html`): "This room is upside down".
- Light and dark: the hero itself changes, dusk in light and night in dark, and the page follows.

## Signature motion

- **The door in the sea (three.js):** over a graded photograph of a still sea, a door stands far
  out on the water. On load it swings open, its light comes on and a strip of light spreads over
  the water toward you; the moon hangs low, the camera drifts and leans with a fine pointer.
  Lazy, pixel ratio capped at 2, paused off screen, one still frame under reduced motion, and a
  still image of the same scene shows until it starts (`assets/works/hero-door-*.webp`).
- **Title (anime.js):** the hero letters surface one by one.
- **Hang (Motion):** each painting rises into place as it reaches the screen; on the exhibition
  page each one settles from a slight scale.

## Quick start

1. Serve the folder over http: `python -m http.server 8080`, open http://localhost:8080.
2. Edit the words (below) and colours (`css/palette.css`).
3. Deploy as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: gallery name, menu, the six works (title, year, medium, size, note, image),
  footer.
- Page sections keep their words in the HTML, each marked with an `EDIT:` comment.
- `css/palette.css` and `css/type.css` (Cormorant Garamond and Jost).
- `js/dream-scene.js`: the objects (`door`, `stairs`, `arch`, `stone`, `chair`, `ladder`).
  `tools/render.html` renders any of them on a clear sky so you can lay it over your own
  photograph (see IMAGES.md).

## Stack

Plain HTML, CSS and ES modules, no build step. three.js 0.186.1, Motion 14.6.0 and anime.js 4.5.0
vendored in `vendor/`; the Cardzo engine's base tokens and theme toggle in `engine/`. Fonts
self-hosted. No trackers, no runtime CDN. Photographs are Pixabay demo content, recorded with
their IDs in IMAGES.md and NOTICE.md. NOTICE.md lists every third-party file with its SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own
licences (NOTICE.md). The photographs are Pixabay demo content: replace them with your own.
