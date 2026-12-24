# Dawn: a minimal waitlist page

Dawn is a waitlist site for a physical product, in the Minimalism style: a warm bone ground, ink, stone grey and one
accent, dawn amber, kept for the sun, the submit button and one link state. A refined serif (Instrument Serif) for the
big lines, a calm grotesk (Hanken Grotesk) for everything else, hairlines between rows, no cards and no shadows. The
sample product, Morrow (a bedside light that wakes you with a thirty minute sunrise), its dates, price and
specification are invented sample content.

## What you get

- **Home** (`index.html`): a centred two-line serif headline, one sentence and a joined email field, standing over a
  full-width horizon line where the sun rises; a four-stop "A morning" timeline whose small suns grow and warm from
  06:30 to 07:00; a line drawing of the product with dimensions beside a spec list; a dark band with a night photo and a
  struck-through list of what the product leaves out; how the waitlist works beside a morning photo, with the price;
  questions in a ruled accordion; a closing form over a setting sun.
- **Your place** (`joined.html`): where the form lands. Shows the saved email, the date, the batch and what happens
  next; copy a link for a friend; use a different email; leave the list (with its own confirmation state). A browser
  that has not joined sees a designed empty state with a way back to the form.
- **404** (`404.html`): "This page slept in", with the sun below the horizon.
- Form states: empty ("Add your email first."), invalid, loading ("Saving"), saved. Visible focus everywhere.
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to desktop.

## Motion

- Signature: a thirty minute sunrise, compressed into seven seconds (anime.js, wall clock). The sun climbs from
  behind the horizon line, ember red to amber to daylight, while a hairline fills along the horizon and the clock runs
  from 06:30 to 07:00. Then thin rings breathe out from it (Motion) and the clock becomes a slider: drag it to replay
  any minute of the morning. The rings pause off screen and in a hidden tab.
- A morning: the horizon under each stop draws itself and each small sun rises behind it, in turn (Motion).
- The product drawing draws itself as hairlines, then its disc lights (anime.js and Motion).
- What it leaves out: a strike runs through each line in turn (Motion).
- Headline lines rise once; sections arrive once (engine split-text and reveal).
- Transform and opacity only. Under reduced motion the sun is already up, every line is drawn and nothing loops.

## Quick start

1. Edit `content.js`: the batch line, price, footnote, contact address, the four morning stops, the spec rows, the
   "leaves out" list, the waitlist steps and the questions all live there. The headlines are in `index.html`.
2. Serve the folder (`python -m http.server 8000`, then open http://localhost:8000). Opened from disk the page still
   reads, but the scripted parts need a server.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "morrow", type "morrow"). `--dawn-1`, `--dawn-2` and `--dawn-3` are the
  three colours the sun passes through. Layout: `css/site.css`.
- The form only saves the address in the visitor's browser and opens `joined.html`. To collect real sign-ups, replace
  the timeout in `forms()` in `js/site.js` with a POST to your list (a form service, your CRM or your own endpoint).
- The sunrise length is `duration: 7000` in `sunrise()` in `js/site.js`.
- Photos are demo content from Pixabay (see `IMAGES.md`); replace them before you publish.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0 and
anime.js 4.5.0 vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Instrument Serif and Hanken Grotesk (SIL OFL 1.1). Photos: Pixabay (IDs in `IMAGES.md`). Drawings and the sun:
our own SVG and CSS. Template by Cardzo, released under the MIT licence (`LICENSE`).
