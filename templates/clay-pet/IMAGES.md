# Images: Crumb

Crumb ships with no photographs and no stock media. Clay Style lives on soft 3D objects, so every picture is our
own three.js model, built from primitives in `js/bowl.js` (a turned bowl, and bone, fish and ring biscuits) with a
matte clay material, or plain CSS clay shapes. No animals are drawn, so there are no faces.

| Where | What it shows | File |
| --- | --- | --- |
| Home hero | The live bowl that fills with clay kibble to the dial's portion | `js/bowl.js` (three.js, rendered in the page) |
| WebGL fallback, closing band | A full butter-yellow bowl | `assets/bowl-still.webp` (800 x 640, transparent) |
| Recipes, plan page | One bowl per recipe: sky with salmon tones, sage with turkey tones, tomato with beef tones | `assets/recipe-salmon.webp`, `assets/recipe-turkey.webp`, `assets/recipe-beef.webp` |
| 404 | An empty bowl, licked clean | `assets/bowl-empty.webp` |
| Ingredients | A plate with clay salmon, sweet potato, oats and peas | CSS in `css/site.css` (`.plate`, `.ing`) |
| The tin | A rolling clay tin | CSS in `css/site.css` (`.track__tin`) |
| Logo and favicon | A tomato biscuit with three crumbs | `content.js` (`logo`), `assets/favicon.svg` |

To re-render a still after changing the models: open
`tools/render-still.html?n=62&bowl=F3CF6B&k=E2A877,C07C4A,D69A5F` (pieces, bowl colour, three kibble colours)
over http at 800 x 640 with reduced motion, save the figure with a transparent background, and convert it to WebP.

## Adding pictures

Use images you have the rights to, or a stock image found through its official API (no recognisable faces, no
logos), and record its ID, page URL and author here and in NOTICE.md.
