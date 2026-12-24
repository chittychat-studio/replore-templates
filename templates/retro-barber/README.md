# The Brass Chair: a Retro barbershop template

A site for a three-chair neighbourhood barbershop, in a restrained late-1970s look: putty paper with fine grain, a
thin inset frame round the page like an old shop card, tall condensed capitals, flat mustard, oxblood and teal discs
behind duotone photos, zigzag and arc ornaments, and a striped barber pole. Light ("shop card") and dark ("after
hours") themes. The Brass Chair is an invented sample shop; every name, price, address and number is sample content.

## Pages

- `index.html`: open-now strip, hero, the price board, the three chairs, Book a chair (the booking counter), the
  chair step by step (film and photo), the door sign with hours and address, gift cards, footer.
- `services.html`: every service in tables with notes, time and price, and the house rules.
- `404.html`: the not-found page, with its own barber pole.

## The signature

- **The ticket printer.** Choose a service, a barber, a day and a time (taken times are crossed out), add a first
  name, and a perforated ticket feeds out of the counter slot in three jerks and gets a red BOOKED stamp (anime.js).
  It is a sample: nothing is sent anywhere. Wire the form to your booking tool to make it real.
- **The barber pole** turns slowly and speeds up while you scroll, then settles back (Motion).
- The open-now strip, the door sign (OPEN or CLOSED, today's row marked) and the footer read the visitor's clock
  against the hours in `js/content.js`. The sign swings on its string once when it comes into view.

## Edit in one place

`js/content.js` holds the opening hours, every service (group, name, minutes, price, note) and the three barbers
(name, chair, what they are known for, working days, photo). The price board, the booking counter, the hours on the
sign and strip, and the services page all read from it. Page copy lives in the HTML, one commented block per section.
Colours and fonts: `css/theme.css`.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step and no install; deploy the folder to any static host.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens (`engine/tokens/base.css`) and its theme toggle.
Motion 14.6.0 (UMD, `vendor/motion/`) for UI motion: the pole, entrances, the slot grid. anime.js 4.5.0 (ESM,
`vendor/anime/`) for sequences: the hero lines and the swipe under SHAVES, the swinging sign, the ticket.
Transform and opacity only; with reduced motion the pole stands still and the ticket and sign appear at once, and the
film shows its poster. Fonts: Antonio (display) and Mulish (text), OFL, self-hosted in `fonts/`.

## Images

Duotone Pixabay demo photos and one short black-and-white film (see `IMAGES.md` and `NOTICE.md`). No faces. Replace
them with photos of your own shop before you publish.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.
