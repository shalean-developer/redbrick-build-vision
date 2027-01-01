import "server-only";
import { portfolio, type Project } from "@/lib/projects";
import { all } from "./db";

type Row = { id: number; slug: string; title: string; service: string; location: string; stage: Project["stage"]; description: string; scope: string; completed_on: string; updated_at: string };
type ImageRow = { id: number; project_id: number; alt: string; width: number; height: number };
export type Testimonial = { id: number; quote: string; byline: string };

/** Pages still work when storage is missing, for example during a build on another machine. */
function read<T>(work: () => T, fallback: T): T {
  if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1") return fallback;
  try { return work(); } catch (error) {
    console.error("Dashboard content is unavailable:", error instanceof Error ? error.message : "unknown error");
    return fallback;
  }
}

/** Published dashboard projects first, then the original portfolio photos. */
export function getProjects(): Project[] {
  const added = read(() => {
    const rows = all<Row>("SELECT * FROM projects WHERE published = 1 AND verified = 1 ORDER BY completed_on DESC, id DESC");
    const images = all<ImageRow>("SELECT i.* FROM project_images i JOIN projects p ON p.id = i.project_id WHERE p.published = 1 AND p.verified = 1 ORDER BY i.position, i.id");
    return rows.map((r): Project => ({
      slug: r.slug, title: r.title, service: r.service, location: r.location, stage: r.stage, completedOn: r.completed_on, updated: r.updated_at.slice(0, 10), description: r.description,
      scope: r.scope.split("\n").map((s) => s.trim()).filter(Boolean),
      images: images.filter((i) => i.project_id === r.id).map((i) => ({ src: `/api/media/${i.id}`, alt: i.alt, width: i.width, height: i.height })),
    })).filter((p) => p.images.length);
  }, []);
  return [...added, ...portfolio.filter((p) => !added.some((a) => a.slug === p.slug))];
}
export const getTestimonials = () =>
  read(() => all<Testimonial>("SELECT id, quote, byline FROM testimonials WHERE published = 1 AND permission = 1 ORDER BY id DESC LIMIT 6"), []);
