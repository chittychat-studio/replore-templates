# Images and video: every slot

Drawn in code (no image files): the album cover (an SVG symbol in each page, reused on the jewel case and the merch
CD), the CDs, the jewel case, the media player frame, the four-point sparkles, the tee and sticker sheet, the grid
paper and the favicon. The photos and the one video loop are **Pixabay demo media** (Pixabay Content License, free for
commercial use), fetched through the official API. Replace them with your own before you publish: put the file in
`assets/` and change the path in the HTML. Keep `alt` describing what the picture shows.

| Slot | Where | File | Size | Source |
| --- | --- | --- | --- | --- |
| Single video, in the player | `index.html`, `.player__screen` | `assets/spotlight.mp4` | 1280 x 720, 8 s, 0.24 MB | Pixabay video ID 337428, https://pixabay.com/videos/id-337428/, by flutie8211 |
| Single video poster | same | `assets/spotlight-poster.webp` | 1280 x 720 | Pixabay video ID 337428 (first frame) |
| Comet Club photo | `index.html`, `.club__photo` | `assets/beams-white.webp` | 1100 x 1300 | Pixabay ID 5644247, https://pixabay.com/photos/performers-dancing-silhouette-dance-5644247/, by JanBrzezinski |
| Tour page header | `tour.html`, `.page-head__img` | `assets/beams-blue.webp` | 1600 x 760 | Pixabay ID 1102253, https://pixabay.com/photos/concert-lighting-reflex-reflection-1102253/, by Tomasz_Mikolajczyk |

The video is muted, plays inline, loops, has a poster and `preload="none"`; it plays only while the player is on
screen (or when the play orb is pressed) and never starts by itself under reduced motion.

Art direction for replacements: the artist's own video and photos. Stage light, haze and silhouettes in cobalt, white
or lime. Avoid pink and purple light so the palette holds.
