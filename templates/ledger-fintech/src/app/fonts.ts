/*
  Fonts: the engine's "ledger" pairing (Source Serif 4 for display, Hanken Grotesk for text, both
  SIL Open Font License), loaded through next/font/local from the copied engine files. next/font
  self-hosts and preloads them and generates size-matched fallbacks, so text does not shift when
  they arrive. globals.css points the engine's --font-display and --font-text at these variables.
  Both files are variable: Source Serif 4 covers weights 400 to 700 (optical size 24 to 60),
  Hanken Grotesk 400 to 700. Hanken Grotesk's figures are tabular by default, so amounts line up.
*/
import localFont from "next/font/local";

const serifFallback = ["Georgia", "Times New Roman", "serif"];
const sansFallback = ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"];

export const displayFont = localFont({
  src: "../engine/fonts/source-serif-4-latin-opsz-normal.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-source-serif",
  fallback: serifFallback,
});

export const textFont = localFont({
  src: "../engine/fonts/hanken-grotesk-latin-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-hanken",
  fallback: sansFallback,
});
