import { notes } from "@/data/notes";
import { formatShortDate } from "@/lib/format";
import { SectionHeader } from "@/components/ui/section-header";
import { Tags } from "@/components/ui/tags";

export function Notes() {
  return (
    <section id="notes" className="py-[72px]">
      <SectionHeader name="notes" aside="A personal changelog, short and frequent" />
      <ol data-stagger className="ml-1.5 list-none border-l border-line p-0">
        {notes.map((note) => (
          <li
            key={note.date + note.title}
            className="timeline-entry reveal relative grid gap-1 pb-[30px] pl-[26px] md:grid-cols-[120px_minmax(0,1fr)] md:gap-5"
          >
            <time dateTime={note.date} className="pt-0.5 font-mono text-[13px] whitespace-nowrap text-mut">
              {formatShortDate(note.date)}
            </time>
            <div>
              <h3 className="mb-1 text-base font-medium">{note.title}</h3>
              <p className="text-[15px] text-mut">{note.body}</p>
              <div className="mt-2.5">
                <Tags items={note.tags} prefix="#" />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
