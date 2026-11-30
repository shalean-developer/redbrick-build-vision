export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { constructionServices } from "@/lib/construction-services";
import { canIndexLocation, canPublishServiceLocation } from "@/lib/location-seo";
import { locationPages } from "@/lib/locations";
import { siteOrigin } from "@/lib/site";

const seoCloseoutDate = "2026-09-25";
const seoRecoveryDate = "2026-10-06";

const staticPaths: {
  path: string;
  priority: number;
  locationSlug?: string;
  lastModified?: string;
}[] = [
  { path: "/", priority: 1, lastModified: seoRecoveryDate },
  { path: "/services", priority: 0.88, lastModified: seoRecoveryDate },
  { path: "/locations", priority: 0.86, lastModified: seoCloseoutDate },
  { path: "/locations/bellville", priority: 0.78, locationSlug: "bellville", lastModified: seoCloseoutDate },
  { path: "/projects", priority: 0.82, lastModified: seoRecoveryDate },
  { path: "/contact", priority: 0.84, lastModified: seoCloseoutDate },
  { path: "/about", priority: 0.78 },
  { path: "/careers", priority: 0.72 },
  { path: "/blog", priority: 0.76, lastModified: seoRecoveryDate },
  { path: "/partners/shalean-cleaning-services", priority: 0.62 },
  { path: "/privacy-policy", priority: 0.5 },
  { path: "/terms-conditions", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const main = staticPaths
    .filter(({ locationSlug }) => !locationSlug || canIndexLocation(locationSlug))
    .map(({ path, priority, lastModified }) => ({
      url: path === "/" ? siteOrigin : `${siteOrigin}${path}`,
      changeFrequency: "monthly" as const,
      priority,
      ...(lastModified ? { lastModified } : {}),
    }));

  const blog = blogPosts.map((post) => ({
    url: `${siteOrigin}/blog/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.68,
    ...(post.slug === "tiling-mistakes-to-avoid" ? { lastModified: seoRecoveryDate } : {}),
  }));

  const locations = locationPages
    .filter((loc) => canIndexLocation(loc.city))
    .map((loc) => ({
      url: `${siteOrigin}/locations/${loc.city}`,
      changeFrequency: "monthly" as const,
      priority: loc.city === "cape-town" ? 0.9 : 0.75,
      ...(loc.city === "cape-town" ? { lastModified: seoCloseoutDate } : {}),
    }));

  const serviceHubs = constructionServices.map((s) => ({
    url: `${siteOrigin}/services/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.92,
    lastModified: seoCloseoutDate,
  }));

  // Cape Town service intent is consolidated on /services/[serviceSlug].
  // Only future evidence-approved non-Cape-Town combinations may enter the sitemap.
  const serviceLocations = constructionServices.flatMap((s) =>
    locationPages
      .filter((loc) => loc.city !== "cape-town" && canPublishServiceLocation(loc.city))
      .map((loc) => ({
        url: `${siteOrigin}/services/${s.slug}/${loc.city}`,
        changeFrequency: "monthly" as const,
        priority: 0.86,
      })),
  );

  return [...main, ...blog, ...locations, ...serviceHubs, ...serviceLocations];
}
