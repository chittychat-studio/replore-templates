# Images: Okapi

Okapi ships with no photographs and no Pixabay media. Vector Art lives on drawn shapes, so every
picture on the site is our own inline SVG, drawn for this template and coloured by the palette
roles (`--accent`, `--sun`, `--teal`, `--sky`, `--paper`, `--line`), so it follows light and dark.

| Where | What it shows | File |
| --- | --- | --- |
| Home hero | A student at a desk with a triangle, planet, ruler, plant and two formula cards | `index.html`, `.hero-svg` |
| How a lesson works | Three small diagrams: shapes, a balance, two answer cards | `index.html`, `.step__art` |
| Tracks | Algebra balance, squares on a right triangle, cart on a ramp, a water molecule, a cell | `index.html`, `.tile__art` |
| Lesson preview and lesson page | Working fraction bars (built by `js/fractions.js`) | `index.html`, `lesson.html` |
| Lesson page, step 1 | Quarters and thirds bars whose cuts do not line up | `lesson.html` |
| Weekly report | Flat meters (HTML and CSS) | `index.html` |
| 404 | A triangle that does not fit its slot | `404.html` |
| Logo and favicon | Okapi mark | `content.js` (`logo`), `assets/favicon.svg` |
| Graph paper | Faint grid behind every diagram | `assets/grid.svg` |

## Adding photographs

If you want a photograph (for example a classroom), use one you have the rights to, or a Pixabay
image found through the official API (no recognisable faces, no logos). Put it in `assets/`,
give the `<img>` a width and height, and record its ID, page URL and author here and in `NOTICE.md`.
Search ideas: "flat lay school stationery", "desk notebook pencil top view", "geometry tools".
