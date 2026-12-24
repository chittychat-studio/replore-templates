# Image slots

Aurora ships with no photographs and no stock art. Every picture is drawn for the template in SVG
or HTML and CSS from the palette, so each slot already looks finished in light and dark. Replace
any slot with your own artwork at the ratio given; keep the alt text honest.

| Slot | Where | Subject | Aspect ratio | Current placeholder | Replace with |
| --- | --- | --- | --- | --- | --- |
| Hero scene | Home, hero right | The product mark forming from points into a two-tone halftone | 15:11 | Live three.js scene (`engine/three/scenes/aurora-mark.js`) over an SVG still | Your mark in `src/lib/mark.ts`; the scene follows |
| Hero scene fallback | Same figure, before load or without WebGL | The mark as a hexagonal halftone in the same two tones | 15:11 | SVG pattern fill drawn from the palette (`hero/mark-fallback.tsx`) | Optional: a captured WebP at 1500 x 1100, light and dark (see README, "Scene fallback") |
| Hero answer card | Pinned over the mark's right foot | A one-line cited answer with its two sources | about 4:3 card, 25rem wide | HTML fragment, text from `hero.card` | Your product's own one-line answer |
| Customer logos (6) | Home, under the figures | Customer wordmarks | about 5:1 each, 24 px tall | Fictional names set in the page type with a small authored glyph (`home/logo-strip.tsx`) | Real customers' SVG logos, one colour (`currentColor`), with their permission |
| Live demo | Home, "Ask it something hard" | The product answering with citations | full width, about 16:7 | Working HTML demo with sample data (`home/ask-demo.tsx`) | Your product's real states and sample documents |
| Feature fragments (6) | Home, bento grid | Citations, file reading, not-found answer, permissions, contradictions, chat | flexible, 4:3 to 16:9 | HTML and CSS product fragments (`fragments/fragments.tsx`) | Your product UI as HTML, or screenshots at 2x in the same tiles |
| How-it-works frames (3) | Home, pinned story | Connect, reading progress, a checked answer | about 4:3, max 480 px wide | HTML fragments | Screens of your onboarding |
| Testimonial portraits (3) | Home, quotes; auth panel | The person quoted | 1:1, shown at 48 px | Initials on a tone step (lead quote: on the accent) | Square portraits, at least 96 x 96, consistent light and crop |
| Blog covers (5) | Blog index, cards, post header | Abstract picture of each post's idea: passages, threshold, silence, fork, stack | 16:9 | SVG compositions drawn from the palette (`blog/cover.tsx`) | Illustrations or photographs at 1600 x 900 |
| Blog figures | Inside posts (`figure` blocks) | A diagram of the post's point | 16:9 | Same SVG compositions, with a caption | Diagrams or screenshots at 1600 x 900 |
| Author avatars | Post header | The author | 1:1, 44 px | Initials on the accent | Square portraits, at least 88 x 88 |
| Changelog visuals (3) | Changelog 2.8, 2.7, 2.6 | The feature that shipped | about 4:3, max 480 px wide | HTML fragments | Screens or short muted loops of the release |
| Auth panel | Sign in, sign up (desktop) | The brand: mark and a customer quote | half the screen | The mark on an ink panel with the lead quote | A product screen or brand illustration |
| 404 picture | 404 page | The mark, faded, "not found" | 1:1 | The mark in a tone step on the surface, the point in the accent | An illustration in the same spirit |
| Closing field mark | Home and pricing, call to action | The mark as a large watermark | about 2:1 | The mark at 12% in the field ink | Keep, or remove |
| Favicon | Browser tab | The mark | 1:1 | `src/app/icon.svg`, mark on polar night | Your mark (edit the SVG paths by hand) |
| Open Graph image | Social cards | Name, headline and mark | 1200 x 630 | Generated at build from `site.ts` (`app/opengraph-image.tsx`) | Keep (it follows your copy), or a designed PNG |
