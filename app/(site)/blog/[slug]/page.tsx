import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Guide } from "@/components/Guide";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { QuoteBand } from "@/components/QuoteBand";
import { blogPosts } from "@/lib/blog";
import { serviceImage, serviceShareImage } from "@/lib/projects";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { getService } from "@/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => blogPosts.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => { const { slug } = await params; return blogPosts.find((p) => p.slug === slug); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  return post ? pageMetadata(`/blog/${post.slug}`, `${post.title} | Team Edlick`, post.description, { image: serviceShareImage(post.service), article: { publishedTime: post.published, modifiedTime: post.updated } }) : {};
}

export default async function BlogArticle({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();
  const service = getService(post.service)!;
  const more = blogPosts.filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.service === post.service) - Number(a.service === post.service)).slice(0, 5);
  return (
    <article>
      <JsonLd data={articleSchema(post)} />
      <PageHead title={post.title} lead={post.description} image={serviceImage(post.service)} trail={[{ name: "Guides", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]}>
        <p className="meta">Updated <time dateTime={post.updated}>{new Date(post.updated).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></p>
      </PageHead>
      <div className="band"><div className="wrap split l start">
        <Guide post={post} />
        <nav className="stay" aria-label="More guides"><h2 style={{ fontSize: "1.3rem", marginBottom: 14 }}>More guides</h2><div className="links">{more.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`}>{p.title}</Link>)}</div></nav>
      </div></div>
      <QuoteBand title="Want a price for your own site?" service={service.name} about={service.name.toLowerCase()} />
    </article>
  );
}
