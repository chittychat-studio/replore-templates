# Images: Moss Club

Moss Club ships with no photographs and no stock media. Every picture is pixel art drawn in code on small
canvases (`js/pixels.js`) and scaled up with crisp edges. There are no human faces: members are little creatures
made from their handle, so the same handle always gives the same creature.

| Where | What it shows | File |
| --- | --- | --- |
| Avatars (chat, channels, join) | 16 x 16 creatures from each handle: body shape and colour, eyes, ears, antennae or a sprout | `js/pixels.js` (`creatureGrid`, `creatureCanvas`) |
| Hero chat banner | A campfire at night with members sitting round it; flame and sparks in 8 fps steps | `js/pixels.js` (`campfire`) |
| Channel posts | Members' 16 x 16 sketches: a teapot, a frog, the sea, a cat, a snail | `js/pixels.js` (`sketchCanvas`) |
| Roles | 12 x 12 badges for artist, animator, coder, musician, lurker | `js/pixels.js` (`badgeCanvas`) |
| Today's prompt | A lantern to start from, on the 16 x 16 drawing grid | `js/home.js` (`draw`) |
| 404 | A surprised creature in an error window | `404.html` |
| Logo and favicon | A moss creature with a sprout | `content.js` (`logo`), `assets/favicon.svg` |

## Adding pictures

Members' real sketches would come from your server. For anything else, use images you have the rights to and
record each one's source, ID and author here and in NOTICE.md.
