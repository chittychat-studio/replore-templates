# Elsewhere: a Surreal design template for a digital art edition

A launch site for an artist releasing a numbered digital edition, in the Surreal design style: a white window frame
stands alone on a hazy dune, its shutters swing open onto a night sky, and scrolling walks you through the window
into that night. Written to be honest about what a buyer gets: no hype, no promises of value, no trading numbers.

Everything about Elsewhere is sample data: the painter (Mara Ilves), the drop dates, the price, and the "after the
drop" edition map. Nothing on the site is a real sale, price or volume.

## Pages

- `index.html`: hero with the window and the walk-through, the painter's statement on the night it opens onto,
  twelve previewed works with sky filters, what you get (and what you do not), the drop in four stages with a live
  countdown and a quantity stepper on a sample price, the 64-square edition map (before the drop, and an "after"
  view marked as sample data), questions, and a one-email reminder with its states.
- `piece.html?n=<number>`: one window, with its details, sample price and previous and next.
- `404.html`: a window that opens onto nothing.

Light and dark themes (system preference, or the toggle in the header, remembered per browser).

## Quick start

No build step. Serve the folder with any static server, for example `python -m http.server 8080`, and open
http://localhost:8080. Deploy the folder as it is to any static host.

## Editing content

Everything lives in `content.js` (`window.SITE`):

- `drop`: the dates (UTC; set `sampleDates` to `false` so your own dates stop moving forward), the length of the open window in hours, the per-person limit, the price and currency.
  The page works out which stage is live and what the countdown and the button say from the visitor's clock.
- `works`: the previewed windows. Each one names a ground photo, a sky photo (files in `assets/img/`), a frame
  (`white`, `oak`, `charcoal`) and a shape (`tall`, `square`, `wide`, `arch`). If your artist's works are finished
  images, replace the `art()` call in `js/home.js` and `js/piece.js` with a plain `<img>`.
- `get`, `getNote`, `faq`, `statement`, `remind`, `footer`: the words.
- The hero window's position and size: `--px`, `--py`, `--pw`, `--ph` on `.hero__stage` in `css/site.css`
  (phone values in the media query below it).

## Collecting

This is a front end only. While the drop is open, the main button reads "Collect" and links to `#collect`: connect it
to your own checkout, minting page or wallet provider. The "after the drop" map uses a fixed sample pattern
(`sampleCollected` in `js/home.js`); replace it with a read from your contract or your sales data.

## The reminder

The reminder form validates and shows a saved state; it does not post anywhere yet. In `js/home.js` (`remind()`),
replace the `setTimeout` with a `fetch()` to your email service.

## Motion

anime.js opens the shutters on arrival. Motion drives one scroll behaviour per section: the hero pins and grows
around the window until the night fills the screen, the sky inside every window drifts against its ground, the
reasons rise in, the line between the drop stages draws up to today, and the edition map settles row by row. A thin
reading line under the header follows the page. With reduced motion the shutters are open, nothing pins or zooms,
and every section shows its final state.

## Stack and credits

HTML, CSS and ES modules; Motion 14.6.0 and anime.js 4.5.0, both MIT and vendored. Fonts: Fraunces, Figtree and
Atkinson Hyperlegible Mono (SIL OFL 1.1), self-hosted. Photographs are Pixabay demo content. Every file with its
licence and SHA-256 is listed in `NOTICE.md` and `IMAGES.md`.

Template code: MIT licence (`LICENSE`).
