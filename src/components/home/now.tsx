import { building, enjoying, learning, nowUpdated } from "@/data/now";
import { SectionHeader } from "@/components/ui/section-header";

type Item = { title: string; detail: string; progress?: number };

function NowBlock({ title, items }: { title: string; items: Item[] }) {
  return (
    <div className="reveal rounded-[14px] border border-line bg-s1 p-5">
      <h3 className="mb-3 font-mono text-[13px] font-medium text-acc">{title}</h3>
      <ul className="grid list-none gap-2.5 p-0">
        {items.map((item) => (
          <li key={item.title} className="text-[15px]">
            {item.title}
            <small className="block text-[13px] text-mut">{item.detail}</small>
            {item.progress !== undefined && (
              <div className="mt-1.5 h-[3px] overflow-hidden rounded-[3px] bg-s2">
                <i className="block h-full rounded-[3px] bg-acc" style={{ width: `${item.progress}%` }} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Now() {
  return (
    <section id="now" className="py-[72px]">
      <SectionHeader name="now" aside={`Updated ${nowUpdated}`} />
      <div data-stagger className="grid gap-3.5 md:grid-cols-3">
        <NowBlock title="learning" items={learning} />
        <NowBlock title="building" items={building} />
        <NowBlock title="enjoying" items={enjoying} />
      </div>
    </section>
  );
}
