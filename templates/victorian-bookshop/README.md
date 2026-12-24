# The Inkwell and Ivy: Victorian bookshop template

A site for an independent bookshop selling new, used and antiquarian books, in a Victorian printed-book style: a heavy
Didone with a true italic, engraved small capitals, a Caslon text face, line ornaments in one ink, gilt-tooled spines,
and laid paper. Light ("laid paper") and dark ("lamplit reading room", where the book stays paper on a dark desk)
themes, phone to desktop. Sample shop: The Inkwell and Ivy (fictional).

## Pages

- `index.html`: the open book (an engraved frontispiece and a title page with the shop's name and two actions; turn
  the pages for the contents, a note from the shop, this month's evenings and a colophon); the new shelf of eleven
  spines (take one down to read its index card and put it aside); three rare books as numbered plates; the reading
  room programme (keep a chair); "Find me a book", a letter with validation, posting and posted states; hours and
  directions; a bookplate footer.
- `catalogue.html`: every book with search, subject, kind and order, a count and an empty state.
- `404.html`: "This page has been misshelved", with a book tipping over on the shelf.

## Edit the content

Books (titles, authors, prices, condition, cloth colour and spine height): **`js/content.js`**. Page copy, including
the pages of the book, lives in the HTML, one commented block per section. The engraving is inline SVG in
`index.html`.
Colours and fonts: `css/theme.css`. Layout: `css/site.css`. Motion: `js/site.js`.

Putting books aside, keeping chairs and posting the letter are demo behaviour: connect them to your own email or
booking service.

## Quick start

1. Edit `js/content.js` and the HTML pages.
2. Serve the folder over http (`python -m http.server 8000`, then open http://localhost:8000). The shelf and the
   catalogue are drawn by an ES module, which browsers don't load from `file://`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers.
- anime.js 4.5.0 (MIT) for sequences: the pages turning on the spine, forward and back, and the 404 book tipping.
- Motion 14.6.0 (MIT) for UI motion: first rise, entrances, the index card, the catalogue reflow.
- The Cardzo engine (`engine/`): base tokens, reset, focus and the light/dark switch.
- Fonts: Playfair Display (display), Cormorant SC (small capitals) and Libre Caslon Text (text), SIL Open Font
  License, self-hosted.

Motion is transform and opacity only. Under reduced motion the pages change at once and nothing tips or rises. On a
phone the book shows its title page only; the other spreads' content is also on the page below.

## Credits

See `NOTICE.md` (libraries, fonts, Pixabay media with IDs and SHA-256) and `IMAGES.md` (every image slot). The photos
are demo content. Sample content: the Inkwell and Ivy, its books, authors and prices are fictional.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files keep their own licences.
