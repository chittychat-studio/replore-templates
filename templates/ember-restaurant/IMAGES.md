# Photographs to shoot or generate

Every picture slot in the template shows a drawn placeholder until a photograph exists. This is
the shot list: one row per slot, with the photograph each placeholder was designed for.

## One look for the whole set

- **Low key and warm.** Dark stoneware, dark wood and slate; the food is the brightest thing in
  the frame. One light source: a window or a softbox from the left, falling off to near black on
  the right. No fill flash, no white backgrounds.
- **Colour.** Let the fire's own oranges and the food carry the colour. No colour washes, no
  duotone filters, no added grain or vignettes in post.
- **Square corners, no frames.** The site crops with `object-fit: cover`, so leave a little air
  around the subject on every side (about 8% of the frame).
- **Size.** Export at twice the largest size shown: 2400 px on the long edge for full-width
  slots, 1600 px for the rest. WebP at quality 80 to 85. Keep each file under 400 KB.
- **Stock photos** (Pixabay and similar): check each image's licence allows commercial use
  without attribution, keep the source URL and licence in NOTICE.md, and never present a stock
  dish or room as the restaurant's own unless it is.
- **Generated images** are fine if your tool's licence allows commercial use. Keep them
  believable: real plates, real crumbs, no impossible steam.

## Adding a photo

1. Put the file in `public/images/`, for example `public/images/trout.webp`.
2. In `src/content/site.ts`, on that slot's `shot`, set `src: "/images/trout.webp"`, its
   `width` and `height` in pixels, and rewrite `alt` to describe the actual photo.
3. The caption "Photo to come" disappears and the photo takes the placeholder's exact place.

## The slots

| Slot (in `site.ts`) | Where it shows | Subject | Lighting | Crop and angle | Ratio |
| --- | --- | --- | --- | --- | --- |
| `home.heroPhoto` | Home, first screen, when `home.heroMedia` is `"photo"` or `"beside"` | One signature plate on dark stoneware, or the oven mouth at service with a cook's hands and a peel. Pixabay search ideas: "wood fired oven", "grilled fish plate dark", "fine dining plate dark background" | Low key, one warm source from the side, the subject the brightest thing in frame | Portrait; subject in the lower two thirds and slightly left, so the headline side stays calm; nothing important in the outer 8% | 4:5, at least 1600 x 2000 |
| `menu.sections` > `trout.shot` | Home, lead dish (large) | Whole trout cooked over alder on an oval platter, brown shrimp and sorrel scattered, a knife at the edge, a folded linen napkin top left | Low window light from the left, deep shadow right | Top-down, platter tilted about 15 degrees, fish across the frame | 4:5 |
| `menu.sections` > `leeks.shot` | Home, dish list | Charred leeks split open on a round dark plate, hazelnut crumb, brown butter pooled | Same side light, highlights on the cut faces | Top-down, leeks on a diagonal | 1:1 |
| `menu.sections` > `short-rib.shot` | Home, dish list | Glazed short rib on the bone in a shallow bowl, roasted onion halves, sauce | Side light, a little steam just visible against the dark | Three-quarter or top-down, bone pointing right | 1:1 |
| `menu.sections` > `plums.shot` | Home, dish list | Baked plum halves on bay custard, oat crumble, two bay leaves, a spoon on the rim | Soft side light, glossy plum skins | Top-down, small plate centred | 1:1 |
| `home.chef.shot` | Home, chef section | Chef Ines at the oven mouth, sliding bread in on a wooden peel | Fire as the only light, face half lit | Three-quarter view, waist up, oven filling the right side | 4:5 (shown taller on desktop, keep the face in the top third) |
| `about.shot` | About, header | Portrait of the chef at the oven, looking at the fire, not the camera | Fire light only | Three-quarter, waist up | 4:5 |
| `about.woodShot` | About, full-width band | The woodstore: split logs stacked end-on, filling the frame | Hard side light so the rings and cracks read | Straight on, no floor or ceiling visible | 16:9 |
| `home.visit.shot` | Home, hours and location | A map of your street, or the shop front at dusk with the door lit | Dusk, interior lights on | Straight on from across the street | 4:5 |
| `home.privateDining.shot` | Home, full-width band | The long table set for sixteen, candles lit, branches along the middle | Candles plus a warm overhead, late evening | From above or from a step ladder at one end | 16:9 (re-cropped to 4:5 on phones, keep the centre of the table in the middle) |
| `privateDining.spaces` > `counter.shot` | Private dining | The fire counter: ten stools facing the oven, the chef cooking | Fire and pendant lights | From behind the stools toward the oven | 3:2 |
| `privateDining.spaces` > `long-table.shot` | Private dining | The long table in the back room by the woodstore | As above | From above or one end | 3:2 |
| `privateDining.spaces` > `whole-room.shot` | Private dining | The whole dining room set, before guests arrive | Evening, all lights on, no daylight | From the mezzanine or a high corner | 3:2 |

## Not photographs

- **Hero (default):** the three.js hearth scene (`src/engine/three/scenes/hearth.js`) with its
  stills `public/images/hearth-light.svg` and `hearth-dark.svg`. To lead with a photograph
  instead, fill `home.heroPhoto` (first row above) and set `home.heroMedia` to `"photo"` (the
  photo replaces the oven) or `"beside"` (the photo leads, the oven becomes a tile in its
  corner). See README, "The hero".
- **Gift card:** drawn in HTML and CSS with the Alder mark; change the mark in
  `src/components/Mark.astro`.

## Sample photographs already in place

Four slots ship with adapted Pixabay photos as demo content (hero, the plum tart, the woodstore and the private dining band). They are listed with their sources in NOTICE.md. Swap them for your own photographs the same way as any other slot.
