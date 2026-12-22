import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { isPreview, publicPath, siteName, siteOrigin, defaultDescription } from "@/lib/site";

/** Loaded early, with a size-matched fallback, so text does not jump when the font arrives. */
const archivo = localFont({ src: "./fonts/archivo.woff2", weight: "100 900", variable: "--archivo", display: "swap", adjustFontFallback: "Arial", declarations: [{ prop: "font-stretch", value: "62% 125%" }] });

export const viewport: Viewport = { themeColor: "#17222d", width: "device-width", initialScale: 1 };
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  applicationName: siteName,
  title: { default: siteName, template: `%s | ${siteName}` },
  description: defaultDescription,
  icons: { icon: [{ url: publicPath("/favicon.ico"), sizes: "48x48" }, { url: publicPath("/icon-192.png"), sizes: "192x192", type: "image/png" }], apple: { url: publicPath("/apple-touch-icon.png"), sizes: "180x180" } },
  robots: isPreview ? { index: false, follow: false } : { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZA" className={archivo.variable}><body>{children}</body></html>;
}
