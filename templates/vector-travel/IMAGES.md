# Images: Waymark

Waymark ships with no photographs and no Pixabay media. Vector Art lives on drawn shapes, so every
picture is our own inline SVG, drawn for this template with one outline colour (`--line`) and flat palette
fills, so it follows light and dark (the panorama becomes a night scene in dark).

| Where | What it shows | File |
| --- | --- | --- |
| Home hero | Panorama: mountains, lake, viaduct with a train, harbour town, island, routes, pins, bus and ferry | `index.html`, `.scape__svg` |
| Planner | A drawn coast map; the day's route and stops are added by `js/home.js` | `index.html`, `.map__svg` |
| Packing | An open suitcase and eight item drawings (`SHAPES` in `js/home.js`) | `index.html`, `.case` |
| Postcards | Ticket stack, route line, luggage tags, weather strip, stamps | `index.html`, `.wall` |
| Closing band | A ticket with a punched stub | `index.html`, `.closer__art` |
| Sample trip | One drawn map per day | `js/trip.js` (`mapArt`) |
| 404 | A signpost with a blank arm | `404.html` |
| Logo and favicon | A map pin | `content.js` (`logo`), `assets/favicon.svg` |

## Adding photographs

Use one you have the rights to, or a Pixabay image found through the official API (no recognisable faces,
no logos). Put it in `assets/`, give the `<img>` a width and height, and record its ID, page URL and
author here and in `NOTICE.md`. Search ideas: "railway viaduct", "harbour town boats", "ferry sea".
