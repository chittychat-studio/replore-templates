# Raster: a Swiss Design fintech site

Raster is a landing site for a multi-currency business account, in the Swiss Design (International Typographic)
style: warm paper, ink and one signal orange used as flat blocks and circles; one neo-grotesk (Public Sans) at
poster sizes; a strict 12-column grid held asymmetrically; 1px rules, captions and index numbers on every block.
The sample company, Saldo, and every balance, rate, fee and plan are invented sample content. The rates are not
live.

## What you get

- **Home** (`index.html`): a first screen with the headline set in three lines, a working converter (amount,
  currencies, the rate, the fee, the amount that arrives, an error state) and Fig. 1, a poster of four flat circles
  sized by each sample balance in francs, with a legend of balances and shares; four local accounts as giant
  currency codes with caption rows; today's rates as a typographic table with thirty-day lines; a position
  statement beside a black and white photo; five numbered features beside a statement view with a working
  currency filter (and an empty state); pricing as one comparison table with the middle plan in orange; an orange
  sign-up band with validation; a black footer with a giant wordmark.
- **Rates** (`rates.html`): pair switcher, a thirty-day line chart with axes and the latest close, buy, sell and
  range figures, all pairs, and a rate-alert form with error and confirmation states.
- **404** (`404.html`).
- Light and dark themes (follows the system, with a toggle that remembers the choice), phone to desktop.

## Motion

- Signature: Fig. 1 is the studio's money. On load the grid draws itself and the four circles land in turn
  (anime.js timeline). Typing an amount draws a dashed ring where the target circle will end; "Move it" shrinks
  one circle and swells the other on a spring (Motion) while the legend balances count to their new values and
  the shares update. "Reset balances" springs them back.
- Rates: every thirty-day line draws itself once as the table comes into view; switching pair on the rates page
  redraws the chart (anime.js).
- Statement filter rows fade in order (Motion). Headline lines rise once; sections arrive once.
- Transform and opacity only (plus SVG stroke drawing). Under reduced motion values change at once and nothing
  travels.

## Quick start

1. Edit `content.js`: currencies, balances, rates (with their thirty-day series), the fee, features, statement
   lines and plans. Headlines and longer copy are in the HTML pages.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Making it real

- Rates are sample numbers in `content.js`. For live rates, fetch them from your provider on the server and
  write the same shape (`buy`, `sell`, `change`, `series`) into the page; never call a rates API from the
  browser with a secret key.
- The sign-up and rate-alert forms only show a confirmation. Post them to your own back end.
- Replace the legal column in the footer with your real licence and registration details.

## Customising

- Colours and type: `css/theme.css` (palette "raster", type "raster"). `--accent` is the orange fill;
  `--accent-text` is the darker orange for small text on paper (contrast AA). Layout: `css/site.css`.
- Numbers use Swiss formatting (`de-CH`, 1'000.00). Change the locale at the top of `js/site.js`.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0
and anime.js 4.5.0 vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Font: Public Sans (SIL Open Font License 1.1). Photos: Pixabay (demo content, see `IMAGES.md`). Circles, charts
and favicon: our own SVG. Template by Cardzo, released under the MIT licence in `LICENSE`.
