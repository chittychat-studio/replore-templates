# Aurora: AI startup landing site

A landing site for an AI product, built in Next.js 16, TypeScript and Tailwind CSS 4, with one
three.js moment: about four thousand points sweep in and settle into the product's mark as an
even halftone when the page loads, and loosen a little as you scroll. The sample product is Aurora, a research assistant that reads a team's documents and
answers with a citation on every claim.

Part of the Cardzo template gallery. Every name, figure, quote, logo and price in it is sample
content, marked as such in `src/config/site.ts` and in the site footer.

## What you get

- Eight pages: Home, Pricing, Changelog, Blog, a blog post template, Sign in, Sign up and a 404,
  plus an error page.
- A signature 3D hero: your mark forming as a two-tone halftone from a cloud of points (points
  placed on a hexagonal lattice, so the mark reads crisp at rest), with a cited answer card pinned
  to its foot. Lazy loaded, paused off screen, still under reduced motion, with a matching SVG
  halftone fallback when WebGL is missing.
- A live product demo on the home page: pick a question, watch it "read", open any citation to see
  the highlighted passage. Includes loading, answered and not-found states.
- Real product UI built in HTML and CSS (no screenshots, no grey boxes): twelve fragments for the
  bento grid, the how-it-works story and the changelog.
- A pinned how-it-works story, a monthly and yearly pricing switch, a full comparison table, FAQs
  as native disclosures, a filterable blog with an empty state, and sign in and sign up forms with
  validation, pending and error states (UI only, not connected).
- Light and dark themes that follow the system, with a switch that opens the new theme as a
  circle from the button. Both palettes pass WCAG AA (checked by script).
- One content file: every word, price, post and link lives in `src/config/site.ts`.
- Self-hosted fonts (Funnel Display and Funnel Sans, OFL), no trackers, no runtime CDN, no
  animation library. Motion is native CSS, the Web Animations API and View Transitions.
- Phone (390 px), tablet and desktop (1440 px) layouts; keyboard and screen reader friendly;
  visible focus everywhere; reduced motion respected.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero with the particle mark, proof figures, customer strip, live demo, bento features, pinned how-it-works, sources, testimonials, pricing teaser, FAQ, closing call to action |
| `/pricing` | Three plans with a monthly and yearly switch, comparison table, billing FAQ |
| `/changelog` | Releases with dates, product fragments and New, Improved and Fixed notes |
| `/blog` | Featured post, topic filter (with an empty state) and the post grid |
| `/blog/[slug]` | Article template: typed blocks for paragraphs, headings, quotes, lists, code and figures; related posts |
| `/sign-in`, `/sign-up` | Auth screens, UI only, wired to nothing yet |
| any unknown path | 404, "Not in our sources" |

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
npm run contrast     # Python 3; checks the palette against WCAG AA
```

## Deploy

The site is fully static apart from the generated Open Graph image, so it runs anywhere Next.js
runs.

**Vercel.** Push the project to a Git repository, import it at vercel.com/new, keep the detected
Next.js settings and deploy. Set your real domain in `site.url` in `src/config/site.ts` first, so
the sitemap and social cards point at it.

**Netlify.** Import the repository at app.netlify.com. Netlify detects Next.js and uses its
Next.js runtime; the build command is `npm run build`. Leave the publish directory as Netlify
suggests.

**Cloudflare.** Use the OpenNext adapter for Cloudflare Workers:

```bash
npm install --save-dev @opennextjs/cloudflare wrangler
npx opennextjs-cloudflare build
npx opennextjs-cloudflare deploy
```

Follow the adapter's guide for the `wrangler.jsonc` it asks for. Pin the versions you install.

## Customising

**Words, prices, posts and links.** Edit `src/config/site.ts`. Types are in
`src/config/types.ts`, so a missing field fails `npm run typecheck`. Blog posts are typed blocks
(`p`, `h2`, `quote`, `list`, `code`, `figure`); add a block type in `types.ts` and render it in
`src/components/blog/post-body.tsx`.

**Colours.** The palette is `src/engine/tokens/themes/aurora.css`: polar night and the green of
the aurora, with a light mode on snow white. Change the hex values in all four blocks (light, dark,
OS dark, explicit light), then run `npm run contrast`; it fails on any pair below AA. Components
only use role names (`bg`, `surface`, `ink`, `muted`, `accent`, `field` and so on, mapped to
Tailwind in `src/app/globals.css`), so nothing else needs to change.

**Type.** Funnel Display and Funnel Sans load in `src/app/layout.tsx` with `next/font/local`.
To swap faces, change the two `localFont` calls and the weights in the `[data-type="precise"]`
block of `globals.css`.

**Your mark.** `src/lib/mark.ts` holds the mark's SVG paths. The logo, favicon
(`src/app/icon.svg`, edit by hand), Open Graph image, scene fallback and the particle scene all
read from it, so the hero forms your mark once you replace the paths. Keep shapes filled and
reasonably bold: thin strokes give the particles too little to land on.

**The scene.** `src/components/hero/aurora-field.tsx` sets how long the mark takes to form
(`ASSEMBLE_MS`) and how far it loosens on scroll (`LOOSEN`). The scene itself is
`src/engine/three/scenes/aurora-mark.js`: `count` sets how many points (fewer means a coarser
halftone), `fill` and `top` set the framing. Its two tones come from the palette: on a dark ground
the accent with a lighter step for the inner point; on a light ground a deepened accent (the light
accent alone is too pale to hold a silhouette) with the accent as the step. The fallback SVG
(`--mark-base`, `--mark-step` in `globals.css`) uses the same two tones.

**Light or dark by default.** The site follows the visitor's system setting and remembers the
switch. To force one, add `data-theme="dark"` (or `"light"`) to `<html>` in `src/app/layout.tsx`.

**Sign in and sign up.** `src/components/auth/auth-form.tsx` validates and shows its states, then
stops with a notice. Replace `submitToProvider` with your auth provider's call.

**Scene fallback.** The hero's still image is an SVG drawn from the palette
(`src/components/hero/mark-fallback.tsx`), so it matches light and dark with no files. To use a
captured frame instead, follow the engine's `three/tools/render-fallback.md` and put an
`<img className="scene__fallback">` in its place, at the figure's 15:11 ratio.

## Project structure

```
src/
  app/                 routes: (site) pages with header and footer, (auth) screens, 404, icon, OG image
  components/          hero, home sections, pricing, blog, auth, product fragments, ui
  config/site.ts       all content (sample)
  config/types.ts      content types
  engine/              the Cardzo engine parts this template uses (tokens, motion, three.js scene)
  lib/                 mark paths, formatting, class helper
```

## Accessibility and performance notes

- The scene loads only near the viewport, caps pixel ratio at 2, pauses off screen and in hidden
  tabs, and draws one still frame under reduced motion. Its canvas is hidden from screen readers;
  the figure has a text description.
- Every entrance animates from content that is already in the HTML; with script off, everything
  shows. Under reduced motion, travel is removed and short fades remain.
- Fonts are preloaded with metric-matched fallbacks, images are SVG with fixed ratios, so the
  layout does not shift as the page loads.

## Credits

- three.js 0.186.1 (MIT), vendored in `src/engine/three/vendor/three/`.
- 3D simplex noise from webgl-noise by Ashima Arts and Stefan Gustavson (MIT), inside
  `src/engine/three/kit.js` (not used by this template's scene, kept with the shared kit).
- Funnel Display and Funnel Sans by The Funnel Project Authors (SIL OFL 1.1), from Fontsource.
- Next.js, React and Tailwind CSS (MIT), installed from npm.
- Built to the written guidance of Impeccable (Apache-2.0), taste-skill (MIT) and Emil
  Kowalski's design engineering skills (MIT). No code from them is included.

Full list with versions, sources and SHA-256 hashes: `NOTICE.md`. Image slots: `IMAGES.md`.

## Licence

The template is released under the MIT licence in `LICENSE`. Third-party
parts keep their own licences, listed in `NOTICE.md`.
