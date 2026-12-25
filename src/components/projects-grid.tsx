"use client";

import { useState } from "react";

import ProjectCard from "@/components/project-card";
import type { Project } from "@/data/projects";
import { TECH, type Tech } from "@/data/site";

type Filter = "all" | "featured" | "web" | "mobile" | "backend";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "featured", label: "Featured" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "backend", label: "Backend & API" },
];

const MOBILE_TECHS = new Set<Tech>([TECH.reactNative, TECH.tensorflow]);
const BACKEND_TECHS = new Set<Tech>([
  TECH.go,
  TECH.express,
  TECH.nestjs,
  TECH.hapi,
  TECH.laravel,
  TECH.java,
  TECH.postgresql,
  TECH.mysql,
]);
const WEB_TECHS = new Set<Tech>([
  TECH.react,
  TECH.nextjs,
  TECH.tailwind,
  TECH.html,
  TECH.vite,
  TECH.blade,
]);

function matchesFilter(project: Project, filter: Filter): boolean {
  if (filter === "all") return true;
  if (filter === "featured") return Boolean(project.featured);
  if (filter === "mobile") {
    return (
      project.techStacks.some((tech) => MOBILE_TECHS.has(tech)) ||
      project.description.toLowerCase().includes("mobile app")
    );
  }
  if (filter === "backend") {
    return (
      project.techStacks.some((tech) => BACKEND_TECHS.has(tech)) ||
      project.name.toLowerCase().includes("api")
    );
  }
  return project.techStacks.some((tech) => WEB_TECHS.has(tech));
}

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("all");
  const visible = projects.filter((project) => matchesFilter(project, active));

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {FILTERS.map((filter) => {
            const selected = active === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(filter.id)}
                className={`cursor-pointer rounded-md border-2 border-line px-3 py-1 text-sm font-semibold transition duration-150 ${
                  selected
                    ? "bg-accent text-accent-fg shadow-brutal-sm"
                    : "bg-surface text-fg hover:bg-tag"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs font-medium text-muted">
          Showing {visible.length} of {projects.length}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((project, index) => (
          <ProjectCard key={project.name} project={project} headingAs="h2" eager={index === 0} />
        ))}
      </div>
    </div>
  );
}
