# Waymark: a Vector Art template for a slow-travel trip planner

A landing site for a trip planning app for people who go by train, ferry and bus. Flat vector art
throughout: one navy outline on every drawn shape, flat fills, hard offset shadows instead of blur.
The sample brand, Waymark, its towns (Halden, Port Ess, Lake Orm, Skerry), times and fares are fictional.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): a full-screen drawn panorama (mountains, a lake, a railway viaduct, a harbour
  town, an island) with a boarding pass on top that holds the headline. Its Coast, Lakes and Islands tabs
  swap the route on the panorama, the vehicle (train, bus, ferry) and the pass details. Then a four-day
  planner with a drawn map per day, a packing list whose suitcase fills as you tick, a postcard wall,
  sample trips as luggage tags, two plans, questions and a sun-yellow closing band.
- **Sample trip** (`trip.html`): all four days with their own maps and legs, a fares table that adds up
  from the legs, and a "save offline" control with idle, saving, saved, removed and no-connection states.
- **404** (`404.html`): a signpost with one blank arm.
- Light and dark themes: in dark the panorama turns to night (deep sky, stars, a moon, lit windows). The
  toggle remembers the choice; otherwise the system setting is followed. Phone to wide desktop, visible
  focus, keyboard tabs (arrow keys), reduced motion respected.

## Signature motion

- Hero (anime.js timeline): the dotted route draws itself across the panorama, the two town pins drop in,
  then the train crosses the viaduct (or the bus climbs to the lake, or the ferry sails to the island). The
  ride repeats every few seconds while the hero is on screen and stops when it is not. Clouds drift (Motion).
- Planner: picking a day redraws that day's route and pops its stops in order; the legs slide in (Motion).
- Packing: each ticked item drops into the suitcase on a spring (Motion); the meter fills.
- With reduced motion on, everything is drawn in its final state and nothing travels.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`):
   `python -m http.server 8080`, then open http://localhost:8080.
2. Edit the words in `content.js` and the colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: brand, logo, menu, the three hero routes, the four days (stops, map positions, legs), the
  packing list, sample trips, plans, questions and footer.
- Page-only copy sits in the HTML, marked with `EDIT:` comments. Sample fares per mode are `FARE` in
  `js/trip.js`.
- The panorama is inline SVG in `index.html`; every fill is a palette role (`--sky`, `--sea`, `--palm`,
  `--sun`, `--coral`, `--sand`, `--line` and so on), so recolouring `css/palette.css` recolours the art.
- Type: `css/type.css` (Sora display, Manrope text).

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 (UI motion) and anime.js 4.5.0 (route and
map sequences) are vendored in `vendor/`. The Cardzo engine's base tokens and theme toggle are in
`engine/`. Fonts are self-hosted. No trackers, no runtime CDN. Packing ticks are kept in the visitor's
own browser (localStorage) and the page works without it. NOTICE.md lists every third-party file.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences
(NOTICE.md). All copy, names, times and fares are sample content.
