# Gridnine: cyberpunk exchange template

A landing site for a crypto spot exchange, built like a night trading terminal: hairline frames with corner
brackets, one clipped corner, numbers in mono, phosphor green for up and signal red for down, glow kept to the
prices. Sample brand: Gridnine (invented). Every price, volume, fee and order is sample data; nothing on the site
is market data or advice.

Style: Cyberpunk (family: Tech and future). One night theme by design: a trading terminal does not ship a light
mode, and the style lives on black.

## Pages

- `index.html`: hero with the three.js candle skyline, a sample pair panel and a ticker tape; markets (Spot,
  Gainers, New); the ticket (buy or sell, limit or market, percent of balance, fee and total, open orders) beside a
  live order book; custody (three rules and a 24 hour address lock); fees with a 30-day volume slider; keyboard
  shortcuts that work on the page; questions; sign-up with error and done states.
- `markets.html`: all sixteen pairs with search (press `/`), list filters, sortable columns and an empty state.
- `404.html`: "Order rejected: no such route".

## Edit the content

- `js/content.js`: pairs (ticker, name, sample price, change, volume, tick size, list), the hero pair, fee tiers,
  custody rules, shortcuts and questions.
- `js/market.js`: the SAMPLE feed. Prices take small seeded random steps on a timer so the board feels alive.
  Replace `createMarket` with your own websocket or REST feed to show real numbers, and keep the "sample" labels
  until you do.
- Colours and type: `css/theme.css`. Layout: `css/site.css`, `css/markets.css`.

## Motion

- Signature: the hero skyline (three.js). Each tower is one hourly candle of the hero pair: the lit top is the
  candle body (green up, red down) with its wick, the dark glass below runs to the floor, and a dim reflection sits
  under the floor line. Two more markets stand behind in the fog. The camera trucks slowly along the row; the page
  scroll raises it and pulls it back (Motion `scroll`); the newest tower follows the live sample price. Pixel ratio
  capped at 2; renders only while on screen and the tab is visible; an SVG skyline stands in until the first frame
  and stays if WebGL is missing.
- Feed: price cells flash green or red when they move (opacity only); the tape runs on the wall clock and stops
  off screen.
- Scroll (Motion): in Custody the address-lock bar fills from 00:00 to 24:00 and the three rules light in turn,
  while the vault photo drifts; on the markets page a progress line runs along the top.
- Sections (Motion `inView`): markets, ticket, fee rows, key caps, questions and sign-up arrive once.
- Load (anime.js): the hero text and the pair panel arrive in sequence.
- Keyboard: B and S switch the ticket side, Enter places a sample order, Esc cancels the newest, / opens market
  search; the key caps light as you press them.
- `prefers-reduced-motion: reduce`: one still frame of the skyline, no tape run, no flashes, everything shown.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) so the ES modules load. Deploy the folder to
any static host. The sign-up form and the ticket send nothing; connect them to your own backend.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`), three.js 0.186.1, Motion 14.6.0 and
anime.js 4.5.0 (vendored, MIT), Michroma, Space Grotesk and DM Mono (OFL, self-hosted). One Pixabay photo, demo
content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
