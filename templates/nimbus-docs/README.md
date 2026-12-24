# Nimbus: a documentation site template

A complete documentation site for a developer product, built with Astro 5, TypeScript and plain
CSS, Motion and anime.js for the motion, and one three.js moment: on the home page, scattered points gather into your product's
mark. Sample content is the docs for a fictional sync engine, Nimbus, so you see every page at
real density before you put your own in.

A Cardzo template. Licence: see `LICENSE` (MIT licence) and `NOTICE.md`.

## What you get

- **A docs front door:** a hero that leads with search and the quick start, with the version, page count and method count right under it; then a working replica of a docs page that searches and reads itself on a loop; the quick start leading three other routes in; a stack picker, a real code sample in tabs, the most-read pages and the latest releases.
- **A three-column docs layout:** sticky sidebar by section, the article, and "On this page" that marks the heading you are reading. It folds to two columns on tablets and to a menu panel on phones.
- **Twelve sample docs pages generated from one typed file:** introduction, quick start, installation, three concept pages, three guides and three reference pages.
- **Every docs building block:** highlighted code with copy, code tabs that switch together and remember your choice (npm, pnpm, yarn), four callout tones, numbered steps, tables, parameter lists, link cards and heading anchors.
- **Instant search with no service to pay for:** an index built at deploy time, a Ctrl K or Cmd K palette with full keyboard control, highlighted matches, results that jump to the right heading, and a full results page that also works with script off.
- **A changelog** with anchors per release and filters for added, changed, fixed and deprecated.
- **Page feedback:** "Was this page helpful?" with an optional note, posting JSON to your endpoint, with a demo mode until you connect one.
- **Every state designed:** search loading, no results and error with retry; feedback sending, sent and failed; an empty changelog filter; a 404 with search; visible focus everywhere.
- **The signature scene:** about 9,000 flat points gather into the mark and part gently around the pointer. Lazy loaded, paused off screen, pixel ratio capped at 2, still under reduced motion, recoloured live with the theme, over a matching dotted drawing for when WebGL or script is missing.
- **The docs-shell preview:** built from your own content (sidebar, the first page's opening, its "On this page" list and real search results), so it changes when your docs do. It tilts flat as you scroll to it and pauses off screen, in a hidden tab, on hover and with its Pause button; reduced motion shows one still frame.
- **Light and dark themes** that follow the system, with a switch that remembers the choice; code colours follow too.
- **Accessible and fast:** semantic HTML, a skip link, AA contrast in both themes, 44 px touch targets, two self-hosted variable fonts, highlighting done at build time, no trackers, no runtime CDN.
- **Responsive from 320 px to wide desktop**, designed at 390, 768 and 1440.

## Pages

| Page | URL | Built from |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro` |
| Docs article (one per entry) | `/docs/`, `/docs/<slug>/` | `src/pages/docs/[...slug].astro` |
| Changelog | `/changelog/` | `src/pages/changelog.astro` |
| Search results | `/search/?q=...` | `src/pages/search.astro` |
| Search index | `/search-index.json` | `src/pages/search-index.json.ts` |
| Not found | any unknown URL | `src/pages/404.astro` |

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

1. Set your domain in `astro.config.mjs` (`site: "https://your-domain"`).
2. Replace the sample content in `src/content.ts`, then set `site.sample` to `false`; the footer
   notice disappears.
3. Deploy the `dist/` folder.

### Serve from a sub-path

Every internal link goes through `withBase()` in `src/lib/docs.ts`, so the site works under a
sub-path such as `https://example.com/docs/`. Set `base` in `astro.config.mjs`, or build with
`BASE_PATH=/docs npm run build`. Keep plain site paths (`/docs/quick-start/`) in `content.ts`;
the base is added when the page is written.

### Preview the states

- Search loading and error: add `?simulate=loading` or `?simulate=error` to any URL, then open
  search (or `/search/?q=sync&simulate=error`).
- Feedback failure: open any docs page with `?simulate=feedback-error`, answer, and send.
- Empty changelog filter: remove every change of one kind from `releases`, then pick that chip.

## Deploy

The site is fully static: any static host works. Build command `npm run build`, output folder
`dist`.

**Netlify.** New site from Git, pick the repository. Build command `npm run build`, publish
directory `dist`. `404.html` is served for unknown URLs automatically.

**Cloudflare Pages.** Workers and Pages, Create, Pages, connect to Git. Framework preset "Astro"
(build command `npm run build`, output directory `dist`). Set `NODE_VERSION` to `22` if the build
image defaults to an older Node.

**Vercel.** Add New, Project, import the repository. Vercel detects Astro; keep the defaults. No
adapter is needed for a static site.

## Edit the content

Everything a reader sees is in **`src/content.ts`**: the site name, navigation, version menu,
home page copy, every docs page, the changelog, search wording, feedback wording and the 404.
The shapes of all of it are in `src/types.ts`, and `npm run check` tells you when a field is
missing or misspelled.

### Writing a docs page

Each page is an entry in `docs`. Its order in the list is its order in the sidebar; `section`
picks the sidebar group.

```ts
{
  slug: "webhooks",                     // becomes /docs/webhooks/
  section: "guides",
  title: "Webhooks",
  description: "Get a request when a document changes.",
  updated: "2026-11-02",
  badge: "New",                         // optional
  blocks: [
    { type: "p", text: "Text with `code`, **strong** and [links](/docs/)." },
    { type: "h2", text: "Set it up" },
    { type: "code", lang: "ts", title: "server.ts", code: "..." },
    { type: "tabs", group: "pm", items: [{ label: "npm", lang: "bash", code: "npm i x" }] },
    { type: "callout", tone: "warning", title: "Careful", text: "..." },
    { type: "steps", items: [{ title: "Install", text: "...", code: { lang: "bash", code: "..." } }] },
    { type: "table", head: ["Name", "Value"], rows: [["`a`", "1"]] },
    { type: "params", title: "Options", items: [{ name: "url", type: "string", required: true, text: "..." }] },
    { type: "cards", items: [{ title: "Next", text: "...", href: "/docs/" }] },
  ],
}
```

Headings become anchors and fill "On this page" by themselves. Search picks up new pages at the
next build.

### Prefer Markdown files?

The typed blocks keep every component consistent without extra packages. If your team writes in
Markdown, add `@astrojs/mdx`, create a content collection, and render it inside the same
`[...slug].astro` layout; the sidebar, rail and search helpers in `src/lib/docs.ts` only need a
title, slug, section and headings per page.

## Customising

- **Colours:** the page uses the engine's `glacier` palette (`data-palette` on `<html>` in
  `src/layouts/Base.astro`). Swap in another file from the Cardzo engine, or edit the roles in
  `src/engine/tokens/themes/glacier.css`. Check contrast with `npm run contrast` (needs Python).
- **Code colours:** `src/styles/code.css`, one set for light and one for dark.
- **Callout and changelog tones:** `--tone-*` at the top of `src/styles/global.css`.
- **Type:** the `nimbus` pairing in `src/engine/tokens/type/nimbus.css`: Atkinson Hyperlegible
  Next for headings and text, Atkinson Hyperlegible Mono for code (it sets `--font-mono`).
- **The docs-shell preview:** `home.preview` in `src/content.ts` picks the page it shows and the
  query it types. Markup in `src/components/DocsPreview.astro`, motion in `src/scripts/preview.ts`
  (timings are in milliseconds at the top of the timeline).
- **The mark and the scene:** `src/lib/mark.ts`. The header logo, favicon path, fallback drawing,
  404 art and the particle target all come from it. Scene options (point count, size, assembly
  time, accent share) are in the script at the bottom of `src/pages/index.astro`.
- **Feedback endpoint:** `feedback.endpoint` in `src/content.ts` receives
  `{ page, helpful, comment }` as JSON.

## Not included

- A hosted search service. The built-in index suits docs up to a few hundred pages; beyond that,
  connect a search provider of your choice.
- Versioned copies of the docs. The version menu links wherever you point it (for example an
  older deployment).
- Internationalisation, and right-to-left layouts.
- A backend for feedback: bring an endpoint (a form service or a serverless function).

## Credits

Design and code: Cardzo. Fonts: Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono (SIL Open Font License 1.1).
3D: three.js (MIT). Motion: Motion (MIT) and anime.js (MIT). Code highlighting at build time:
Shiki through Astro (MIT). Full list with
file hashes in `NOTICE.md`; images in `IMAGES.md`.
