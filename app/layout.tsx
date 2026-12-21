import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { isPreview, publicPath, siteName, siteOrigin, defaultDescription } from "@/lib/site";

export const viewport: Viewport = { themeColor: "#17222d", width: "device-width", initialScale: 1 };
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  applicationName: siteName,
  title: { default: siteName, template: `%s | ${siteName}` },
  description: defaultDescription,
  icons: { icon: [{ url: publicPath("/icon-192.png"), sizes: "192x192", type: "image/png" }], apple: publicPath("/icon-192.png") },
  robots: isPreview ? { index: false, follow: false } : { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZA"><body>{children}</body></html>;
}
