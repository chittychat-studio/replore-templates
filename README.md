# Replore Templates

116 finished website designs, free and open source. Browse them, try them live and download them at
**[replore.cardzo.co.in/templates](https://replore.cardzo.co.in/templates/)**.

![Three of the templates](site/preview.webp)

## Use one

1. Pick a template on the site and press **Download**, or copy its folder from [`templates/`](templates/).
2. Most are plain HTML, CSS and JavaScript with no build step. Open a terminal in the folder, run
   `python -m http.server` and go to `http://localhost:8000`. The Next.js and Astro ones say what to run in their README.
3. Put your own words and pictures in. Each template's page has a prompt you can paste into your AI to do it with you.

Every template folder has a `README.md` (pages, where to edit), `IMAGES.md` (where each picture came from) and `NOTICE.md`
(fonts and libraries).

## Licence

- **Code:** [MIT](LICENSE). Use it for your own sites, client work or a product you sell.
- **Photos and clips:** not MIT. They are demo pictures from Pixabay and Pexels, under those sites' own licences: fine
  inside a finished website, not to be handed out or sold on their own. `templates/surreal-perfume` also has AI-made demo
  pictures. Swap in your own before you launch.
- **Fonts and libraries:** each keeps its own licence (SIL OFL, MIT), listed in each `NOTICE.md`.

Brands, people, prices and quotes in the templates are invented. The templates come without warranty.

## What is in this repo

| Folder | What it is |
| --- | --- |
| `templates/` | The templates, one folder each |
| `engine/` | The shared base they were built on: colour and type tokens, motion helpers, three.js scenes |
| `site/` | The gallery (Astro). `cd site && npm install && npm run build` |
| `tools/` | `make_zips.py`, which builds the downloads |

Found a bug or want to add a template? Open an issue or a pull request.
