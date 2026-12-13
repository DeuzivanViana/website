import { siteConfig } from "@/config/site";
import { ContactForm } from "./contact-form";

const rowClass =
  "flex min-h-12 items-center justify-between gap-3 rounded-[10px] border border-line bg-bg px-4 text-[15px] transition-colors";

export function Contact() {
  return (
    <section id="contact" className="py-[72px]">
      <div className="reveal grid items-start gap-8 rounded-[18px] border border-line bg-[linear-gradient(180deg,var(--color-s1),var(--color-s0))] p-[clamp(28px,5vw,56px)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <h2 className="mb-2.5 text-[clamp(28px,4vw,40px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
            Let&apos;s build something together?
          </h2>
          <p className="text-mut">
            Landing pages, web apps, or just a good conversation about C++, simulations and hardware.
          </p>
          <div className="mt-7 grid gap-2">
            <a href={siteConfig.links.github} className={`${rowClass} hover:border-acc`}>
              GitHub <span className="font-mono text-[13px] text-mut">@{siteConfig.author.github}</span>
            </a>
            <div className={rowClass}>
              Based in <span className="font-mono text-[13px] text-mut">{siteConfig.location}</span>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
