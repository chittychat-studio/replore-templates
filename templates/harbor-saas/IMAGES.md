# Images

Harbor ships two photos, both demo content from Pixabay (see the first two rows and NOTICE.md).
The product is shown as its real interface (HTML and CSS), the hero is three.js, and everything
else is drawn SVG that takes its colours from the palette, so light and dark both match. Every
visual slot is listed below with what to put there.

| Slot | File | Size | Where it shows | What it is now | Replace with |
| --- | --- | --- | --- | --- | --- |
| Floor photo | `src/media/floor-aisle.webp`, set in `media.aisle` in `src/config/site.ts` | 682 x 853 (shown 4:5 desktop, 4:3 phone) | Testimonials, beside the featured quote | Pixabay 408222 (https://pixabay.com/photos/high-level-rack-warehouse-range-408222/, delphinmedia): a pallet truck blurring past full racking. Desaturated and paper-tinted. Demo content | A photo of your own floor or a customer's, no recognisable faces without consent. Keep it desaturated with one warm element |
| Yard photo | `src/media/dock-aerial.webp`, set in `media.aerial` | 1280 x 548 (21:9) | How it works, above the steps | Pixabay 4408573 (https://pixabay.com/photos/production-facility-logistic-4408573/, marcinjozwiak): a distribution centre from above, trailers angled in their bays. Graded the same way. Demo content | An aerial or high view of a real site you work with, 21:9, at least 1600 px wide |
| Ribbon scene fallback | `FlowFallback` in `src/components/hero/flow-scene.tsx` | 6:5, fills the hero figure | Home hero, under the 3D ribbons: while loading, without WebGL, on error | Five flat ribbons drawn in SVG from the palette (orange, graphite, paper, field, muted), framed like the scene's first frame | Optional: a captured still of the scene (see `src/engine/three/tools/render-fallback.md`) as `<img className="scene__fallback">` at 1200 x 1000. Capture one in light and one in dark, or keep the SVG, which already follows the theme |
| App interface | `src/components/app/*.tsx` | responsive | Home product tour, `/app` pages | Built in HTML and CSS: lane counts, hourly chart, cut-offs, exceptions, order table | Edit the sample data in `src/config/site.ts` (`app`, `orders`, `exceptions`, `members`). No screenshots needed |
| Mark and wordmark | `Mark` in `src/components/ui/logo.tsx` | 32 x 32 grid | Header, footer, sign in, app sidebar | A bollard in ink with an orange tag, two flat shapes | Your mark as one or two SVG paths; keep the tag shape in `--accent` if you want the brand colour in it |
| Favicon | `src/app/icon.svg` | 32 x 32 | Browser tab | The mark on graphite | Your mark, same colours as the header. Add `src/app/apple-icon.png` (180 x 180) for iOS home screens |
| Customer names | `customers.names` in `src/config/site.ts` | text | Strip under the proof figures | Six invented company names set as words, labelled "Sample customers" | Real customer logos as monochrome SVG in `currentColor`, only with each customer's written permission |
| Testimonial portraits | `Testimonials` in `src/components/home/sections.tsx` | 48 x 48 | Quote section | Initials on an orange square | Square photos of the real people quoted, with consent. Pixabay search ideas for placeholders while you wait: "warehouse manager portrait", "logistics worker portrait", "forklift operator portrait" (check each licence) |
| 404 illustration | `src/app/not-found.tsx` | 5 of 12 columns at desktop | 404 page | Four drawn racking bays, one empty with an orange tag | Keep it, or a photo of an empty pallet bay. Pixabay ideas: "empty warehouse shelf", "pallet racking" |
| Social share image | none | 1200 x 630 | Link previews | Not included | Add `src/app/opengraph-image.png`. Art direction: paper ground (#F1EFEA) or graphite (#15181C), the headline in Red Hat Display bold on the left, three or four ribbons in orange and graphite crossing the right half, no gradients |

Optional photography for a customer story or about page (not included). Pixabay search ideas:
"warehouse aisle", "loading dock trucks", "pallet jack", "packing station", "parcel conveyor".
Art direction: daylight, desaturated, one orange element (a vest, a tag, a door) to echo the
accent; no stock smiles at the camera, no blue tint.

Art direction for anything you add: flat signal orange (#E85412 light, #FF6B2C dark), paper
(#F1EFEA) or graphite (#15181C); no gradients, glows or drop shadows; one dominant object per image.
