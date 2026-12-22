import { businessAddress, defaultDescription, legalName, mapUrl, primaryBusinessPhone, siteName, siteOrigin, slogan } from "./site";
import type { Faq, Service } from "./services";
import { pageUrl } from "./seo";

const organisation = { "@id": `${siteOrigin}/#organization` };
const { streetAddress, addressLocality, addressRegion, postalCode, addressCountry } = businessAddress;

/** Verified details only: no opening hours, ratings, awards or registration numbers are claimed. */
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GeneralContractor", ...organisation, name: siteName, alternateName: legalName, url: siteOrigin,
      description: defaultDescription, logo: `${siteOrigin}/brand/teamedlick-logo.png`, image: `${siteOrigin}/brand/og-image.jpg`,
      slogan, hasMap: mapUrl, telephone: primaryBusinessPhone, address: { "@type": "PostalAddress", streetAddress, addressLocality, addressRegion, postalCode, addressCountry },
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
export const articleSchema = (post: { slug: string; title: string; description: string }) => ({
  "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description,
  url: pageUrl(`/blog/${post.slug}`), mainEntityOfPage: pageUrl(`/blog/${post.slug}`), author: organisation, publisher: organisation, inLanguage: "en-ZA",
});
