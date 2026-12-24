# Ward: a cybersecurity company site template

A complete website for a managed detection and response company, built with Astro 5, TypeScript
and plain CSS, Motion and anime.js for interface motion, and one three.js moment: the hero shows your network as a field of dots where
probe rings break on the rim of a shield-shaped protected zone, and inside it nothing moves.
Sample content is a fictional company, Ward, so you see every page at real density before you
put your own in.

A Cardzo template. Licence: see `LICENSE` (MIT licence) and `NOTICE.md`.

## What you get

- Seven page types from one content file: home, platform, pricing, advisories, a page per advisory, incident help and contact, plus a designed 404.
- The signature hero scene: a dot field with two slow swells, probe rings that travel in and break on an accent rim, and a calm raised zone of watched endpoints. Lazy loaded, paused off screen and in background tabs, pixel ratio capped at 2, one still frame under reduced motion.
- The product in the hero: a live incident card from the console laid over the scene, its rows ticking in like a feed (Motion).
- A proof band after the hero: the year in figures, the sectors you serve in plain type, and four customer quotes on a card shuffle deck (fans, closes, tucks the top card under, on a calm loop), with Previous, Pause and Next. Pauses off screen, on hover and focus; reduced motion turns the loop off.
- The customer console: the read-only dashboard that pairs with the site (figures, alerts per day against "your normal", what is left for the customer, the actions they agreed). The chart draws itself once with anime.js and has a text table for screen readers.
- A matching still picture of the scene for each theme, drawn at build time from the same geometry, shown before the scene loads, without WebGL and without script.
- "Pick an attack, see our first hour": tabs for three attack scenarios with a minute-by-minute response timeline and the moment of containment marked. Full keyboard support; without script all three show in full.
- A pricing calculator: devices and plan in, monthly and yearly cost out, with minimum and maximum handled. Worked examples replace it without script.
- Advisories with a severity filter that keeps its state in the URL, an empty state, and severity shown as three signal dots plus the word, never colour alone.
- An incident help page built for someone mid-attack: the phone number first and largest, the next ten minutes as a checklist, and a call-back form.
- Two forms with validation, sending, sent and failed states, and a demo mode until you connect them.
- Light and dark themes that look different from the first screen down, follow the system, and remember the visitor's choice. The scene recolours live.
- Accessible and fast: semantic HTML, a skip link, visible focus, AA contrast in both themes (checked by script), 44 px touch targets, two self-hosted variable fonts, no trackers, no runtime CDN, no layout shift.
- Responsive from 320 px to wide desktop, designed at 390, 768 and 1440.

## What is not included

- A blog engine or CMS: advisories live in `src/content.ts`.
- Form handling on a server: point the forms at your own endpoint or a form service.
- Your own photographs: the two demo photos are Pixabay images graded into the site's green (see `IMAGES.md`). Replace them before you publish.

## Pages

| Page | URL | Built from |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro` |
| Platform | `/platform/` | `src/pages/platform.astro` |
| Pricing | `/pricing/` | `src/pages/pricing.astro` |
| Advisories | `/advisories/` | `src/pages/advisories/index.astro` |
| Advisory | `/advisories/<slug>/` | `src/pages/advisories/[slug].astro` |
| Incident help | `/emergency/` | `src/pages/emergency.astro` |
| Contact | `/contact/` | `src/pages/contact.astro` |
| Not found | any unknown URL | `src/pages/404.astro` |
| Scene stills | `/scenes/shield/light.svg`, `/scenes/shield/dark.svg` | `src/pages/scenes/shield/[theme].svg.ts` |

## Quick start

You need Node.js 18.20.8 or later (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ locally to check the build
npm run check      # type-checks content and pages
npm run contrast   # checks every colour pair in both themes (Python 3)
```

Then:

1. Set your domain in `astro.config.mjs` (`site: "https://your-domain"`).
2. Replace the sample content in `src/content.ts`. Set `site.sample` to `false` when no sample content is left; the sample notices disappear.
3. Replace the phone numbers. The sample ones are in a range reserved for drama and do not connect.
4. Connect the forms (below), then deploy the `dist/` folder.

## Deploy

The site is fully static: any static host works. Build command `npm run build`, output folder `dist`.

- Netlify: new site from Git, build command `npm run build`, publish directory `dist`. `404.html` is served for unknown URLs automatically.
- Cloudflare Pages: Workers and Pages, Create, Pages, connect to Git, framework preset "Astro". Set `NODE_VERSION` to `22` if the build image defaults to an older Node.
- Vercel: Add New, Project, import the repository. Vercel detects Astro; no adapter is needed.

## Edit the content

Every word, number and link is in one file: `src/content.ts`. Sections in order: `site` (name,
navigation, incident line, offices), `home`, `playbooks` (the attack scenarios), `platform`,
`pricing`, `advisories`, `emergency`, `contact`, `forms`, `notFound`.

- Add an advisory: copy one object in `advisories`, give it a new `slug`, a `severity` of
  `critical`, `high` or `medium`, and a `date` as `YYYY-MM-DD`. Its page is generated at build time.
- Add a scenario to the playbook: add an object to `playbooks`. Mark the step where the attack
  is stopped with `contained: true`.
- Change prices: `pricing.plans`. The calculator, the plan table and the examples all follow.

### Forms

Set `forms.contactAction` and `forms.callbackAction` in `src/content.ts` to your endpoints (a form
service URL or your own API that accepts a POST with form data). Until then each form runs in demo
mode: it checks entries and shows the sent state, and sends nothing. Add `?form=error` to the page
address to preview the failed state.

## Customise the look

- Colours: `src/engine/tokens/themes/signal.css` (light and dark). Change the hex values, then run `npm run contrast`. The scene stills read the same file, so they follow on the next build.
- Type: `src/engine/tokens/type/signal.css`: Public Sans heavy for headings, Instrument Sans for text.
- Sizes, spacing, motion curves: `src/engine/tokens/base.css`.
- Shared pieces (buttons, the dot list, severity, forms, questions): `src/styles/global.css`.
- Each component's look: the `<style>` block in its file in `src/components/`.
- The hero card, the quote deck and the console: their copy is in `home.heroConsole`, `home.quotes` and `home.console` in `src/content.ts`; the hero card reads its rows from the first playbook.
- The hero scene: `src/scenes/shield-plan.js` holds the geometry (zone shape and size, camera, probe start points, dot size) shared by the live scene and the stills; `src/scenes/shield-grid.js` holds the shader and timing (`interval` between probes, `speed` of the swells).

## How it works

- Astro renders every page to static HTML at build time from `src/content.ts`.
- Small scripts add behaviour on top: `src/scripts/site.ts` (theme switch, phone menu, reveals), `src/scripts/forms.ts` (form states), and scripts inside `Hero.astro`, `HeroConsole.astro`, `Proof.astro`, `Console.astro`, `Playbook.astro`, `pricing.astro` and `advisories/index.astro`.
- Motion, one tool per job: Motion (`animate`, `stagger`, `inView` from `motion`) for interface motion: the hero card, the quote deck and the playbook steps. anime.js v4 (`createTimeline`, `svg.createDrawable`) for the one drawn sequence: the console chart. The engine's CSS reveals and view transitions handle scroll reveals and page changes. Every moving part respects reduced motion.
- `src/engine/` is a copy of the parts of the Cardzo engine this site uses: tokens, the motion helpers it calls, and the three.js runner, kit and vendored three.js 0.186.1. The runner's scene list is trimmed to what this template ships.

## Browser support

Current Chrome, Edge, Firefox and Safari, and their mobile versions. The hero scene needs WebGL;
without it the still picture shows. View transitions are progressive: browsers without them load
pages normally.

## Credits

- Design and code: Cardzo.
- three.js 0.186.1, MIT, three.js authors.
- Motion 14.6.0 (motion.dev), MIT. anime.js 4.5.0, MIT, Julian Garnier.
- Demo photos from Pixabay (Pixabay Content License): IDs 6521720 and 4991094, see `IMAGES.md`.
- Public Sans and Instrument Sans, SIL Open Font License 1.1, their project authors.
- Full list with versions, sources and checksums: `NOTICE.md`.
- Ward, its people, figures, prices, advisories, phone numbers and addresses are fictional.
