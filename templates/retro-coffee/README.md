# Marigold: Retro 1970s coffee shop template

A site for a neighbourhood coffee shop and small-batch roaster, in a 1970s Retro style: fat swashy
display type, burnt orange, marigold, avocado and espresso brown, stacked stripes, paper grain and
printed-sticker shadows. Light ("cream paper") and dark ("espresso") themes, phone to desktop.
Sample brand: Marigold Coffee Co. (fictional).

## Pages

- `index.html`: hero with an arched video window and drawn stripes, a moving strip of house rules,
  today's letter board, this week's beans (add to bag), the roastery story, opening hours with a drawn
  street map, the newsletter sign-up (with error and success states), footer.
- `menu.html`: the whole menu in tabs (coffee, house drinks, bakery, and an empty seasonal tab), with an
  order-ahead form (validation, sending and done states, demo mode).
- `404.html`: "This cup is empty".

## Edit the content

Every word, price, bean, opening hour and image path lives in **`content.js`**. Edit it and reload.
To send forms somewhere real, replace the demo handlers at the end of `js/render.js` with a `fetch`
to your endpoint.

Colours and fonts: `css/theme.css`. Layout: `css/site.css`. Motion: `js/motion.js`.

## Quick start

1. Edit `content.js`.
2. Serve the folder over http to see the motion (`python -m http.server 8000`, then open
   http://localhost:8000). From disk, every page still renders in full, without motion.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers.
- Motion 14.6.0 (MIT) for UI motion: the hero's rise, the badge's slow turn, entrances, menu tabs.
- anime.js 4.5.0 (MIT) for sequences: the stripes drawing round the arch and the letter board.
- The Cardzo engine (`engine/`): base tokens, reset, focus and the light/dark switch.
- Fonts: Shrikhand (display) and Karla (text), SIL Open Font License, self-hosted in `fonts/`.

Motion is transform and opacity (plus anime's SVG line drawing), uses real time, and under reduced
motion everything is shown at rest: no drawing, no spinning badge, no moving strip, video paused.

## Credits

See `NOTICE.md` (libraries, fonts, Pixabay media with IDs and SHA-256) and `IMAGES.md` (every image
slot). Sample content: Marigold Coffee Co., its address, beans and prices are fictional.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files keep their own licences.
