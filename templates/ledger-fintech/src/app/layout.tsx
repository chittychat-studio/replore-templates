import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

/* Engine first (tokens, the mint palette, the ledger type pairing, motion, scene frame), then the
   site's own styles and Tailwind. */
import "@/engine/tokens/base.css";
import "@/engine/tokens/themes/mint.css";
import "@/engine/tokens/type/ledger.css";
import "@/engine/motion/motion.css";
import "@/engine/three/scene.css";
import "./globals.css";

import { displayFont, textFont } from "./fonts";
import { site } from "@/config/site";
import { themeBootScript } from "@/engine/motion/view-transitions.js";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, url: "/" },
  twitter: { card: "summary", title: site.title, description: site.description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F8F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1613" },
  ],
};

/* Runs before first paint: marks script as available and applies a remembered light or dark
   choice, so the page never flashes the wrong theme. */
const boot = `document.documentElement.classList.add("js");${themeBootScript()}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-palette="mint"
      data-type="ledger"
      className={`${displayFont.variable} ${textFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <MotionRoot />
      </body>
    </html>
  );
}
