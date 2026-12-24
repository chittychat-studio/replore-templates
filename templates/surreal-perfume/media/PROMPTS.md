# Prompt pack: surreal-perfume hero bottle (Google Flow)

Why: the three.js glass bottle reads as fake (real glass rendered black in the screenshot browser, so it ships as a
see-through shell). These stills replace the bottle art in the hero; the moon stopper, cloud puffs and words stay in
code on top. Owner OK'd Google Flow on 2026-10-24.

Run in Flow (labs.google/flow) with the image model (Imagen). Make 4 variations of each, pick the best one of each,
and save them here as:
- `media/flow/bottle-dark.png` (umber night theme)
- `media/flow/bottle-light.png` (bone day theme)

Result (2026-10-24): generated with Nano Banana 2.1 in Flow and saved as `media/flow/bottle-dark.jpg` and
`media/flow/bottle-light.jpg` (1376x768); the alternates live outside the template in `references/flow/surreal-perfume/`.
The graded, unmarked WebP files used by the page are in `assets/hero/` (IMAGES.md).

Then tell Claude; it grades, crops and wires them in, and records provenance in IMAGES.md and NOTICE.md.
Resale: before this template is sold, confirm your Flow plan allows commercial use and redistribution of outputs;
until then the images are labelled "demo only, replace before launch".

## Shared art direction

- Purpose: hero still, right two thirds of a 1440 x 900 first screen; the bottle sits left of centre, cut by the
  left frame edge, so the headline "Low Cloud" can sit on the empty right side.
- Aspect ratio: 16:9 landscape, highest size Flow offers.
- Palette (from css/palette.css): umber night #120F0E and #1B1715, bone #EDE6DA, amber perfume #E7A75B, dusk rose
  #C9A3A0, fog grey #8E8A86, moon #F6F0E6. Nothing else.
- Light and lens: one soft key light from upper right, like late dusk through a window; 85 mm product lens,
  eye level, shallow depth of field; real refraction and caustics in the glass; fine film grain.
- Style: calm, uncanny Surreal still life in the spirit of a fine-art photograph, not a 3D render.

## 1. bottle-dark (dark theme)

Prompt:
> Fine-art still life photograph. A tall, slender, thick-walled clear glass perfume bottle with a flat shoulder
> and no label floats in mid-air in a dark umber room, the bottle cut by the left edge of the frame, far above its
> own soft shadow on a dark floor. The bottle is one-third full of warm amber liquid, and a small, real white
> cloud rests on the surface of the liquid inside the glass. The neck is open; its stopper, a small pale stone
> sphere like a moon, hangs in the air just above and to the right of the neck. Soft dusk light from the upper
> right makes real refraction, thin bright edges on the glass and a faint amber caustic on the floor. Deep umber
> background (#120F0E), muted rose and fog grey in the shadows, large empty dark space on the right two thirds of
> the frame. 85 mm lens, shallow depth of field, fine film grain, quiet and dreamlike. No brand names or logos, no
> text, no recognisable people.

Negative prompt:
> label, text, logo, brand, watermark, glossy plastic, CGI render look, neon, purple, pink gradient, glow, lens
> flare, bokeh balls, sparkles, multiple bottles, hands, people, cork, gold cap, reflections of a studio, busy
> background, centred composition

## 2. bottle-light (light theme)

Prompt:
> Fine-art still life photograph. A tall, slender, thick-walled clear glass perfume bottle with a flat shoulder
> and no label floats in mid-air in a pale bone-coloured room, the bottle cut by the left edge of the frame, far
> above its own soft shadow on a bone floor. The bottle is one-third full of warm amber liquid, and a small, real
> white cloud rests on the surface of the liquid inside the glass. The neck is open; its stopper, a small pale
> stone sphere like a moon, hangs in the air just above and to the right of the neck. Soft morning light from the
> upper right makes real refraction, thin dark edges on the glass and a faint amber caustic on the floor. Warm
> bone background (#EDE6DA), muted dusk rose and fog grey in the shadows, large empty pale space on the right two
> thirds of the frame. 85 mm lens, shallow depth of field, fine film grain, quiet and dreamlike. No brand names or
> logos, no text, no recognisable people.

Negative prompt: same as above.

## Optional 3. bottle-loop (Veo, only if the stills look right)

Use the chosen dark still as the first and last frame, 16:9, 6 to 8 seconds, a loop that joins without a visible cut:
> The camera is still. Inside the floating glass bottle the small cloud slowly breathes and turns; one thin wisp
> of cloud slips out of the open neck and drifts up out of frame; the pale stone stopper bobs a few millimetres.
> Nothing else moves. No brand names or logos, no text, no recognisable people.

Save as `media/flow/bottle-loop.mp4`; Claude will re-encode it to 720p H.264 and WebM under about 4 MB.
