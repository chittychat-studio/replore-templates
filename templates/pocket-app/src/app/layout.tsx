import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

/* Engine first (tokens, theme, type pairing, motion, scene frame), then the app screens, then
   the site's own styles and Tailwind. */
import "@/engine/tokens/base.css";
import "@/engine/tokens/themes/sundial.css";
import "@/engine/tokens/type/precise.css";
import "@/engine/motion/motion.css";
import "@/engine/three/scene.css";
import "./app-screens.css";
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
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary", title: site.title, description: site.description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F5F3" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1311" },
  ],
};

/* Runs before first paint: marks script as available (for split-text) and applies a remembered
   light or dark choice, so the page never flashes the wrong theme. */
const boot = `document.documentElement.classList.add("js");${themeBootScript()}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-palette="sundial"
      data-type="precise"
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
