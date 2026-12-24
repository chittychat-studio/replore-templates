# Fieldline: Aurora SaaS landing template

A landing site for a progressive-delivery SaaS (feature flags, gradual rollouts, a kill switch), in the Aurora style
at full strength. The hero is a live night sky drawn in WebGL with the colours of a real aurora: an oxygen-green
curtain with fine rays, a crimson crown above it, a blue hem below, all mirrored in still water. The light is the
product: the console's rollout slider spreads it across the sky, and the kill switch drops it to the horizon.
Light ("blue hour") and dark ("night") themes, phone to desktop. Sample brand: Fieldline (fictional).

## Pages

- `index.html`: hero (headline on the water, a working rollout console), 01 a release hour by hour (a sticky meter
  of 100 rays lights up stop by stop as you scroll: 1, 5, 25, 100 percent), 02 the kill switch (a night band whose
  light falls when you flip it, with a live log), 03 the flags ledger (table with filter), 04 code in three
  languages with copy, 05 a pricing calculator (one slider, monthly or yearly), 06 a closing band over an aurora
  video with a sign-up form.
- `changelog.html`: dated entries with tags, a tag filter with an empty state, a subscribe form with states, and a
  small ray meter on each entry showing how far that change has rolled out.
- `404.html`: "This page is at zero percent": every ray dark until you roll it out anyway.

## Edit the content

- Headlines and paragraphs: in the HTML pages, one commented block per section.
- Data behind the working parts: `js/content.js` (hero flag and audience, the flags ledger, the code samples, the
  pricing rules and plan lists, the changelog entries).
- Colours and fonts: the top of `css/site.css` (`--au-green`, `--au-crimson`, `--au-blue` and the theme roles).
- The sky: `js/aurora.js` (curtain height, slope, ray density, the night and blue-hour colours).

## Quick start

1. Edit `js/content.js` and the HTML pages.
2. Serve the folder over http to see the motion (ES modules do not load from `file://`):
   `python -m http.server 8000`, then open http://localhost:8000. From disk, the pages still read in full.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command, the output
   folder is the template folder).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers.
- The sky: one WebGL fragment shader, no library. It renders at reduced resolution, pauses off screen and in hidden
  tabs, and draws a single still frame under reduced motion. Without WebGL a CSS gradient sky stands in.
- anime.js 4.5.0 (MIT) for the signature sequence: the light sweeping in, the headline rising, the kill switch
  collapse and the theme change of the sky.
- Motion 14.6.0 (MIT) for UI motion: ray meters, release stops, the ledger filter, prices, entrances.
- The Cardzo engine (`engine/`): base tokens, reset, focus.
- Fonts: Geologica (display), Onest (text), Martian Mono (numbers and code), SIL Open Font License, self-hosted.

Motion is transform and opacity only and uses real time. Under reduced motion the sky stands still, meters and
prices change instantly and the video stays on its poster.

## Theme

The page follows the visitor's system setting, and the header button switches night and blue hour (remembered on
that device). The sky itself changes colour with the theme.

## Credits

See `NOTICE.md` (libraries, fonts, Pixabay media with IDs and SHA-256) and `IMAGES.md` (every image slot). The
photo and video are demo content. Sample content: Fieldline, its flags, figures and prices are fictional.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files keep their own licences.
