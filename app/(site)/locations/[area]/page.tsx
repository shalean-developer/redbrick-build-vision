import Link from "next/link";
import { notFound } from "next/navigation";
import { LocationPage } from "@/components/LocationPage";
import { areas, getArea } from "@/lib/locations";
import { serviceShareImage } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

const trades = [["renovations", "home renovations"], ["painting", "painting"], ["tiling", "tiling"], ["plumbing", "plumbing"], ["paving", "paving"], ["waterproofing", "waterproofing and roof repairs"], ["decking-flooring", "decking"]] as const;
const shortName = (name: string) => name.replace("Cape Town City Bowl", "City Bowl");
type Props = { params: Promise<{ area: string }> };
export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => areas.map((a) => ({ area: a.slug }));

export async function generateMetadata({ params }: Props) {
  const a = getArea((await params).area);
  if (!a) return {};
  // "Builders" alone also finds the Builders hardware stores, so the title says what kind of builders these are.
  const title = a.slug === "bellville" ? "Construction Company in Bellville | Team Edlick Builders" : `Builders & Renovations in ${shortName(a.name)} | Team Edlick`;
  return pageMetadata(`/locations/${a.slug}`, title, a.description, { image: serviceShareImage(a.jobs[0].service) });
}

export default async function AreaPage({ params }: Props) {
  const a = getArea((await params).area);
  if (!a) notFound();
  const near = areas.filter((x) => x.region === a.region && x.slug !== a.slug);
  return <LocationPage name={a.name} path={`/locations/${a.slug}`} heading={a.slug === "bellville" ? "Construction company and builders in Bellville" : `Builders in ${a.name.replace("Cape Town City", "the City")} for construction and renovations`} lead={a.lead} photo={a.jobs[0].service}
    localTitle="What is different here" local={a.about} factors={a.checks} jobs={a.jobs} faqs={a.faqs}
    nearby={<><p>We also quote in {a.includes.slice(0, -1).join(", ")} and {a.includes.at(-1)}.</p>
      <p>Need one trade rather than a whole project? We also quote for {trades.map(([slug, label], i) => <span key={slug}>{i > 0 && (i === trades.length - 1 ? " and " : ", ")}<Link href={`/services/${slug}`}>{label}</Link></span>)} in {a.name.replace("Cape Town City", "the City")}.</p>
      <p>{near.length > 0 && <>Nearby: {near.map((x, i) => <span key={x.slug}>{i > 0 && ", "}<Link href={`/locations/${x.slug}`}>{x.name}</Link></span>)}. </>}<Link href="/locations">See all areas</Link> or read about <Link href="/locations/cape-town">building work across Cape Town</Link>.</p></>} />;
}
