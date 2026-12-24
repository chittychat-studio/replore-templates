# Studio: a creative agency website template

A complete website for a design studio or creative agency: a 3D hero where your studio's name
is a solid object, selected work in a sideways strip, a page for every project, a team page and
a project enquiry form. Built with Astro 5, TypeScript and plain CSS. Static output, no trackers,
no runtime CDN, self-hosted fonts. Part of the Cardzo template gallery.

The sample studio is **Obra**, a fictional studio in Lisbon and Rotterdam. Every client, person,
quote, award and figure is sample content, marked as such in the footer.

## What you get

- **Signature 3D hero.** Your studio's name cut from a solid block in the site's own display
  face (three.js), standing directly on the page beside the headline. It rises into place, drifts slowly and turns a few degrees
  toward the mouse. Lazy loaded, pixel ratio capped at 2, paused off screen and in hidden tabs,
  one still frame under reduced motion, and a same-size still image if WebGL is missing.
- **Selected work, pinned and sideways.** On wide screens the section holds while your normal
  scroll moves the strip sideways (CSS scroll-driven animation, with a light fallback). Never
  hijacks scrolling. On phones, tablets and with reduced motion it is a swipeable row.
- **Case study template**: facts, hero picture, challenge, approach, outcomes with figures that
  count up once, a picture grid that opens as you scroll, a client quote, credits and the next
  project. The card picture you click grows into the case study hero (View Transitions, where
  the browser supports them).
- **Work index** with discipline filters (shareable as `?discipline=packaging`), live result
  count for screen readers, a designed empty state, and cards that glide to their new places.
- **Services** on a full colour field, a **process** story with a held picture that changes per
  stage, a typographic **client list** that links to case studies, **testimonials**, an
  **awards and press** table and a closing call to action.
- **About**: statement, studio photographs, values, team grid and a hiring note.
- **Contact form** with validation, an error summary, sending, sent and network-error states.
  Posts JSON to any form service you choose, or opens the visitor's email app if you set none.
- **404 page.**
- **Light and dark** themes that follow the system until the visitor picks one; the switch
  opens the new theme as a circle from the button.
- **Accessible**: semantic HTML, skip link, visible focus everywhere, keyboard-friendly menu and
  strip, AA contrast checked by script, reduced motion respected throughout.
- **Phone (390 px), tablet and desktop (1440 px)** layouts for every page.
- **All words, links, projects and images in one file: `src/data/content.ts`.**
- 53 original placeholder artworks (SVG) in each fictional client's colours, listed in `IMAGES.md`.

## Pages

| Page | Address | File |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro` |
| Work index | `/work` | `src/pages/work/index.astro` |
| Case study (one per project) | `/work/<slug>` | `src/pages/work/[slug].astro` |
| About | `/about` | `src/pages/about.astro` |
| Contact | `/contact` | `src/pages/contact.astro` |
| Not found | any unknown address | `src/pages/404.astro` |

## Quick start

You need Node.js 18.20.8 or newer (20 or 22 recommended).

```
npm install
npm run dev
```

Open http://localhost:4321. Edit `src/data/content.ts` and the page reloads.

```
npm run build      # writes the finished site to dist/
npm run preview    # serves dist/ locally to check the build
npm run check      # type-checks the project
npm run contrast   # checks every palette against WCAG AA (needs Python 3)
```

## Deploy

The build is plain static files in `dist/`. First set `site` in `astro.config.mjs` to your real
address (it is used for canonical links).

**Netlify**: New site from Git, pick the repository. Build command `npm run build`, publish
directory `dist`. Netlify serves `404.html` automatically.

**Cloudflare Pages**: Workers and Pages, Create, Pages, connect the repository. Framework preset
Astro (or build command `npm run build`, output directory `dist`). Set the environment variable
`NODE_VERSION` to `22` if the build image is older.

**Vercel**: Add New Project, import the repository. Vercel detects Astro; build command
`npm run build`, output directory `dist`. No adapter is needed for a static site.

**A sub-folder** (for example GitHub Pages project sites): also set `base: "/folder-name"` in
`astro.config.mjs`. Every link and image goes through `url()` in `src/data/paths.ts`, so they
follow it.

## Customising

**Words, projects, people, images.** All in `src/data/content.ts`. Each project is one object in
`projects`; add one and its case study page appears at `/work/<slug>`. Set `featured: true` to put
it in the home page strip. Remove `site.sampleNotice` once the content is yours.

**Studio name and the 3D word.** `site.name` sets the header, footer and page titles;
`hero.sceneWord` sets the 3D word (short words of 3 to 7 letters look best). After changing it,
replace the two hero still images (see `IMAGES.md`).

**Contact form.** In `content.ts`, set `contact.form.endpoint` to a form service URL that accepts
JSON POSTs (Formspree, Basin, Getform or your own function). Leave it `""` to open the visitor's
email app addressed to `site.email` instead. A hidden spam trap field (`website`) is included.

**Colours.** The `obra` palette lives in `src/engine/tokens/themes/obra.css` (light and dark).
To use another engine palette, change the second import in `src/styles/theme.css` and set the
same name as `site.palette` in `content.ts`. Run `npm run contrast` after editing any colour.

**Type.** The poster pairing (Archivo: condensed heavy capitals for display, normal width for
text) is in `src/engine/tokens/type/poster.css`. Sizes, spacing and motion timings are tokens in
`src/engine/tokens/base.css`; site layout is in `src/styles/global.css` and each component's
`<style>` block.

**Images.** See `IMAGES.md` for every slot, its ratio and how to swap it.

**Testing long content.** `PUBLIC_WORST_CASE=1 npm run dev` adds two test projects (a very long
title, a two-letter one) and a very long client name, so you can see that nothing breaks.
Never set it for a real build.

## How it is built

- Astro 5, static output, TypeScript strict, no UI framework, no CSS framework.
- `src/engine/` is a copy of the Cardzo template engine: colour and type tokens, native motion
  helpers (reveal, split headings, count-up, pinned story, magnetic button, view transitions)
  and the three.js scene runner with the vendored three.js 0.186.1. No animation library.
- Motion uses transform, opacity and clip-path only, strong ease-out curves, and drops all
  travel under reduced motion. Content stays visible if scripts never run.

## Credits

- Design and code: Cardzo. Placeholder artwork: original SVG drawn for this template.
- three.js (MIT), Archivo by the Archivo Project Authors (SIL Open Font License 1.1).
  Full details, versions and checksums in `NOTICE.md`.

## Licence

the MIT licence, see `LICENSE`. Third-party files keep their own licences (`NOTICE.md`).
