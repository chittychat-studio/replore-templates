import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/config/site";
import { themeBootScript } from "@/engine/motion/view-transitions.js";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

// Self-hosted from src/engine/fonts (SIL OFL 1.1). next/font preloads them and sizes a metric
// matched fallback, so the swap to the real face does not move text.
// Harbor pairing: Red Hat Display (variable, weights 500 to 900) for titles, Red Hat Text
// (variable, 400 to 700) for text, tables and forms.
const display = localFont({
  src: "../engine/fonts/red-hat-display-latin-wght-normal.woff2",
  variable: "--font-red-hat-display",
  weight: "500 900",
  display: "swap",
  preload: true,
});
const text = localFont({
  src: "../engine/fonts/red-hat-text-latin-wght-normal.woff2",
  variable: "--font-red-hat-text",
  weight: "400 700",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, locale: site.locale },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1EFEA" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1013" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-palette="harbor"
      data-type="harbor"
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
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
