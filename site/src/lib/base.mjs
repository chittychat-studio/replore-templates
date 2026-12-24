/*
  base.mjs: where the storefront lives. The whole site is served under /templates/ on Replore
  (https://replore.cardzo.co.in/templates/), proxied there from its own Cloudflare Pages project
  with the same path. Every internal link, asset and screenshot goes through withBase().
  Node standard library only (no imports), so astro.config.mjs, the pages, catalog-core.mjs and
  the build scripts can all share it.
*/

/** The public origin the storefront is shown at. */
export const SITE_ORIGIN = "https://replore.cardzo.co.in";
/** The path every page, asset and function lives under (leading and trailing slash). */
export const BASE = "/templates/";

/** "/pricing/" -> "/templates/pricing/", "" or "/" -> "/templates/". Leaves absolute URLs alone. */
export function withBase(p = "") {
  const s = String(p);
  if (/^[a-z][a-z0-9+.-]*:/i.test(s) || s.startsWith("//")) return s;
  if (s.startsWith("#") || s.startsWith("?")) return s;
  if (s === BASE || s.startsWith(BASE)) return s;
  return BASE + s.replace(/^\/+/, "");
}

/** The absolute public URL of a site path: abs("/t/x/") -> https://replore.cardzo.co.in/templates/t/x/ */
export const abs = (p = "") => new URL(withBase(p), SITE_ORIGIN).href;

/** A request path with the base removed, for "is this nav item current": "/templates/faq/" -> "/faq/". */
export function stripBase(p) {
  const s = String(p || "/");
  return s.startsWith(BASE) ? "/" + s.slice(BASE.length) : s === BASE.slice(0, -1) ? "/" : s;
}
