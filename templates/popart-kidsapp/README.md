# Popsicle: a Pop Art landing page for a kids' app

Popsicle is a landing page for a children's app, in the Pop Art style: comic-print primaries (cyan, magenta,
lemon, tangerine) on paper, 4px ink outlines, hard ink shadows, Ben-Day dots and stripes inside shapes, speech
balloons and starbursts, and a hero that floods one colour like a printed poster. It speaks to parents and
still lets a child play on the page. The sample app, LetterPop, and every price and claim are invented.

## What you get

- **Home** (`index.html`): a cyan-flood hero with an outlined poster headline, vertical text up the edge,
  download pills (text only), a trial sticker and a tilted phone where a letter block talks; "Go on, tap one":
  six letter blocks that turn over to a drawn picture and shout their sound (with a progress line); "Why
  parents keep it" as a printed bento of colour blocks and motifs; the parent corner drawn on a tablet (a
  26-letter grid with learned, trying and not-yet states); pricing with a monthly or yearly switch and a
  starburst; grown-up questions in speech-balloon cards; a magenta "Ready, set, pop!" band; footer.
- **For grown-ups** (`parents.html`): promises, the order of sounds as a table, and a "send the links" form
  with empty, invalid and sent states.
- **404** (`404.html`).
- Light and a bedtime dark theme (navy ground, same inks): follows the system, with a toggle that remembers.

## Motion

- Signature: letter blocks that talk back. Tap a block and it squashes, springs, turns over to its picture
  and a balloon pops out with its sound (anime.js plus a CSS 3D turn). The hero phone does the same on its own
  every few seconds, cycling B, S, A, T, P, I, N; it pauses off screen and in hidden tabs.
- Hero load: the headline lines bounce in and the trial sticker stamps on (anime.js, once). The bento
  starburst wobbles (CSS). Price changes roll and FAQ answers settle (Motion).
- Transform and opacity only. Reduced motion: blocks turn over at once, the phone stays on B, no wobble.

## Quick start

1. Edit the copy in `index.html`, `parents.html` and `404.html`. Each letter block is a `<button class="tile">`
   with its colour in `--c`, a front letter, a picture side (inline SVG) and a balloon; the phone's letter
   cycle is `CYCLE` in `js/site.js`.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000) to see the motion. Opened from
   disk, every page still reads in full; the tapping and motion need the page served.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command). Replace
   the download pills' links with your store pages.

## Customising

- Colours and type: `css/theme.css` (palette "popsicle", type "popsicle"). The dot and stripe fills are small
  SVG patterns at the top of `css/site.css`.
- Layout: `css/site.css`. Media: `IMAGES.md`.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion
14.6.0 and anime.js 4.5.0 vendored (no CDN). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Red Hat Display and Figtree (SIL Open Font License 1.1). Halftone prints from Pixabay photos (demo
content, see `IMAGES.md`). Template by Cardzo, released under the MIT licence in `LICENSE`.
