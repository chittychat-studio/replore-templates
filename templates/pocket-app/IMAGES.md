# Images

This template ships almost no raster images: the app screens are HTML and CSS, the phone is
three.js, and the rest is drawn SVG. Every visual slot is listed below with what to put there.

| Slot | File | Size | Where it shows | What it is now | Replace with |
| --- | --- | --- | --- | --- | --- |
| 3D phone fallback | `public/images/phone-fallback.svg` | 800 x 1000 (4:5) | Home hero and ritual, under the 3D phone; shown when WebGL is missing, while loading, and on error | A drawn graphite phone, front on, framed exactly like the 3D phone's first frame. The live HTML screen sits on top of it | Optional: a still of the 3D phone (see `src/engine/three/tools/render-fallback.md`), same 800 x 1000 framing, phone square to the camera. Keep the screen area dark; the page lays the screen over it |
| App screens | `src/components/app/screens.tsx` | 390 x 844 points | 3D phone, screens carousel, Features, 404 | Five screens built in HTML/CSS: onboarding, home, jar detail, look back, settings | Edit the words and figures in `src/config/site.ts` (`app` block); restyle in `src/app/app-screens.css`. Real screenshots are not needed |
| App icon / favicon | `src/app/icon.svg` | 64 x 64 | Browser tab | The Sundial mark on the sun yellow | Your app icon as SVG. For iOS home screens add `src/app/apple-icon.png` (180 x 180) |
| Wordmark and mark | `SundialMark` in `src/components/icons.tsx` | any | Header, footer, CTA, onboarding screen | A dial with the gnomon cut out, one path | Your logo as one SVG path, `currentColor` fill |
| App Store badge | `PhoneDownGlyph` in `src/components/store-badges.tsx` | 56 px tall | Hero, download section | A neutral drawn stand-in, not Apple's artwork | The official "Download on the App Store" badge from Apple's marketing guidelines. Keep the `<a>` and its `aria-label` |
| Google Play badge | `PlayGlyph` in `src/components/store-badges.tsx` | 56 px tall | Hero, download section | A neutral drawn stand-in, not Google's artwork | The official "Get it on Google Play" badge from Google's brand guidelines |
| QR code | `src/components/qr-placeholder.tsx` | 13rem square | Download section, wider screens | A pattern that looks like a QR code but encodes nothing, labelled as a placeholder | A real QR code for your store link (SVG or PNG), black on white, with a quiet zone |
| Social share image | none | 1200 x 630 | Link previews | Not included | Add `src/app/opengraph-image.png` (Next.js picks it up). Art direction: the sun yellow field, the phone at an angle on the right showing the home screen, the app name and "Money, once a week." on the left in Funnel Display |

Art direction for anything you add: flat sun yellow (#FFC233), stone ground (#F4F5F3) or
green-black ink (#121815); no gradients, glows or drop shadows; the phone in graphite; one
dominant object per image.
