# Stillwater: Aurora meditation app template

A landing site for a meditation and sleep app, in the Aurora style: very soft light fields drift
behind centred serif statements and change hue down the page, and the page breathes with you. Light ("dawn") and dark ("night") themes,
phone to desktop. Sample brand: Stillwater (fictional).

## Pages

- `index.html`: a centred hero over a wide aurora video with the breathing ring on it, the practice (a
  guided 4, 4, 6 breath you can start), three ways in as numbered rows with big rounded photos, the
  evening log on a phone, a member quote, two plans with a monthly or yearly switch, numbered
  questions, footer.
- `sessions.html`: the session library with filters, search, an empty state and a now-playing bar.
- `404.html`: "This page drifted off", with a breathing ring.

## Edit the content

Every word, price, session, breathing pattern and image path lives in **`content.js`**. Edit it and
reload. The breathing pattern is `breath: { inhale: 4, hold: 4, exhale: 6 }` (seconds).

Colours and fonts: `css/theme.css` (light and dark tokens, plus the four light-field colours).
Layout: `css/site.css`. Motion: `js/motion.js`.

## Quick start

1. Edit `content.js`.
2. Serve the folder over http to see the motion (ES modules do not load from `file://`):
   `python -m http.server 8000`, then open http://localhost:8000. From disk, every page still renders
   in full, without motion.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command,
   output folder is the template folder).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers.
- Motion 14.6.0 (MIT) for UI motion: the aurora's drift, the hero's first rise, section entrances.
- anime.js 4.5.0 (MIT) for the signature breath timeline.
- The Cardzo engine (`engine/`): base tokens, reset, focus and the light/dark switch.
- Fonts: Instrument Serif (display) and Outfit (text), both SIL Open Font License, self-hosted in `fonts/`.

Motion is transform and opacity only, uses real time, pauses off screen, and under reduced motion
the aurora and rings stand still (the practice still steps through the words).

## Theme

The page follows the visitor's system setting, and the button in the header switches light and
dark (remembered on that device). Both themes are designed: dawn has pale mist with pastel light
fields; night has deep blue with teal, green and rose aurora and a faint star grain.

## Credits

See `NOTICE.md` (libraries, fonts, Pixabay media with IDs and SHA-256) and `IMAGES.md` (every image
slot). Sample content: Stillwater, its members, sessions and prices are fictional.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files keep their own licences.
