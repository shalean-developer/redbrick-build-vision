import { PageHead } from "@/components/PageHead";
import { ProjectGrid } from "@/components/ProjectGrid";
import { QuoteBand } from "@/components/QuoteBand";
import { pageMetadata } from "@/lib/seo";
import { getProjects } from "@/lib/server/content";

export const revalidate = 3600;
export const metadata = pageMetadata("/projects", "Construction Projects Cape Town | Team Edlick",
  "Photos of Team Edlick construction, tiling, paving, waterproofing, painting, decking, renovation and plumbing work in Cape Town, Stellenbosch and Pringle Bay.");

export default function ProjectsPage() {
  return (
    <>
      <PageHead title="Our project portfolio" lead="Photos from our own sites. We describe what each one shows, and give the area and year where we have them on record." trail={[{ name: "Projects", path: "/projects" }]} />
      <section className="band"><div className="wrap"><ProjectGrid projects={getProjects()} /></div></section>
      <QuoteBand title="Planning something similar?" />
    </>
  );
}
