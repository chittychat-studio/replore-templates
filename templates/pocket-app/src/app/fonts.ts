/*
  Fonts: the engine's "precise" pairing (Funnel Display and Funnel Sans, SIL Open Font License),
  loaded through next/font/local from the copied engine files. next/font self-hosts them,
  preloads them and generates size-matched fallbacks, so text does not shift when they arrive.
  globals.css points the engine's --font-display and --font-text tokens at these variables.
*/
import localFont from "next/font/local";

export const displayFont = localFont({
  src: "../engine/fonts/funnel-display-latin-wght-normal.woff2",
  weight: "300 800",
  style: "normal",
  display: "swap",
  variable: "--font-funnel-display",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
});

export const textFont = localFont({
  src: "../engine/fonts/funnel-sans-latin-wght-normal.woff2",
  weight: "300 800",
  style: "normal",
  display: "swap",
  variable: "--font-funnel-sans",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
});
