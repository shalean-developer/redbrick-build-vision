import type { MetadataRoute } from "next";
import { isPreview, siteOrigin } from "@/lib/site";

export const dynamic = "force-static";
/** /admin is kept out of search results with a noindex tag rather than listed here for everyone to read. */
export default function robots(): MetadataRoute.Robots {
  return isPreview ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: ["/", "/api/media/"], disallow: "/api/" }, sitemap: `${siteOrigin}/sitemap.xml` };
}
