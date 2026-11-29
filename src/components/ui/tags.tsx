export function Tags({ items, prefix = "" }: { items: string[]; prefix?: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span key={item} className="tag">
          {prefix}
          {item}
        </span>
      ))}
    </div>
  );
}
