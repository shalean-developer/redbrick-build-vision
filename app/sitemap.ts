import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { getProjects } from "@/lib/server/content";
import { areas } from "@/lib/locations";
import { services } from "@/lib/services";
import { pageUrl } from "@/lib/seo";

export const revalidate = 3600;
/** The date this content was last rewritten. Update it with real content changes only. */
const updated = "2026-12-22";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services", "/projects", "/about", "/contact", "/faq", "/blog", "/careers", "/locations", "/locations/cape-town",
    "/partners/shalean-cleaning-services", "/privacy-policy", "/terms-conditions",
    ...areas.map((a) => `/locations/${a.slug}`), ...services.map((s) => `/services/${s.slug}`)];
  return [...paths.map((p) => ({ url: pageUrl(p), lastModified: updated })),
    ...getProjects().map((p) => ({ url: pageUrl(`/projects/${p.slug}`), lastModified: p.updated ?? updated })),
    ...blogPosts.map((p) => ({ url: pageUrl(`/blog/${p.slug}`), lastModified: p.updated }))];
}
