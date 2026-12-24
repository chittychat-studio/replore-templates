# Cardzo template engine

The shared base under every template in the gallery: colour tokens, type pairings, native
motion helpers and a kit of three.js scenes. Plain ES modules and CSS, no build step, no runtime
dependency except the vendored three.js. Copy the `engine/` folder into a template; never load it
from a CDN.

Open `demo/index.html` (served over http, not from disk) to see every part working.

## Quick start

1. Copy `engine/` into the project (for Next.js, into `src/engine/`; the CSS can live in `public/`
   or be imported).
2. On `<html>`, choose a palette and a type pairing: `data-palette="cobalt" data-type="editorial"`.
   Add `data-theme="dark"` to force dark; leave it off to follow the OS.
3. Load `tokens/base.css`, then one file from `tokens/themes/` and one from `tokens/type/`, then
   `motion/motion.css` (and `marquee.css`, `three/scene.css` if used).
4. Import only the helpers you use. Each one returns a cleanup function, and each module also
   exports `cleanup()` that stops every instance it started.

## Plain HTML

```html
<html lang="en" data-palette="forest" data-type="gazette">
<script>document.documentElement.classList.add("js")</script>
<link rel="stylesheet" href="engine/tokens/base.css">
<link rel="stylesheet" href="engine/tokens/themes/forest.css">
<link rel="stylesheet" href="engine/tokens/type/gazette.css">
<link rel="stylesheet" href="engine/motion/motion.css">
<link rel="stylesheet" href="engine/three/scene.css">
<h1 class="display" data-split="lines">Night ferry, every forty minutes</h1>
<figure class="scene" data-scene="wave-grid"><img class="scene__fallback" src="wave.webp" alt=""></figure>
<script type="module">
  import { revealText } from "./engine/motion/split-text.js";
  import { mountAll } from "./engine/three/runner.js";
  revealText(); mountAll();
</script>
```

The `js` class line lets split headings wait for the script without ever hiding content if it
fails. Serve the page over http: browsers do not load ES modules from `file://` (the fallback
image and all CSS still work there).

## Next.js (App Router)

Import the CSS once in `app/layout.tsx` (`import "@/engine/tokens/base.css"`, then the theme and
type files; their font `url()`s resolve relative to the CSS file, so keep `engine/fonts/` next to
`engine/tokens/`). Put motion and scenes in a client component:

```tsx
"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const fig = useRef<HTMLElement>(null);
  useEffect(() => {
    let handle: { destroy(): void } | undefined, gone = false;
    import("@/engine/three/runner.js").then(({ mountScene }) => {
      if (!gone) handle = mountScene(fig.current!, { scene: "particle-field-morph", options: { text: "Aurora" } });
    });
    return () => { gone = true; handle?.destroy(); };
  }, []);
  return <figure ref={fig} className="scene"><img className="scene__fallback" src="/hero.webp" alt="" /></figure>;
}
```

Every module is safe to import during server rendering: nothing touches `window` until a
function is called. The scene modules import `three/vendor/three/three.module.js` by relative
path, so the bundler code-splits three.js into the lazy chunk. If the app already depends on the
npm `three` package, replace the import in `three/kit.js` with `import * as THREE from "three"`
(and the GLTFLoader import in `product-turntable.js`) so it is bundled once; pin the same
version, 0.186.1.

## Astro

```astro
---
import "../engine/tokens/base.css";
import "../engine/tokens/themes/plum.css";
import "../engine/tokens/type/editorial.css";
import "../engine/motion/motion.css";
import "../engine/three/scene.css";
---
<h2 data-split="lines">The long table on Rua das Flores</h2>
<figure class="scene" data-scene="glass-blob"><img class="scene__fallback" src="/glass.webp" alt="" /></figure>
<script>
  import { revealText } from "../engine/motion/split-text.js";
  import { mountAll } from "../engine/three/runner.js";
  revealText(); mountAll();
</script>
```

Set `data-palette` and `data-type` on `<html>` in the layout. With view transitions between
Astro pages, call the helpers again on `astro:page-load` and run the cleanups on
`astro:before-swap`.

## Every module

### tokens/

| File | What it is |
| --- | --- |
| `base.css` | Reset; fluid type scale (`--text-small` to `--text-monument`, five working sizes); fluid spacing (`--space-3xs` to `--space-3xl`); radii (controls square by default); two shadows, only for floating things; container widths and `--gutter`; motion curves and durations; focus ring, selection, caret, scrollbar and link underline from the palette; `.display`, `.lead`, `.button`, `.input`, `.container`, `.sr-only`, `.skip-link`; reduced-motion defaults. |
| `themes/*.css` | Twelve palettes, each with light and dark: ink, terracotta, forest, cobalt, citrus, plum, sand, graphite, coral, mint, ember, glacier. Roles: `--bg`, `--surface`, `--surface-2`, `--ink`, `--muted`, `--accent`, `--accent-ink`, `--accent-text`, `--field`, `--field-ink`, `--border`, `--focus`. Scoped by `data-palette`, so any section can use another palette. |
| `type/*.css` | Twelve pairings, fonts self-hosted from `fonts/`: editorial (Fraunces, Instrument Sans), gazette (Newsreader, Schibsted Grotesk), studio (Bricolage Grotesque, Figtree), poster (Archivo condensed and normal width), precise (Funnel Display, Funnel Sans), warm (Young Serif, Public Sans), plus the six below. Scoped by `data-type`. Which template owns each pairing: the registry in `../GALLERY.md`. |
| `check_contrast.py` | Python standard library. Checks every role pair in every theme, light and dark, against WCAG AA. Run `python tokens/check_contrast.py`; exits 1 on any failure. |

The six pairings added for batch 2, one per template:

- `ledger` (Source Serif 4, Hanken Grotesk): calm and trustworthy; a display-size serif over a grotesk with tabular figures by default, so money lines up. For ledger-fintech.
- `relay` (Host Grotesk, Martian Mono): sturdy and technical; one squared grotesk for headlines and text, a wide monospace for code, endpoints and keys. For relay-devtool.
- `harbor` (Red Hat Display, Red Hat Text): dense and legible; a firm display cut for titles and a small-size text cut with tabular figures and a slashed zero for tables and sidebars. For harbor-saas.
- `nimbus` (Atkinson Hyperlegible Next, Atkinson Hyperlegible Mono): comfortable long reading with unmistakable letters, and a matching mono for code. For nimbus-docs.
- `vela` (Geologica, Onest): faceted and structural; a sharpness axis cuts the display joins like cleaved stone, no sci-fi tropes. For vela-web3.
- `loom` (Instrument Serif with italic, Albert Sans): human and hand-made; a warm condensed serif over a clear Scandinavian grotesk, deliberately not the AI-startup look. For loom-ai-agents.

`relay` and `nimbus` also set `--font-mono` and style `code`, `kbd`, `samp` and `pre`; the others
leave code to the system monospace. These six were converted to woff2 from the google/fonts TTFs
(see `NOTICE.md`), not taken from Fontsource.

Use `--accent` as a fill (buttons) and `--accent-text` for accent-coloured words on the ground:
in citrus, mint, coral and graphite the bright fill is too light to be text on the light ground,
so `--accent-text` is a deeper shade of it.

### motion/

| File | Export | What it does |
| --- | --- | --- |
| `env.js` | `prefersReducedMotion`, `hasFinePointer`, `EASE`, ... | Shared checks and curves. |
| `motion.css` | | Styles the helpers need. Hidden states exist only after script sets them. |
| `reveal.js` | `reveal(target?, opts?)`, `cleanup()` | Once-only entrances on scroll (`data-reveal` rise, fade, scale, mask; `data-reveal-group` staggers); `data-reveal-scrub` uses CSS `animation-timeline: view()` with a once-reveal fallback. |
| `split-text.js` | `splitText(el, { by })`, `revealText(target?, opts?)`, `cleanup()` | Words, lines or characters rising from behind their baseline. Keeps an existing `aria-label`; otherwise screen readers get one clean copy. |
| `count-up.js` | `countUp(target?, opts?)`, `cleanup()` | A real figure counts up once; width held, tabular numerals, final value in the HTML. |
| `marquee.css` | | One edge-to-edge moving band, pure CSS, with a pause checkbox and hover/focus pause. |
| `pinned-story.js` | `pinnedStory(target?, { onStep, onProgress })`, `cleanup()` | A sticky stage that changes frame as steps scroll past; section progress 0 to 1. |
| `magnetic.js` | `magnetic(target?, opts?)`, `cleanup()` | A primary action leans toward a mouse pointer. Never on touch. |
| `view-transitions.js` | `initThemeToggle`, `setTheme`, `getTheme`, `resolvedTheme`, `themeBootScript`, `transition`, `enableCrossDocument`, `handOff`, `cleanup()` | Light and dark switch opening as a circle from the press point; page hand-offs with cross-document view transitions; same-document transitions. |
| `smooth-anchor.js` | `smoothAnchors(opts?)`, `cleanup()` | In-page links glide, land below a fixed header and move keyboard focus. |

Timing (owner rule, 2026-10-24): every UI transition (hover, press, reveal, menu, dialog, theme
switch) is ease-out and 300ms or less (`--dur-press` 140, `--dur-hover` 180, `--dur-ui` 240,
`--dur-reveal` 280, `--dur-open` 300). Staggers only offset the starts (50 to 60ms); each item still
runs under 300ms, and split-text squeezes a long heading's stagger into 480ms. count-up is the one
longer sequence (900ms, a number counting, not a UI transition). Links move without arrow glyphs:
use `.link-slide` (base.css), an underline that slides in and a 2px nudge of the label.

All of them: transform and opacity (and clip-path for masks) only; strong ease-out curves; under
reduced motion travel is removed and only short fades remain; no scroll listeners where an
observer will do; content visible if the script never runs.

### three/

| File | What it is |
| --- | --- |
| `runner.js` | `mountScene(el, config)`, `mountAll(root?)`, `SCENES`, `readTheme(el)`, `webglAvailable()`, `cleanup()`. Lazy-loads on intersection, caps DPR at 2, pauses off screen and in hidden tabs, draws one still frame under reduced motion, swaps to the fallback image on any WebGL failure, follows the palette and theme live, one live scene per `group`. |
| `scene.css` | The figure: fixed aspect ratio from `--scene-ratio`, fallback image shows at once, canvas fades in over it in 400ms once the first meaningful frame is ready; the still is hidden after the fade. |

Fast 3D intros (2026-10-24): scene time is wall-clock (a slow GPU no longer stretches an intro),
every intro is done within about 1.2s and starts from a frame that already shows the subject, and
scenes that build from a font or a model (`extruded-type`, `particle-field-morph`,
`product-turntable`) keep the still up until they have something to draw (`whenReady`, capped at
2.5s), so the canvas never fades in empty. The runner writes `data-scene-ms` (mount to live) on the
figure for checking.
| `kit.js` | Shared scene base (renderer, camera, loop, resize, pointer, dispose), colour conversion, text and SVG rasterising, outline tracing, point sampling, contact shadow, studio environment, noise. |
| `scenes/particle-field-morph.js` | Points assemble into a word in the page's display face, or an SVG mark; auto or scroll-driven. |
| `scenes/ribbon-flow.js` | Wide two-sided ribbons travel and turn slowly; shape computed on the GPU. |
| `scenes/low-poly-terrain.js` | Faceted land in tonal bands rising from the ground, accent marker pins, slow drift. |
| `scenes/glass-blob.js` | A shifting glass form (MeshPhysicalMaterial transmission) refracting three palette slabs; clear-coat solid on low quality. |
| `scenes/extruded-type.js` | The word cut from a solid block in the page's display face, or SVG shapes; contact shadow. |
| `scenes/product-turntable.js` | A GLB model if given, else a procedural bottle, on a plinth with a soft contact shadow; drag to turn. |
| `scenes/city-massing.js` | Instanced massing model rising block by block, the project site in the accent, soft sun shadows. |
| `scenes/orbit-rings.js` | Perforated rings like a ticket's tear line orbit a solid centre; accent seats. |
| `scenes/wave-grid.js` | A dot field on two interfering swells; crests in the accent; pointer ripples. |
| `tools/render-fallback.md` | How the lead captures each scene's still image. |
| `vendor/three/` | three.js 0.186.1 (MIT) and three addons GLTFLoader, BufferGeometryUtils, SkeletonUtils, with import paths made relative. |

Each scene module: `export default function create(canvas, opts)` returning
`{ start, stop, dispose, setTheme(colors), render, resize, setProgress(p), snapshot(type) }`.
Common options: `quality` (`"auto"`, `"high"`, `"low"`), `maxDpr`, `colors`, `reducedMotion`;
scene options are documented at the top of each file. Scroll-driven scenes take
`mode: "scroll"`; connect them to `pinnedStory`'s `onProgress` with `handle.setProgress(p)`.

### Other files

| File | What it is |
| --- | --- |
| `fonts/` | Twenty-four woff2 files (latin subset) and their OFL licence texts. |
| `NOTICE.md` | Every third-party file: version, source, licence, SHA-256. |
| `LICENSE` | The MIT licence text used as each template's `LICENSE`. Draft. |
| `demo/index.html` | Every palette, type pairing, motion helper and scene on one page. |

## Rules the engine holds (so templates do not have to)

- Flat colour roles, no gradients, no glows, no thin rules; shadows only on floating things.
- Few type sizes, far apart; display tracking tightens with size; headings balance.
- Motion explains or confirms; one signature moment per template comes from its subject.
- Reduced motion: no travel, short fades, scenes still.
- Three.js only where the template's subject earns it; one signature scene per template.
- No animation library, no runtime CDN, no trackers.

## Known limits

- Font fallback metrics (`size-adjust`, `ascent-override`) are not set yet, so a slow font swap
  can shift text slightly. Preload the display face (see each type file) until they are added.
- The scenes and the demo have been syntax-checked and the outline tracer unit-checked in Node;
  they have not yet been opened in a browser. The lead's Playwright pass is the first visual check.
