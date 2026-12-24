# Images: Hollow Moon

Every picture is a **composite**: a Pixabay sky or sea photograph, cropped so its horizon sits on
the middle line and graded toward the palette (a soft slate and bone duotone, with the night
versions darkened), with an impossible object rendered by this template's own three.js scene
(`js/dream-scene.js`) laid over it. No faces, no logos, no real artworks. All photographs are
demo content under the Pixabay Content License; replace them before you publish.

| File | Used for | Object (our render) | Pixabay ID | Page | Author |
| --- | --- | --- | --- | --- | --- |
| `assets/photos/hero-sea-dusk.webp` | Home hero, light theme (behind the live scene) | none | 6553205 | https://pixabay.com/photos/sea-sky-clouds-sunset-ocean-6553205/ | solenedesjardins |
| `assets/photos/hero-sea-night.webp` | Home hero, dark theme | none | 6553205 | same | solenedesjardins |
| `assets/works/hero-door-dusk.webp` | Hero still before the scene starts (light) | door | 6553205 | same | solenedesjardins |
| `assets/works/hero-door-night.webp` | Hero still (dark) | door | 6553205 | same | solenedesjardins |
| `assets/works/door.webp` | Work 01, Door for a Low Tide | door | 6911736 | https://pixabay.com/photos/sunset-sea-horizon-dawn-sky-6911736/ | 11514282 |
| `assets/works/arch.webp` | Work 02, A Gate for the Sun | arch | 7598498 | https://pixabay.com/photos/sea-sky-sunset-seascape-ocean-7598498/ | dimitrisvetsikas1969 |
| `assets/works/stairs.webp` | Work 03, The Patient Staircase | stairs | 4086848 | https://pixabay.com/photos/sunset-sky-clouds-dusk-nature-4086848/ | LevaNevsky |
| `assets/works/stone.webp` | Work 04, Stone That Learned to Float | stone | 1868342 | https://pixabay.com/photos/beach-sea-sunset-dusk-twilight-1868342/ | Pexels |
| `assets/works/chair.webp` | Work 05, Chair, Ceiling, Evening | chair | 9408525 | https://pixabay.com/photos/darling-clouds-sunset-weather-wind-9408525/ | ELG21 |
| `assets/works/chair-wide.webp` | 404 page | chair | 9408525 | same | ELG21 |
| `assets/works/ladder.webp` | Work 06, Ladder to the Second Moon | ladder | 1670219 | https://pixabay.com/photos/sunset-clouds-sky-sun-sunlight-1670219/ | macayran |
| `assets/works/ladder-wide.webp` | Home, full-bleed quote band | ladder | 1670219 | same | macayran |
| `assets/favicon.svg`, logo in `content.js` | Mark | SVG, ours | | | |

## Making your own

1. Pick a calm sky or sea photograph with a level horizon (no people, no logos).
2. Crop it so the horizon is on the middle line, and grade it toward the palette.
3. Serve the template, open `tools/render.html`, run `renderVariant("door", "", 900, 1125)` in the
   console and save the returned WebP (transparent sky); lay it over the photograph.
4. Add the file to `content.js` (works) and record its source here and in NOTICE.md.
