# Images and video: Null Vector

| File | Used for | Source | Pixabay ID | Author | Page |
| --- | --- | --- | --- | --- | --- |
| `assets/video/stage.mp4` (1280x582, 0.6 MB, no sound) | Hero: a dark stage floor with light sweeping across it, looping behind the wordmark | Pixabay video, re-encoded, saturation lowered | 899 | Vimeo-Free-Videos | https://pixabay.com/videos/id-899/ |
| `assets/img/stage-poster.webp` (1280x582) | The video's poster (shown before it plays and under reduced motion) | Frame from the same video | 899 | Vimeo-Free-Videos | https://pixabay.com/videos/id-899/ |

The video is muted, plays inline, has a poster, is under 4 MB and pauses under reduced motion. No faces, no logos.
It is demo content: replace it with your own arena or stage loop at the same size.

Drawn in code (ours, MIT licence):

| What | Where |
| --- | --- |
| Foundry, the invented replay map, players, spike and kill feed | `index.html` (`[data-map]`), `js/home.js` |
| Five crosshairs drawn from each player's settings | `js/home.js` (`crosshair()`), data in `js/content.js` |
| Playoff bracket | `index.html` (`[data-bracket]`) |
| Jersey, front panels and printed back | `index.html` (`[data-jsy]`) |
| Mark and favicon | `index.html` header, `assets/favicon.svg` |
