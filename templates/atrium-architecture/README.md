# Atrium: a website template for architecture studios and property developers

Atrium is a seven-page site for an architecture practice that also sells homes. Its pictures are
drawn, not stocked: a live three.js massing model where the project's building rises out of
its city block, and plans, sections, facades and maps drawn in SVG from each project's own data.
Add your photographs when you have them; until then every slot shows a finished drawing.

The sample practice, Corbel Architects in Rotterdam, is fictional. So are its people, projects,
awards and prices. Replace them in one file, `content.js`.

## What you get

- **Seven pages:** Home, Projects (index), Project (one template for every project),
  Residences (homes for sale), Studio, Contact and 404.
- **The massing model:** on the home page the city rises, then the project's building rises from
  its plot in the accent colour. Three buttons put three different projects on the same plot.
  Each project page shows a smaller model of that project in its block.
- **Drawings from data:** for every project, a floor plan (walls, doors, windows, room areas,
  scale bar, north point), a section with levels, and a facade. Five home plans for the
  residences. A site plan, a wall detail at 1:5 and a drawn map for the contact page.
- **Projects index:** filter by sector and status, switch between grid and list, share the
  filtered view as a link, with an empty state.
- **Residences:** 35 homes in a table and on a drawing of the tower. Filter by bedrooms, price
  and availability, sort, then open any home in a drawer with its floor plan, specification and
  an enquiry form. A home can be linked directly (`residences.html?home=7.03`).
- **Forms that behave:** contact and enquiry forms with inline validation, an error summary,
  a sending state, a success state and a network error state. They post JSON to any endpoint
  you set, or run in demo mode.
- **Light and dark** following the visitor's system, with a toggle. Every drawing and the 3D
  model redraw in the current theme.
- **Phone, tablet and desktop** layouts, keyboard and screen reader support, visible focus,
  reduced motion respected, no layout shift, no trackers, no external requests.
- **Works from disk:** open `index.html` straight from your file browser and every page reads
  in full, with the drawn still in place of the live model.

## Quick start

1. **Edit** `content.js`: names, projects, homes, prices, team, contact details.
2. **Preview** with any static server from this folder, for example
   `python -m http.server 8000`, then open http://localhost:8000. (Opening `index.html`
   directly also works; the 3D model and motion need a server, because browsers do not run
   ES modules from `file://`.)
3. **Deploy** the folder as it is. There is no build step.

### Deploy to GitHub Pages

1. Push this folder to a GitHub repository (the files at the repository root).
2. In the repository, open **Settings, Pages**. Under **Build and deployment** choose
   **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. Your site appears at `https://<user>.github.io/<repository>/` within a minute or two.
4. For the 404 page to style itself on deep links, add
   `<base href="/<repository>/">` as the first line inside `<head>` in `404.html`.

### Deploy to Netlify

1. Sign in at https://app.netlify.com and choose **Add new site, Deploy manually**.
2. Drag this folder onto the page. Netlify serves `404.html` for missing pages automatically.
3. Or connect the Git repository with build command empty and publish directory `.`.

### Deploy to Cloudflare Pages

1. In the Cloudflare dashboard open **Workers and Pages, Create, Pages**.
2. Choose **Upload assets** and upload this folder, or connect the Git repository with
   framework preset **None**, build command empty and output directory `/`.
3. Cloudflare Pages uses `404.html` for missing pages.

## Customising

### Content

Everything a visitor reads is in `content.js`, a plain JavaScript object with comments.

- `site`: practice name, contact details, address, social links, sample notice.
- `home`: hero line, the three projects on the hero model, numbers, approach, studio teaser.
- `projects`: one entry per project. `massing.form` chooses the building on the model
  (`tower`, `courtyard`, `slab`, `terrace`, `pavilion`, `cluster`); `plan`, `section` and
  `elevation` drive the drawings; `gallery` holds the photograph slots.
- `residences`: the building for sale, its homes (`units`) and a plan for each home type.
- `studio`, `contactPage`, `notFound`: those pages' copy.
- `forms.endpoint`: where forms send their JSON. Leave empty for demo mode. Formspree,
  Basin, a Cloudflare Worker or your own server all work; they must accept a JSON POST.

### Photographs

See `IMAGES.md` for every slot, its ratio and recommended size. Set `src` on a slot to use a
photograph; leave it empty to keep the drawing.

### Colours and type

On every page's `<html>` element:

- `data-palette="sand"` chooses the palette. The engine has twelve (`engine/tokens/themes/`);
  `ink` and `graphite` also suit architecture. Change the `<link>` to the matching theme file.
- `data-type="gazette"` chooses the type pairing (Newsreader and Schibsted Grotesk). Try
  `editorial` or `precise`, and change the matching `<link>`.

After changing a palette, run `python engine/tokens/check_contrast.py` to confirm every colour
pair still passes WCAG AA.

### Layout and components

`css/site.css` holds the layout, in numbered sections per page. `css/drawings.css` styles the
SVG drawings. All colours are theme roles (`--bg`, `--surface`, `--ink`, `--accent` and so on),
so a change there reaches every page and both themes.

### The 3D model

`js/scenes/atrium-massing.js` builds the model on the engine's scene base. The city layout comes
from `layoutCity()` in `js/drawings.js`, the same function that draws its SVG still, so both
always match. Add a building form by adding a case to `siteForm()` in `js/drawings.js`.

## Files

```
index.html, projects.html, project.html, residences.html, studio.html, contact.html, 404.html
content.js            all copy, data and image slots
css/site.css          layout and components
css/drawings.css      how the SVG drawings look
js/drawings.js        the drawing office: massing still, plans, sections, facades, maps
js/site.js            header, footer, theme, menu, cards, photo slots, forms
js/<page>.js          one renderer per page
js/enhance.js         motion and the 3D model (ES module, progressive enhancement)
js/scenes/            the massing model scene
engine/               the Cardzo engine: tokens, fonts, motion helpers, three.js
assets/               favicon; put photographs in assets/photos/
```

## Browser support

Current Chrome, Edge, Safari and Firefox. View transitions, the circular theme switch and
scroll-linked effects are enhancements: older browsers simply change state without them.

## Credits and licence

- Template code, design and drawings: Cardzo, under the MIT licence (`LICENSE`).
- three.js 0.186.1 (MIT). Fonts: Newsreader and Schibsted Grotesk (SIL Open Font License 1.1).
  Every third-party file, its source, licence and SHA-256 is listed in `NOTICE.md`.
- One vendored animation library (Motion, MIT, for the scroll layer), no stock imagery, no tracking.
