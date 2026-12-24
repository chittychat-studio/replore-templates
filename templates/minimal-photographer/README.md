# Darkroom: a minimal photographer site

Darkroom is a portfolio and commissions site for an architecture and landscape photographer, in the Minimalism style:
warm paper white, ink, stone grey, hairline rules and one darkroom red kept for tiny marks (the availability dot, the
grease-pencil picks, the chosen print size). One light grotesk (Inter Tight 300) at large sizes, a 12px mono (JetBrains
Mono) for every caption and frame number, no shadows, no radius. The photographs do all the colour work. The sample
photographer, Wren Achterberg, and every name, price and date are invented sample content.

## What you get

- **Home** (`index.html`): a three-line statement beside one photograph shown as a framed print with a wide mat and a
  plate caption; five series on a sideways filmstrip with a counter; a black contact sheet of twelve frames from one
  morning with two picks circled in grease pencil and a loupe; commissions as four ruled steps beside a sticky room
  photograph, with sample rates; edition prints on a wall above a bench for scale, with print and size switches, edition
  count, sold-out state and price; a large email address and an enquiry form.
- **Series** (`series.html?s=<slug>`): one page per series, built from `content.js`: title, intro, place, years,
  format, every frame in an editorial grid with captions, a reading progress line, the frame counter and previous/next
  series. An unknown slug shows a designed "not on the wall" state.
- **404** (`404.html`): "This frame was never exposed", with a blank print that tries to develop.
- Form states: required fields, invalid email, sending, sent (sample: nothing is sent), and "write another".
- Light and Darkroom (dark) themes: follows the system, with a toggle that remembers the choice. Phone to desktop.

## Motion (scroll-driven, Motion 14.6.0 and anime.js 4.5.0)

- Hero: pinned. As you scroll, the framed print grows out of its mat until the photograph fills the screen, the
  statement steps back and the caption becomes the full plate caption (Motion `scroll()`).
- Series: pinned. The filmstrip moves sideways as you scroll down; the counter follows the series in the middle.
- Contact sheet: the two strips slide past each other like negatives on a light box (Motion `scroll()`); the grease
  pencil rings draw themselves around the picks once (anime.js); a loupe follows the pointer over any frame.
- Commissions: the room photograph settles from 112% to 100% while the steps pass.
- Prints: the wall comes closer as you scroll; the size switch scales the frame against a 120 cm bench.
- Enquiry: the address rises out of its line. Other blocks rise once with a short stagger (Motion `inView`).
- Series page: progress line, plates rise in, each photograph drifts slightly slower than the page.
- Transform and opacity only. Under reduced motion nothing pins or slides and every state shows at once; the strip
  scrolls sideways by hand. On phones the hero and strip are not pinned.

## Quick start

1. Edit `content.js`: name, city, email, availability, the five series (title, place, years, format, intro, frames
   with captions and layout), the contact sheet, commission steps and rates, prints and sizes, form choices.
   The hero statement and section headings are in `index.html`.
2. Serve the folder (`python -m http.server 8000`, then open http://localhost:8000). Opened from disk the page still
   reads, but the scripted parts need a server.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "wren", type "wren"). Layout: `css/site.css` (12 columns, 84rem wide).
- Frame layouts on the series page: each frame's `lay` in `content.js` is one of `full`, `left`, `right`, `wide`,
  `pairA`/`pairB` (a staggered pair) and `small`.
- The form only shows its states. To receive enquiries, replace the timeout in `enquiry()` in `js/site.js` with a POST
  to your form service or endpoint. The print link fills in the form with the chosen print and size.
- Photos are Pixabay demo content (see `IMAGES.md`); replace them with your own before you publish.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and theme toggle (`engine/`), Motion 14.6.0 (UMD)
and anime.js 4.5.0 (ESM) vendored, no CDN, no trackers. Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Inter Tight and JetBrains Mono (SIL OFL 1.1). Photos: Pixabay (IDs in `IMAGES.md`). Film edges, grease pencil
rings, bench and favicon: our own CSS and SVG. Template by Cardzo, released under the MIT licence (`LICENSE`).
