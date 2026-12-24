# Capturing a scene's fallback image

Every three.js scene in a template ships with a still image of the same size. It shows when
WebGL is missing, when the scene fails to load, when the context is lost, before the scene has
loaded, and when the page is opened straight from disk (ES modules do not load from `file://`).
The runner fades the live canvas in over it, so the two must match: same framing, same palette,
same light or dark mode.

Fallbacks are captured by the lead, one at a time, after the template is built. Template agents
do not run browsers.

## What to capture

- One image per scene, per palette and mode the template ships with. A template that offers
  light and dark needs both.
- Size: the figure's CSS size at 2x. For a 16:10 hero shown at 800 by 500 CSS pixels, capture
  1600 by 1000. Keep the aspect ratio in `--scene-ratio` and in the image identical.
- Format: WebP at quality 82 to 88. Name it `assets/scenes/<scene>-<palette>-<mode>.webp`.
- In the markup: `<img class="scene__fallback" src="..." alt="" width="1600" height="1000">`.
  The image is decorative (the canvas is `aria-hidden`), so `alt=""`, unless the scene carries
  meaning the page does not say in words; then describe it.

## The still frame

Capture with reduced motion emulated. Under reduced motion every scene draws its finished state
once and stops (the word fully formed, the city fully grown, the product at rest), so the frame
is the same on every run.

## Method A: the engine demo (quickest)

The demo page exposes `window.engineDemo.show(name)` and `window.engineDemo.handle.snapshot()`.

1. Serve the gallery folder in the background with a time limit, and note the PID:
   `timeout 120 python -m http.server 8765 --directory gallery` (run in the background).
2. Run the script below (Python Playwright). It has a hard 60 second limit and closes the
   browser in `finally`, per the laptop rules.
3. Stop the server by its PID.

```python
# capture_fallbacks.py: run with `python capture_fallbacks.py` while the server runs
import asyncio, base64, pathlib
from playwright.async_api import async_playwright

SCENES = ["particle-field-morph", "ribbon-flow", "low-poly-terrain", "glass-blob",
          "extruded-type", "product-turntable", "city-massing", "orbit-rings", "wave-grid"]
PALETTE, MODE = "cobalt", "light"
OUT = pathlib.Path("captures"); OUT.mkdir(exist_ok=True)

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        try:
            page = await browser.new_page(viewport={"width": 1440, "height": 900},
                                          device_scale_factor=2, reduced_motion="reduce")
            await page.add_init_script(
                f"localStorage.setItem('engine-demo-palette','{PALETTE}');"
                f"localStorage.setItem('theme','{MODE}');")
            for name in SCENES:
                await page.goto(f"http://localhost:8765/engine/demo/index.html?scene={name}#scenes")
                await page.wait_for_selector('#stage[data-scene-state="live"]', timeout=8000)
                await page.wait_for_timeout(600)  # fonts and async geometry (type scenes)
                url = await page.evaluate("engineDemo.handle.snapshot('image/webp', 0.86)")
                (OUT / f"{name}-{PALETTE}-{MODE}.webp").write_bytes(base64.b64decode(url.split(",")[1]))
        finally:
            await browser.close()

asyncio.run(asyncio.wait_for(main(), timeout=60))
```

`snapshot()` renders one frame and reads the canvas, so the image is exactly the canvas: no
page chrome, no anti-aliasing seams. Its pixel size is the canvas's drawing-buffer size (CSS
size times the capped pixel ratio, 2).

## Method B: inside a template

Use the template's own page so the framing is the real one.

- If the template keeps the handle from `mountScene(...)` on `window` (templates should, behind
  a `?capture` query flag), call `handle.snapshot("image/webp", 0.86)` as above.
- Otherwise take an element screenshot of the figure once it is live:
  `await page.locator("figure.scene").screenshot(path="hero-cobalt-light.png")`, then convert
  to WebP. The element screenshot includes anything layered over the figure, so hide overlays
  first.

## Check before committing

- Open the page with WebGL disabled (`--disable-webgl` or the `webglcontextlost` path) and with
  reduced motion: the still image fills the figure exactly, with no jump when the page loads.
- Toggle light and dark: each mode shows its own image (use `<picture>` with
  `media="(prefers-color-scheme: dark)"`, or swap `src` from the theme toggle).
- Record the images in the template's `NOTICE.md` as original artwork rendered from its own code.
