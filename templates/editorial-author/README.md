# Margin: an editorial author site

Margin is a website for a novelist and a new book, in the Editorial style: warm paper, ink, grey captions and one
deep sea blue for the jacket and links; a soft high-contrast serif (Fraunces) for the big lines, a book serif
(Newsreader) for reading, and small caps in Hanken Grotesk for kickers and meta. A centred nameplate, hairline rules,
drop caps, page numbers and captions under every photo. The sample author, Ruth Calder, her novels, essays, readings
and the first chapter are invented sample content.

## What you get

- **Home** (`index.html`): the nameplate in the top bar; the new book's title, standfirst and links beside a hardback
  that opens to its dedication and first page; a line from the novel as a full-width pull quote with its page number;
  the books as a contents page (number, jacket, title, description, year, link); a notebook of essays with a featured
  photo; a full-bleed sea photograph; a readings table with seat states; a two-column biography with a drop cap; a
  letter sign-up beside where to buy; the author's name large in the footer.
- **First chapter** (`chapter.html`): a reading page with a chapter number, title, word count and reading time worked
  out from the text, a header photograph, drop cap, section breaks, a 68-character measure, a reading progress line,
  and an end-of-chapter block.
- **404** (`404.html`): "This page was borrowed by the sea."
- Sign-up states: empty, invalid, adding, done. Visible focus everywhere. "Close the book" and "Open the book".
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to desktop.

## Motion

- Signature: the hardback opens (anime.js, wall clock). Its jacket swings on the spine (a 3D rotateY over 1.7 s) to
  show the blue endpaper and dedication on the left and the printed first page on the right, whose paragraphs then
  settle in one by one (Motion). A button closes and opens it again.
- Jackets on the contents list lift and tilt a little on hover. Sections arrive once (engine reveal); the hero title
  rises line by line (engine split-text). The chapter page has a reading progress line (Motion scroll).
- Transform and opacity only. Under reduced motion the book is already open and nothing travels.

## Quick start

1. Edit `content.js`: the author, the new book (title, date, dedication, first lines), the pull quote, books, essays,
   readings and the whole first chapter live there. The hero copy and biography are in `index.html`.
2. Serve the folder (`python -m http.server 8000`, then open http://localhost:8000).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "salt", type "salt"). `--jacket` and `--jacket-ink` colour the book in
  the hero; each book on the contents list has its own `jacket` and `ink` in `content.js`.
- The sign-up shows its states only. Post it to your newsletter service in `sub()` in `js/site.js`.
- Photos are demo content from Pixabay (see `IMAGES.md`); replace them before you publish.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0 and
anime.js 4.5.0 vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Fraunces, Newsreader and Hanken Grotesk (SIL OFL 1.1). Photos: Pixabay (IDs in `IMAGES.md`). Jackets, the
open book and the beacon drawing: our own CSS and SVG. Template by Cardzo, released under the MIT licence 
(`LICENSE`).
