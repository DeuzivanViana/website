import type { ReactNode } from "react";

export function SectionHeader({ name, aside, className = "" }: { name: string; aside?: ReactNode; className?: string }) {
  return (
    <div className={`reveal mb-7 flex flex-wrap items-baseline justify-between gap-4 ${className}`}>
      <h2 className="font-mono text-[15px] font-medium text-mut">
        ~/<b className="font-medium text-ink">{name}</b>
      </h2>
      {aside && <p className="text-sm text-mut">{aside}</p>}
    </div>
  );
}
