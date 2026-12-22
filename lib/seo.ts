import type { Metadata } from "next";
import { defaultOgImagePath, isPreview, siteName, siteOrigin } from "@/lib/site";

export const pageUrl = (path: string) => (path === "/" ? siteOrigin : `${siteOrigin}${path}`);

export function pageMetadata(path: string, title: string, description: string, options: { keywords?: string[]; image?: string; noIndex?: boolean; article?: { publishedTime: string; modifiedTime: string } } = {}): Metadata {
  const url = pageUrl(path);
  const image = options.image ?? defaultOgImagePath;
  return {
    title: { absolute: title },
    description,
    keywords: options.keywords,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName, locale: "en_ZA", images: [{ url: image, alt: title }], ...(options.article ? { type: "article" as const, ...options.article } : { type: "website" as const }) },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    // A page's own robots value replaces the site default, so the preview must be repeated here.
    robots: isPreview || options.noIndex ? { index: false, follow: !isPreview } : undefined,
  };
}
