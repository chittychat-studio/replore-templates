# Mend: nonprofit template

A site for a small community nonprofit with events to fill, volunteers to find and a fund to grow. The page is a
church-hall noticeboard and repair bench: torn photos, masking tape, typed repair tickets on strings, a perforated
event pass, manila donation tags, a torn sheet of lined paper for the volunteer form and pinned notes. Sample
organisation: Mend Club, a free monthly repair cafe (invented: every name, place, date, price and number is sample
content).

Style: Collage Art (family: Bold and expressive). Light and dark themes: newsprint in the daytime hall, deep
denim-black after the lights go down. The paper objects keep their own paper colours in both.

## Pages

- `index.html`: the mended-pocket hero with the next event's ticket, 01 the next cafe as a perforated pass (date
  worked out live, countdown, "Add to my calendar" downloads an .ics file), 02 What we fix (six cut-out photos with
  repair tickets) and the "Will we take it?" checker, 03 How a repair goes (four steps along a stitch line), 04 What
  your money mends (amount picker, once or monthly, the chosen tag swings forward), 05 Volunteer (skill chips, form
  with error and thank-you states, your first morning), 06 Notes from the bench, footer.
- `cafes.html`: the cafe calendar. Three series (Saturday repair cafe, Evening mending, a seasonal Bike clinic) with
  their next dates worked out from rules, filters, calendar files per date, an empty state (bike clinics in winter),
  what we cannot take, and a drawn map of the hall with access notes.
- `404.html`: "This page came apart at the seam", with the torn 4, 0, 4 sewn back together.

## Edit the content

- **One file for the organisation's details:** `js/content.js`. Event series (weekday rule, times, place, what each
  takes, the months it runs), the six repair pieces, the "Will we take it?" answers, the donation tags and their
  amounts, the currency. Both pages read it; `js/render.js` builds the lists and the calendar files.
- Page copy (hero, section heads, steps, notes, volunteer text) is in the HTML, one commented block per section.
- Colours and fonts: `css/theme.css`. Layout: `css/mend.css`. Torn edges: `css/edges.css` (`torn-all1` to `3` for
  pieces torn all round, `torn-bot1`, `torn-top1`, `torn-strip1` and `2`).
- Images: `assets/img/` (see `IMAGES.md`).
- The donation and volunteer forms are samples: they validate, show a thank-you state and send nothing. Point the
  give form at your payment provider and the volunteer form at your inbox or CRM, and remove `data-sample-form`.

## Motion

- Signature, the mend (anime.js 4.5.0): on load the pocket's two halves slide back together along their jagged seam,
  three strips of tape press on, an orange zigzag stitch sews the tear from top to bottom, and the next cafe's ticket
  drops on its string and swings to rest.
- Scroll-driven (Motion 14.6.0, `js/scroll-motion.js`), one behaviour per section: section heads rise once as they
  arrive; the pocket sinks and the ticket sways as the hero leaves; the event pass feeds in from the left margin; the
  six repair pieces drift at different depths; a stitch line sews itself across the four steps while a needle rides
  the curve; the tag bundle sways on its nail; the volunteer sheet straightens; the pinned notes drift apart; the
  footer name slides together from both sides. Calendar page: rows deal in, the title slides, the map drifts.
- Small UI motion (Motion): the chosen tag swings forward; the checker's verdict lands like a rubber stamp.
- `prefers-reduced-motion: reduce` turns all of it off and shows the finished page. Opened from disk (`file://`) the
  page shows the finished collage with no motion; the lists and tools still work.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) to see the motion, or open `index.html` for a
static view. Deploy the folder as is to any static host (Cloudflare Pages, Netlify, GitHub Pages). Point your host's
404 page at `404.html`.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/motion.css`), Motion 14.6.0
and anime.js 4.5.0 (vendored, MIT), Gloock, Courier Prime and Public Sans (OFL, self-hosted). Photos from Pixabay,
demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
