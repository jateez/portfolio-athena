import { projects } from "@/data/projects";
import { ROUTES, site } from "@/data/site";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = `Projects — ${site.name}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgCard({
    eyebrow: `${projects.length} Projects`,
    title: "Projects & Experiments",
    subtitle: "Web apps, APIs, and tools built while exploring ideas and solving real problems.",
    pathLabel: ROUTES.projects,
  });
}
