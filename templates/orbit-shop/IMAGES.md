# Images

Orbit ships no photographs and no third-party images. Every picture is original work made for this
template, under the MIT licence. Each one takes the product's variant colours and the
page's theme roles, so it recolours with the variant picker and follows light and dark mode.

| Picture | Where it is made | Where it shows |
| --- | --- | --- |
| The Pleat set in 3D (pleated stoneware dripper, glass server with coffee, oak collar and cord, plinth) | `src/scenes/pour-over-set.js`, rendered live with three.js | Home hero, home story (pinned), product page gallery |
| The Pleat set, side view | `SetArt` in `src/components/art.tsx` (SVG) | Still fallback under the 3D scene, product gallery, About |
| The pleats from above | `TopArt` (SVG) | Home materials, product gallery, About, 404 |
| Collar and handle, close up | `SetArt` with `view="detail"` (SVG) | Product gallery |
| Unbleached filters | `FiltersArt` (SVG) | Cards, cart, product page |
| Stoneware tumblers | `TumblersArt` (SVG) | Cards, cart, product page |
| Gooseneck kettle | `KettleArt` (SVG) | Cards, cart, product page |
| Brew scale | `ScaleArt` (SVG) | Cards, cart, product page |
| Hand grinder | `GrinderArt` (SVG) | Cards, cart, product page |
| Favicon | `src/app/icon.svg` | Browser tab |

## The 3D fallback

The scene's still fallback is the inline `SetArt` drawing, in the same framing and the current
variant's colours. It shows before three.js loads, when WebGL is missing or fails, and stays in place
if the visitor's browser cannot run the scene. Under reduced motion the scene draws one still frame.

If you want a rendered still instead (for example for social cards), capture one with the method in
the engine's `three/tools/render-fallback.md` (Method B: element screenshot of `figure.scene` once
its `data-scene-state` is `live`) and save it as `public/scenes/pleat-set-<mode>.webp`.

## Replacing the art with your own photographs

1. Put the files in `public/products/` (WebP or AVIF, 1600 by 2000 for the 4:5 tiles).
2. In `src/components/art.tsx`, make `ProductArt` return an `<img>` with `width`, `height` and
   `alt` for the product, keyed by `kind` and colour.
3. Record each photograph's source and licence here.
