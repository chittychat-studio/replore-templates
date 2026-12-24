# Image slots

Every picture on the site, where it appears, what it should show and its shape. All current
files are original placeholder artwork drawn in SVG for this template: flat compositions in each
fictional client's own colours (packaging, signs, screens, posters), not grey boxes. Replace them
with your own photographs or renders.

How to replace one: put your file in `public/images/...` (WebP or JPG, at least the size listed),
then in `src/data/content.ts` change that slot's `src`, `width` and `height` to the new file and
its real pixel size, and rewrite the `alt` text to describe your picture. Keep the aspect ratio
and nothing on the page will move.

SVG placeholders draw their small captions with system fonts (Archivo if installed, otherwise a
condensed system sans), so letters inside the artwork can look slightly different per computer.

## Hero (home page)

| Slot | File | Size, ratio | Subject | Notes |
| --- | --- | --- | --- | --- |
| `hero.fallbackLight` | `images/scene/obra-light.svg` | 1800 x 1100, about 16:10 | The studio name as a solid green block standing directly on the page ground (no panel) | Shows before the 3D loads, without WebGL, from disk. Its ground must equal the page `--bg` exactly. Replace with a 2x WebP capture of the live scene on desktop (the stage is the area right of the intro, about 16:10) after you change the name or palette. Keep the word inside the centre 4:3 so phones (5:4 and 16:9 crops) still show all of it. |
| `hero.fallbackDark` | `images/scene/obra-dark.svg` | 1800 x 1100, about 16:10 | The same, dark theme | As above. |

## Projects (one set per project)

Each project has six slots. Paths follow `images/<slug>/...`.

| Slot | File | Size, ratio | Used in |
| --- | --- | --- | --- |
| `cover` | `cover.svg` | 1600 x 1200, 4:3 | Home work strip, work index, "Next project" |
| `hero` | `hero.svg` | 1920 x 1080, 16:9 | Top of the case study (the card picture grows into it) |
| `gallery[0]` wide | `g1.svg` | 1920 x 1080, 16:9 | Case study picture grid, full row |
| `gallery[1]` tall | `g2.svg` | 1200 x 1500, 4:5 | Picture grid, left |
| `gallery[2]` half | `g3.svg` | 1600 x 1200, 4:3 | Picture grid, right, set lower |
| `gallery[3]` wide | `g4.svg` | 1920 x 1080, 16:9 | Picture grid, full row |

| Project | cover | hero | g1 | g2 | g3 | g4 |
| --- | --- | --- | --- | --- | --- | --- |
| Tilde Ceramics | Cups, jug and box on a shelf | Stacked boxes in glaze colours | Wave mark stamped in clay | Box end glaze label | Die-cut insert, flat and folded | Market stall |
| Nordhavn Ferries | Pier C sign by the harbour | Ferry beside the departures board | Pier totems A to F | Departures app on a phone | Ticket with pier letter | Board at night |
| Marisco Conservas | Stack of tins | Tins in a grid by flavour | Fish drawings | Single sardine tin | Four ink swatches | Tins on a shop shelf |
| Field Library | Site on a laptop beside books | Home page in a browser | Search results page | Branch hours on a phone | Nine member cards | Autumn posters |
| Halvard Bikes | Orange bike in profile | Bike builder page | Size step | Poster at a bike park | Eleven colour swatches | Order confirmation page |
| Sora Type Festival | Three posters | Wall of posters | Four shapes and the grid | Opening night poster | Badges on lanyards | Tote and programme |

## Process (home page, held stage)

| Slot | File | Size, ratio | Subject |
| --- | --- | --- | --- |
| `process.steps[0].image` | `images/process/listen.svg` | 1600 x 1200, 4:3 | Notes and a floor plan on a wall |
| `process.steps[1].image` | `images/process/prototype.svg` | 1600 x 1200, 4:3 | Box prototypes on a cutting mat |
| `process.steps[2].image` | `images/process/system.svg` | 1600 x 1200, 4:3 | A guidelines spread |
| `process.steps[3].image` | `images/process/handover.svg` | 1600 x 1200, 4:3 | A finished shop window |

## Studio (about page)

| Slot | File | Size, ratio | Subject |
| --- | --- | --- | --- |
| `about.photos.lisbon` | `images/studio/lisbon.svg` | 1800 x 1200, 3:2 | Studio interior: long table, tall windows |
| `about.photos.rotterdam` | `images/studio/rotterdam.svg` | 1200 x 1500, 4:5 | Workshop: plotter and paper samples |
| `about.photos.table` | `images/studio/table.svg` | 1920 x 1080, 16:9 | Top-down: prototypes, proofs, laptops |

## Team portraits (about page)

Seven slots, `images/team/<name>.svg`, 1200 x 1500, 4:5, head and shoulders, plain coloured
ground. Placeholders are flat faceless busts: rita, daan, aiko, tomas, noor, wiktoria, jo.
Use photographs shot the same way (same distance, same ground colour family) so the grid reads
as a set.

## Site files

| File | Size | Subject |
| --- | --- | --- |
| `public/favicon.svg` | 64 x 64 | The O on the green field |
| Social preview (`site.ogImage`) | 1200 x 630 PNG or JPG | Not included; add one and set its absolute URL in `content.ts` |
