# Images

Ward ships with two demo photographs from Pixabay (graded into the site's green, see below and
`NOTICE.md`). Every other picture is drawn in code from the site's own geometry and theme colours,
so it follows light and dark mode. There are no grey placeholder boxes. The photos are demo
content: replace them with your own before you publish.

| Picture | Where | How it is made | Replace with |
| --- | --- | --- | --- |
| Hero shield field (live) | Home hero | three.js scene, `src/scenes/shield-grid.js`, geometry in `src/scenes/shield-plan.js` | Keep; it is the signature moment. Change the zone shape, camera or probe start points in `shield-plan.js`. |
| Hero shield field (still) | Home hero, under the live scene | SVG drawn at build time per theme, `src/pages/scenes/shield/[theme].svg.ts`, same geometry and the palette's own colours | Optional: a captured WebP of the live scene, same 1:1 frame, one per theme (see below) |
| Hero incident card | Home hero, over the scene | HTML (`HeroConsole.astro`), rows from the first playbook | Keep; edit `home.heroConsole` |
| Customer console | Home, night band | HTML and SVG (`Console.astro`), data in `home.console` | Keep; or a screenshot of your real console at 16:9 |
| Analyst at night (photo) | Platform, "Who is on the other end" | Pixabay 6521720 (https://pixabay.com/photos/software-developer-web-developer-6521720/), back view, no face; cropped 4:3, green duotone, WebP 640 and 1120 | Your own operations room, 4:3, same grade |
| Office at night (photo) | Contact, beside the form | Pixabay 4991094 (https://pixabay.com/photos/city-window-architecture-urban-4991094/); cropped 4:3, green duotone, WebP 640 and 1120 | Your own office or city at night, 4:3, same grade |
| Symbol and favicon | Header, footer, browser tab | SVG, `src/components/Mark.astro` and `public/favicon.svg`: a shield holding six dots | Your own mark |
| Sample report | Platform page | HTML, styled as a real interface fragment (`data-ui`) | Your own report summary, as HTML or a screenshot |
| 404 dot field | 404 page | Inline SVG in `src/pages/404.astro` | Keep or remove |
| Severity dots, week dots, list dots | Advisories, home, platform | CSS | Keep: the dot is the site's one motif |

## Adding or replacing photographs

To replace the demo photos, or add more (for example your own operations room or your team),
keep one treatment: square corners, the same crop ratio (4:3), and a green duotone (dark
#07100D, mid #2F5F52, light #D7EDE3) so the guard green stays the only colour. No recognisable
faces of people who have not agreed, and no logos. Good free sources and searches on Pixabay:

- "server room", "control room", "network cables", "data center aisle"
- "office night window", "laptop dark desk", "people working night office"
- "fiber optic", "circuit board macro"

Download each image into `public/images/`, record its source page and licence in `NOTICE.md`, and
compress to WebP under 200 KB.

## Capturing a raster still for the hero (optional)

The drawn SVG stills already match the scene. If you prefer a captured frame: open the home page
with reduced motion turned on (the scene then draws its still frame, the same moment the SVG
shows), capture the hero figure at 2x its CSS size as WebP, once per theme, and point the two
`<img class="scene__fallback">` elements in `src/components/Hero.astro` at the new files.

## Social sharing image

There is no Open Graph image by default. Add a 1200 by 630 PNG to `public/og.png` and a line to
`src/layouts/BaseLayout.astro`: `<meta property="og:image" content={new URL("/og.png", Astro.site).href} />`.
