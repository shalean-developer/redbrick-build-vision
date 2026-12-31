import Link from "next/link";
import { notFound } from "next/navigation";
import { LocationPage } from "@/components/LocationPage";
import { areas, getArea } from "@/lib/locations";
import { serviceShareImage } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ area: string }> };
export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => areas.map((a) => ({ area: a.slug }));

export async function generateMetadata({ params }: Props) {
  const a = getArea((await params).area);
  if (!a) return {};
  const title = a.slug === "bellville" ? "Construction Services Bellville | Team Edlick" : `Builders in ${a.name} | Team Edlick Construction`;
  return pageMetadata(`/locations/${a.slug}`, title, a.description, { image: serviceShareImage(a.jobs[0].service) });
}

export default async function AreaPage({ params }: Props) {
  const a = getArea((await params).area);
  if (!a) notFound();
  const near = areas.filter((x) => x.region === a.region && x.slug !== a.slug);
  return <LocationPage name={a.name} path={`/locations/${a.slug}`} heading={`Building and renovation work in ${a.name}`} lead={a.lead} photo={a.jobs[0].service}
    localTitle="What is different here" local={a.about} factors={a.checks} jobs={a.jobs}
    nearby={<><p>We also quote in {a.includes.slice(0, -1).join(", ")} and {a.includes.at(-1)}.</p>
      <p>{near.length > 0 && <>Nearby: {near.map((x, i) => <span key={x.slug}>{i > 0 && ", "}<Link href={`/locations/${x.slug}`}>{x.name}</Link></span>)}. </>}<Link href="/locations">See all areas</Link> or read about <Link href="/locations/cape-town">building work across Cape Town</Link>.</p></>} />;
}
