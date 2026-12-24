# Dispatch: an editorial newsletter template

Dispatch is a home for a weekly email newsletter, in the Editorial style of a newspaper front page: a heavy
grotesk masthead set edge to edge, ink rules between everything, a text serif for reading, small caps for
datelines, and one bus-stop yellow used only as a highlighter, a button and one band. The sample newsletter,
Night Bus, its editor, routes, letters and figures are invented sample content.

## What you get

- **Home** (`index.html`): top line with issue number and date; the masthead and a strapline; the pitch
  with a sign-up form beside this week's issue set as a printed letter with a drop cap; "Inside every issue"
  in four ruled columns; the archive with topic filters (and an empty state); a night video band with a
  three-column excerpt; reader mail; who writes it; a yellow sign-up band; footer.
- **Issue** (`issue.html`): a full issue with a reading progress bar, dateline, display headline, standfirst,
  photo, a side column, a pull quote, a small timetable chart, three links and reader mail.
- **404** (`404.html`).
- Sign-up forms with empty, invalid and done states (front end only: connect them to your email tool).
- Light (the day edition) and dark (the night edition): follows the system, with a toggle that remembers.

## Motion

- Signature: the highlighter. Each marked phrase is swept with a yellow marker stroke, word by word, left to
  right, as it reaches the reading zone of the screen (CSS transitions, started by script). Without script
  the phrase is simply highlighted.
- Masthead: the two words rise out of the rule in turn, then the front-page columns follow (anime.js, once).
  The masthead is sized to fill the column exactly at every width.
- Archive filter rows settle in (Motion); timetable bars grow once on the issue page (anime.js).
- The night video plays only while on screen, muted and inline, with a poster; it never plays under reduced
  motion.
- Transform and opacity only. Reduced motion: marks shown at once, no travel.

## Quick start

1. Edit the copy in `index.html`, `issue.html` and `404.html`. Wrap any phrase in
   `<mark class="mk" data-mark>...</mark>` to give it the highlighter.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000) to see the motion. Opened from
   disk, every page still reads in full.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).
4. Point the forms (`[data-signup]` in `js/site.js`) at your newsletter provider's sign-up endpoint.

## Customising

- Colours and type: `css/theme.css` (palette "dispatch", type "dispatch"). `--mark` is the highlighter.
- Layout: `css/site.css`. Media: `IMAGES.md` lists every photo and the video, with how they were graded.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion
14.6.0 and anime.js 4.5.0 vendored (no CDN). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Bricolage Grotesque and Newsreader (SIL Open Font License 1.1). Photos and video: Pixabay (demo
content, see `IMAGES.md`). Template by Cardzo, released under the MIT licence in `LICENSE`.
