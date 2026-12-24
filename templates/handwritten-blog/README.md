# Small Hours: a Handwritten template for a personal blog

A personal blog that lives on a page of a lined notebook: pale rules that the text sits on, a red margin line
with handwritten notes in the margin, graphite pencil marks and one blue ballpoint. Handwriting is used only for
the name, headings and notes; essays are set in a book serif for long reading. The blog, its writer and every
essay are fictional samples.

**Light and dark:** unlike the poster sibling, this template has both. Day is the notebook on a desk; night is
the same notebook under a lamp (dark blue-grey paper, chalky pencil, pale blue ink). It follows the system, and
the toggle remembers the choice.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): the name written and ringed in pencil with notes around it, the latest entry with
  a taped photo, the contents (eight sample posts with dotted leaders and dates) filtered by topic, a hand-drawn
  "now" box with a crossed-out first try, a short about with a doodle instead of a portrait, and the Sunday
  letter sign-up with error and thank-you states.
- **Essay** (`post.html`): a full sample essay with margin notes beside the paragraphs they comment on, a
  highlighted line, a crossing-out with its correction, taped photos, a pull quote, a footnote and links on.
- **404** (`404.html`): "This page was torn out".
- Phone to wide desktop (margin notes move inline on phones), keyboard friendly, reduced motion respected.

## Signature motion

- **The pencil writes the name (anime.js):** a small pencil moves across the title and each letter appears
  under its tip; then a loose ellipse rings the name and the arrows, the question mark and the blue underline
  are drawn, and the notes are written in. Wall-clock timing; under reduced motion everything is drawn at once.
- **Circling a topic (anime.js):** choosing a topic circles it in blue ballpoint and strikes through every post
  that is not about it in pencil; choosing "everything" lifts the strikes.
- **Drawn on arrival:** the now box, the doodle, the letter underline, the essay's margin arrows draw once when
  they reach the screen; the taped photos on the essay settle from a tilt (Motion).

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`): `python -m http.server 8080`, then open
   http://localhost:8080.
2. Edit the words in `content.js` and the essay in `post.html`; colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: blog name, menu, topics, the contents list (title, date, topic, minutes, link), the "now" lines
  (a line can carry a crossed-out `was`) and footer.
- `post.html` is a sample essay: copy it for each new post. A margin note is a `<span class="aside">` placed at
  the start of the paragraph it belongs to; `<span class="hl">` highlights, `<span class="crossed">` with a
  following `<span class="fixed">` makes a correction.
- The line height is 32px so text sits on the rules; keep `--line` in `css/site.css` and the rule spacing equal.

## Stack

Plain HTML, CSS and ES modules, no build step. anime.js 4.5.0 (drawing and the writing sequence) and Motion
14.6.0 (arrivals) are vendored in `vendor/`. The Cardzo engine's base tokens and theme toggle are in `engine/`.
Fonts self-hosted (Kalam, Literata). No trackers, no runtime CDN. NOTICE.md lists every third-party file with
its licence and SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences (NOTICE.md).
The photographs are Pixabay demo content (IMAGES.md). All copy and names are samples.
