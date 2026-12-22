import { businessAddress, defaultDescription, legalName, mapUrl, openingHours, primaryBusinessPhone, siteName, siteOrigin, slogan } from "./site";
import type { BlogPost } from "./blog";
import { serviceShareImage } from "./projects";
import type { Faq, Service } from "./services";
import { pageUrl } from "./seo";

const organisation = { "@id": `${siteOrigin}/#organization` };
const { streetAddress, addressLocality, addressRegion, postalCode, addressCountry } = businessAddress;

/** Verified details only: opening hours match the Google Business Profile. No ratings, awards or registration numbers are claimed. */
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GeneralContractor", ...organisation, name: siteName, alternateName: legalName, url: siteOrigin,
      description: defaultDescription, logo: `${siteOrigin}/brand/teamedlick-logo.png`, image: `${siteOrigin}/brand/og-image.jpg`,
      slogan, hasMap: mapUrl, geo: { "@type": "GeoCoordinates", latitude: -33.88835, longitude: 18.63736 },
      openingHoursSpecification: openingHours.filter((h) => h.opens).map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
      telephone: primaryBusinessPhone, address: { "@type": "PostalAddress", streetAddress, addressLocality, addressRegion, postalCode, addressCountry },
      areaServed: { "@type": "City", name: "Cape Town" },
    },
    { "@type": "WebSite", "@id": `${siteOrigin}/#website`, url: siteOrigin, name: siteName, inLanguage: "en-ZA", publisher: organisation },
  ],
};
export const crumbSchema = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: pageUrl(t.path) })),
});
export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
});
export const serviceSchema = (s: Service) => ({
  "@context": "https://schema.org", "@type": "Service", name: `${s.name} in Cape Town`, serviceType: s.name, description: s.summary,
  url: pageUrl(`/services/${s.slug}`), provider: organisation, areaServed: { "@type": "City", name: "Cape Town" },
});
export const articleSchema = (post: BlogPost) => ({
  "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description,
  url: pageUrl(`/blog/${post.slug}`), mainEntityOfPage: pageUrl(`/blog/${post.slug}`), image: `${siteOrigin}${serviceShareImage(post.service)}`, datePublished: post.published, dateModified: post.updated, author: organisation, publisher: organisation, inLanguage: "en-ZA",
});
