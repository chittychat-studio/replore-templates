# Trailhead: camping brand template

A site and shop front for a small outdoor gear brand. The page is a 1970s national park poster: flat mountain bands,
a big mustard sun, the rust, mustard and pine triple stripe, stamped badges, rounded photo frames with a cream inset
and printed tickets with dotted leaders. Sample brand: Fernwood Camp Co., canvas tents, wool blankets and enamelware
(invented: every name, place, price, weight and spec is sample content).

Style: Retro (family: Nostalgic). Light and dark themes: oat paper by day, campfire brown after sundown; the tickets
and photo frames keep their oat paper in both.

## Pages

- `index.html`: the poster hero (headline, two buttons, the stamp), 01 three ranges in arched frames, 02 the tent up
  close (photo with four numbered callouts you can press, a spec ticket and add to bag), 03 the pack list (tick items,
  the grams add up for real, a backpack fills and a load band reads Light, Weekend or Base camp), 04 campfire recipes,
  05 where we camp (a drawn trail map with five pins linked to a list), 06 the camp letter sign-up on a rust sunray
  band, footer.
- `gear.html`: all nine pieces with drawn product tiles, range filters, an under-$50 filter, sort (price, weight), an
  empty state and a sample bag that remembers picks in this browser.
- `404.html`: "This trail isn't marked".

## Edit the content

- **One file for the brand's details:** `js/content.js`. Gear (range, price, weight, note, drawing and tile colour),
  the three ranges, the pack list and its load bands, recipes, the five map sites and their positions.
- Page copy (hero, section heads, tent callouts and specs, the letter) is in the HTML and in `js/render.js` for the
  callouts, one commented block per section.
- Colours and fonts: `css/theme.css`. Layout: `css/camp.css`.
- The bag and the sign-up are samples: nothing is charged or sent. Point the bag at your store's checkout and the form
  at your list provider (remove `data-sample-form`).

## Motion

- Signature, part one (anime.js 4.5.0): on load the poster prints itself: the sun rises, the four mountain bands come up
  from the back, the stripes swoop across and the stamp turns into place.
- Signature, part two (Motion 14.6.0 scroll): golden hour. Scrolling out of the hero sinks the sun behind the peaks,
  parts the bands at different depths, brings dusk down over the poster and lets the stars out.
- Scroll-driven, one behaviour per section (`js/scroll-motion.js`): range photos drift in their arched frames, the tent
  photo settles from a close crop, pack lines and recipe cards arrive in turn, the map pins drop in one by one, the
  sunrays turn behind the letter, the footer columns rise.
- Small UI motion (Motion): pressed callout pins and chosen map pins bounce, the backpack hops when the list changes,
  the bag count pops when something is added.
- `prefers-reduced-motion: reduce` turns all of it off and shows the daytime poster. Opened from disk (`file://`) the
  page shows its finished state; the lists, pack maths, map and bag still work.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) to see the motion, or open `index.html` for a
static view. Deploy the folder as is to any static host. Point your host's 404 page at `404.html`.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/motion.css`), Motion 14.6.0
and anime.js 4.5.0 (vendored, MIT), Rammetto One, Red Hat Display and Red Hat Text (OFL, self-hosted). Photos from
Pixabay, demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
