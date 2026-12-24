# Images

Nimbus ships with no photographs and no third-party images. Every picture is drawn in code from
one set of shapes (`src/lib/mark.ts`) and the theme colours, so it follows light and dark mode
and needs no licence beyond the template's own. There are no photo slots, so there is nothing to
source from Pixabay or anywhere else. (Checked again in the 2026-10-24 polish: a photo or stock
video would not beat the product itself here, so the template shows its own docs page instead.)

| Picture | Where | How it is made | Replace with |
| --- | --- | --- | --- |
| Hero mark (live) | Home hero | three.js scene `src/engine/three/scenes/particle-field-morph.js`: about 9,000 flat points gather into the mark from `src/lib/mark.ts` | Keep; it is the signature moment. Change the shapes in `mark.ts` and the scene follows. |
| Hero mark (still) | Home hero, under the live scene | SVG drawn at build time by `src/components/MarkFallback.astro`: 1,100 dots inside the same shapes, fixed seed, same framing (the mark fills 60% of the figure height) | Optional: a captured WebP of the live scene (see below) |
| Docs-shell preview | Home, under the hero | Live HTML in `src/components/DocsPreview.astro`, built from `src/content.ts` (sidebar, the quick start page, real search results) in the theme colours | Keep; it follows your content. Pick its page and query in `home.preview`. |
| Logo mark | Header, footer | SVG, `src/components/Mark.astro`, from `mark.ts` | Your own mark: edit `mark.ts` (circles and rounded bars) or swap the component for your SVG |
| Favicon | Browser tab | `public/favicon.svg`, the same path, accent colour, with a dark-scheme colour | Your own SVG |
| 404 art | 404 page | Inline SVG in `src/pages/404.astro`: the mark's dots pushed outward | Keep or remove |
| Framework tiles | Home, "Pick your stack" | Two-letter monograms in the display face, no logos | Keep. Do not swap in other projects' logos unless their trademark rules allow it. |

## Capturing a raster fallback for the hero (optional)

The drawn fallback already matches the scene. If you prefer a captured frame: open the home page
with reduced motion turned on (the scene then draws one still, fully formed frame), capture the
hero figure at 2x its CSS size as WebP, once in light and once in dark, and replace
`<MarkFallback />` in `src/pages/index.astro` with a `<picture>` that switches on
`prefers-color-scheme`, keeping `class="scene__fallback"` on the `<img>` and the 5:4 frame.

## Social sharing image

There is no Open Graph image by default (most networks do not accept SVG). Add a 1200 by 630 PNG
as `public/og.png` and one line to `src/layouts/Base.astro`:
`<meta property="og:image" content={new URL("/og.png", Astro.site).href} />`.
A good one: the mark in the accent on the page ground, with the product name beside it.
