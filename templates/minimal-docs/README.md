# Index: a minimal docs site

Index is a documentation site for a developer tool, in the Minimalism style: pure white, ink and a pale stone
tone, one signal-blue accent for links, the active state and one moving dot, one grotesk in two weights with a
monospace for code, and a lot of empty space. The sample product, Pallet (a job queue that lives in Postgres), its
API, versions, dates and recipes are invented sample content.

## What you get

- **Docs home** (`index.html`): a two-column first screen (headline, one sentence, an install line with a copy
  button, Quick start and API links) beside a framed hairline diagram of a job's life that runs on its own; a
  four-step "Start here" list whose code panel changes with the step; the whole docs tree as a ruled table of
  contents in four parts; a featured recipe with a photo and code beside a list of more recipes; a dated release
  list; a "Can't find it?" block with a big search trigger and help links.
- **Doc page** (`doc.html?p=<slug>`): one reader page for every doc. Sticky sidebar with the current page marked,
  breadcrumbs, title and lead, headings with anchors, code blocks with line numbers and copy, note and careful
  callouts, option tables, "On this page" that follows your scroll, previous and next, a "Was this page useful?"
  widget (yes, no with a short form, error and thanks states), a reading progress line. Pages without a body show
  a designed "not written yet" state; an unknown slug shows a not-found state.
- **Search** on every page: Ctrl K (Cmd K on a Mac) or `/` opens it; it searches page titles, blurbs and every
  heading; arrow keys move, Enter opens, Esc closes; an empty result says so.
- **Version select**: choosing an older version shows the "you are reading old docs" banner with a way back.
- **404** (`404.html`) with search and four suggested pages.
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to desktop.

## Motion

- Signature: the hero's diagram draws itself as hairlines (anime.js), then a blue dot carries sample jobs through
  it on a loop. One job finishes, one throws and goes round the retry arc back to Queued before it finishes, one is
  failed on purpose. The node it reaches lights up and a line lands in the worker log under it. It runs on the
  wall clock, pauses off screen, in a hidden tab and with its Pause button.
- Start here: picking a step swaps the code and its lines arrive in order (Motion).
- Search opens with a short settle (Motion, 200ms). Headline lines rise once; sections arrive once.
- Transform and opacity only. Under reduced motion the diagram is still (Done lit), and nothing travels.

## Quick start

1. Edit `content.js`. Every doc page, the sidebar, the search index, the start-here steps, recipes, releases and
   links live there. A page body is a list of blocks (heading, paragraph, code, note, careful, list, table); the
   format is at the top of the file. The home page's headline and lead are in `index.html`.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000). Opened from disk, the home page
   still reads, but doc pages are built by script and need a server.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "index", type "index"). Change `--accent` and `--accent-text` to
  rebrand; keep the accent for small things. Layout: `css/site.css`.
- The diagram is inline SVG in `index.html`; its loop (which jobs, how long each node holds) is at the top of
  `life()` in `js/site.js`.
- "Was this page useful?" only shows a thank-you. To collect answers, post the form to your own endpoint (a form
  service, an issue tracker or your inbox) in `helpful()` in `js/site.js`.
- The version select shows a banner only. Point it at your versioned folders when you have them.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0
and anime.js 4.5.0 vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Instrument Sans and Atkinson Hyperlegible Mono (SIL Open Font License 1.1). Photo: Pixabay (demo content,
see `IMAGES.md`). Diagram, mark and favicon: our own SVG. Template by Cardzo, released under the MIT licence in `LICENSE`.
