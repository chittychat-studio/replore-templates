# Top Deck: a maximal night market site

Top Deck is a website for a recurring event (a night market, street food fair or summer series), in the Maximalism
style: warm paper with five flat clashing solids (tangerine, magenta, cyan, butter) and plum ink for type, thick
outlines and hard offset shadows on every sticker; heavy wide caps (Unbounded) with one fat script word per heading
(Shrikhand) and a friendly sans for reading (Outfit). Headlines and stickers tilt, body copy never does. The sample
event, Late Lot on the top deck of a car park, and every stall, act, price and date are invented sample content.

## What you get

- **Home** (`index.html`): LATE LOT stacked in two colours with a script "night market", four tilted date tiles (the
  next Friday marked from the visitor's clock), two big buttons, and a collage of photos in a circle and a scallop
  with stickers; a stall-name marquee; the night-falls scene; twelve stalls as a sticker wall with cut-out photo
  shapes (circle, scallop, arch, ticket, star), prices, tags, filters and save hearts; the line-up per Friday as fat
  coloured bands with hearts; a trader application with kind, pitch size, Fridays, a live pitch fee with the
  all-four discount, validation, sending and sent states; the car park levels with a lift and a short FAQ; a checker
  footer with the giant name.
- **My night** (`plan.html`): the acts and stalls saved with the hearts, per Friday, with counts on the tabs, remove,
  copy-to-clipboard and clear, and designed empty states. Saved in the visitor's browser only.
- **404** (`404.html`): "This bay is empty", a painted parking bay and a wobbling cone.
- Light and night (dark) themes: follows the system, with a toggle that remembers the choice. Phone to desktop.

## Motion (scroll-driven, Motion 14.6.0 and anime.js 4.5.0)

- Hero: LATE and LOT drop in and land at their tilts, the script swings in (anime.js), the stickers slap on one by
  one (Motion); as you scroll the collage drifts apart at different speeds (Motion `scroll()`). The marquee runs and
  pauses on hover.
- When night falls (signature, pinned): the evening runs from 17:00 to midnight as you scroll. The sky steps from day
  to sunset to blue hour to night, the sun sinks behind the skyline, office windows light one by one, the awnings
  roll open, the bulbs chase on at 20:00, the brass band marches up the ramp at 21:00, the moon and stars come out,
  and the bulbs go off one by one at midnight. The clock and six programme stickers follow (Motion `scroll()`).
- Stalls: the wall arrives in a stagger and reshuffles when a filter changes; hearts pop.
- Line-up: bands slide in from alternate sides when you change Friday.
- Trade: the pitch fee bumps when it changes. Getting here: a lift car rides up to level 5 as you scroll.
- Transform and opacity only. Under reduced motion and on phones nothing pins, the scene shows 21:00, and every
  state shows at once.

## Quick start

1. Edit `content.js`: the event, the four nights, the marquee, the evening timeline, stalls (photo, shape: `circle`,
   `scallop`, `arch`, `ticket` or `star`, colour), the programme per night, pitch fees, levels and questions.
2. Serve the folder (`python -m http.server 8000`, then open http://localhost:8000). Opened from disk the page still
   reads, but the scripted parts need a server.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "latelot", type "latelot"). Layout: `css/site.css`.
- The night scene is drawn in `deckSVG()` in `js/site.js` (sky bands, skyline, stalls, bulbs, band); the times in
  `render()` set when each thing happens.
- The trader form only shows its states. Connect it to your form service in `trade()` in `js/site.js`.
- Photos are Pixabay demo content (see `IMAGES.md`); replace them before you publish.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and theme toggle (`engine/`), Motion 14.6.0 (UMD)
and anime.js 4.5.0 (ESM) vendored, no CDN, no trackers. Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Unbounded, Shrikhand and Outfit (SIL OFL 1.1). Photos: Pixabay (IDs in `IMAGES.md`). The deck scene, stickers,
cone and game art: our own SVG. Template by Cardzo, released under the MIT licence (`LICENSE`).
