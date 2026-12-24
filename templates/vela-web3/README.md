# Vela: web3 protocol site

A site for a blockchain protocol or network, built in Next.js 16, TypeScript and Tailwind CSS 4,
with one three.js moment: the validator set drawn as rings of seats orbiting the chain, the seats
that signed the latest block in the accent colour. The sample protocol is Vela, a proof-of-stake
network for stablecoin payments, with its validators, ecosystem apps and governance proposals.

Part of the Cardzo template gallery. Every name, figure, validator, app, audit firm and proposal
in it is sample content, marked as such on the page and in `src/content/site.ts`.

## What you get

- Six pages: Home, Validators, Ecosystem, Governance, a proposal page for each proposal, and a
  404, plus loading and error states.
- A signature 3D hero: five rings of validator seats turning slowly round a solid centre, drawing
  outward as the page opens and leaning toward the pointer. Lazy loaded, paused off screen, still
  under reduced motion, with a matching SVG drawing of the same rings when WebGL is missing.
- A live network panel under the hero buttons, a small block explorer: the block number advances
  once per block time, the finality line draws itself, and the latest transfer changes every few
  blocks. It is the proof next to the decision, and it runs on sample data until you wire your
  indexer in.
- A home page with ten sections, each with its own layout: a settlement timeline drawn to time, a
  spec sheet of network figures, code samples in tabs (TypeScript, Rust, HTTP) with a copy button,
  a 512-seat map beside a validator table, featured apps as a card shuffle (the deck fans out,
  then deals its top card under, with Previous, Pause and Next), audits and bug bounty, live
  proposals with vote bars, FAQs and a newsletter form.
- A validator table with search, sorting by stake, commission and uptime, and an empty state.
- An ecosystem directory with category filters, search and an empty state.
- Governance: proposals filtered by status, each with its own page showing the case, the settings
  it changes, the vote so far, turnout against quorum and the dates.
- A newsletter form with empty, invalid, sending and done states (UI only, not connected).
- Light and dark themes that follow the system, with a switch that opens the new theme as a
  circle from the button. Dark is its own look, not a dimmed copy: the chain turns pale and the
  ink bands flip to light. Both palettes pass WCAG AA (ratios listed in `src/app/vela-theme.css`).
- One content file: every word, figure and link lives in `src/content/site.ts`.
- Self-hosted fonts (Geologica and Onest, OFL), no trackers, no runtime CDN.
- Motion, one tool per job: Motion (`motion/react`) for UI motion (the block number, the receipts,
  the card shuffle), anime.js for the SVG line drawing, the engine's native helpers for reveals,
  count-ups, anchor glides and the theme switch, and three.js for the hero. Every moving part
  respects reduced motion.

## What is not included

- No wallet connection, chain data or on-chain voting: figures come from the content file. Wire
  your own RPC or indexer in where the README says so.
- No sign-in, no CMS and no email provider (the newsletter form has a marked `submit` function).
- Four demo photographs (Pixabay, on the featured app cards) are demo content: replace them with
  your partners' own pictures. Every other picture is drawn in code (see `IMAGES.md`).

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero with the orbit scene, settlement timeline, spec sheet, developers, network, ecosystem, security, governance, FAQ, newsletter. |
| `/validators` | Every validator: seat map, search and a sortable table. |
| `/ecosystem` | Apps on the network: category filters, search, and a call to submit an app. |
| `/governance` | Proposals with status filters. |
| `/governance/[id]` | One proposal: summary, case, setting changes, vote, turnout, dates. Built statically for each proposal in the content file. |
| any other URL | 404 in Vela's voice. |

## Quick start

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Checks:

```bash
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run build      # production build
npm start          # serve the build
```

## Deploy

Any host that runs Next.js works: Vercel, Netlify, Cloudflare (with OpenNext) or your own Node
server (`npm run build && npm start`). Set `site.url` in `src/content/site.ts` to your domain
first; the sitemap, robots file and canonical URLs use it.

The site has no server features (no API routes, no middleware), so it can also be exported as
static files: add `output: "export"` to `next.config.ts` and serve `out/`. Security headers are
set in `next.config.ts` for server deploys; on a static host set them in the host's config.

## Customising

- **Words, figures, links:** `src/content/site.ts`. Validators, apps and proposals are typed
  arrays; add or remove items and the pages follow. A new proposal gets its own page at build.
- **Sample notes:** each "Sample ..." line comes from `SampleNote` (`src/components/sample-note.tsx`);
  delete it where your figures are real.
- **Colours:** `src/app/vela-theme.css`. Change `--accent` (fill) and `--accent-text` (text on the
  ground) together and keep the contrast ratios in the file's header. The 3D scene reads the
  palette from the page, so it follows.
- **Fonts:** `src/app/layout.tsx` loads the faces; `src/app/globals.css` names them. Any engine
  font in `src/engine/fonts/` can be swapped in the same way.
- **The 3D scene:** `src/components/orbit-scene.tsx`. Options: `rings`, `filled` (share of seats
  in the accent), `speed`. Keep `src/components/orbit-fallback.tsx` in step if you change the
  ring count.
- **Live network panel:** `hero.pulse` in `src/content/site.ts` holds the first block, block time,
  finality history and receipts. To go live, replace the wall-clock ticker in
  `src/components/home/network-pulse.tsx` with a subscription to your node or indexer (for example
  a WebSocket of new blocks) and pass the latest block and transfer in.
- **Featured apps deck:** `ecosystem.featured` in `src/content/site.ts` (3 to 7 cards). Photos live
  in `src/media/` and are mapped by key in `src/components/home/app-deck.tsx`; the CSS grades them
  into the palette, so any photo you drop in matches.
- **Live data:** the validator table, seat map, status figures and proposals all take plain
  arrays. Fetch from your indexer in the page (server component) and pass the result in place of
  the import from `site.ts`.
- **Newsletter:** replace the `submit` function in `src/components/home/newsletter-form.tsx`
  with a request to your provider.

## Project structure

```
src/
  app/             routes, layout, globals.css, vela-theme.css, 404, sitemap, robots, icon
  components/      header, footer, scene, tables, filters, rows
  components/home/ the home page sections
  content/site.ts  all copy and sample data
  media/           the four demo photos on the featured app cards (Pixabay, demo content)
  engine/          the Cardzo engine: tokens, motion helpers, three.js runner and scenes, fonts
  lib/             formatting helpers
```

## Accessibility and performance notes

- Semantic landmarks, one `h1` per page, a skip link, visible focus rings in the palette, and
  keyboard support for the menu (Escape closes it), code tabs (arrow keys), filters and sorting.
- Tables are real tables with captions and `aria-sort`; filter results are announced politely.
- The 3D scene is a labelled figure; its canvas is hidden from screen readers. Reduced motion
  draws one still frame and removes travel from every entrance.
- Fonts are preloaded with metric-matched fallbacks; the scene keeps its box size before and after
  it loads, so nothing shifts.

## Credits

- three.js 0.186.1 (MIT), Motion 14.6.0 (MIT), anime.js 4.5.0 (MIT), Geologica and Onest
  (SIL OFL 1.1), four Pixabay photos (Pixabay Content License, demo content). Full list with
  checksums in `NOTICE.md`.
- Design and code: Cardzo.

## Licence

MIT licence : see `LICENSE`. Third-party files keep their own licences (`NOTICE.md`).
