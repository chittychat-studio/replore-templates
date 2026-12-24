# Pocket: a mobile app launch site

A complete launch site for a mobile app, with one signature moment: a 3D phone, modelled in
three.js, that holds its place while you scroll, turns toward the text you are reading, and
shows the real app screen on its glass. The screen is live HTML, not a picture, so you change
it by editing words and numbers.

The sample app is **Sundial**, a fictional budgeting app you open once a week. Everything about
it (figures, ratings, reviews, prices, release notes) is sample content to replace.

Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, three.js 0.186.1 (vendored in the
Cardzo engine). No animation library, no trackers, no runtime CDN.

## What you get

- Seven pages plus a 404 and an error state, in light and dark, from 390 px phones to 1440 px
  desktops.
- The 3D phone: lazy loaded, pixel ratio capped at 2, paused off screen and in background tabs,
  one still frame under reduced motion, and a static fallback of the same size when WebGL is
  missing.
- Five app screens designed and built in HTML and CSS (onboarding, home, detail, look back,
  settings) that scale crisply into any phone frame. Their figures are computed from one data
  block, so totals agree on every screen.
- A pinned feature story: the hero and four steps share one phone; the screen swaps and the
  section colour moves from the sun field to the page ground as you scroll.
- A working "set your number" calculator whose result appears on the phone's screen.
- Screens carousel (native scroll snap, buttons, counter), ratings summary with spread by star,
  reviews, Free and Premium pricing with a monthly and yearly switch that works without script,
  FAQ, download section with store badges and a QR slot.
- Support page with instant search, topic filters and an empty state; changelog; privacy and
  terms starters.
- A new engine theme, `sundial` (sun yellow, stone, green-black ink), contrast-checked in both
  modes, and the full Cardzo engine so you can switch to any of 12 palettes and 6 type pairings.
- Visible focus everywhere, skip link, semantic headings, 44 px tap targets, theme switch that
  remembers your choice without a flash.

## Pages

| Route | Page |
| --- | --- |
| `/` | Hero, the Sunday ritual (pinned, 3D phone), screens carousel, ratings, pricing, FAQ, download |
| `/features` | Each feature beside its screen, what the app leaves out, privacy facts |
| `/pricing` | Plans, line-by-line comparison, billing questions |
| `/support` | Searchable answers by topic, contact |
| `/changelog` | Releases, newest first |
| `/privacy`, `/terms` | Starter legal texts (have them reviewed) |
| any other | 404 |

## Quick start

Node 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`,
`npm run contrast` (Python 3, checks every palette against WCAG AA).

## Deploy

- **Vercel:** import the repository; the defaults work. Set your domain, then update `url` in
  `src/config/site.ts`.
- **Netlify:** new site from Git, build command `npm run build`; Netlify's Next.js runtime is
  detected automatically.
- **Any Node host:** `npm run build && npm run start` (port 3000, or set `PORT`).

## Customising

1. **Words, numbers, links:** everything is in `src/config/site.ts`, including the app's sample
   data (`app` block), store links, pricing, FAQ and changelog. Set `showSampleNotes: false` once
   nothing is sample any more.
2. **Colours:** the palette is `src/engine/tokens/themes/sundial.css`. Edit the hex values, then
   run `npm run contrast`. To use another engine palette, change `data-palette` in
   `src/app/layout.tsx` and the theme import above it. The app's own colours are at the top of
   `src/app/app-screens.css`.
3. **Fonts:** `src/app/fonts.ts` loads Funnel Display and Funnel Sans. Point it at another file
   in `src/engine/fonts/` and switch `data-type` and the type import in `layout.tsx`.
4. **The phone:** pose per step is `pose` (degrees) in `site.ts`; geometry and motion are in
   `src/scenes/phone.js`. If you change the phone's proportions, update the fallback SVG and the
   `.phone-layer` percentages in `globals.css` (comments show where).
5. **Screens:** markup in `src/components/app/screens.tsx`, all sizes in screen points via
   `var(--p)`.
6. **Images:** see `IMAGES.md`. Replace the store badge stand-ins with the official artwork and
   the QR placeholder with a real code before launch.

Tailwind CSS 4 is set up with the engine's colour roles (`bg-surface`, `text-muted`,
`bg-field`...). The engine's element styles are unlayered, so they win over Tailwind on headings
and paragraphs; use the classes in `globals.css` there.

## Credits

- three.js 0.186.1, MIT. Funnel Display and Funnel Sans by The Funnel Project Authors, SIL Open
  Font License 1.1, via Fontsource. Full list with checksums in `NOTICE.md`.
- The Cardzo template engine (tokens, motion helpers, scene runner), included in `src/engine/`.
- Design guidance followed: Impeccable, taste-skill and Emil Kowalski's design engineering
  skills (written guidance only; no files included).

## Licence

the MIT licence, in `LICENSE`. Third-party parts keep their own licences (`NOTICE.md`).
