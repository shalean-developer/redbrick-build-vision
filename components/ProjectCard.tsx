import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { getService } from "@/lib/services";

export const stageLabel = { "": "", "in-progress": "In progress", completed: "Completed" } as const;

export function ProjectCard({ project, sizes = "(min-width: 900px) 30vw, (min-width: 600px) 45vw, 92vw", heading: H = "h3" }: { project: Project; sizes?: string; heading?: "h2" | "h3" }) {
  const image = project.images[0];
  return (
    <article className="project">
      <Link href={`/projects/${project.slug}`}>
        <div className="pic"><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} unoptimized={typeof image.src === "string" || undefined} /></div>
        <H>{project.title}</H>
        <p>{[getService(project.service)?.name, project.location, project.year, stageLabel[project.stage]].filter(Boolean).join(", ")}</p>
      </Link>
    </article>
  );
}
