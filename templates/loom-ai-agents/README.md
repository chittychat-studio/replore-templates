# Loom: AI agent platform site

A marketing site for an AI agent platform, built in Next.js 16, TypeScript and Tailwind CSS 4,
with one three.js moment: the agent crew sits as matte pucks joined by woven ribbons, and a length
of red thread carries a task from one agent to the next while the name tags and the run caption
follow it. The sample product is Weft, a crew of support, finance and operations agents where a
person signs off on anything that moves money or customer data.

Part of the Cardzo template gallery. Weft, its customers, people, figures and prices are sample
content, marked as such in `src/config/site.ts` and in the site footer.

## What you get

- Six pages: Home, an Agents library, an Agent page for each agent, Pricing, Sign in and a 404,
  plus loading and error states.
- A signature 3D hero: your agents as pucks joined by two-sided ribbons that weave over and
  under each other, with the accent thread playing a real run hand-off by hand-off. Lazy
  loaded, paused off screen, still under reduced motion, with a matching SVG fallback drawn from
  the same layout when WebGL is missing.
- Proof under the buttons: three sample figures in the hero, and a live product strip under the
  scene that follows the run it is playing (current hand-off and status).
- A working run demo on the home page: pick one of three sample tasks and watch it pass from
  agent to agent, with tool calls, timings, a tool timeout that retries, and a sign-off step you
  approve or send back. Idle, running, waiting, approved, sent back and closed states, all in a
  log that never changes height.
- The agent roster as a card-shuffle deck: the agents fan out, close, and the top card tucks
  under, with Previous, Next and Pause; it stops on hover, focus, off screen and under reduced
  motion.
- An agents library with a team filter, search and an empty state, and a detail page per agent
  with its tools and permissions, its limits, a sample run and the agents it hands work to.
- Real product UI built in HTML and CSS (no screenshots, no grey boxes, no icon tiles): agent
  cards, a thread log, a spend meter, a job brief, a permissions table, sign-off rules and an
  audit log. Tools are named in type, with their read, draft and write levels.
- A pinned how-it-works story, a guardrails section on a full colour field, a monthly and
  yearly pricing switch with a full comparison table, and FAQs as native disclosures.
- A sign-in screen with validation, pending and error states (UI only, not connected).
- Light and dark themes (linen by day, the shed after hours) that follow the system, with a
  switch that opens the new theme as a circle from the button. Both pass WCAG AA (checked by script).
- One content file: every word, price, agent and link lives in `src/config/site.ts`.
- Self-hosted fonts (Instrument Serif and Albert Sans, OFL), no trackers, no runtime CDN.
- Motion with one tool per job: Motion (`motion/react`) for the run demo, the hero strip and the
  deck; anime.js for the closing weave, drawn line by line; the engine's native CSS, Web Animations
  and View Transitions helpers for reveals, count-up, the pinned story and the theme switch.
- Phone (390 px), tablet and desktop (1440 px) layouts; keyboard and screen reader friendly;
  visible focus everywhere; reduced motion respected.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero with the crew scene, run strip and figures; customers, run demo, roster deck and thread, pinned how-it-works, guardrails, tools, testimonials, pricing, FAQ, closing call to action with the drawn weave |
| `/agents` | Agent library: team filter, search, count, empty state |
| `/agents/[slug]` | One agent: summary, sign-off rule, tools and permissions, limits, a sample run, related agents (ten sample agents, generated statically) |
| `/pricing` | Three plans with a monthly and yearly switch, comparison table, billing questions |
| `/sign-in` | Sign in, UI only, with what is waiting for approval beside it |
| any unknown path | 404, "This thread goes nowhere" |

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

The site is fully static (every agent page is generated at build time), so it runs anywhere
Next.js runs. Set your real domain in `site.url` in `src/config/site.ts` first, so the sitemap
and social cards point at it.

**Vercel.** Push the project to a Git repository, import it at vercel.com/new, keep the detected
Next.js settings and deploy.

**Netlify.** Import the repository at app.netlify.com. Netlify detects Next.js and uses its
Next.js runtime; the build command is `npm run build`.

**Cloudflare.** Use the OpenNext adapter for Cloudflare Workers:

```bash
npm install --save-dev @opennextjs/cloudflare wrangler
npx opennextjs-cloudflare build
npx opennextjs-cloudflare deploy
```

Follow the adapter's guide for the `wrangler.jsonc` it asks for. Pin the versions you install.

## Customising

**Words, prices, agents and links.** Edit `src/config/site.ts`. Types are in
`src/config/types.ts`, so a missing field fails `npm run typecheck`. Add an agent to `agents`
and it gets a card in the library, a page at `/agents/<slug>` and a sitemap entry.

**Your crew in the hero.** The names are `crew` in `site.ts`; where each agent sits, which
ribbons join them and the order of the run are in `src/lib/weave.ts` (`NODES`, `EDGES`, `RUN`).
The scene, the SVG fallback and the name tags all read from there, so they stay in line. Keep
one line in `hero.steps` per entry in `RUN`. `TRAVEL_MS`, `HOLD_MS` and `REST_MS` set the pace;
`STILL_STEP` is the hand-off shown still (reduced motion and the fallback).

**The scene.** `src/engine/three/scenes/loom-weave.js`. Ribbons are the field colour on one face
and `surface-2` on the other (every third ribbon in the ink), pucks are the ink (the Lead), the
muted tone (agents) and the ground with an ink ring (the person). The travelling thread and the
agent holding the work take the accent. Materials are flat-shaded, so palette colours land as
they are, with no gloss.

**Colours.** The palette is `src/engine/tokens/themes/loom.css`: undyed linen, a madder-red
accent and an indigo field, with a dark mode on warm near-black where the field turns to linen.
Change the hex values in all four blocks (light, dark, OS dark, explicit light), then run
`npm run contrast`. Components only use role names (`bg`, `surface`, `ink`, `muted`, `accent`,
`field` and so on, mapped to Tailwind in `src/app/globals.css`), so nothing else needs to change.

**Type.** Instrument Serif and Albert Sans (the engine's loom pairing) load in `src/app/layout.tsx` with `next/font/local`.
To swap faces, change the two `localFont` calls and the `[data-type="loom"]` block of
`globals.css`. Other OFL faces ship in `src/engine/fonts/`.

**Your mark.** `Mark` in `src/components/ui/logo.tsx` (two warp threads and a weft), the favicon
`src/app/icon.svg` and the Open Graph image `src/app/opengraph-image.tsx` draw the same shapes;
edit all three.

**Light or dark by default.** The site follows the visitor's system setting and remembers the
switch. To force one, add `data-theme="dark"` (or `"light"`) to `<html>` in `src/app/layout.tsx`.

**Sign in.** `src/components/auth/sign-in-form.tsx` validates and shows its states, then stops
with a notice. Replace `submitToProvider` with your auth provider's call.

**Run demo.** `runDemo.tasks` in `site.ts`: each task has its steps (agent, action, optional tool
call and `retry` line), an optional `approval` (leave it out and the run closes on its own) and
the closing lines. Timing on screen is in `src/components/home/run-demo.tsx` (`stepMs`). The
outcome slot under the log has a fixed minimum height (`min-h-[12.5rem]`); raise it if your
approval text is longer.

**Roster deck.** `crewSection.roster` in `site.ts` (3 to 7 agents read best). Timing and the fan
angle are at the top of `src/components/home/agent-deck.tsx` (`FAN_DEG`, `DUR`) and in its loop.

**Closing weave.** `src/components/home/weave-draw.tsx`: `WARPS` (x positions) and `WEFT` (the
path). The finished drawing is in the HTML; anime.js only undraws it and draws it in on arrival.

**Scene fallback.** The still image is an SVG drawn from the palette, so it matches light and
dark with no files. To use a captured frame instead, follow the engine's
`src/engine/three/tools/render-fallback.md` and put an `<img className="scene__fallback">` in
its place, at the figure's 5:4 ratio.

## Project structure

```
src/
  app/                 routes: (site) pages with header and footer, (auth) sign in, 404, icon, OG image
  components/          hero, home sections, agents, pricing, auth, product fragments, ui
  config/site.ts       all content (sample)
  config/types.ts      content types
  engine/              the Cardzo engine (tokens, motion, three.js kit and scenes, fonts)
  lib/                 the hero layout (weave.ts), formatting and a class helper
```

## Accessibility and performance notes

- The scene loads only near the viewport, caps pixel ratio at 2, pauses off screen and in hidden
  tabs, and draws one still frame under reduced motion. The canvas is hidden from screen readers;
  the figure has a text description and the whole run is listed once for screen readers, instead
  of a caption that changes every two seconds.
- Run timing reads the wall clock, so a slow device shows the same run at the same pace.
- Every entrance animates from content already in the HTML; with script off everything shows,
  and the run demo shows the task's steps as a queued plan. The server and the first client render
  are the same, so nothing shifts on hydration. Under reduced motion, travel is removed and short
  fades remain; the deck stops and the weave is shown already drawn.
- Fonts are preloaded with metric-matched fallbacks and every picture has a fixed ratio, so the
  layout does not shift as the page loads.

## Not included

- No back end: sign in, the run demo and the approval buttons are UI with sample data.
- No real customer logos, photographs or brand marks: every slot is drawn (see `IMAGES.md`).
- No blog or changelog pages.

## Credits

- three.js 0.186.1 (MIT), vendored in `src/engine/three/vendor/three/`.
- Instrument Serif and Albert Sans (SIL OFL 1.1), from the Google Fonts repository; the engine's
  other OFL faces are included unchanged.
- Next.js, React and Tailwind CSS (MIT), installed from npm.
- Motion 14.6.0 and anime.js 4.5.0 (MIT), installed from npm.
- Built to the written guidance of Impeccable (Apache-2.0), taste-skill (MIT) and Emil
  Kowalski's design engineering skills (MIT). No code from them is included.

Full list with versions, sources and SHA-256 hashes: `NOTICE.md`. Image slots: `IMAGES.md`.

## Licence

The template is released under the MIT licence in `LICENSE`. Third-party
parts keep their own licences, listed in `NOTICE.md`.
