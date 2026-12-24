# Linewise: a handwritten journal app template

A landing page for a journaling app that asks for one handwritten line a day: dot-grid notebook paper, blue-black
fountain-pen ink, a peach highlighter swiped behind two or three words, pencil notes with curved arrows, washi tape
and thin ink rules. Nanum Brush Script for headlines, Nanum Pen Script for the journal entries and notes, Instrument
Sans for everything people need to read (never handwriting for paragraphs, buttons or form labels). Day (paper) and
night (ink-blue paper by a reading lamp) themes. Linewise is an invented sample app; every entry, prompt and price is
sample content.

## Pages

- `index.html`: hero (headline beside a phone where today's line is being written), try it, a year of lines, what's
  inside, prompts (the card shuffle), private by default, pricing, see you tomorrow.
- `prompts.html`: the prompt library, filtered by circling a theme, with copy buttons.
- `404.html`: "A blank page", with a line written in by the nib.

## The signature: write today's line

Type a sentence in "Try it right now" and press Write it in (or Enter): it is written onto the right-hand notebook
page letter by letter in the app's hand while a fountain-pen nib rides along the end of the ink (anime.js). The same
effect writes the hero's sample line into the phone and the 404's line. Nothing is sent anywhere.

## Scroll-driven motion (Motion)

Each section's parts rise 20 px and fade in once (Motion `inView`, about 400 ms, 60 ms apart) and the marker swipes
and pen marks go on. One scroll-linked behaviour per section: the phone tips upright and lifts as you leave the hero,
the notebook settles flat, the 365-dot year fills in day by day as you scroll through it (and stays filled) while the
count runs and the three opened days light up as the fill reaches them, the app screen grows to full size as its
annotations draw their arrows, the prompt deck rises, the padlock turns, the plans rise and "See you tomorrow." is
written in and straightens. Under reduced motion everything is shown finished: the year full, lines written, no
shuffle loop.

## The prompt deck

The owner's card shuffle pattern: the deck fans out, closes, then the top card slides off and tucks under, three
times, on a calm loop. It pauses when off screen, when the tab is hidden, under the pointer or with focus inside;
Previous, Pause and Next always work; only the top card is exposed to screen readers.

## Working parts

- Early access forms (hero and final) with validation and a confirmation (sample: nothing is sent).
- Pricing: monthly or yearly switch with the real yearly saving and per-month price worked out.
- Prompts page: theme filter (a teal ring is drawn round the chosen theme), copy to clipboard with a fallback message.
- Today's date, yesterday's date and the phone's clock come from the visitor's device.

## Edit in one place

`js/content.js`: the app, the hero's sample line, moods and their inks, the three opened days, the features round the
app screen, the deck's prompts, the full prompt library, the privacy list and the plans. Doodles in `js/doodles.js`;
colours and type in `css/theme.css`; layout in `css/site.css`; page copy in the HTML.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step; deploy the folder to any static host.

## Stack

Plain HTML, CSS and ES modules on the Cardzo engine tokens and theme toggle. Motion 14.6.0 (UMD, `vendor/motion/`) for
reveals, scroll links, the card shuffle and UI motion; anime.js 4.5.0 (ESM, `vendor/anime/`) for handwriting, the nib
and pen-line drawing. Fonts: Nanum Brush Script, Nanum Pen Script and Instrument Sans, OFL, self-hosted in `fonts/`.
No glows or gradients (the dot grid and ruled lines are CSS background patterns).

## Images

None: everything is drawn in code (see `IMAGES.md`).

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.
