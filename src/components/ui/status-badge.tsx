import type { ProjectStatus } from "@/data/types";

const styles: Record<ProjectStatus, string> = {
  shipped: "text-acc border-acc/25",
  wip: "text-wip border-wip/25",
  archived: "text-mut",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`status ${styles[status]}`}>{status}</span>;
}
