import { getStackBreakdown } from "@/data/stack";

/** A bar of the technologies used across all projects and tools, sized by how many use each one. */
export function StackBreakdown({ className = "" }: { className?: string }) {
  const stack = getStackBreakdown();

  return (
    <div
      className={`reveal rounded-[14px] border border-line bg-s1/80 px-5 py-[18px] ${className}`}
      aria-label="Technologies across projects"
    >
      <div className="mb-3.5 flex flex-wrap justify-between gap-3 text-[13px] text-mut">
        <span className="text-ink">What my projects are built with</span>
        <span>by number of projects</span>
      </div>
      <div className="mt-1 mb-4 flex h-2.5 gap-0.5 overflow-hidden rounded-full">
        {stack.map((item) => (
          <i
            key={item.name}
            title={item.name}
            className="block h-full"
            style={{ width: `${item.share}%`, background: item.color }}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-mut">
        {stack.map((item) => (
          <span key={item.name} className="inline-flex items-center gap-2 whitespace-nowrap">
            <i className="size-2 rounded-[2px]" style={{ background: item.color }} />
            {item.name} <b className="font-medium text-ink">{item.count}</b>
          </span>
        ))}
      </div>
    </div>
  );
}
