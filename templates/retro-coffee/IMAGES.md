# Images and video: every slot

Marigold's stripes, arch, round badge, street map, letter board and favicon are drawn in SVG and CSS
(no image files). The photographs and the hero video loop are **Pixabay demo media** (Pixabay Content
License, free for commercial use). Replace them with your own before you publish: put the file in
`assets/` and change the path in `content.js`. Keep `alt` describing what the picture shows.

| Slot | Where in content.js | File | Size | Source |
| --- | --- | --- | --- | --- |
| Hero arch video | `hero.video` | `assets/pour.mp4` | 1290 x 720, 10 s, 0.93 MB | Pixabay video ID 329141, https://pixabay.com/videos/id-329141/, by Solarselle77 |
| Hero arch poster | `hero.video.poster` | `assets/pour-poster.webp` | 1280 x 720 | Pixabay video ID 329141 (its thumbnail), by Solarselle77 |
| Roastery story | `story.image` | `assets/roaster.webp` | 1200 x 900 | Pixabay ID 8406187, https://pixabay.com/photos/coffee-beans-caffeine-roasted-8406187/, by motomotosc |
| Menu page circle | `menu.image` | `assets/filter-cup.webp` | 1000 x 1000 | Pixabay ID 2139592, https://pixabay.com/photos/coffee-cup-filter-coffee-filter-2139592/, by NoName_13 |

Grading: cropped to the slot, saturation lowered slightly and tinted 6 to 10% toward burnt orange
(#D9622B), so the photos sit in the 70s palette. The paper grain over the whole page adds the rest.

The hero video is muted, plays inline, loops and has a poster. It is above the fold, so it loads
metadata only; it plays only while on screen and never under reduced motion.

Art direction for replacements: warm light, wood, ceramic, beans, steam. Orange, brown and cream
objects. No people, no faces, no logos, no other shops' signs.
