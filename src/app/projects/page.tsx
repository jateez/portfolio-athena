import type { Metadata } from "next";

import PageHeader, { Highlight } from "@/components/page-header";
import ProjectsGrid from "@/components/projects-grid";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title={
          <>
            My <Highlight>projects</Highlight> & experiments
          </>
        }
      >
        Some are silly, some are serious, and some are special enough to earn that coveted spot on
        the fridge door. Each one represents a bit of my coding journey and love for building
        things.
      </PageHeader>

      <ProjectsGrid projects={projects} />
    </>
  );
}
