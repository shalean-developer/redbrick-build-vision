import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { QuoteBand } from "@/components/QuoteBand";
import { blogPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/blog", "Cape Town Construction Cost Guides & Advice | Team Edlick",
  "Practical guides to tiling, painting, paving, waterproofing, plumbing and renovation costs and timelines in Cape Town, from Team Edlick.");

export default function BlogIndex() {
  return (
    <>
      <PageHead title="Building guides" lead="What affects the price, how long work takes, and how to compare quotes in Cape Town." trail={[{ name: "Guides", path: "/blog" }]} />
      <section className="band"><div className="wrap rows">
        {blogPosts.map((p) => <Link className="row" style={{ gridTemplateColumns: "minmax(0,1fr) auto" }} key={p.slug} href={`/blog/${p.slug}`}><div style={{ gridColumn: 1 }}><h2>{p.title}</h2><p>{p.description}</p></div><ArrowRight style={{ gridColumn: 2 }} className="icon" aria-hidden /></Link>)}
      </div></section>
      <QuoteBand />
    </>
  );
}
