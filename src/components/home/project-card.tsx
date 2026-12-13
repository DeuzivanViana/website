import Image from "next/image";
import { projectImage } from "@/data/images";
import type { Project } from "@/data/types";
import { githubUrl } from "@/lib/format";
import { StatusBadge } from "@/components/ui/status-badge";
import { HandcraftedTag, Tags } from "@/components/ui/tags";

export function ProjectCard({ project }: { project: Project }) {
  const content = (
    <div className="spotlight-inner relative flex h-full flex-col gap-3 overflow-hidden rounded-[13px] bg-s1 p-[22px]">
      {project.image && (
        <div className="shot relative -mx-[22px] -mt-[22px] mb-1 aspect-video overflow-hidden border-b border-line bg-s2">
          <Image
            src={projectImage(project.image)}
            alt={`Screenshot of ${project.name}`}
            fill
            sizes="(max-width: 760px) 90vw, 520px"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-[-0.01em]">{project.name}</h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="flex-1 text-[15px] text-mut">{project.description}</p>
      <Tags items={project.tags}>{project.handcrafted && <HandcraftedTag />}</Tags>
    </div>
  );

  const className = "spotlight-card group reveal relative block rounded-[14px] bg-line p-px";

  return project.repo ? (
    <a href={githubUrl(project.repo)} className={className}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}
