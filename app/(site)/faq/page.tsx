import Link from "next/link";
import { Faqs } from "@/components/Faqs";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { QuoteBand } from "@/components/QuoteBand";
import { generalFaqs, services } from "@/lib/services";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/faq", "Building & Renovation Questions | Team Edlick Cape Town",
  "Answers about quotes, site visits, areas, timing, fixed prices and changes when you hire Team Edlick for building or renovation work in Cape Town.");

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />
      <PageHead title="Questions about working with us" lead="Quotes, timing, areas and what happens when plans change." trail={[{ name: "Questions", path: "/faq" }]} />
      <section className="band"><div className="wrap split l start">
        <Faqs items={generalFaqs} />
        <div className="flow"><h2 style={{ fontSize: "1.5rem" }}>Questions about one trade?</h2><p className="muted">Each service page answers its own.</p><div className="links">{services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div></div>
      </div></section>
      <QuoteBand title="Still wondering about something?" />
    </>
  );
}
