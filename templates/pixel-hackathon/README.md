# Shipyard 48: a Pixel Art hackathon template

A landing site for a weekend hackathon, in daylight pixel art: an 8-bit sky, cream panels, navy ink, tomato, sun
and grass, square corners, 4px borders and hard offset shadows. A tall pixel display face for headings, a plain sans
for reading and a mono for times. Day (light) and night (dark) themes: at night the harbour lights up, the stars
come out and the crane lamps blink. Shipyard 48 is an invented sample event; every name, prize, time and address is
sample content.

## Pages

- `index.html`: hero (the name over a working pixel harbour, with a live countdown to the doors), Stage 01 the
  brief, Stage 02 the 48 hours, Stage 03 the tracks as cartridges, Stage 04 the kit list as an inventory, Stage 05
  team registration, Stage 06 questions, footer with the venue.
- `schedule.html`: the full schedule with day tabs (Fri, Sat, Sun), filters (meals, talks, deadlines), an empty
  state, and a floor plan of the venue that lights the room where the chosen row happens.
- `404.html`: "Berth empty", a little ferry drifting on pixel waves.

## The signature: the harbour and the 48-hour clock

The hero is a pixel harbour drawn on a tiny canvas and scaled with whole pixels: two cranes lift containers between
the quay and a moored boat, people walk the quay, gulls flap, clouds drift and the water shimmers, all in steps at
10 frames a second. In Stage 02 the same harbour sits in a window beside the timetable. Scroll the timetable (or
pick a row) and the clock ticks hour by hour to it (anime.js, one step per hour): the sky turns from day to dusk
to night, the sun and moon move along their arc, the sheds light up and a 48-segment bar fills.

The other moments: the title blocks drop in by steps, a cartridge slides into the console and the screen boots with
a stepped wipe, the inventory remembers what you packed (on this device only), and the registration form prints a
crew ticket when it validates.

## Edit in one place

`js/content.js`: the event (name, start time, venue, email), the schedule (hour, title, kind, room, note), the four
tracks (name, colour, sprite, challenge, detail, sample prize), the kit list and the questions. The countdown, the
clock, the cartridges, the inventory, the form and the schedule page all read from it.
`js/pixels.js` holds every sprite as a 16 x 16 character map; `js/harbour.js` draws the harbour. Colours and fonts
live in `css/theme.css`. Page copy (headings and intros) is in the HTML.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step; deploy the folder to any static host. The form is a sample: it
validates and shows the crew ticket but sends nothing. Connect it in the form's submit handler in `js/site.js`.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens and theme toggle. anime.js 4.5.0 (ESM, `vendor/anime/`)
runs the stepped sequences; Motion 14.6.0 (UMD, `vendor/motion/`) runs entrances, presses and the toast. The harbour
is a plain 2D canvas, paused when off screen or in a background tab. Transform and opacity only; under reduced
motion the harbour is one still frame, nothing drops in and the clock jumps straight to the hour.
Fonts: Jersey 10 (display), IBM Plex Sans (text), IBM Plex Mono (labels and times), all OFL, self-hosted in
`fonts/`. Pixel Art is not a glow or gradient style: every colour is flat.

## Images

All pixel art drawn in code; no photos (see `IMAGES.md`).

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.
