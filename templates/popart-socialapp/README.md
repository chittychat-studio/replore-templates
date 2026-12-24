# Plates: a pop art social app site

Plates is a landing site for a consumer app, in the Pop Art style: warm paper, ink black and three flat inks
(sunflower, hot pink, cobalt), a cobalt flood hero, condensed caps (Anton) in black boxes, 4px ink outlines and hard
offset shadows on every card, Ben-Day dot fills, speech bubbles and starbursts. Body in Golos Text, labels in DM Mono.
The sample app, Dotty (one photo a day for close friends, screen-printed in three inks), and every handle, price and
comment are invented sample content.

The prints are real: `js/print.js` separates each photo into three ink plates of Ben-Day dots on a canvas, in the
browser, and overprints them like ink. Nothing is uploaded.

## What you get

- **Home** (`index.html`): cobalt flood hero with the headline, app buttons and today's print on a tilted card with a
  speech bubble and reaction dots; how a print is made (four steps beside a press); try a print (your own photo or a
  sample, three ink sets, dot size, download as PNG); today's wall of eight prints with Friends / Nearby / Everyone
  filters and reaction dots you can press; what it leaves out as four starbursts; plans with a monthly or yearly
  switch; questions as speech-bubble accordions; a pink download band.
- **A print** (`print.html?p=p1`): the print large, its three plates shown separately with their screen angles, the
  comment thread with a reply box and states, previous and next prints, and a "never posted" state.
- **404** (`404.html`): "This page slipped off the press", three plates of 404 drifting out of register.
- Light and dark-room (dark) themes: follows the system, with a toggle that remembers the choice. Phone to desktop.

## Motion (scroll-driven, Motion 14.6.0 and anime.js 4.5.0)

- Hero: the headline lines rise (anime.js); the day's print comes off the press, its three plates landing one after
  another out of register and snapping true; the bubble and reaction dots pop on. Scrolling away tilts and lifts the
  card (Motion `scroll()`).
- How a print is made (signature, pinned): as you scroll, the photo is shot, the three ink swatches drop in, then the
  three plates slide onto the paper one by one from far out of register into register, the photo fades out under
  them, and the print is stamped as posted. The four steps follow (Motion `scroll()`).
- Today's wall: prints arrive in a stagger, refilter, and drift at two speeds as you scroll; reaction dots pop.
- What it leaves out: starbursts spin in. Plans: the price bumps when the billing changes.
- Transform and opacity only (canvas drawing for the prints). Under reduced motion every print is already printed
  and in register; on phones nothing pins.

## Quick start

1. Edit `js/content.js`: the app, ink sets (three inks each with a screen angle), the steps, the prints on the wall
   (photo, handle, time, ink set, group, caption, alt text, reactions), comments, house rules, plans and questions.
2. Serve the folder (`python -m http.server 8000`, then open http://localhost:8000). The prints need a server
   (canvas reads the photos).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css`. Layout: `css/site.css`. Print look: `cell` (dot size) and the ink angles in
  `js/content.js`; the separation itself is `coverage()` in `js/print.js`.
- App store buttons point at `#get`; replace them with your store links.
- Photos are Pixabay demo content (see `IMAGES.md`); replace them before you publish.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and theme toggle (`engine/`), Motion 14.6.0 (UMD)
and anime.js 4.5.0 (ESM) vendored, no CDN, no trackers. Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Anton, Golos Text and DM Mono (SIL OFL 1.1). Photos: Pixabay (IDs in `IMAGES.md`), printed by our own canvas
code. Starbursts and favicon: our own SVG. Template by Cardzo, released under the MIT licence (`LICENSE`).
