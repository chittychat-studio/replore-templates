# Images

Relay ships with no photographs and no third-party images. Every picture is drawn in code from
the site's own data and theme colours, so it follows light and dark mode and needs no licence
beyond the template's own. For a developer tool that is the honest choice: the product's own
interface (code, terminal, event log, attempt timeline) is the imagery.

| Picture | Where | How it is made | Replace with |
| --- | --- | --- | --- |
| Relay field (live) | Home hero | three.js scene, `src/scenes/relay-grid.js`, shape from `src/scenes/relay-field.js` | Keep; it is the signature moment. Change lanes, grid size or wave height in `relay-field.js`. |
| Relay field (still) | Home hero, under the live scene | SVG generated at build time, `src/lib/relay-fallback.ts`, served at `/scene/relay-light.svg` and `/scene/relay-dark.svg`, from the same field and camera | Nothing to do; it is regenerated on every build. If you change the palette, update `FALLBACK_COLOURS`. Optional: a captured WebP of the live scene (see below). |
| Console and terminal | Home hero | HTML, `src/components/Hero.astro`, from `content.ts` | Your own samples in `createDestination` and `hero.terminal` |
| Interface fragments (request headers, delivery attempts, replay command, event log search) | Home, features | HTML, `src/pages/index.astro`, from `features` in `content.ts` | Your own product's real values. Optional: cropped screenshots of your dashboard, 4:3, at least 1200 wide, WebP |
| Dashboard (sources, tiles, latency line, events per hour, recent events) | Home, after the features | HTML and inline SVG, `src/pages/index.astro`, from `dashboard` in `content.ts` | Your own figures, or a real screenshot of your dashboard at 16:10, at least 1600 wide, WebP, in place of the `.app` frame |
| Quotes deck | Home, after the flow | HTML from `quotes` in `content.ts`; no portraits | Your customers' words, with permission. Keep it without faces, or add a small square portrait per card |
| Flow diagram | Home, "How an event moves" | HTML and CSS, from `how.diagram` in `content.ts`; the two connectors are inline SVG drawn by anime.js | Rename the sources, stages and destinations |
| Customer names | Home | Typeset sample names in the display face, from `customers` in `content.ts` | Real customer logos as single-colour SVG, with permission. Keep them all one colour (`currentColor`) |
| Uptime bars | Status page | HTML from `status.components` | Your monitoring data |
| Symbol and favicon | Header, footer, browser tab | SVG, `src/components/Mark.astro` and `public/favicon.svg` | Your own mark |
| Control icons (theme, menu, pause, play) | Header, hero terminal | Inline SVG, `src/components/Icon.astro` | Keep. The site labels everything else in words, by design |

## Optional photography

The design does not need photographs. In the 2026-10-24 polish pass no Pixabay photo or video
was added: for a developer tool, the product's own interface (console, terminal, dashboard) beats
any stock shot of servers or desks, and the references that sell best in this category show
product UI, not photography. If you add a team or about page, Pixabay searches that
suit the palette (flat, bright, matte): "server room green light", "circuit board macro",
"developer desk minimal", "network cables yellow". Use photos as 3:2 or 4:5 crops, under 200 KB
as WebP, and record the source and licence in `NOTICE.md`.

## Capturing a raster fallback for the hero (optional)

The generated SVG already matches the scene's framing and colours. If you prefer a captured
frame: open the home page with reduced motion turned on (the scene then draws its still frame,
the same moment the SVG shows), capture the hero figure at 2x its CSS size as WebP, once per
theme, and replace the two `<img>` sources in `src/components/Hero.astro`.

## Social sharing image

There is no Open Graph image by default (most social networks do not accept SVG). Add a 1200 by
630 PNG to `public/og.png` and a line to `src/layouts/BaseLayout.astro`:
`<meta property="og:image" content={new URL("/og.png", Astro.site).href} />`.
