/*
  The engine's "precise" pairing (Funnel Display and Funnel Sans, SIL OFL 1.1), self-hosted from
  src/engine/fonts. next/font preloads the files and writes metric-matched fallbacks, so the
  swap from the fallback face does not shift the layout.
*/
import localFont from "next/font/local";

export const funnelDisplay = localFont({
  src: "../engine/fonts/funnel-display-latin-wght-normal.woff2",
  variable: "--font-funnel-display",
  weight: "300 800",
  style: "normal",
  display: "swap",
  preload: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const funnelSans = localFont({
  src: "../engine/fonts/funnel-sans-latin-wght-normal.woff2",
  variable: "--font-funnel-sans",
  weight: "300 800",
  style: "normal",
  display: "swap",
  preload: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
