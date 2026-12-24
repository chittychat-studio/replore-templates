# Paste-up: collage artist portfolio

A portfolio template for a collage artist, illustrator or printmaker. The page is a studio wall: torn paper scraps,
halftone photo cut-outs, masking tape and typed labels on a calm grid. Sample artist: Ines Marlow, a paper collage
artist in Lisbon (invented; all copy, prices and addresses are sample content).

Style: Collage Art (family: Bold and expressive). Light and dark themes: the daylight wall and the night studio; the
paper pieces keep their own colours in both.

## Pages

- `index.html`: hero with the paste-up collage, selected works wall, process, current exhibition ticket,
  commissions and prints, about, contact form (envelope), footer.
- `works.html`: the full archive with a working year filter (empty state included).
- `404.html`: "This page was torn out".

## Edit the content

- Copy lives in the HTML pages, one section per commented block (`<!-- 01 Works -->` and so on). Search for the
  sample name "Ines Marlow" to find every place the artist's name appears.
- Colours and fonts: `css/theme.css` (one palette block for light, one for dark).
- Works: each piece is a `<figure class="work">` with its scraps inside `.work__art`. Every scrap is a positioned
  `<div class="scrap torn-N">` with `--r` (its angle), `left`, `top`, `width` and `height` in percent. Torn edges
  come in eight shapes (`torn-1` to `torn-8`) plus `torn-bottom-1` to `-3`.
- Images: replace the files in `assets/img/` (see `IMAGES.md`). The halftone look is in the image itself, so screen
  your own scans the same way before dropping them in.
- The contact form is a sample: it shows a thank-you state and sends nothing. Point its `action` at your form
  service and remove `data-sample-form`.

## Motion

- Signature, the paste-up (anime.js 4.5.0): scraps are laid on the board one by one, the tape presses on, the label
  goes down and the highlighter swipes under "other".
- The process line draws between the four steps (anime.js svg draw).
- Works, the ticket, the about frame and the envelope rise in once as they reach the screen (Motion 14.6.0 `inView`
  with CSS transitions).
- Hover: works straighten and lift, tags swing on their string, buttons press to 0.97.
- `prefers-reduced-motion: reduce` turns all of it off and shows every piece in place. Opened from disk
  (`file://`), the page shows the finished collage without motion.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) to see the motion, or open `index.html` directly
for a static view. Deploy the folder as is to GitHub Pages, Cloudflare Pages or Netlify.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`), Motion 14.6.0 and anime.js 4.5.0
(vendored, MIT), DM Serif Display and Archivo (OFL, self-hosted). Photos from Pixabay (see `IMAGES.md`).
Licences and checksums: `NOTICE.md`. Template licence: `LICENSE` (MIT licence).
