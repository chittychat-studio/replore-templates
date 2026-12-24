# Images

Vela draws almost every visual in code from the palette, so it recolours itself in light and dark
and when you change the brand colour. The one exception is the featured app deck on the home page:
four demo photographs from Pixabay, graded into the palette in CSS.

| Slot | Where | What it is now | How to replace it |
| --- | --- | --- | --- |
| Hero scene | `src/components/orbit-scene.tsx` | The engine's three.js `orbit-rings` scene: five rings of validator seats around a solid centre, the seats that signed the latest block in orange. | Change `options` (rings, filled, speed). To use another engine scene, change `scene:` and redraw the fallback. |
| Hero fallback | `src/components/orbit-fallback.tsx` | The same rings drawn as SVG at the same size, shown before the scene loads, without WebGL and on any failure. | Keep it in step with the scene. Or replace the `<svg>` with an `<img className="scene__fallback">` still (1500 x 1200, WebP): the lead's capture method is in `src/engine/three/tools/render-fallback.md`. |
| Finality line | `src/components/home/network-pulse.tsx` | An SVG line of the last 32 block times, drawn by anime.js. | Pass your own history in `hero.pulse.finality`. |
| Featured app photos (4) | `src/media/*.webp`, mapped in `src/components/home/app-deck.tsx` | Pixabay demo photos, 720 x 540 WebP, shown greyscale under a wash of the accent (CSS, `.deck-photo`). See the table below. | Drop in your partners' own pictures (4:3, about 720 x 540, WebP), add the import to `PHOTOS` and set `photo` and `alt` in `ecosystem.featured`. The CSS grade applies to any photo. |
| Seat map | `src/components/seat-map.tsx` | 512 seats as a 32 x 16 grid: signed, proposer and missed. Used on Home and Validators. | Set `COLS`, `ROWS` and `seatAt` from your network's real data. |
| 404 picture | `src/app/not-found.tsx` | The orbit fallback at low opacity. | Any SVG. |
| Logo and mark | `src/components/ui/logo.tsx` | One tilted ring of seats round a solid centre, with the orange proposer seat. | Replace the `<svg>` in `Mark` with your mark (32 x 32 view box, `currentColor`). |
| Favicon | `src/app/icon.svg` | The mark on the ink ground. | Replace the file; Next.js picks it up. |
| Social card | not included | Next.js uses the title and description only. | Add `src/app/opengraph-image.png` (1200 x 630) or an `opengraph-image.tsx`. |

## Demo photographs (Pixabay)

Demo content: replace before you publish. Pixabay Content License, no attribution required. No
brands, logos or faces. Fetched with the official API on 2026-10-24; checksums in `NOTICE.md`.

| File | Card | Pixabay ID | Page |
| --- | --- | --- | --- |
| `src/media/tollgate-terminal.webp` | Tollgate (card checkout) | 4625847 | https://pixabay.com/photos/pos-machine-technology-key-data-4625847/ |
| `src/media/remit-map.webp` | Remit Lane (payroll in 30 countries) | 3655760 | https://pixabay.com/photos/bulletin-board-pin-board-3655760/ |
| `src/media/harbor-phone.webp` | Harbor Wallet (team wallet) | 8594571 | https://pixabay.com/photos/phone-iphone-mobile-green-8594571/ |
| `src/media/ledgerline-stamp.webp` | Ledgerline Credit (invoice financing) | 4969581 | https://pixabay.com/photos/stamp-table-pen-financial-4969581/ |

More search ideas that fit the subject without brands or faces: "server room", "data centre
corridor", "fibre optic cable", "night city lights aerial", "shipping port cranes", "receipt
printer". Record each photo's ID and URL in `NOTICE.md` and here.
