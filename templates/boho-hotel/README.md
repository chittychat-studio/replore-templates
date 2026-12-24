# Casa Anil: a Bohemian boutique hotel template

A site for a small hotel with character: earthy, textile-led, calm. An indigo cloth with kilim bands hangs over a
courtyard photograph and unrolls when the page opens; the booking strip weaves itself across below it. Sample
hotel: Casa Anil, eleven rooms in an old indigo dyer's house in the (fictional) hill town of Velmora.

## What you get
- `index.html`: the cloth hero with a booking strip (arrival, nights, guests), intro with house facts, rooms as an
  index with a large photograph that changes as you choose (with a two or four guest switch), the house in three
  photographs at three depths, a pinned "day here" where the sun crosses an arc from 07:30 to the lanterns at
  night, breakfast menu with dotted leaders, a rates table with this month's season marked, a drawn map.
- `rooms.html`: every room with photograph, bed, size, view and price, and a request form with its states (missing
  date or email, a room too small for the party, the two-night rule in high season, a held request with a total).
  The home page's strip fills it in through the address.
- `404.html`: "This door opens onto a wall".
- Light (day) and dark (lamp-lit night) themes, phone to desktop, reduced motion respected, keyboard friendly.

## Quick start
No build step. Serve the folder with any static server, for example `python -m http.server 8080`, and open
http://localhost:8080. Deploy by uploading the folder to any static host.

## Edit content
- Words and sample data (menu, rooms, the day, breakfast, seasons and rates, facts, footer): `content.js`.
- Page-only copy sits in the HTML, marked with `EDIT:` comments.
- Colours: `css/palette.css` (the cloth colour is `--cloth` in `css/site.css`). Type: `css/type.css`.
- The kilim and fringe are small SVG tiles at the top of `css/site.css`; change their colours there.
- Connect the request form to your booking system in `js/rooms.js` (the submit handler).

## Motion
anime.js runs the hero sequence once. Motion handles everything on scroll: each section's parts rise and fade in
as it arrives (inView), the hero photograph, the house photographs and the bread basket move at their own depths
(scroll), and the day's sun reads the same scroll progress. Transform and opacity only; with reduced motion the
page shows its final states.

## Stack
Plain HTML, CSS and ES modules. Motion 14.6.0 and anime.js 4.5.0 vendored in `vendor/` (MIT); self-hosted OFL
fonts (Cormorant Garamond, Literata, Jost); Cardzo engine tokens in `engine/`. No trackers, no CDN at runtime.

## Credits and licence
Template code: MIT licence (`LICENSE`). Libraries, fonts and photographs: see `NOTICE.md` and
`IMAGES.md`. The photographs are Pixabay demo content. Casa Anil, Velmora, the rooms, prices and times are
sample content. Nothing is sent or charged by the forms.
