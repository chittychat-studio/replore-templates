/*
  paths.ts: every internal link and image path goes through url(), so the site keeps working
  when astro.config.mjs sets a `base` (a site served from a sub-folder).
*/
import type { Img } from "./types";

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

/** "/work" -> "/my-base/work". External links, mailto:, tel: and #anchors pass through. */
export function url(path: string): string {
  if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${clean}` || "/";
}

/** Build an image slot. Path is relative to public/. */
export function img(src: string, alt: string, width: number, height: number): Img {
  return { src, alt, width, height };
}

/** The image's public URL. */
export function src(image: Img): string {
  return url(image.src);
}

/** True when the current path is this nav item's page (or a page under it). */
export function isCurrent(current: string, href: string): boolean {
  const strip = (p: string) => p.replace(/\/+$/, "") || "/";
  const here = strip(current);
  const target = strip(url(href));
  if (target === strip(url("/"))) return here === target;
  return here === target || here.startsWith(`${target}/`);
}
