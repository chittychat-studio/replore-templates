# Solenne: an Aurora wellness brand template

A shop landing page for a small botanical wellness brand: herbal tonics, bath soaks and body oils. Aurora style done
warm and daylit: soft fields of honey, sage, apricot and sky light drift behind the content, and every product sits in
a tall arched window with its own light behind it. Light and dark themes ("morning room" and "night garden").
Solenne is an invented sample brand; every name, price and address is sample content.

## Pages

- `index.html`: the landing page. Hero ("Light, bottled." with three arched product windows), ingredient index,
  Mix your light (the blend builder), the evening ritual film, the shelf with a Morning and Evening filter and a sample
  bag, refill plans, journal, questions, sign-up.
- `product.html`: the Evening Tonic product page (one bottle or refill, quantity, add to bag, facts, what is in it).
- `404.html`: the not-found page.

## The signature: Mix your light

Pick up to three of six botanicals. Each one has a colour of light; its pool of light swells into the arched vessel
and the pools rearrange (one fills the window, two lean apart, three make a loose triangle) with a soft spring. The
blend gets a name from the hour and the plants ("Morning, golden and green") and points to the closest bottle on the
shelf. Built with anime.js; the vessel turns very slowly while it is on screen.

## Edit in one place

- `js/content.js`: products (name, size, price, photo, hour, shelf height), the six botanicals (name, origin, note,
  colour of light) and the refill discount. The shelf, the ingredient index, the blend builder, the plan prices and
  the product page read from it.
- Page copy lives in the HTML files, section by section, with a comment above each section.
- Colours and type: `css/theme.css` (light and dark palettes, the light colours `--l-*`, the fonts).

## Quick start

Serve the folder over http (ES modules do not load from `file://`):

```
python -m http.server 8080
```

then open http://localhost:8080. No build step, no install. Deploy the folder as it is to any static host.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens (`engine/tokens/base.css`) and its theme toggle
(`engine/motion/view-transitions.js`). Motion 14.6.0 (UMD, `vendor/motion/`) runs UI motion: the drift of the light
fields, entrances, filter and plan changes. anime.js 4.5.0 (ESM, `vendor/anime/`) runs the sequences: the hero opening
and the blend builder. Transform and opacity only; with reduced motion the light stops drifting, sequences are
skipped and the ritual film shows its poster.

Fonts: Gloock (display) and Hanken Grotesk (text), both OFL, self-hosted in `fonts/`.

## Images

The photographs and the steam film are Pixabay demo media (see `IMAGES.md` and `NOTICE.md` for each ID and author).
Replace them with your own photos before you publish. The light fields, arches and favicon are CSS and SVG.

## Credits and licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.
