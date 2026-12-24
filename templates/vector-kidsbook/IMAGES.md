# Images: Little Lantern

Little Lantern ships with no photographs and no Pixabay media. A picture book lives on its drawings, so every
picture is our own inline SVG, drawn for this template with one 3 px outline (`--line`) and flat palette fills.
The characters are animals with dot eyes; there are no people. The book's pages stay paper-coloured in the
bedtime (dark) theme, as a printed book would.

| Where | What it shows | File |
| --- | --- | --- |
| Characters (shared) | Pip the mouse, the Night Kite, Grandpa Owl, stars | `js/art.js` (`pip`, `kite`, `owl`, `star`) |
| Home hero | The opening spread: Pip on Bramble Hill holding the string, the kite in the night page, moon, stars | `index.html` (`.openbook__art`) with `js/art.js` |
| Look inside | Four story spreads: the hill at sunset, the big wind, over the harbour, home in bed | `js/art.js` (`scene`) |
| Characters | A panel per character (hill, night sky, chimney ledge) | `js/home.js` (`chars`) |
| Colour-in teaser and page | Line-art versions of Pip, the kite, the hill and a house; drawn crayons | `index.html`, `colour.html`, `js/crayon.js` |
| Closing band | Night sky in three star layers, moon, kite on its string | `js/home.js` (`night`) |
| 404 | An empty hill and a loose string, the kite far away | `404.html` |
| Logo and favicon | A lantern with a kite flame; a red kite | `content.js` (`logo`), `assets/favicon.svg` |

## Adding pictures

Replace the drawings with the book's real artwork (you need the illustrator's permission), or add a Pixabay image
found through the official API (no recognisable faces, no logos) and record its ID, page URL and author here and
in NOTICE.md.
