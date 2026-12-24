# Images: Grid (swiss-conference)

| Slot | File | What it is | Source |
| --- | --- | --- | --- |
| Speaker portraits (8) | drawn in `js/render.js` from `portrait` in `content.js` | Abstract compositions of blocks and circles on a 4 x 4 grid, in the palette | Our own SVG |
| Venue site plan | drawn in `js/render.js` (`mapSvg`) | River, rail line, street blocks, tram line and the hall in red | Our own SVG |
| 404 composition | drawn in `js/render.js` | Blocks and a circle | Our own SVG |
| Favicon | `assets/favicon.svg` | Black square with a red quarter | Our own SVG |
| Venue photo | `assets/venue-hall-1600.webp`, `assets/venue-hall-800.webp` | Steel and glass hall roof, converted to black and white, contrast raised, cropped to 16:10 | Pixabay ID 1901732 by user 652234, https://pixabay.com/photos/architecture-roof-building-1901732/ (Pixabay Content License) |

The venue photo is demo content: it stands in for your own venue. No people, faces or logos appear in it.
To swap it, replace both webp files at the same size (1600 x 1000 and 800 x 500) and edit the caption in
`js/render.js` (`venue()`), or point the `<img>` at your own file.

Pixabay search ideas for your own venue: "conference hall interior", "steel roof hall", "concrete auditorium",
in black and white (`colors=grayscale`) so the red stays the only colour on the page.
