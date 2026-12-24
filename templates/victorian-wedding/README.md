# Hollowmere Hall: a Victorian wedding venue template

A site for a wedding venue, set the way a Victorian letterpress stationer would set it: ivory card, warm ink, antique
gold, dusty rose and deep moss used flat like printing inks; a Bodoni didone in capitals with its italic for
flourishes, Cormorant Garamond for reading; gold hairline double rules, corner pieces, a rosette rule and oval
cabinet-card mats with captions under every image. Day (ivory) and candlelit (dark) themes. Hollowmere Hall is an
invented sample venue; every capacity, price, date and address is sample content.

## Pages

- `index.html`: hero (an announcement over an engraving of the glasshouse that draws itself), Chapter I the rooms,
  II the order of the day, III compose your invitation, IV seasons and tariff with an estimate, V a photograph band,
  VI visit.
- `dates.html`: a month calendar (April to October 2027) with open, held and taken dates, a date passed on from the
  invitation, and an enquiry letter with error and sent states.
- `404.html`: "Lost in the rose garden".

## The signature: compose your invitation

Type two names, pick a date, a room and one of three wordings, and the invitation card resets live in the house type.
Seal the envelope and the card drops into an envelope, the flap folds over and a wax seal with your initials is
pressed (anime.js timeline); a link then asks whether that date is free on the dates page.

## Scroll-driven motion (Motion)

Every section reveals once with Motion's `inView` (rise 20 px and fade, 400 ms, children staggered 60 ms), and the
ornaments draw themselves as they arrive. One scroll-linked behaviour per section with Motion's `scroll()`: the hero
announcement lifts away faster than the engraving, room photographs drift inside their oval mats, the arched photo
rises against the programme, the invitation stage settles, the estimate slides in beside the tariff and the band
pushes slowly through the glasshouse aisle. Transform and opacity only, no scroll-jacking; under reduced motion
everything is drawn and placed at once.

## Edit in one place

`js/content.js`: the venue, the three rooms (name, photo, note, capacities), the order of the day, the seasons, days
and tariff, the price per guest, the invitation wordings, the 2027 diary (open, held, taken) and viewing hours.
Drawings live in `js/engraving.js`; inks and type in `css/theme.css`; page copy in the HTML.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step; deploy the folder to any static host. The enquiry form is a sample
that sends nothing; connect it in `js/dates.js`.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens and theme toggle. Motion 14.6.0 (UMD, `vendor/motion/`)
for reveals, scroll links and small UI motion; anime.js 4.5.0 (ESM, `vendor/anime/`) for line drawing and the
sealing timeline. Fonts: Bodoni Moda and Cormorant Garamond, OFL, self-hosted in `fonts/`. No glows or gradients.

## Images

Five Pixabay demo photographs, graded warm (see `IMAGES.md` and `NOTICE.md`); the rest is drawn in code.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.
