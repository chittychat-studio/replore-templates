import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { themeBootScript } from "@/engine/motion/view-transitions.js";
import "./globals.css";

// Self-hosted from src/engine/fonts (SIL OFL 1.1). next/font preloads them and sizes a metric
// matched fallback, so the swap to the real face does not move text.
// Vela pairing: Geologica (variable: weights 500 to 900, plus the SHRP sharpness axis 0 to 100)
// for display and headings, Onest (variable, 400 to 700) for text.
const display = localFont({
  src: "../engine/fonts/geologica-latin-wght-normal.woff2",
  variable: "--font-geologica",
  weight: "500 900",
  display: "swap",
  preload: true,
});
const text = localFont({
  src: "../engine/fonts/onest-latin-wght-normal.woff2",
  variable: "--font-onest",
  weight: "400 700",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EDEFEA" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0E0D" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={site.locale}
      data-palette="vela"
      data-type="vela"
      className={`${display.variable} ${text.variable}`}
      // The boot script below may add data-theme and the js class before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Applies a remembered light or dark choice before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js");${themeBootScript()}` }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
