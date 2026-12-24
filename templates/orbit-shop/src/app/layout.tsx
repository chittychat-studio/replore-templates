import type { Metadata, Viewport } from "next";
import "./globals.css";
import { funnelDisplay, funnelSans } from "./fonts";
import { MotionBoot } from "@/components/motion-boot";
import { ShopProvider } from "@/components/shop-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { store } from "@/config/store";
import { themeBootScript } from "@/engine/motion/view-transitions";

export const metadata: Metadata = {
  metadataBase: new URL(store.url),
  title: { default: store.title, template: `%s | ${store.name}` },
  description: store.description,
  applicationName: store.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: store.name,
    title: store.title,
    description: store.description,
    locale: store.locale.replace("-", "_"),
  },
  twitter: { card: "summary_large_image", title: store.title, description: store.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // The sand theme's ground colours, light and dark.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EFECE6" },
    { media: "(prefers-color-scheme: dark)", color: "#16140F" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-palette="sand"
      data-type="precise"
      className={`${funnelDisplay.variable} ${funnelSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Applies a saved light or dark choice before the first paint, so the theme never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript() }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ShopProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
        </ShopProvider>
        <MotionBoot />
      </body>
    </html>
  );
}
