# Images: Hearth

Hearth ships with no photographs and no stock media. Clay Style lives on soft 3D objects, so the one picture is
our own three.js model, built from primitives in `js/house.js` (rounded boxes, a turned island, capsules,
spheres) with a matte clay material. There are no people and no faces: housemates are plain clay pebbles in
their colour.

| Where | What it shows | File |
| --- | --- | --- |
| Home hero, setup page | The live clay house that builds as the setup flow moves on | `js/house.js` (three.js, rendered in the page) |
| WebGL fallback, closing band | A still render of the finished house (900 x 700, transparent PNG) | `assets/house-still.png`, rendered from `js/house.js` |
| Chores | The spinner wheel, drawn in SVG from the housemate list | `js/home.js` (`chores`) |
| Hero, bills | Floating clay shapes (a ring, a pill, a coin) | CSS in `css/site.css` (`.blob`) |
| 404 | An empty clay plot with a sign | `404.html`, CSS |
| Logo and favicon | A small house on a grass island | `content.js` (`logo`), `assets/favicon.svg` |

To re-render the still after changing the house: open `tools/render-still.html` at 900 x 700 with a transparent
background and reduced motion (so it shows the final pose), and save the canvas as `assets/house-still.png`.

## Adding pictures

Use images you have the rights to, or a stock image found through its official API (no recognisable faces,
no logos), and record its ID, page URL and author here and in NOTICE.md.
