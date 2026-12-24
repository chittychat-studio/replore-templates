/*
  pixels.js: every small sprite in Shipyard 48, drawn as 16 x 16 character maps and turned into crisp SVG.
  One character per pixel; "." is empty. Change a map to redraw a sprite; add a colour to PAL to add a colour.
  Original art for this template.
*/
export const PAL = {
  k: "#1B1F3B", w: "#FFFFFF", c: "#FFF3D6", r: "#FF5A3C", y: "#FFC93C", g: "#46C25A", m: "#2E8A40",
  b: "#8FD3FF", s: "#2F7FD8", e: "#9AA3B5", l: "#D5DBE5", n: "#8A5A2B",
};

export const SPRITES = {
  laptop: [
    "................", "................", "..kkkkkkkkkkkk..", "..kbbbbbbbbbbk..", "..kbwwbbbbbbbk..", "..kbwbbbbbbbbk..",
    "..kbbbbbbbbbbk..", "..kbbbbbbbbbbk..", "..kbbbbbbbbbbk..", "..kkkkkkkkkkkk..", ".kllllllllllllk.", ".klelelelelelek.",
    "kllllleeeelllllk", "kkkkkkkkkkkkkkkk", "................", "................"],
  charger: [
    "................", "....kk..kk......", "....kk..kk......", "...kkkkkkkk.....", "...kwwwwwwk.....", "...kwllllwk.....",
    "...kwllllwk.....", "...kwwwwwwk.....", "....kkkkkk......", ".....kyyk.......", "......kk........", "......kk........",
    ".......kk.......", "........kkk.....", "..........kkk...", "................"],
  sleepingbag: [
    "................", "................", "................", "...kkkkkkkkkk...", "..kggggggggggk..", ".kggrggggrggggk.",
    ".kgwrggggrggggk.", ".kggrggggrggggk.", ".kggrggggrggggk.", ".kmmrmmmmrmmmmk.", "..kmmmmmmmmmmk..", "...kkkkkkkkkk...",
    "................", "................", "................", "................"],
  bottle: [
    "......kkkk......", "......kssk......", "......kkkk......", ".....kbbbbk.....", "....kbwbbbbk....", "....kbwbbbbk....",
    "....kbwbbbbk....", "....krrrrrrk....", "....krwwwwrk....", "....krrrrrrk....", "....kbbbbbbk....", "....kbbbbbbk....",
    "....kssssssk....", "....kkkkkkkk....", "................", "................"],
  headphones: [
    "................", ".....kkkkkk.....", "....krrrrrrk....", "...krk....krk...", "..krk......krk..", "..kk........kk..",
    "..kk........kk..", ".kkkk......kkkk.", ".krrk......krrk.", "kkrrk......krrkk", "krrrk......krrrk", "krrrk......krrrk",
    "kkrrk......krrkk", ".kkkk......kkkk.", "................", "................"],
  jumper: [
    "................", "................", "....kkk..kkk....", "..kkyyykkyyykk..", ".kyyyyyyyyyyyyk.", "kyyyyyyyyyyyyyyk",
    "kyykyyyyyyyykyyk", "kyykrrrrrrrrkyyk", "kyykyyyyyyyykyyk", "kyykrrrrrrrrkyyk", "kyykyyyyyyyykyyk", "kkkkyyyyyyyykkkk",
    "...kyyyyyyyyk...", "...kkkkkkkkkk...", "................", "................"],
  toothbrush: [
    "................", "................", "................", "................", "..kkkkkkk.......", "..kwbwbwk.......",
    "..kwbwbwk.......", ".kkkkkkkkkkkkkk.", ".krrrrrrrrrrrrk.", ".kkkkkkkkkkkkkk.", "................", "................",
    "................", "................", "................", "................"],
  idcard: [
    "................", "................", "................", ".kkkkkkkkkkkkkk.", ".kcccccccccccck.", ".kcbbbcckkkkkck.",
    ".kcbkbcccccccck.", ".kcbbbcckkkkcck.", ".kckkkcccccccck.", ".kcccccrrrrrrck.", ".kkkkkkkkkkkkkk.", "................",
    "................", "................", "................", "................"],
  ferry: [
    "................", "................", "................", ".......kkk......", ".......krk......", ".......krk......",
    "....kkkkkkkkk...", "....kwbwbwbwk...", "....kkkkkkkkk...", "kkkkkkkkkkkkkkkk", "krrrrrrrrrrrrrk.", ".krrrrrrrrrrrk..",
    "..kkkkkkkkkkk...", "bsbbsbbbsbbsbbbs", "sbssbsssbssbsssb", "................"],
  market: [
    "................", "................", "..kkkkkkkkkkkk..", ".krwrwrwrwrwrwk.", ".krwrwrwrwrwrwk.", "..kkkkkkkkkkkk..",
    "..k..........k..", "..k..........k..", "..k..........k..", "..kyyygggrrrgk..", "..kkkkkkkkkkkk..", "..knnnnnnnnnnk..",
    "..k..........k..", "..kk........kk..", "................", "................"],
  townhall: [
    "................", "................", ".......kk.......", ".....kkggkk.....", "...kkggggggkk...", ".kkggggggggggkk.",
    "kkkkkkkkkkkkkkkk", ".kcck.kcck.kcck.", ".kcck.kcck.kcck.", ".kcck.kcck.kcck.", ".kcck.kcck.kcck.", ".kcck.kcck.kcck.",
    "kkkkkkkkkkkkkkkk", "kcccccccccccccck", "kkkkkkkkkkkkkkkk", "................"],
  lighthouse: [
    "................", ".......kk.......", "......kyyk......", "y....kyyyyk....y", ".yy..kkkkkk..yy.", "......kwrk......",
    "......kwrk......", ".....kwwrrk.....", ".....krrwwk.....", ".....kwwrrk.....", "....kkrrwwkk....", "....kwwwrrrk....",
    "...kkkkkkkkkk...", "bsbbsbbbsbbsbbbs", "sbssbsssbssbsssb", "................"],
  crane: [
    "................", ".kkkkkkkkkkkkkk.", ".kyk.k.k.k.k.k.k", ".kkkkkkkkkkkkkk.", ".kk.........k...", ".kk.........k...",
    ".kk.........k...", ".kk........kkk..", ".kk.........k...", ".kk.......kkkkk.", ".kk.......krrrk.", ".kk.......kkkkk.",
    ".kk.............", "kkkk............", "k..k............", "................"],
};

/* Turn a map into SVG rects, merging runs of the same colour on a row. */
export function spriteRects(name, pal = PAL) {
  const rows = SPRITES[name] || [];
  let out = "";
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let len = 1;
      while (x + len < row.length && row[x + len] === ch) len++;
      if (ch !== "." && pal[ch]) out += `<rect x="${x}" y="${y}" width="${len}" height="1" fill="${pal[ch]}"/>`;
      x += len;
    }
  });
  return out;
}

/* A whole SVG for a sprite. Decorative unless a label is given. */
export function sprite(name, { label = "", cls = "sprite" } = {}) {
  const a11y = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  return `<svg class="${cls}" viewBox="0 0 16 16" shape-rendering="crispEdges" ${a11y}>${spriteRects(name)}</svg>`;
}
