# Daylight: product launch page template

A launch page for a physical product with a launch date, a waitlist and early-bird reservations. Sample product:
Sundial, a desk lamp that follows the sun (invented: every name, date, price and spec is sample content).

Style: Aurora (family: Tech and future). Soft fields of light drift behind every page, in the colours a lamp moves
through in a day (daylight blue, sage, amber, clay); never neon, never the purple-pink gradient. Soft glows are used
on purpose, as the style allows. Light and dark themes: bone paper by day, deep dusk ink by night, following the
visitor's system setting, with a toggle.

## Pages

- `index.html`: hero (headline, joined waitlist field, live countdown to launch day, the drawn lamp set to the
  visitor's own hour), 01 A day in light (pinned scroll scrub and draggable slider; kelvin, brightness and mode
  readouts), 02 Three ideas (one per screen, photos alternating), 03 Specs, 04 Launch plan (today's step lit from the
  real date), 05 Reserve (finish, quantity, early-bird total and saving, form states), 06 Questions, footer. A slim
  launch bar with the countdown slides in after the hero.
- `specs.html`: the day curve chart (kelvin and brightness hour by hour, each point in its own black-body colour, with
  a table for screen readers), the full spec sheet and what comes in the box.
- `404.html`: "Nothing on this desk", with a lamp you can switch on.

## Edit the content

- **One file for the product:** `js/content.js`. Launch date and time, prices, currency, the day curve (hour, kelvin,
  brightness, mode name), finishes and their colours, the launch plan dates. Both pages read it.
- Page copy (hero, ideas, specs, questions) is in the HTML, one commented block per section.
- Colours and fonts: `css/theme.css`. Layout: `css/sundial.css`.
- The waitlist and reservation forms are samples: they check the email, show a done state and send nothing. Point
  them at your list provider or checkout and remove the sample handlers in `js/render.js`.

## Motion

- Signature, part one (anime.js 4.5.0): on load the lamp's arm draws itself from the base, the head settles, the LED
  strip flickers on and the cone of light opens down over the headline, in the colour of the visitor's own hour.
- Signature, part two (Motion 14.6.0 scroll): the day section pins and the hour runs 07:00 to 23:00 as you scroll;
  the readouts, the lamp colour (`--lamp`, worked out from the black-body colour of the kelvin) and the four light
  fields behind the page follow it. The slider can be dragged or moved with the keyboard.
- Scroll-driven, one behaviour per section (`js/scroll-motion.js`): hero copy lifts away, launch bar slides in, idea
  photos drift inside their frames, spec rows and plan steps arrive in turn, the plan's lit line fills to today, the
  reservation panel rises, the footer name lifts into its glow.
- The light fields drift slowly on their own (CSS, transform only).
- `prefers-reduced-motion: reduce` turns all of it off: no pinning, no travel; the slider still works. Opened from
  disk (`file://`) the page shows its finished state at the visitor's hour; forms and the slider work.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) to see the motion, or open `index.html` for a
static view. Deploy the folder as is to any static host. Point your host's 404 page at `404.html`.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/motion.css`), Motion 14.6.0
and anime.js 4.5.0 (vendored, MIT), Fraunces, Albert Sans and Atkinson Hyperlegible Mono (OFL, self-hosted). Photos
from Pixabay, demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
