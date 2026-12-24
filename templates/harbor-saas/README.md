# Harbor: B2B SaaS site with a working app shell

A marketing site and a clickable product app for a B2B SaaS, built in Next.js 16, TypeScript and
Tailwind CSS 4, with one three.js moment: wide, flat ribbons travel slowly across the hero like
orders moving down lanes on a warehouse floor, with the live count at each stage pinned beneath
them. The sample product is Harbor, order operations for wholesale and fulfilment teams.

Part of the Cardzo template gallery. Every company, person, quote, figure, order and price in it
is sample content, marked as such in `src/config/site.ts`, in the site footer and in the app.

## What you get

- A marketing site and an app in one project: Home, Pricing, Sign in, the app's Overview, Orders,
  Order detail and Settings, plus a 404 and an error page.
- A signature 3D hero: flat, matte ribbons in signal orange and graphite drifting like orders
  down lanes, with live lane counts beneath. Lazy loaded, paused off screen, still under reduced
  motion, with a drawn fallback that follows the theme.
- A real app shell, not screenshots: sidebar with site switcher, top bar with search, a phone
  drawer, lane counts, an hourly throughput chart, carrier cut-offs and an exceptions list.
- An orders table with search, stage filters, a phone list layout, and every state designed:
  data, loading, empty and error (a preview switch shows each one).
- Order detail with a timeline, hold and release actions, and a settings page with validation,
  saving and saved states, notification switches and a team invite.
- A hero that shows the product: two live app cards (the next cut-off counting down and a held
  order) over the ribbons, with proof figures right under the buttons and the customer row
  beneath.
- A product tour on the home page that shows the same app components in tabs (Radix Tabs in the
  shadcn pattern, with a Motion pill), a bento feature grid, how it works with an aerial photo
  and a route that draws itself (anime.js), integrations, a featured quote beside a floor photo,
  a card shuffle deck of quotes (Motion; pauses on hover, focus, off screen and with a button),
  FAQ and a closing call to action.
- Dashboard pieces that read like a real ops tool: lane counts with seven hour trend lines, an
  hourly chart with a peak callout, an on-time ring and carrier cut-offs.
- Pricing with a monthly and yearly switch, a featured plan and a full comparison table.
- Light and dark themes that differ from the first screen down (the field bands turn from
  graphite to signal orange), with a switch that opens the new theme as a circle from the button.
  Both pass WCAG AA (checked by script).
- One content file: every word, price, order and person lives in `src/config/site.ts`.
- Self-hosted fonts (Red Hat Display and Red Hat Text, OFL), no trackers, no runtime CDN. Motion
  (MIT) for UI motion and anime.js (MIT) for the route drawing, both from npm; no GSAP.
- No decorative icons: navigation, plans and states are set in type; only the menu, close,
  theme and FAQ controls use small drawn glyphs.
- Phone (390 px), tablet and desktop (1440 px) layouts; keyboard and screen reader friendly;
  visible focus everywhere; reduced motion respected.

## What is not included

- A backend. Sign in, saving settings, holding orders and invites are UI only and say so.
- Real customer logos, real photos and a social share image (see `IMAGES.md` for each slot). The
  two photos included are Pixabay demo content; replace them before you publish.
- A blog or changelog.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero with the ribbon scene, two app cards and lane counts, proof under the buttons, sample customers, proof figures, product tour, bento features, how it works (aerial photo, drawn route), integrations, featured quote with a floor photo and the quote deck, FAQ, call to action |
| `/pricing` | Three plans with a monthly and yearly switch, comparison table, billing FAQ |
| `/sign-in` | Sign in with validation, pending and error states |
| `/app` | Overview: lane counts, dispatched by hour, next cut-offs, exceptions |
| `/app/orders` | Orders table with search, stage filters and data, loading, empty and error states |
| `/app/orders/[id]` | Order detail: timeline, details, hold, release and assign actions |
| `/app/settings` | Workspace, notifications and team |
| any unknown path | 404, "This order is not on the floor." |

## Quick start

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Before you ship:

```bash
npm run typecheck
npm run lint
npm run build && npm start
npm run contrast     # Python 3; checks every palette against WCAG AA
```

## Deploy

The site is fully static, so it runs anywhere Next.js runs.

**Vercel.** Push the project to a Git repository, import it at vercel.com/new, keep the detected
Next.js settings and deploy. Set your real domain in `site.url` in `src/config/site.ts` first, so
the sitemap and social cards point at it.

**Netlify.** Import the repository at app.netlify.com. Netlify detects Next.js; the build command
is `npm run build`.

**Cloudflare.** Use the OpenNext adapter for Cloudflare Workers:

```bash
npm install --save-dev @opennextjs/cloudflare wrangler
npx opennextjs-cloudflare build
npx opennextjs-cloudflare deploy
```

Follow the adapter's guide for the `wrangler.jsonc` it asks for. Pin the versions you install.

**Static export.** `DEMO_EXPORT=1 DEMO_BASE_PATH=/your/path npm run build` writes a static site to
`out/` (see the comment in `next.config.ts`).

## Customising

**Words, prices, orders and people.** Edit `src/config/site.ts`. Types are in
`src/config/types.ts`, so a missing field fails `npm run typecheck`. The app reads the `app`,
`orders`, `exceptions`, `lanes` and `members` blocks; replace them with calls to your API when you
connect a backend.

**Colours.** The palette is `src/engine/tokens/themes/harbor.css`: paper, graphite and one signal
orange. Change the hex values in all four blocks (light, dark, OS dark, explicit light), then run
`npm run contrast`. Status colours (danger, ok) are in `src/app/globals.css`. Components only use
role names (`bg`, `surface`, `ink`, `muted`, `accent`, `field` and so on), so nothing else changes.

**Type.** Red Hat Display and Red Hat Text (the engine's harbor pairing) load in `src/app/layout.tsx` with `next/font/local`. To
swap faces, change the two `localFont` calls and the `[data-type="harbor"]` block in `globals.css`.

**The scene.** `src/components/hero/flow-scene.tsx` sets the ribbon count, speed and width
(`OPTIONS`). The scene is `src/engine/three/scenes/ribbon-flow.js`; ribbon colours come from the
palette roles, so they follow light and dark. The drawn fallback is in the same component file.

**Your mark.** `Mark` in `src/components/ui/logo.tsx`; update `src/app/icon.svg` by hand to match.

**Preview states.** The orders page has a "Preview state" switch so buyers can see loading, empty
and error. Remove it from `src/components/app/orders-table.tsx` once real data is wired in.

**Light or dark by default.** The site follows the visitor's system setting and remembers the
switch. To force one, add `data-theme="dark"` (or `"light"`) to `<html>` in `src/app/layout.tsx`.

**Sign in.** Replace `submitToProvider` in `src/components/auth/sign-in-form.tsx` with your auth
provider's call.

## Project structure

```
src/
  app/                 (site) marketing pages, (auth) sign in, app/ the product, 404, error, icon
  components/          hero, home sections, pricing, app (shell, parts, table, forms), auth, ui
  config/site.ts       all content (sample)
  config/types.ts      content types
  engine/              the Cardzo engine (tokens, motion, three.js scenes, fonts)
  lib/                 formatting and small helpers
```

## Accessibility and performance notes

- The scene loads only near the viewport, caps pixel ratio at 2, pauses off screen and in hidden
  tabs, and draws one still frame under reduced motion. The canvas is hidden from screen readers;
  the figure has a text description and the lane counts are real text.
- Tabs, the billing switch, filters and the app drawer are keyboard operable (arrow keys in the
  tabs, Escape closes menus). Every state change is announced with a live region.
- Entrances animate from content already in the HTML; with script off, everything shows.
- Fonts are preloaded with metric-matched fallbacks, and both photos go through `next/image`
  with their width and height known, so the layout does not shift while the page loads.
- Motion follows the visitor's reduced motion setting (`MotionConfig reducedMotion="user"`): the
  quote deck stops its loop and drops its Pause button, the route lines show drawn and the hero
  cards stop ticking.

## Credits

- three.js 0.186.1 (MIT), vendored in `src/engine/three/vendor/three/`.
- Motion 14.6.0, anime.js 4.5.0 and @radix-ui/react-tabs 1.2.1 (all MIT), installed from npm.
  `src/components/ui/tabs.tsx` follows the shadcn/ui pattern (MIT).
- Two photos from Pixabay (IDs 408222 and 4408573, Pixabay Content License), demo content.
- Red Hat Display and Red Hat Text (SIL OFL 1.1), from the Google Fonts repository.
- Next.js, React and Tailwind CSS (MIT), installed from npm.
- Built to the written guidance of Impeccable (Apache-2.0), taste-skill (MIT) and Emil
  Kowalski's design engineering skills (MIT). No code from them is included.

Full list with versions, sources and SHA-256 hashes: `NOTICE.md`. Image slots: `IMAGES.md`.

## Licence

The template is released under the MIT licence in `LICENSE`. Third-party
parts keep their own licences, listed in `NOTICE.md`.
