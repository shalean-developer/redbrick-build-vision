import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogArticleBody } from "@/components/blog/BlogArticleBody";
import { PaintingCostCapeTownBody } from "@/components/blog/PaintingCostCapeTownBody";
import { PavingCostCapeTownBody } from "@/components/blog/PavingCostCapeTownBody";
import { PlumbingCostCapeTownBody } from "@/components/blog/PlumbingCostCapeTownBody";
import { WaterproofingCostCapeTownBody } from "@/components/blog/WaterproofingCostCapeTownBody";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { QuoteBand } from "@/components/QuoteBand";
import { blogPosts } from "@/lib/blog";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => blogPosts.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => { const { slug } = await params; return blogPosts.find((p) => p.slug === slug); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  return post ? pageMetadata(`/blog/${post.slug}`, `${post.title} | Team Edlick`, post.description) : {};
}

const bodies: Record<string, React.ComponentType> = {
  "painting-cost-cape-town": PaintingCostCapeTownBody,
  "paving-cost-per-square-metre-cape-town": PavingCostCapeTownBody,
  "plumbing-cost-cape-town": PlumbingCostCapeTownBody,
  "waterproofing-cost-cape-town": WaterproofingCostCapeTownBody,
};

export default async function BlogArticle({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();
  const Body = bodies[post.slug];
  return (
    <article>
      <JsonLd data={articleSchema(post)} />
      <PageHead title={post.title} lead={post.description} trail={[{ name: "Guides", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
      <div className="band"><div className="wrap split l start">
        <div className="article-host">{Body ? <Body /> : <BlogArticleBody slug={post.slug} />}</div>
        <nav className="stay" aria-label="More guides"><h2 style={{ fontSize: "1.3rem", marginBottom: 14 }}>More guides</h2><div className="links">{blogPosts.filter((p) => p.slug !== post.slug).slice(0, 5).map((p) => <Link key={p.slug} href={`/blog/${p.slug}`}>{p.title}</Link>)}</div></nav>
      </div></div>
      <QuoteBand title="Want a price for your own site?" />
    </article>
  );
}
