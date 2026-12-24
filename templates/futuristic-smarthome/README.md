# Aubade: futuristic smart home template

A landing site and app screens for a smart home app, in a clean sci-fi control-panel language: a visible hairline
grid with crosshair marks, wide technical capitals, readings in mono, one ice cyan for anything that is on and
lamp amber only for light. Sample brand: Aubade (invented). The house, its readings, the schedule and the prices
are sample content.

Style: Futuristic (family: Tech and future). Light and dark: porcelain by day, graphite by night; the 3D house
recolours with the theme.

## Pages

- `index.html`: One day (hero): the pinned house scene, a day log and a time slider; rooms on one screen (four
  rooms with readings and an override switch that follow the time of day); heating that learns (a 24 hour setpoint
  plan over the comfort band, workday or weekend, with hours in comfort worked out); away mode (a switch that runs
  the close-down sequence); devices; plans with a monthly or yearly switch; questions; get the app.
- `rooms.html`: the app. Pick a room; its light, heating setpoint and blinds follow the schedule at the house time
  you choose, and moving a control holds the room in manual until you resume. A light timeline shows the room's
  whole day, and the room's plan lists what it does and when. `rooms.html#bedroom` opens a room.
- `404.html`: "No such room".

## Edit the content

- `js/content.js` is the one file: rooms (name, floor, size on the plan, temperature), the day's schedule (time,
  what happened, the light level per room, blinds, away), heating setpoints, the away sequence, devices, plans and
  questions. The house scene, the log, the room cards, the chart and the app page all read it.
- `js/site.js` works out the state of every room at any minute (`AUX.stateAt`).
- Colours and type: `css/theme.css`. Layout: `css/site.css`, `css/app.css`.

## Motion

- Signature, one day (three.js and Motion): the hero pins while you scroll and the scroll runs the clock from 06:00
  to 23:00. The house is an exploded axonometric drawn in thin matte walls with hairline edges; a sun light moves
  east to west with real shadows across the floors, rooms light warm amber at the levels the schedule sets, the
  side blinds roll, and windows glow after sunset. The log walks to the event that just happened and the header
  shows the house time, outside temperature and mode. The time slider does the same by hand. The scene draws only
  when something changes (pixel ratio capped at 2, nothing off screen); a flat SVG section stands in until it is
  ready, or if WebGL is missing.
- Scroll (Motion `scroll`): room photos drift inside their frames; on the app page a rail draws down the room's
  plan.
- Sections (Motion `inView`): each section arrives once (rise and fade, children staggered); the heating line
  draws as the chart arrives (anime.js).
- Away mode (anime.js): the close-down steps tick off one by one.
- `prefers-reduced-motion: reduce`: no pinning, the house starts at 19:00 and follows the slider, no drawing or
  drift, everything shown in place.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) so the ES modules load. Deploy the folder to
any static host. Store buttons and controls are samples; wire them to your app.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`), three.js 0.186.1, Motion 14.6.0 and
anime.js 4.5.0 (vendored, MIT), Tektur, Red Hat Text and Geist Mono (OFL, self-hosted). Two Pixabay images, demo
content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
