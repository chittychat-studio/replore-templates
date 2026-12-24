# Images: every photograph slot

Atrium ships with no photographs. Its imagery is drawn in code: the three.js massing model,
and SVG plans, sections, facades, interiors and maps (`js/drawings.js`). Every place a photograph
belongs is a **slot**: while its `src` is empty the slot shows a drawing made from that
project's own data, so the page never looks unfinished.

To use a photograph, put the file in `assets/photos/` and set the slot's `src` in `content.js`.
Keep `alt` describing what the photograph shows. Each slot has a `data-photo-slot` attribute in
the page with the key below, so you can find it with your browser's inspector.

Recommended format: WebP or AVIF, quality 80, at the size below (2x the largest display size).
Use your own photographs or ones you have the rights to. Record any third-party image in
`NOTICE.md` with its source and licence.

## Art direction

- Architecture: greyscale or low-saturation, overcast or dusk light, verticals corrected, people
  small in frame. One treatment for the whole site.
- Interiors: daylight only, no styling props, the room empty or in use, never staged.
- Portraits: the same plain wall and window light for everyone, shoulders up, 4:5.

## Home and studio

| Key | Where in content.js | Ratio | Size (px) | Subject | Placeholder |
| --- | --- | --- | --- | --- | --- |
| `home/studio` | `home.studio.photo` | 4 / 3 | 2400 x 1800 | The model shop on the ground floor of the studio. | drawing: interior |
| `studio/main` | `studio.photo` | 16 / 9 | 2400 x 1350 | The long table during a client review. | drawing: interior |

## Projects (three slots each)

| Key | Where in content.js | Ratio | Size (px) | Subject | Placeholder |
| --- | --- | --- | --- | --- | --- |
| `kade-residences/1` | Kade Residences: `projects[].gallery[0]` | 3 / 2 | 2400 x 1600 | From the end of the quay, dusk. The tower from the end of the quay at dusk. | drawing: elevation |
| `kade-residences/2` | Kade Residences: `projects[].gallery[1]` | 4 / 5 | 2400 x 3000 | Loggia, ninth floor. A loggia on the ninth floor looking west over the Maas. | drawing: loggia |
| `kade-residences/3` | Kade Residences: `projects[].gallery[2]` | 4 / 5 | 2400 x 3000 | Passage through the podium. The covered passage through the brick podium to the water. | drawing: section |
| `aker-court/1` | Aker Court: `projects[].gallery[0]` | 3 / 2 | 2400 x 1600 | The garden court, May. The garden court in late spring. | drawing: court |
| `aker-court/2` | Aker Court: `projects[].gallery[1]` | 4 / 5 | 2400 x 3000 | Front doors on the street. Front doors along Akerstraat. | drawing: elevation |
| `aker-court/3` | Aker Court: `projects[].gallery[2]` | 4 / 5 | 2400 x 3000 | The gatehouse corner. Brick corner of the gatehouse. | drawing: detail |
| `schiehaven-library/1` | Schiehaven Library: `projects[].gallery[0]` | 3 / 2 | 2400 x 1600 | The reading hall, afternoon. The reading hall in the afternoon. | drawing: hall |
| `schiehaven-library/2` | Schiehaven Library: `projects[].gallery[1]` | 4 / 5 | 2400 x 3000 | From the square, evening. The library seen across the square at night. | drawing: elevation |
| `schiehaven-library/3` | Schiehaven Library: `projects[].gallery[2]` | 4 / 5 | 2400 x 3000 | Roof over the reading tables. The timber roof structure over the reading tables. | drawing: section |
| `brakel-school/1` | Brakel School: `projects[].gallery[0]` | 3 / 2 | 2400 x 1600 | The terraces from the park. The terraces seen from the park. | drawing: elevation |
| `brakel-school/2` | Brakel School: `projects[].gallery[1]` | 4 / 5 | 2400 x 3000 | The learning street. The learning street at break time. | drawing: hall |
| `brakel-school/3` | Brakel School: `projects[].gallery[2]` | 4 / 5 | 2400 x 3000 | Roof playground, second terrace. A roof playground on the second terrace. | drawing: section |
| `graanloods/1` | Graanloods Offices: `projects[].gallery[0]` | 3 / 2 | 2400 x 1600 | Facade on the harbour basin. The warehouse facade on the harbour basin. | drawing: elevation |
| `graanloods/2` | Graanloods Offices: `projects[].gallery[1]` | 4 / 5 | 2400 x 3000 | The stair slot. The stair slot cut through five floors. | drawing: section |
| `graanloods/3` | Graanloods Offices: `projects[].gallery[2]` | 4 / 5 | 2400 x 3000 | Office floor, original columns. An office floor with the original concrete columns. | drawing: hall |
| `noordrand/1` | Noordrand Workplace: `projects[].gallery[0]` | 3 / 2 | 2400 x 1600 | Model, view from the water. Model photograph of the three buildings from the IJ. | drawing: elevation |
| `noordrand/2` | Noordrand Workplace: `projects[].gallery[1]` | 4 / 5 | 2400 x 3000 | The public court, study. The public court between the buildings. | drawing: court |
| `noordrand/3` | Noordrand Workplace: `projects[].gallery[2]` | 4 / 5 | 2400 x 3000 | Facade study. Facade study of the tallest building. | drawing: detail |
| `maasoever-bathhouse/1` | Maasoever Bathhouse: `projects[].gallery[0]` | 3 / 2 | 2400 x 1600 | The pool hall window. The pool hall window facing the river. | drawing: hall |
| `maasoever-bathhouse/2` | Maasoever Bathhouse: `projects[].gallery[1]` | 4 / 5 | 2400 x 3000 | From the dike. The bathhouse roof seen from the dike. | drawing: elevation |
| `maasoever-bathhouse/3` | Maasoever Bathhouse: `projects[].gallery[2]` | 4 / 5 | 2400 x 3000 | Sauna garden. The sauna and its small garden. | drawing: detail |
| `lindehof/1` | Lindehof Terraces: `projects[].gallery[0]` | 3 / 2 | 2400 x 1600 | Terraces towards the river. The terraces stepping down towards the river. | drawing: elevation |
| `lindehof/2` | Lindehof Terraces: `projects[].gallery[1]` | 4 / 5 | 2400 x 3000 | Kitchen garden. A kitchen garden behind a terrace house. | drawing: court |
| `lindehof/3` | Lindehof Terraces: `projects[].gallery[2]` | 4 / 5 | 2400 x 3000 | Timber panels on site. Timber frame panels on site. | drawing: detail |
| `havenarchief/1` | Harbour Archive: `projects[].gallery[0]` | 3 / 2 | 2400 x 1600 | The shed from the dock. The harbour shed from the dock. | drawing: elevation |
| `havenarchief/2` | Harbour Archive: `projects[].gallery[1]` | 4 / 5 | 2400 x 3000 | Reading room, study. The reading room under the steel trusses, study. | drawing: hall |
| `havenarchief/3` | Harbour Archive: `projects[].gallery[2]` | 4 / 5 | 2400 x 3000 | Archive stores, section. Archive stores, section study. | drawing: section |

## Team portraits

Set `photo` on each person in `studio.team`. Until then the portrait shows their initials.

| Person | Ratio | Size (px) |
| --- | --- | --- |
| Mara Okonkwo-Lind (Founding partner) | 4 / 5 | 1200 x 1500 |
| Joost Verhagen (Partner) | 4 / 5 | 1200 x 1500 |
| Ines Carvalho (Partner) | 4 / 5 | 1200 x 1500 |
| Teun Bakker (Associate, housing) | 4 / 5 | 1200 x 1500 |
| Pieter de Wolf (Associate, reuse) | 4 / 5 | 1200 x 1500 |
| Sana Mirza (Project architect) | 4 / 5 | 1200 x 1500 |
| Aiko Tanaka (Project architect) | 4 / 5 | 1200 x 1500 |
| Ruben Ostrowski (Head of the model shop) | 4 / 5 | 1200 x 1500 |
| Leila Haddad (Structural engineer) | 4 / 5 | 1200 x 1500 |

## 3D model stills

The massing model's still (shown before it loads, without WebGL, with reduced motion and when
the site is opened from disk) is an SVG drawn by `js/drawings.js` from the same layout as the
3D scene, so it needs no file. If you prefer a rendered still, capture one per page and mode
with `engine/three/tools/render-fallback.md` (open any page with `?capture` and call
`window.atriumScenes[0].snapshot("image/webp", 0.86)`), then replace the SVG with an
`<img class="scene__fallback">` of the same ratio.

| Page | Figure | Ratio |
| --- | --- | --- |
| Home hero | `.hero__stage` | fills the hero (about 16 / 10 on desktop, 1 / 1 on a phone) |
| Project pages | `.project-intro .scene` | 16 / 11 |
