/*
  The hero scene's still picture, drawn at build time as two SVG files, /scenes/shield/light.svg
  and /scenes/shield/dark.svg, from the same geometry the live scene uses (src/scenes/shield-plan.js)
  and the palette's own colours (read from src/engine/tokens/themes/signal.css, so a palette
  change carries through on the next build).

  It shows before the live scene loads, when WebGL is missing or fails, and without script.
  Colours are mixed in linear light, as the shader mixes them, so the swap is seamless.
*/
import type { APIRoute, GetStaticPaths } from "astro";
// @ts-ignore: plain JavaScript module shared with the scene
import { LOOK, fieldDots, project } from "../../../scenes/shield-plan.js";
import themeCss from "../../../engine/tokens/themes/signal.css?raw";

type Theme = "light" | "dark";

export const getStaticPaths = (() => [
  { params: { theme: "light" } },
  { params: { theme: "dark" } },
]) satisfies GetStaticPaths;

/** The role colours of one mode, read from the theme file's first block for that mode. */
function roles(theme: Theme): Record<string, string> {
  const css = themeCss.replace(/\/\*[\s\S]*?\*\//g, "");
  const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
  const pick = blocks.find(([, sel]) => {
    const s = (sel ?? "").trim();
    return theme === "dark" ? s.includes('[data-theme="dark"]') : s === '[data-palette="signal"]';
  });
  const out: Record<string, string> = {};
  for (const m of (pick?.[2] ?? "").matchAll(/--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})/g)) out[m[1]!] = m[2]!;
  return out;
}

const toLin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c: number) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
const lin = (hex: string) => [1, 3, 5].map((i) => toLin(parseInt(hex.slice(i, i + 2), 16) / 255));
const hex = (c: number[]) =>
  "#" + c.map((v) => Math.round(Math.min(1, Math.max(0, toSrgb(v))) * 255).toString(16).padStart(2, "0")).join("");
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i]! - v) * t);
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function draw(theme: Theme): string {
  const r = roles(theme);
  const bg = lin(r.bg ?? "#EEF1EE");
  const ink = lin(r.ink ?? "#0E1614");
  const accent = lin(r.accent ?? "#0B6B57");
  const size = 2000;
  const dots = project(fieldDots(), size)
    .filter((p: any) => p.sx > -10 && p.sx < size + 10 && p.sy > -10 && p.sy < size + 10)
    .sort((a: any, b: any) => b.depth - a.depth);

  // Colour per dot, quantised so dots of a colour share one <g>.
  const groups = new Map<string, string[]>();
  for (const p of dots as any[]) {
    const tone = Math.min(1, Math.max(0, p.h * 0.5 + 0.5));
    let col = mix(bg, ink, 0.22 + 0.48 * tone);
    let scale = 0.62 + 0.38 * tone;
    if (p.role === "inside") { col = p.mark ? accent : mix(bg, ink, 0.86); scale = p.mark ? 1.7 : 0.95; }
    if (p.role === "rim") { col = accent; scale = 1.45 + Math.min(1, p.hit) * 1.1; }
    const nx = (p.sx / size) * 2 - 1;
    const ny = 1 - (p.sy / size) * 2;
    const fade = Math.max(
      smooth(LOOK.fadeNear, LOOK.fadeFar, p.depth) * (p.role === "open" ? 1 : LOOK.zoneFade),
      smooth(0.74, 1, p.edge),
      smooth(0.84, 1, Math.abs(nx)),
      smooth(-0.8, -1, ny),
    );
    if (fade > 0.97) continue;
    col = mix(col, bg, Math.round(fade * 10) / 10);
    const key = hex(col);
    const rad = (p.r * scale).toFixed(1);
    const list = groups.get(key) ?? [];
    list.push(`<circle cx="${Math.round(p.sx)}" cy="${Math.round(p.sy)}" r="${rad}"/>`);
    groups.set(key, list);
  }
  const body = [...groups].map(([fill, list]) => `<g fill="${fill}">${list.join("")}</g>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size / 2}" height="${size / 2}"><rect width="${size}" height="${size}" fill="${hex(bg)}"/>${body}</svg>`;
}

export const GET: APIRoute = ({ params }) => {
  const theme: Theme = params.theme === "dark" ? "dark" : "light";
  return new Response(draw(theme), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
};
