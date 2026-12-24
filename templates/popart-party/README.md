# Kapow: a pop art party site

Kapow is a website for a one-night event, in the Pop Art style: four flat primaries (sunflower, pop red, cobalt and
bubblegum) with ink on clean white, a hero flooded in one colour with the date running up the left edge and circles
bleeding off the page, fat poster caps (Bowlby One) over a sturdy sans (Onest), Ben-Day dots, thick outlines, hard
offset shadows, starburst sound effects, caption boxes and a comic page. The sample event, Big Dot, its venue, acts,
prices and times are invented sample content.

## What you get

- **Home** (`index.html`): the flooded hero with the headline, a white caption box and **the balloon you pop**; a
  live countdown in four comic panels (with an "it happened" state once the date passes); the night as a six-panel
  comic page in mixed sizes, each panel with its time, caption, number and sound effect; the dress code as a drawn
  figure on a sunburst whose outfit changes between dots, stripes and colour blocks in four colours; the bill with
  set times; a ticket with three tiers (one sold out), a quantity stepper, a running total, email validation, a
  booking state and an ADMIT stamp; know-before-you-go questions; a giant wordmark footer.
- **Venue and run sheet** (`night.html`): a clickable floor plan of the venue (mouse, touch or keyboard) with a room
  card, the run sheet table, and getting there.
- **404** (`404.html`): the balloon in bits.
- Day (default) and night themes, phone to desktop. Night turns the ground ink-black and floods the hero cobalt.

## Motion

- Signature, pop the balloon (anime.js timeline): the balloon bobs on its string; tap it or press Enter and it
  stretches, bursts into a yellow POP! starburst, two dozen dots fly out and fall, and the date card drops into its
  place. "Blow up another" inflates a fresh one.
- The comic panels slam onto the page in reading order the first time the page scrolls to them (Motion). The
  dress-code figure and its speech bubble pop on each change (Motion). The ADMIT stamp thumps onto the stub when a
  booking goes through (anime.js). Buttons press into their shadows. Sections arrive once.
- Transform and opacity only, one library per element. Reduced motion: no bob, no flying dots, no slams; the pop and
  every state change still happen, instantly.

## Quick start

1. Edit `content.js`: the event (name, start time for the countdown, dates, venue, email), the six panels of the
   night, the looks and colours, the line-up, ticket tiers and prices, the questions and the venue rooms.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "bigdot", type "bigdot"). `--flood` is the hero colour in each theme.
  Layout and components: `css/site.css`.
- Drawings (balloon, starbursts, comic panels, figure, floor plan) are inline SVG in `js/art.js`.
- The ticket form only shows a booking state. Point it at your ticketing provider where the comment in
  `js/site.js` says so.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0
and anime.js 4.5.0 vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Bowlby One and Onest (SIL Open Font License 1.1). Photos: Pixabay (demo content, see `IMAGES.md`). Drawings
and favicon: our own SVG. Template by Cardzo, released under the MIT licence in `LICENSE`.
