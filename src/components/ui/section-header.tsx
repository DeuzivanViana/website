import type { ReactNode } from "react";

/** Section order on the home page. Headers show their place as a two-digit number, like lines in a listing. */
const sectionOrder = ["daily-drivers", "client-work", "projects", "archive", "blog", "now", "notes"];

export function SectionHeader({ name, aside, className = "" }: { name: string; aside?: ReactNode; className?: string }) {
  const index = sectionOrder.indexOf(name);

  return (
    <div className={`reveal mb-7 flex flex-wrap items-baseline justify-between gap-4 ${className}`}>
      <h2 className="font-mono text-[15px] font-medium text-mut">
        {index >= 0 && (
          <span aria-hidden="true" className="mr-3 text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        ~/<b className="font-medium text-ink">{name}</b>
      </h2>
      {aside && <p className="text-sm text-mut">{aside}</p>}
    </div>
  );
}
