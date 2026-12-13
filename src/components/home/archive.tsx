"use client";

import Image from "next/image";
import { useState } from "react";
import { archiveFilters, archivedProjects } from "@/data/projects";
import { projectImage } from "@/data/images";
import { stackFamily } from "@/data/stack";
import type { Project } from "@/data/types";
import { githubUrl } from "@/lib/format";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { HandcraftedTag, Tags } from "@/components/ui/tags";

type Filter = (typeof archiveFilters)[number];

function ArchiveRow({ project }: { project: Project }) {
  const body = (
    <>
      <div className="shot grid aspect-video w-[72px] place-items-center overflow-hidden rounded-md border border-line bg-s2 font-mono text-xs text-mut md:w-24">
        {project.image ? (
          <Image src={projectImage(project.image)} alt="" width={96} height={54} className="h-full w-full object-cover" />
        ) : (
          project.name.slice(0, 2)
        )}
      </div>
      <div>
        <h3 className="text-[15px] font-medium">{project.name}</h3>
        <p className="mt-0.5 mb-2 text-sm text-mut">{project.description}</p>
        <Tags items={project.tags}>{project.handcrafted && <HandcraftedTag />}</Tags>
      </div>
      <div className="col-start-2 flex items-center justify-between gap-2 md:col-start-auto md:flex-col md:items-end">
        <StatusBadge status={project.status} />
        <span className="text-[13px] whitespace-nowrap text-mut group-hover:text-acc">
          {project.repo ? "Source ↗" : "Private"}
        </span>
      </div>
    </>
  );

  const className =
    "group grid grid-cols-[72px_minmax(0,1fr)] items-center gap-[18px] border-t border-line px-[18px] py-3.5 transition-colors first:border-t-0 hover:bg-s2 md:grid-cols-[96px_minmax(0,1fr)_auto]";

  return project.repo ? (
    <a href={githubUrl(project.repo)} className={className}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}

export function Archive() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = archivedProjects.filter(
    (p) => filter === "All" || p.tags.some((tag) => stackFamily(tag) === filter),
  );

  return (
    <div className="mt-11">
      <SectionHeader name="archive" aside={`${visible.length} more projects`} />
      <div className="reveal mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter by stack">
        {archiveFilters.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="reveal overflow-hidden rounded-[14px] border border-line bg-s1">
        {visible.map((project) => (
          <ArchiveRow key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}
