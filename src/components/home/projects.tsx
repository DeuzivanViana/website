import { clientProjects, featuredProjects } from "@/data/projects";
import type { Project } from "@/data/types";
import { SpotlightGrid } from "@/components/ui/pointer-glow";
import { SectionHeader } from "@/components/ui/section-header";
import { Archive } from "./archive";
import { ProjectCard } from "./project-card";
import { StackBreakdown } from "./stack-breakdown";

function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <SpotlightGrid data-stagger className="spotlight-grid grid gap-3.5 md:grid-cols-2">
      {items.map((project) => (
        <ProjectCard key={project.name} project={project} />
      ))}
    </SpotlightGrid>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-[72px]">
      <StackBreakdown className="mb-14" />
      <SectionHeader name="client-work" aside="Sites built for real clients" />
      <ProjectGrid items={clientProjects} />
      <SectionHeader name="projects" aside="Selected personal work" className="mt-16" />
      <ProjectGrid items={featuredProjects} />
      <Archive />
    </section>
  );
}
