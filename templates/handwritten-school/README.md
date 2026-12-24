# Wren Lane School: a handwritten primary school template

A site for a small primary school, written for parents choosing one: squared exercise-book paper, a teacher's blue
felt-tip for notes, rings, ruler lines and arrows, sunflower sticky notes, masking tape on every photograph, and
children's crayon drawings made in code. Mali (a rounded marker hand) for headings, Gochi Hand for the teacher's
notes, Atkinson Hyperlegible for everything people need to read (never handwriting for paragraphs, buttons or form
labels). Graphite boxes with a hard offset shadow, like card cut out and stuck down. Day (paper) and night (navy
paper under a desk lamp) themes. Wren Lane is an invented sample school; every name, time, menu and date is sample
content.

## Pages

- `index.html`: hero (headline beside a child's crayon drawing of the school and the next open morning on a sticky
  note), a day at Wren Lane, our classes, on the fridge, lunch this week, term dates, book a visit.
- `admissions.html`: starting school: five steps, a first-day packing list and the questions parents ask.
- `404.html`: "This page has gone home early".

## The signature: the paper aeroplane

In "A day at Wren Lane" a paper aeroplane flies down a looping dotted path through the school day as you scroll,
from doors open at 8:45 to home time, turning to follow the path and leaving a blue felt-tip line behind it; each
stop it passes gets a sunflower dot and the current one lifts (Motion `scroll()`, transform only). The path is built
from the real positions of the stops, so it fits any copy length and rebuilds on resize. On arrival the hero's crayon
drawing of the school draws itself stroke by stroke and colours in, the ring goes round "our" and the open-morning
sticky note flaps down onto the corner (anime.js).

## Scroll-driven motion (Motion)

Each section's parts rise 20 px and fade in once (Motion `inView`, about 400 ms, 60 ms apart) and the felt-tip marks
draw themselves. One scroll-linked behaviour per section: the hero drawing lifts away slower than the words while the
sticky note swings, the aeroplane flies the day, the fridge pieces drift and tilt on their tape, the key-date cards
rise at different speeds after the planner's terms are highlighted, and the visit sheet settles square. Under
reduced motion everything is drawn and placed at once and the day shows its full blue line.

## Working parts

- Classes: seven coats on pegs as an accessible tab list (arrow keys, Home, End); the chosen coat swings and its
  card shows the teacher, this term's topic and three things the class is learning.
- Lunch: Monday to Friday tabs, opening on today; vegetarian dishes ringed in green.
- Term dates: a year planner where terms are highlighted, half terms ringed and today marked; the next key dates
  and the days until the next holiday are worked out from the visitor's clock.
- Book a visit: the next four open mornings (Thursdays in term time, skipping half terms and training days),
  validation, and a "thank you" sticker with the booking read back. It sends nothing: connect it in `js/home.js`.
- Starting school: a packing list whose ticks are drawn in green felt-tip and remembered on this device
  (localStorage, wrapped in try/catch).

## Edit in one place

`js/content.js`: the school, the day, the seven classes, lunch, term dates and training days, the open-morning day
and time, the admissions steps, the packing list and the questions. Drawings in `js/drawing.js`; colours and type in
`css/theme.css`; layout in `css/site.css`; page copy in the HTML.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step; deploy the folder to any static host.

## Stack

Plain HTML, CSS and ES modules on the Cardzo engine tokens and theme toggle. Motion 14.6.0 (UMD, `vendor/motion/`) for
reveals, scroll links and UI motion; anime.js 4.5.0 (ESM, `vendor/anime/`) for the crayon drawing, felt-tip marks and
the planner highlighter. Fonts: Mali, Gochi Hand and Atkinson Hyperlegible, OFL, self-hosted in `fonts/`. An SVG
turbulence filter gives drawings a waxy crayon edge. No glows or gradients (the squared paper and ruled lines are
drawn with CSS background lines).

## Images

Four Pixabay demo photographs (see `IMAGES.md` and `NOTICE.md`); the rest is drawn in code.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.
