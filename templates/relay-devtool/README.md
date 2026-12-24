# Relay: a developer API product site template

A complete website for an API or developer tool, built with Astro 5, TypeScript, plain CSS,
Motion and anime.js, with one three.js moment: under the hero's live console, a field of dots where every sample
event the terminal prints crosses the relay as a packet, and a failed delivery waits and pulses
until it is retried. Sample content is a fictional webhooks relay called Tern, so you see the
home page, docs, pricing, changelog and status page at real density before you put your own in.

A Cardzo template. Licence: see `LICENSE` (MIT licence) and `NOTICE.md`.

## What you get

- **Eight page types, all generated from one content file:** home, docs overview, a page per doc, pricing, changelog, changelog RSS feed, status and 404.
- **A hero that shows the product working:** the newest release as a pill above the headline, proof figures right under the buttons, and beside them a console that creates a destination in curl, Node and Python and a terminal that relays sample events line by line, with a Pause button.
- **A dashboard on the home page:** the signed-in view (sources, four tiles, events per hour, recent events) settles flat as it scrolls in, its bars rise and its latency line draws.
- **A quotes deck:** sample quotes as a card shuffle that fans, closes and tucks its top card under, with Previous, Next and Pause, and a still stack under reduced motion.
- **Drawn to a grid:** every section after the hero sits between hairline rules with small corner crosses, and the flow diagram's connectors draw in and carry a packet.
- **The signature scene:** the relay field, a dot surface on two slow swells. Each terminal line sends a packet across it; failed deliveries wait at the relay and pulse until they are retried, and the field ripples where they are released or where your pointer passes. Lazy loaded, paused off screen and in background tabs, pixel ratio capped at 2, still under reduced motion, and a matching drawing generated at build time underneath for when WebGL is missing or script is off.
- **Code samples done properly:** language tabs that follow the ARIA tabs pattern and remember your language across the whole site, copy buttons, and build-time syntax colours in both themes with no client-side highlighter.
- **A docs section:** grouped sidebar that folds on phones, typed content blocks (paragraphs, code, tabbed code, notes, lists, tables), "On this page" that follows your reading position, previous and next links, and an overview with a live page filter and an empty state.
- **Pricing with a volume slider:** each plan's monthly cost worked out for the chosen number of events, the cheapest fit outlined, an enterprise row, a full comparison table and billing questions.
- **A changelog** with version tags, New, Improved and Fixed entries, linkable releases and an RSS feed.
- **A status page** with 90-day uptime bars per component, a key, past incidents with timed updates and an incident-updates form with invalid, sending, sent and failed states (demo mode until you connect a service).
- **Light and dark themes** that follow the system, with a switch that opens the new theme as a circle from the button and remembers the choice. The scene, the code colours and the status colours follow it.
- **Accessible and fast:** semantic HTML, a skip link, visible focus everywhere, AA contrast in both themes for every colour role including code and status colours, 44 px touch targets, two self-hosted variable fonts, no trackers, no runtime CDN, no layout shift from the scene. Every animation respects reduced motion.
- **Code that fits:** code and terminal are sized for Martian Mono's width (measured in `docs/DESIGN-DNA.md`); the terminal picks its columns from its own width, and a code line longer than its box wraps under a hanging indent instead of scrolling sideways.
- **Responsive from 320 px to wide desktop**, designed at 390, 768 and 1440.

## Pages

| Page | URL | Built from |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro`, `src/components/Hero.astro` |
| Docs overview | `/docs/` | `src/pages/docs/index.astro` |
| Doc page | `/docs/<slug>/` | `src/pages/docs/[slug].astro` |
| Pricing | `/pricing/` | `src/pages/pricing.astro`, `src/scripts/pricing.ts` |
| Changelog | `/changelog/` | `src/pages/changelog/index.astro` |
| Changelog feed | `/changelog/feed.xml` | `src/pages/changelog/feed.xml.ts` |
| Status | `/status/` | `src/pages/status.astro`, `src/scripts/subscribe.ts` |
| Not found | any unknown URL | `src/pages/404.astro` |
| Hero still images | `/scene/relay-light.svg`, `/scene/relay-dark.svg` | `src/pages/scene/*.svg.ts`, `src/lib/relay-fallback.ts` |

## Quick start

You need Node.js 18.20.8 or later (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ locally to check the build
npm run check      # type-checks the content and pages
```

Then:

1. Set your domain in `astro.config.mjs` (`site: "https://your-domain"`). Canonical links and the
   feed use it.
2. Replace the sample content in `src/content.ts` (see below).
3. Deploy the `dist/` folder.

## Deploy

The site is fully static: any static host works. Build command `npm run build`, output folder
`dist`.

**Netlify.** New site from Git, pick the repository. Build command `npm run build`, publish
directory `dist`. Netlify serves `404.html` for unknown URLs automatically.

**Cloudflare Pages.** Workers and Pages, Create, Pages, connect to Git. Framework preset "Astro"
(build command `npm run build`, output directory `dist`). Set `NODE_VERSION` to `22` if the build
image defaults to an older Node.

**Vercel.** Add New, Project, import the repository. Vercel detects Astro; leave the defaults. No
adapter is needed for a static site.

## Edit the content

Every word, number and link lives in **`src/content.ts`**. You should not need to touch a page to
change content. Running text allows two marks: `` `code` `` and `[link text](/path/)`.

| Export | What it holds |
| --- | --- |
| `site` | Name, tagline, description, domain, navigation, sign-in and primary action, footer |
| `createDestination` | The three code samples in the hero console (and the quickstart) |
| `hero` | Headline, lead, actions, and the terminal's command and sample event stream |
| `band`, `proof`, `features`, `dashboard`, `how`, `quotes`, `customers`, `faq`, `closing` | The home page sections, including each feature's interface fragment, the dashboard's sample data and the quotes deck. The hero's release pill comes from the newest `changelog` entry. |
| `plans`, `pricing` | Plans (price, included events, overage), slider stops, comparison table, billing questions |
| `docsGroups`, `docsHome`, `docs` | The docs sidebar groups, overview, and every docs page as typed blocks |
| `changelog` | Releases, newest first |
| `status` | Components, uptime and bad days, incidents and the subscribe form's messages |
| `notFound` | The 404 page |

The type checker (`npm run check`) tells you when a field is missing or misspelled.

### The hero terminal and the scene

`hero.terminal.events` is the sample stream. A `status` of 200 delivers; any other status (or
`0` for a timeout) shows as held, with `retryIn`, and sends a held packet to the scene. Add
`attempt: 2` to a later 200 to show the retry landing.

### Docs pages

Each page in `docs` is a list of blocks: `p`, `h2` (with an `id` for its anchor), `code`, `tabs`,
`note`, `list`, `steps` and `table`. Pages appear in the sidebar under their `group`, in the order
of the array, with previous and next links in the same order.

### Status page

Each component lists the days that were not fine in `issues`, keyed by days ago and counted back
from `status.overall.checked`: `issues: { 12: "degraded", 63: "down" }`. Connect it to your monitoring by generating this data at build
time, or keep it as a design.

### Incident-updates form

Set `SUBSCRIBE_ENDPOINT` at the top of `src/scripts/subscribe.ts` to a URL that accepts a JSON
POST `{ "email": "..." }`. Until then the form runs in demo mode: it validates and shows the sent
state, and sends nothing. Add `?fail` to the status page URL to see the failed state.

## Customise the look

- **Colours:** the engine's `citrus` theme in `src/engine/tokens/themes/citrus.css` (light and
  dark), plus Tern's extra roles (status and code colours) at the top of `src/styles/global.css`.
  Run `npm run contrast` (Python 3) to check the theme roles against WCAG AA.
- **Type:** the `relay` pairing in `src/engine/tokens/type/relay.css`: Host Grotesk for headings
  and text, Martian Mono for code, keys and the terminal (it sets `--font-mono`).
- **Sizes, spacing, radii, motion curves:** `src/engine/tokens/base.css`.
- **Everything else:** `src/styles/global.css`, in page order.
- **The hero scene:** `src/scenes/relay-field.js` (grid size, wave height, packet lanes, camera)
  is shared by the live scene `src/scenes/relay-grid.js` and the still drawing
  `src/lib/relay-fallback.ts`. If you change the palette, update `FALLBACK_COLOURS` in the latter.

## How it works

- Astro renders every page to static HTML at build time from `src/content.ts`.
- Small client scripts add behaviour on top: `src/scripts/site.ts` (theme switch, phone menu,
  reveals, code tabs, copy, scene mount), `src/scripts/terminal.ts` (the hero stream),
  `src/scripts/home.ts` and `src/scripts/shuffle.ts` (the home page's motion),
  `src/scripts/pricing.ts`, `src/scripts/subscribe.ts`, and inline scripts in the docs pages.
- Motion: one library per job, never two on one element. Motion (`motion` 14.6.0) moves whole
  interface pieces: the terminal's new lines, the dashboard frame on scroll and the quotes deck.
  anime.js (`animejs` 4.5.0) runs sequences and SVG: the chart bars, the latency line and the
  flow connectors. The engine's own helpers keep the reveals and the theme switch's circle.
  Every moving part pauses off screen or in a background tab where it loops, and stands still
  under reduced motion.
- `src/engine/` is a copy of the parts of the Cardzo engine this site uses: tokens, the motion
  helpers it calls, and the three.js runner, kit and vendored three.js 0.186.1. The runner's scene
  list is trimmed to the scene this template ships.
- Without script every page still reads in full: all code samples show under their own labels,
  the terminal shows its first lines and the scene shows its drawing.

## Browser support

Current Chrome, Edge, Firefox and Safari, and their mobile versions. The scene needs WebGL;
without it, the drawn fallback shows. The theme switch's circle needs the View Transitions API;
elsewhere the theme changes at once.

## What is not included

- A real backend: sign-in, the dashboard, the subscribe form and the status data are front-end
  designs with sample data.
- A full-text docs search service. The overview filters the docs pages in the browser; for a
  large docs site, add Pagefind or Algolia.
- A syntax highlighter for many languages. The built-in one covers bash, JavaScript, Python, JSON
  and HTTP; swap in Shiki through Astro's `<Code>` component for more.

## Credits

- three.js 0.186.1 (MIT), Motion 14.6.0 (MIT), anime.js 4.5.0 (MIT), Host Grotesk and Martian
  Mono (SIL Open Font License 1.1). Details and checksums in `NOTICE.md`.
- No photographs or stock media: every figure and quote is sample content, marked as such.
- Everything else, including the scene, the drawings and the sample content, is original work
  for Cardzo.
