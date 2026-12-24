# Sage and Linen: a Bohemian template for a wedding planner

A site for a small wedding planning studio, in the Bohemian style: oat linen, sage and dried rose, cut-paper
botanicals and woven stripe dividers. The hero is an arched meadow photograph with the title across it; cut-paper
pampas, eucalyptus and palm stems grow up both sides leaf by leaf, then sway, and part like a curtain as you scroll.
Sage and Linen, its weddings, places, prices and rates are sample content.

## Pages

- `index.html`: hero, intro, how we plan (a ribbon that draws down five milestones and ties a bow at each), a
  services comparison table with sample prices, a collage of weddings in arch, pebble and round masks, a budget
  estimate (guests, season, planning, extras; sample rates), and an enquiry form with its states.
- `weddings.html`: one wedding told as its day (facts, the run of the day, photographs, the makers).
- `404.html`: an overgrown path with a sprig that grows.

Light and evening themes (system preference, or the toggle in the header, remembered per browser).

## Quick start

No build step. Serve the folder with any static server, for example `python -m http.server 8080`, and open
http://localhost:8080. Deploy the folder as it is to any static host.

## Editing content

Everything shared lives in `content.js` (`window.SITE`): hero words, intro, milestones, services table (plans and
rows), the collage, the budget rates and the form options. The wedding story page's words are in `weddings.html`.

- Budget: `budget.perGuest`, `budget.seasons[].factor`, `budget.planning` and `budget.extras` are SAMPLE rates.
  Replace them with yours before publishing.
- Botanicals: `js/botanics.js` draws the arrangement; colours come from `--b-*` in `css/palette.css`.

## The enquiry form

The form validates and then shows a sent state; it does not post anywhere yet. In `js/home.js` (`enquire()`),
replace the `setTimeout` with a `fetch()` to your form service.

## Motion

anime.js grows the hero stems and leaves on arrival and then sways them. Motion drives one scroll behaviour per
section: the hero stems part and the photo slides in its arch, the ribbon draws and ties each knot, the service rows
rise in, the collage photos drift at three depths, the budget total counts to each new figure, and photographs on the
story page drift in their frames. With reduced motion everything shows in its final state.

## Stack and credits

HTML, CSS and ES modules; Motion 14.6.0 and anime.js 4.5.0, both MIT and vendored. Fonts: Playfair Display and Mulish
(SIL OFL 1.1), self-hosted. Photographs are Pixabay demo content. Every file with its licence and SHA-256 is in
`NOTICE.md` and `IMAGES.md`.

Template code: MIT licence (`LICENSE`).
