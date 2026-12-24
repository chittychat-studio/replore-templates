# Morrow: Aurora AI assistant template

A landing site for a personal AI assistant, in the Aurora style: tall curtains of northern light hang over the hero,
and when the assistant answers, the light answers with it. Light ("daylight") and dark ("polar night") themes, phone
to desktop. Sample brand: Morrow (fictional).

## Pages

- `index.html`: an asymmetric hero (headline bottom left, a live exchange on the right that streams in and takes
  follow-up questions), a day with Morrow (a sticky clock, sky and list that follow four moments from 07:40 to 22:00),
  ask it like a person (four tabs, one exchange each), a full-bleed private-by-default band over a night aurora loop,
  a ledger of what it reads, a pricing comparison table, and a working sample question field.
- `privacy.html`: the data policy as a long read with sticky contents, a storage table and a delete switch with a
  confirm state.
- `404.html`: "Morrow looked everywhere", the assistant offering three places you might mean.

## Edit the content

Copy lives in the HTML pages, one commented block per section. The sample answers for the hero follow-ups and the
closing question field live in `js/site.js` (`FOLLOW` and `ANSWERS`).
Colours and fonts: `css/theme.css` (light and dark tokens, plus the four curtain colours `--c-mint`, `--c-glacier`,
`--c-honey`, `--c-sea`). Layout: `css/site.css`. Motion: `js/site.js`.

## Quick start

1. Edit the HTML pages.
2. Serve the folder over http to see the motion (ES modules do not load from `file://`):
   `python -m http.server 8000`, then open http://localhost:8000. From disk, every page still reads in full,
   without motion.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command, the output folder
   is the template folder).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers.
- anime.js 4.5.0 (MIT) for the signature: words stream into the answer while each curtain flares in turn.
- Motion 14.6.0 (MIT) for UI motion: the curtains' slow sway, first rise, entrances, the clock's digit change, tabs.
- The Cardzo engine (`engine/`): base tokens, reset, focus and the light/dark switch.
- Fonts: Bricolage Grotesque (display), Figtree (text) and Martian Mono (times), SIL Open Font License, self-hosted.

Motion is transform and opacity only and uses real time. Under reduced motion the curtains stand still, answers
appear whole and the video stays on its poster.

## Theme

The page follows the visitor's system setting, and the button in the header switches light and dark (remembered on
that device). Daylight is warm paper with pastel curtains; polar night is deep blue-green with bright curtains and
stars.

## Credits

See `NOTICE.md` (libraries, fonts, Pixabay media with IDs and SHA-256) and `IMAGES.md` (every image slot). The photos
and video are demo content. Sample content: Morrow, its people, prices and conversations are fictional.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files keep their own licences.
