# Little Lump: a Clay Style template for a kids' learning app

A landing site for a letters and numbers app for children aged 3 to 6, written for parents and nursery
teachers. Clay Style throughout: matte three.js clay letters, numbers, beads and a pot, fat rounded tiles that
look pressed, round buttons that sink. The sample brand, Little Lump, and its prices and policies are fictional.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): a centred headline over a long clay shelf where five pieces (A, b, 3, c, 5) stand
  up one after another; press one and it squashes and says its sound. Then three ways to play in a staggered
  row of three sizes, a week of play (today's tile is lifted), a grown-ups section with a sample Sunday note
  and the list of things the app never does, two plans, questions and a butter closing band.
- **Try a lesson** (`lesson.html`): a working "count to five" game (beads drop into the pot, the number
  grows, the pot wobbles at five, "Tip them out" resets) and five letters to press.
- **404** (`404.html`): a squashed lump of clay.
- Light and dark themes (dark is the same clay on deep plum), phone to wide desktop, visible focus, reduced
  motion respected. Where the browser has a voice, presses also say the sound aloud (Web Speech API); the
  caption always shows it.

## Signature motion

- Hero (three.js 0.186.1): the five clay pieces lie flat on the shelf as if just cut from a sheet, then stand
  up one after another with a wobble (wall-clock timing). A press squashes a piece like dough and lets it
  spring back. After that they breathe a little and lean toward a fine pointer. Five real buttons over the
  canvas make every piece reachable by keyboard and screen reader.
- Lesson: beads drop into the pot on a spring and the count pops (Motion); at five the pot wobbles and the
  well-done line bounces in letter by letter (anime.js).
- Reduced motion: the shelf shows its final pose and nothing travels. If WebGL is missing, the still render
  (`assets/clay/hero.webp`) stays.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`):
   `python -m http.server 8080`, then open http://localhost:8080.
2. Edit the words in `content.js` and the colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: brand, logo, menu, what each hero piece says, the week, plans, questions and footer.
- Page-only copy sits in the HTML, marked with `EDIT:` comments.
- The hero pieces (characters and clay colours) are `PIECES` in `js/shelf-scene.js`; the clay shapes are in
  `js/clay.js`.
- To re-render the still images after changing a colour or a letter, serve the folder and open
  `tools/render.html`: every image appears with a download link; save them into `assets/clay/` (webp or png).
- Type: `css/type.css` (Grandstander display, Atkinson Hyperlegible Next text).

## Stack

Plain HTML, CSS and ES modules, no build step. three.js 0.186.1 (the hero shelf and the render tool),
Motion 14.6.0 (UI motion) and anime.js 4.5.0 (the lesson's letter-by-letter well-done line) are vendored in `vendor/`. The engine kit's font tracing
(`js/kit.js`), base tokens and theme toggle are copied from the Cardzo engine. Fonts are self-hosted. No
trackers, no runtime CDN. NOTICE.md lists every third-party file.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences
(NOTICE.md). All copy, names and prices are sample content.
