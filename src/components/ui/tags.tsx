import type { ReactNode } from "react";

export function Tags({ items, prefix = "", children }: { items: string[]; prefix?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span key={item} className="tag">
          {prefix}
          {item}
        </span>
      ))}
      {children}
    </div>
  );
}

/** Marks a project that was written by hand, the counterpart of the "vibe coded" badge. */
export function HandcraftedTag() {
  return (
    <span
      className="rounded-md border border-hand/25 bg-hand/5 px-2 py-[2px] font-mono text-xs whitespace-nowrap text-hand"
      title="Written by hand, without AI writing the code"
    >
      ✎ handcrafted
    </span>
  );
}
