import type { MetadataRoute } from "next";
import { defaultDescription, publicPath, siteName, siteOrigin } from "@/lib/site";

export const dynamic = "force-static";
/**
 * Web app manifest at /manifest.webmanifest
 * Icons: /icon-192.png and /icon-512.png in /public (copies of app/icon + apple-icon).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "Team Edlick",
    description: defaultDescription,
    id: siteOrigin,
    start_url: publicPath("/"),
    scope: publicPath("/"),
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#ffffff",
    theme_color: "#17222d",
    categories: ["business", "construction"],
    icons: [
      {
        src: publicPath("/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: publicPath("/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: publicPath("/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
