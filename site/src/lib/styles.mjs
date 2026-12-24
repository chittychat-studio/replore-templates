/*
  The twenty design styles (gallery/STYLES-100.md), grouped into five families. Order here is the order
  the storefront shows them in. A template's catalog-entry.json names its style; a template without one
  falls under "Signature" (the first sixteen were tagged 2026-10-25, so none do today).
*/
export const FAMILIES = [
  { name: "Clean and structured", styles: [
    { name: "Minimalism", look: "White space, one accent, a strict grid" },
    { name: "Swiss Design", look: "Grotesk type, asymmetric grid, flat signal colour" },
    { name: "Editorial", look: "Magazine columns, serif display type, pull quotes" },
  ] },
  { name: "Bold and expressive", styles: [
    { name: "Maximalism", look: "Dense layers, clashing colour, big type" },
    { name: "Pop Art", look: "Halftone dots, comic panels, primary colours" },
    { name: "Collage Art", look: "Cut paper, torn edges, mixed photos" },
    { name: "Graffiti", look: "Spray tags, street textures, sticker type" },
  ] },
  { name: "Tech and future", styles: [
    { name: "Futuristic", look: "Sleek 3D, clean sci-fi interface, chrome" },
    { name: "Cyberpunk", look: "Neon on black, glitch, HUD frames" },
    { name: "Glassmorphism", look: "Frosted panels, blur, soft colour fields" },
    { name: "Aurora", look: "Soft flowing light, calm motion" },
  ] },
  { name: "Nostalgic", styles: [
    { name: "Retro", look: "70s and 80s palettes, rounded type, grain" },
    { name: "Y2K", look: "Chrome, pastels, bubbly type" },
    { name: "Pixel Art", look: "8-bit grid, pixel type, sprite animation" },
    { name: "Victorian Style", look: "Ornate frames, engraving, serif flourishes" },
  ] },
  { name: "Crafted and organic", styles: [
    { name: "Vector Art", look: "Flat illustration, crisp shapes" },
    { name: "Clay Style", look: "Soft 3D clay shapes, playful" },
    { name: "Surreal design", look: "Dreamlike scenes, impossible objects" },
    { name: "Bohemian", look: "Warm earth tones, cut-paper shapes, arches" },
    { name: "Handwritten", look: "Marker, ink and notebook paper, drawn by hand" },
  ] },
];

export const SIGNATURE = { name: "Signature", look: "The first collection: product, SaaS and studio sites", family: "Signature" };

const byName = new Map();
FAMILIES.forEach((f, fi) => f.styles.forEach((s, si) => byName.set(s.name.toLowerCase(), { ...s, family: f.name, order: fi * 10 + si })));

/** Style info for a catalog entry's style field (case-insensitive); unknown or missing -> Signature. */
export function styleInfo(name) {
  const hit = name && byName.get(String(name).toLowerCase());
  return hit || { ...SIGNATURE, order: 999 };
}
