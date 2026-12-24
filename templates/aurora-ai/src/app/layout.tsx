import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/config/site";
import { themeBootScript } from "@/engine/motion/view-transitions.js";
import "./globals.css";

// Self-hosted from src/engine/fonts (SIL OFL 1.1). next/font preloads them and sizes a metric
// matched fallback, so the swap to the real face does not move text.
const display = localFont({
  src: "../engine/fonts/funnel-display-latin-wght-normal.woff2",
  variable: "--font-funnel-display",
  weight: "300 800",
  display: "swap",
  preload: true,
});
const text = localFont({
  src: "../engine/fonts/funnel-sans-latin-wght-normal.woff2",
  variable: "--font-funnel-sans",
  weight: "300 800",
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
    { media: "(prefers-color-scheme: light)", color: "#F4F7F5" },
    { media: "(prefers-color-scheme: dark)", color: "#070E11" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-palette="aurora"
      data-type="precise"
      className={`${display.variable} ${text.variable}`}
      // The boot script below may add data-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Applies a remembered light or dark choice before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript() }} />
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
