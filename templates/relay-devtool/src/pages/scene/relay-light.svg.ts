import type { APIRoute } from "astro";
import { relayFallbackSvg } from "../../lib/relay-fallback";

// The hero's still image for the light theme, drawn at build time (see src/lib/relay-fallback.ts).
export const GET: APIRoute = () =>
  new Response(relayFallbackSvg("light"), { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
