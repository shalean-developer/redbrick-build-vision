"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects";
import { services } from "@/lib/services";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("");
  const used = services.filter((s) => projects.some((p) => p.service === s.slug));
  const shown = projects.filter((p) => !filter || p.service === filter);
  return (
    <>
      <div className="filters" role="group" aria-label="Show projects by service">
        <button type="button" aria-pressed={!filter} onClick={() => setFilter("")}>All work</button>
        {used.map((s) => <button key={s.slug} type="button" aria-pressed={filter === s.slug} onClick={() => setFilter(s.slug)}>{s.name}</button>)}
      </div>
      <p className="vh" role="status">{shown.length} projects shown</p>
      <div className="projects three">{shown.map((p) => <ProjectCard key={p.slug} project={p} heading="h2" />)}</div>
    </>
  );
}
