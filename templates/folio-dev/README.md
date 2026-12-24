# Folio: a developer portfolio

A portfolio for engineers who ship. A 3D dot field in the hero ripples under the pointer and
carries your initials like a buoy in the swell; under it, the numbers that prove your work,
selected projects with real case studies, your stack, experience, writing and a contact
section with copy-email and a CV download. Press Ctrl K (Cmd K on a Mac) anywhere to jump to
any page, project or post.

Plain HTML, CSS and JavaScript. No build step, no framework, one vendored animation library (Motion, MIT, for the scroll layer), no trackers,
nothing loaded from another site. A Cardzo template.

> The person in the demo, Nadia Rahimi, is fictional, and so are her clients, figures and
> quotes. Replace them before you publish.

## What you get

- **Hero with a signature 3D moment**: a three.js dot field on two slow swells that rises
  from flat on arrival, then your initials surface in it. The pointer drops ripples. It loads
  lazily, caps pixel ratio at 2, pauses off screen and in background tabs, holds still with
  reduced motion, and has a matching still image underneath for when WebGL is not available.
- **Proof row**: years, projects shipped and open-source stars, counting up once.
- **Selected work**: one featured project and a staggered pair, each opening a full case study.
- **Case study pages** with the problem, the stack and why, an **architecture diagram drawn in
  SVG from plain data** (boxes, arrows, a legend, and a "read as a list" version for screen
  readers), results and links. The cover grows into the page as you open it.
- **Projects index with tag filters**, a live result count, shareable filter links
  (`#/projects?tag=open-source`) and an empty state.
- **Writing**: an index grouped by year and a post template with headings, lists, pull quotes
  and **code blocks with syntax highlighting** (TypeScript, JavaScript, JSON, CSS, HTML, shell)
  and a copy button. The highlighter is 5 KB and written for this template.
- **Uses page**, an **About and stack** section with a portrait slot, an **experience
  timeline**, testimonials, and a **contact section** with copy-to-clipboard (with a fallback
  where the clipboard is blocked) and a PDF CV download.
- **Command palette** (Ctrl K, Cmd K or `/`): pages, projects, posts, tags and actions (switch
  theme, copy email, download CV). Fully keyboard driven, screen reader labelled, and on
  phones it doubles as the menu.
- **Light and dark** themes that follow the system until the visitor picks one; the switch
  opens as a circle from the button.
- **404** in the app and a standalone `404.html` for your host, which also forwards path-style
  links such as `/projects/tidepool` to the right page.
- Responsive from 320 px to wide screens, visible focus everywhere, skip link, reduced motion
  respected, no layout shift, AA colour contrast (checked by a script), print styles.
- **One file for all your words: `content.js`.**

## Pages

| Address | Page |
| --- | --- |
| `#/` | Home: hero, proof, selected work, about and stack, experience, writing, kind words, contact |
| `#/projects` | Projects index with tag filters |
| `#/projects/<slug>` | One project: problem, stack, architecture, results, links, next project |
| `#/writing` | Writing index, grouped by year |
| `#/writing/<slug>` | One post |
| `#/uses` | Uses |
| `#/contact` | Home, scrolled to the contact section |
| anything else | Not found |

## Quick start

1. **Edit `content.js`.** Name, initials, role, email, socials, proof figures, projects,
   posts, experience, quotes and the uses list are all there, with notes on each field.
2. **Replace the pictures** listed in `IMAGES.md` (covers, portrait, CV), keeping their
   aspect ratios.
3. **Preview.** Double-click `index.html`: every page works from disk, with the still image
   in place of the 3D field (browsers do not run JavaScript modules from `file://`). For the
   full experience, serve the folder:

   ```
   python -m http.server 8000
   ```

   and open http://localhost:8000.

## Deploy

It is a folder of static files, so any static host works and needs no build command.

**GitHub Pages**
1. Push this folder to a repository.
2. On GitHub open **Settings > Pages**, choose **Deploy from a branch**, branch `main`,
   folder `/ (root)`, and save.
3. For a project site (`https://you.github.io/your-repo/`), open `404.html` and set
   `var BASE = "/your-repo/";`. For a user site or a custom domain leave it as `"/"`.

**Netlify**: drag the folder onto https://app.netlify.com/drop. Or connect the repository
with no build command and publish directory `.`.

**Cloudflare Pages**: **Workers & Pages > Create > Pages > Upload assets**, drop the folder,
deploy. Or connect the repository with framework preset **None**, no build command, output
directory `/`.

## Customising

- **Colours.** On `<html>` in `index.html`, `data-palette="harbour"` picks the palette. Any of
  the engine palettes works (`ink`, `terracotta`, `forest`, `cobalt`, `citrus`, `plum`, `sand`,
  `graphite`, `coral`, `mint`, `ember`, `glacier`): change the attribute and the stylesheet
  link `engine/tokens/themes/harbour.css` to the matching file. To make your own, copy
  `harbour.css`, change the values, and run `python engine/tokens/check_contrast.py` (it fails
  on any pair below WCAG AA).
- **Type.** `data-type="precise"` (Funnel Display and Funnel Sans). Other pairings: `editorial`,
  `gazette`, `studio`, `poster`, `warm`; change the attribute and the `engine/tokens/type/` link,
  and the preload line for its display face.
- **The 3D field.** Options are at the top of `js/scene-wave-mark.js` (wave height, speed, dot
  size, where the initials sit). The initials come from `person.initials`. Capture a new still
  image afterwards (see `IMAGES.md`).
- **Sections.** Each section of the home page is one block in `viewHome()` in `js/app.js`;
  delete a block to drop a section. Empty lists (no testimonials, no links) hide themselves.
- **Navigation.** `nav` in `content.js` sets the header, footer and palette entries.
- **Code languages.** Add a rule list in `js/highlight.js` (`LANGS`); unknown languages show as
  plain text.
- **Sample note.** Set `site.sampleNote` to `""` once the content is yours.

## How it is built

| File | What it does |
| --- | --- |
| `content.js` | Every word, number, link and image path |
| `js/app.js` | Renders every page, routes, filters, command palette, theme, copy buttons (classic script, runs from disk) |
| `js/highlight.js` | The code highlighter (classic script) |
| `js/enhance.js` | ES module: 3D hero, headline entrance, section reveals, count-up |
| `js/scene-wave-mark.js` | The hero scene, built on the engine's wave field |
| `css/folio.css` | The template's design layer |
| `engine/` | The Cardzo engine: tokens, palettes, type pairings, fonts, motion helpers, three.js runner and vendored three.js |

Hash routes (`#/projects`) mean every host serves every page with no rewrite rules, and the
site works from disk. The trade-off: search engines index the home page best. If search
matters most, put your strongest copy on the home page.

## Credits and licence

Template and engine by Cardzo, released under the MIT licence in `LICENSE`.
Third-party parts (three.js, MIT; fonts, SIL OFL 1.1) are listed with versions and SHA-256 in
`NOTICE.md`. All images are original drawings made for this template.
