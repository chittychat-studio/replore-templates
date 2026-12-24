# Images

This template ships two raster images: the duotone photos in "Who it's for" on the home page,
Pixabay demo content. The signature glass is three.js, its fallback is a drawn SVG in the
palette, and every product picture (account, payment card, pot cards, invoice, tax meter, export)
is HTML and CSS built from the colour roles, so it follows light and dark and stays sharp at any
size. Every visual slot is listed below with what to put there.

| Slot | Where it lives | Size | Shows on | What it is now | Replace with |
| --- | --- | --- | --- | --- | --- |
| Glass scene fallback | `GlassFallback` in `src/components/glass-scene.tsx` | square, any size | Home hero, under the 3D glass; shown while loading, without WebGL and on error | Three slanted bands in the pot colours (accent, ink, muted) and a glass lens drawn over them, framed like the scene's first frame | Optional: a still of the live scene (see `src/engine/three/tools/render-fallback.md`) as `public/images/glass-light.webp` and `glass-dark.webp`, 1200 x 1200, used as an `<img className="scene__fallback">`. The drawn SVG already follows light and dark, so most buyers keep it |
| Account preview | `src/components/account-preview.tsx` | fluid | Home, Product | Overview, invoices and card tabs built in HTML, sample data from `site.account` | Edit the figures in `src/config/site.ts`. Real screenshots are not needed |
| Audience photo, working alone | `src/assets/images/solo-potter.webp`, used in `src/components/audience.tsx` | 1200 x 800 (3:2) | Home, "Who it's for" | Pixabay 1139098 (https://pixabay.com/photos/clay-pottery-hands-potter-1139098/), hands at a potter's wheel, duotoned bottle green to pale mint | A photo of hands at work for your own audience (no faces), same duotone. Pixabay ideas: "hands sketching", "sewing machine hands", "barista hands". Grade it like the shipped file (see NOTICE.md) and keep 3:2 |
| Audience photo, small studio | `src/assets/images/studio-workshop.webp`, used in `src/components/audience.tsx` | 1200 x 800, shown at 4:3 | Home, "Who it's for" | Pixabay 4863393 (https://pixabay.com/photos/workshop-carpenter-crafts-artisan-4863393/), an empty woodworking studio, duotoned | An empty studio or workshop, wide, daylight. Pixabay ideas: "empty design studio", "print shop", "ceramic studio shelves" |
| Hero payment card | `src/components/hero-payment.tsx` | about 20 rem wide | Home hero, over the glass | Invoice 0142 splitting into the three pots, built in HTML and SVG from `site.hero.payment` | Edit the payer, amount and shares in `src/config/site.ts` |
| Pot cards (card shuffle) | `src/components/card-deck.tsx` | 15 rem wide cards | Home features, tall tile | Four pot cards (Bills, Tax, Travel, Gear) in ink, mint, bottle green and ground | Edit `site.deck`; 3 to 7 cards. No card network logos |
| Feature drawings | `Art` in `src/components/features-bento.tsx` | about 16 x 9 rem each | Home features | An invoice with its reminders, a tax meter, a currency pair, an export file | Change the labels in the component, or swap a tile's art for a product screenshot (PNG or WebP, 1200 x 720, on the tile's own ground, no device frame) |
| Logo and mark | `SorrelMark` in `src/components/icons.tsx` | any | Header, footer, account preview, card | Three slanted bars in a rounded square, the three pots | Your mark as one SVG, `currentColor` fill. The bars use `--mark-cut` for the cut-out colour |
| Favicon | `src/app/icon.svg` | 64 x 64 | Browser tab | The mark in bottle green and mint | Your icon as SVG. For iOS home screens add `src/app/apple-icon.png` (180 x 180) |
| Social share image | none | 1200 x 630 | Link previews | Not included | Add `src/app/opengraph-image.png`. Art direction: the mint ground (#F3F8F5) on the left with "Paid once. Sorted three ways." in Source Serif 4, the glass over the three bands on the right; flat colours, no gradient or glow |
| Customer portrait | none | 160 x 160 | Home quote | Not included; the quote is text only and marked as sample | Only with a real customer's written consent. A square, natural-light portrait, cropped head and shoulders |

## If you add photographs

Keep the shipped treatment: a duotone from bottle green (#0E2620) to pale mint (#F3F8F5), hands
and places rather than faces, daylight, no stock handshakes or floating coins. CC0 search ideas on Pixabay: "freelancer desk daylight",
"small studio workspace", "illustrator at work", "ceramic studio", "designer laptop window".
Record the source URL and licence of each in `NOTICE.md`.

Art direction for anything you add: flat mint (#3DDC97), pale mint ground (#F3F8F5) or bottle
green ink (#0E2620); no gradients, glows or drop shadows except on floating things; one dominant
object per image.
