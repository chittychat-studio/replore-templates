# Inkwell: a Pop Art comic shop site

Inkwell is a website for an independent comic shop, in the Pop Art style of a printed comic: yellowed newsprint,
ink, pulp red, mustard, teal and a pale pink; Ben-Day dots; 4px ink borders and hard block shadows; narration
boxes, starbursts and panels with slanted gutters. Schibsted Grotesk at black weight shouts in capitals,
Geologica does the reading. The sample shop, Panel & Pulp, and every series, creator, price and event are invented
sample content. Every comic cover is drawn in code from a few fields, so no real characters or publishers appear.

## What you get

- **Home** (`index.html`): the first screen is a comic page (four panels with slanted gutters: the headline in a
  narration box with a misregistered word, this week's lead cover leaning out of its panel, the pull-list call to
  action on a halftone print of ink tins with a KRAK! burst you can press for other sounds, and today's opening
  hours); "New this Wednesday", a rack of six drawn covers with prices and add buttons; your pull list as a drawn
  longbox that fills as you add series, with a monthly total; sketch nights and signings as a three-panel comic strip with save-a-seat buttons; staff
  picks in speech balloons pointing at their covers; a visit block with a halftone shelf photo and today's hours marked.
- **Pull list** (`pull.html`): the whole wall of series with genre filters, add and remove, and a sticky "Your box"
  summary with a reserve form (errors for an empty box, a missing name or email; a reserved state).
- **404** (`404.html`).
- Light (newsprint) and dark (night print) themes, phone to desktop.
- The pull list is remembered in this browser (localStorage) and shared between the pages; the counter in the bar
  follows it.

## Motion

- Signature: the first screen prints itself. The panel borders are inked (anime.js stroke drawing), each panel's
  colour rolls on from its left edge like a print pass, the narration box drops in, the lead cover swings into its
  panel and the burst pops last. The burst cycles through sound effects when pressed.
- Adding a series drops its cover into the longbox on a spring and ticks the counter (Motion). Covers lift on hover;
  buttons press into their shadow. Sections arrive once.
- Transform and opacity only (plus SVG stroke drawing). Reduced motion prints the page at once.

## Quick start

1. Edit `content.js`: the series (title, issue, price, colours, motif, genre, creators, blurb), this week's rack,
   events, staff picks and hours. Headline copy is in the HTML pages.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Covers: `js/covers.js` draws each cover from its colours (`red`, `mustard`, `teal`, `pink`, `ink`, `paper`) and a
  motif (`moth`, `rocket`, `wave`, `bolt`, `planet`, `cat`, `robot`, `eye`). Add a motif by adding a function to
  `MOTIF`. To use real cover art you have the rights to, replace the `cover()` call with an `<img>`.
- Colours and type: `css/theme.css` (palette "pulp", type "inkwell"). Layout and the comic page: `css/site.css`
  (the panel shapes are the `clip-path` polygons and the matching SVG outlines in `index.html`).
- The reserve form only shows a reserved state. Post it to your inbox or shop system.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0
and anime.js 4.5.0 vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Schibsted Grotesk and Geologica (SIL Open Font License 1.1). Photos: Pixabay (demo content, printed as
halftone dots by us, see `IMAGES.md`). Covers, bursts, longbox and favicon: our own SVG. Template by Cardzo, released
under the MIT licence in `LICENSE`.
