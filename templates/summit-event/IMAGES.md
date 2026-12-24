# Images

Quorum ships with no photographs and no third-party images. Every picture is drawn in code from
the site's own data and theme colours, so it follows light and dark mode and needs no licence
beyond the template's own.

| Picture | Where | How it is made | Replace with |
| --- | --- | --- | --- |
| Hero seat rings (live) | Home hero | three.js scene, `src/scenes/quorum-rings.js`, from the seat plan in `src/scenes/seats.js` | Keep; it is the signature moment. Change `seed` for a different seat order. |
| Hero seat rings (still) | Home hero, under the live scene | SVG drawn at build time, `src/components/RingsFallback.astro`, from the same seat plan | Optional: a captured WebP of the live scene, same 1:1 frame (see below) |
| Speaker portraits | Home, speakers, speaker and talk pages | SVG placeholder, `src/components/Portrait.astro`: initials in the poster face on a flat tone with an arc of seats | Real photos: set `photo: "/speakers/<slug>.jpg"` in `src/data/speakers.ts` and put the file in `public/speakers/` (4:5, at least 800 by 1000, under 200 KB as WebP or JPEG) |
| Sponsor logos | Home, sponsors page | Sample wordmarks, `src/components/SponsorLogo.astro` | Real logos: set `logo: "/sponsors/<name>.svg"` in `src/data/sponsors.ts`; single-colour SVG works best |
| Venue map | Home, venue page | Hand-drawn SVG diagram, `src/components/VenueMap.astro`, labels from `src/data/venue.ts` | Redraw the paths for your venue, or swap in your own SVG map |
| Symbol and favicon | Header, footer, browser tab | SVG, `src/components/Mark.astro` and `public/favicon.svg` | Your own mark |
| 404 seat ring | 404 page | Inline SVG in `src/pages/404.astro` | Keep or remove |

## Capturing a raster fallback for the hero (optional)

The drawn SVG fallback already matches the scene's framing and colours. If you prefer a captured
frame: open the home page with reduced motion turned on (the scene then draws one still frame
with today's seats lit), capture the hero figure at 2x its CSS size as WebP, and replace
`<RingsFallback />` in `src/components/Hero.astro` with
`<img class="scene__fallback" src="/scenes/quorum-rings-dark.webp" alt="" width="1200" height="1200">`.
The hero follows the theme, so capture one image per theme (light and dark) and swap them with a `prefers-color-scheme` `<picture>`.

## Social sharing image

There is no Open Graph image by default (a drawn SVG cannot be used by most social networks).
Add a 1200 by 630 PNG to `public/og.png` and a line to `src/layouts/BaseLayout.astro`:
`<meta property="og:image" content={new URL("/og.png", Astro.site).href} />`.
