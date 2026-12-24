/*
  print.js: Dotty's screen printer. Turns a photo into three ink plates of Ben-Day dots, the way a three-colour
  screen print separates an image, and composites them on paper with multiply (inks overprint like real ink).
  Runs entirely in the browser on a canvas; nothing is uploaded.

    import { loadImage, separate, composite } from "./print.js";
    const img = await loadImage("assets/img/busstop.webp");
    const plates = separate(img, DOTTY.inks.classic, { size: 600, cell: 7 });   // { paper, layers: [c0, c1, c2] }
    composite(canvas, plates);                                                   // draws the finished print

  Each layer is a transparent canvas with one ink's dots, so a page can also move the plates separately.
  Original work for Cardzo. MIT licence.
*/
const cache = new Map();

export function loadImage(src) {
  if (cache.has(src)) return cache.get(src);
  const p = new Promise((res, rej) => {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
  cache.set(src, p);
  return p;
}

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);

/* Coverage of each ink at every pixel. Ink 0 takes the blue absorption (a yellow plate), ink 1 the green (a magenta
   plate), ink 2 the red (a cyan plate), with a little black generation folded into the darkest ink so shadows hold. */
function coverage(data, i, k) {
  const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255;
  const k0 = 1 - Math.max(r, g, b); // darkness
  const c = [1 - b, 1 - g, 1 - r][k];
  const v = (c - k0 * 0.55) / (1 - k0 * 0.55 || 1);
  const base = clamp01((v - 0.08) / 0.84);
  return k === 2 ? clamp01(base * 0.8 + k0 * 0.75) : base;
}

export function separate(img, set, { size = 600, cell = 7, contrast = 1 } = {}) {
  const src = document.createElement("canvas");
  src.width = src.height = size;
  const sx = src.getContext("2d", { willReadFrequently: true });
  // cover-crop the photo into a square
  const s = Math.min(img.naturalWidth, img.naturalHeight);
  sx.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, size, size);
  const data = sx.getImageData(0, 0, size, size).data;
  const layers = set.inks.map((ink, k) => {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const x = c.getContext("2d");
    x.fillStyle = ink.hex;
    const a = (ink.angle * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
    const half = size / 2, reach = size * 0.75;
    x.beginPath();
    for (let u = -reach; u <= reach; u += cell) {
      for (let v = -reach; v <= reach; v += cell) {
        const px = half + u * ca - v * sa, py = half + u * sa + v * ca;
        if (px < -cell || py < -cell || px > size + cell || py > size + cell) continue;
        const ix = Math.min(size - 1, Math.max(0, px | 0)), iy = Math.min(size - 1, Math.max(0, py | 0));
        const cov = Math.pow(coverage(data, (iy * size + ix) * 4, k), 1 / contrast);
        if (cov < 0.04) continue;
        const r = cell * 0.62 * Math.sqrt(cov);
        x.moveTo(px + r, py);
        x.arc(px, py, r, 0, Math.PI * 2);
      }
    }
    x.fill();
    return c;
  });
  return { paper: set.paper, layers, size };
}

export function composite(canvas, plates, { offsets } = {}) {
  const { size, layers, paper } = plates;
  if (canvas.width !== size) { canvas.width = size; canvas.height = size; }
  const x = canvas.getContext("2d");
  x.globalCompositeOperation = "source-over";
  x.fillStyle = paper;
  x.fillRect(0, 0, size, size);
  x.globalCompositeOperation = "multiply";
  layers.forEach((l, i) => { const o = offsets?.[i] || [0, 0]; x.drawImage(l, o[0], o[1]); });
  x.globalCompositeOperation = "source-over";
}
