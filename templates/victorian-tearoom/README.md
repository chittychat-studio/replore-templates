# The Gilded Kettle: Victorian tea room template

A site for a tea room and loose-leaf tea merchant in the Victorian Style: a playbill title in a
fat-face Didone, engraved small caps, double-ruled frames with corner flourishes, botanical tea
branches, fleuron dividers, dotted leaders, drop caps and oval photo mounts, all printed on cream
paper in ink, bottle green, oxblood and antique gold. Sample business: The Gilded Kettle (fictional).

Victorian Style is **one theme by design** (light paper), like a printed bill of fare: there is no
dark mode and no theme switch.

## Pages

- `index.html`: the playbill hero in an engraved frame, the bill of fare on three tiers with two
  services, the tea merchant (four tins), the parlour with a drop cap and pull quote, hours and a
  booking form (validation, sending and confirmation states), a guest's epigraph and the footer.
- `teas.html`: all eight teas with filters (black, green, herbal, with an empty state) and a basket
  (add, remove, total, demo checkout). The basket is kept for the visit in `sessionStorage`.
- `404.html`: "This page has gone astray".

## Edit the content

Every word, price, tea, opening hour and image path lives in **`content.js`**. The engravings live
in `js/ornaments.js` as SVG paths. To send bookings somewhere real, replace the demo handler at the
end of `js/render.js` with a `fetch` to your booking system.

Colours and fonts: `css/theme.css`. Layout: `css/site.css`. Motion: `js/motion.js`.

## Quick start

1. Edit `content.js`.
2. Serve the folder over http to see the motion (`python -m http.server 8000`, then open
   http://localhost:8000). From disk, every page still renders in full, without motion.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers.
- anime.js 4.5.0 (MIT): the engravings drawing themselves (hero plate, tea branches, teapot, fleurons).
- Motion 14.6.0 (MIT): rising steam, the hero text settling, entrances, the basket nudge.
- The Cardzo engine (`engine/`): base tokens, reset and focus styles.
- Fonts: Abril Fatface (playbill caps), IM Fell English and IM Fell English SC (engraved display and
  small caps), EB Garamond (text). All SIL Open Font License, self-hosted in `fonts/`.

Motion is transform and opacity, plus anime's SVG line drawing, on real time. Under reduced motion
the engravings are shown finished and the steam stands still.

## Credits

See `NOTICE.md` (libraries, fonts, Pixabay media with IDs and SHA-256) and `IMAGES.md`. Sample content:
The Gilded Kettle, its address, teas, prices and guests are fictional.

## Licence

Template code and engravings: MIT licence (`LICENSE`). Third-party files keep their own licences.
