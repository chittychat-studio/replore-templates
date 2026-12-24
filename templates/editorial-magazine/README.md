# Lowland: an editorial magazine template

Lowland is a magazine and blog site in the Editorial style: a serif nameplate, a cover story set like a printed
spread, an asymmetric story grid, a pull quote, a two-column editor's letter with a drop cap, a full-bleed photo
story and a numbered contents page. The sample magazine, The Lowland Review, is invented: every story, writer
and price is sample content. Photos are Pixabay demo images.

## What you get

- **Front page** (`index.html`): utility strip, nameplate, section bar and a ticker of this issue's stories;
  cover story; latest three; pull quote; editor's letter; photo story; "In this issue" contents; subscribe band
  with a working form state; footer.
- **Article** (`article.html`): long-form reading page with a reading progress line, standfirst, hero photo
  with caption, sticky "about this story" note, drop cap, sub-heads, an inset pull quote, a figure, and a
  next-story link.
- **404** (`404.html`).
- Light and dark themes (dark is a reading-lamp brown-black), phone to desktop.
- Signature motion: the pull quote reads along with you, each word inking in from proof grey as it passes the
  middle of the screen. The nameplate is set letter by letter on first load and the cover photo settles; the
  photo story drifts slightly slower than the page; the article shows a reading progress line.
- Reduced motion: no travel, the quote fully inked, the ticker still.

## Quick start

1. Edit `content.js`: every story, image and link lives there.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000) to see the motion. From disk,
   every page still reads in full.
3. Deploy as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "newsprint"; type "folio": Instrument Serif, Source Serif 4,
  Schibsted Grotesk).
- Layout: `css/site.css`. Photos: `IMAGES.md`.
- The subscribe form is a front-end demo: connect `wireSignup` in `js/render.js` to your email tool.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion
14.6.0 and anime.js 4.5.0 vendored (no CDN). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Instrument Serif, Source Serif 4, Schibsted Grotesk (SIL Open Font License 1.1). Photos: Pixabay (demo
content, see `IMAGES.md`). Template by Cardzo, released under the MIT licence in `LICENSE`.
