# Little Lantern: a Vector Art template for a children's picture book

A launch site for one picture book, for a small publisher, an author or an illustrator. Flat vector art in the
manner of a printed picture book: one 3 px ink outline on every drawn shape, flat fills in kite red, sea teal,
sun yellow and pale sky on warm paper, and small hard offset shadows. The sample publisher, Little Lantern
Books, the book "Pip and the Night Kite", its story, author, illustrator, bookshops, dates and prices are
fictional.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): the title over an open picture book (Pip on Bramble Hill, the kite in the night page),
  the book facts as a spine label, Look inside with four spreads and real page turns, the characters (tap one to
  hear their line), a colour-in teaser where crayons recolour the kite, the spring reading tour with Save a seat,
  a pre-order with format, copies, gift wrap, delivery and a worked-out total, questions, and a night-sky band.
- **Colouring page** (`colour.html`): fourteen shapes to fill on screen with twelve crayons (mouse or keyboard),
  undo, start again, "colours from the book", a coloured-shapes count with a done state, and a print layout that
  prints the sheet alone. Colours stay in the visitor's own browser (localStorage); the page works without it.
- **404** (`404.html`): an empty hill and a loose string; the kite has blown away.
- Light and bedtime (dark) themes. In dark the site goes to a deep night blue and the book pages stay paper. The
  toggle remembers the choice; otherwise the system setting is followed. Phone to wide desktop, visible focus,
  reduced motion respected.

## Signature motion

- Hero (anime.js): the stars come out one by one, then the kite lifts off from Pip's paw and climbs to its place
  in the night page while the string pays out behind it. It then bobs on the wind (paused when off screen).
  Scrolling on lets the kite rise further out of the book and the ribbon swing (Motion `scroll()`).
- Look inside (Motion): the right page lifts and turns over in 3D to show the next spread; tabs, arrows and the
  arrow keys. On phones the spread stacks and swaps without the turn.
- Scroll-driven sections (Motion): sections rise in with `inView`; the kite string draws down the reading list;
  the closing band's three star layers drift at different speeds; the colouring sheet tilts as you scroll.
- With reduced motion on, everything is drawn in its final state and nothing travels.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`):
   `python -m http.server 8080`, then open http://localhost:8080.
2. Edit the words in `content.js` and the colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: publisher name, logo, menu, the book (title, line, credits, facts), the four spreads (story text,
  page numbers, which scene), characters, readings, formats and prices, delivery, questions and footer.
- Page-only copy sits in the HTML, marked with `EDIT:` comments.
- Drawings: `js/art.js` holds Pip, the kite, Grandpa Owl and the four scenes. Fills are palette roles (`--kite`,
  `--teal`, `--sun`, `--sky`, `--hill`, `--night`, `--fur`, `--line`), so recolouring `css/palette.css`
  recolours the art. To use the real book's pictures, swap `scene()` for your own images per spread.
- Type: `css/type.css` (Fredoka display, Atkinson Hyperlegible Next for reading).

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 (UI, page turn and scroll motion) and anime.js
4.5.0 (the hero sequence) are vendored in `vendor/`. The Cardzo engine's base tokens and theme toggle are in
`engine/`. Fonts are self-hosted. No trackers, no runtime CDN, no payment code (the pre-order shows a sample
confirmation). NOTICE.md lists every third-party file.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences
(NOTICE.md). The story, names, dates and prices are sample content.
