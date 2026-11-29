import Link from "next/link";
import { siteConfig } from "@/config/site";
import { clientProjects } from "@/data/projects";
import { getStackBreakdown, totalProjects } from "@/data/stack";
import { tools } from "@/data/tools";
import { TypedName } from "./typed-name";

const stats = [
  { value: totalProjects, label: "projects" },
  { value: tools.length, label: "tools in daily use" },
  { value: "3+", label: "years building" },
  { value: clientProjects.length, label: "client sites shipped" },
];

const languages = ["Portuguese · native", "English · learning"];

export function Hero() {
  const stack = getStackBreakdown();

  return (
    <header className="pt-[clamp(80px,14vh,160px)] pb-16">
      <span className="reveal inline-flex items-center gap-2 rounded-full border border-line bg-s1/70 py-[5px] pr-3 pl-2.5 text-[13px] text-mut">
        <i className="size-1.5 animate-pulse-soft rounded-full bg-acc" />
        Open to freelance work
      </span>
      <TypedName text={siteConfig.name} />
      <p className="reveal m-0 max-w-[560px] text-[clamp(17px,2.2vw,20px)] text-pretty text-mut">
        Developer since I was 14. These days I build <b className="font-medium text-ink">Rust desktop tools</b> and{" "}
        <b className="font-medium text-ink">Kotlin Android apps</b> I use every day, after years of C++ simulations,
        Next.js sites and Arduino hardware.
      </p>
      <div className="reveal mt-[34px] flex flex-wrap gap-3">
        <Link className="btn btn-primary" href="/#projects">
          View projects
        </Link>
        <Link className="btn" href="/#contact">
          Get in touch
        </Link>
      </div>
      <dl className="reveal mt-10 flex flex-wrap gap-x-10 gap-y-7">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="text-[13px] text-mut">{stat.label}</dt>
            <dd className="text-[26px] font-semibold tracking-[-0.02em]">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className="reveal mt-5 flex flex-wrap gap-2">
        {languages.map((lang) => (
          <span key={lang} className="rounded-full border border-line px-3 py-1 text-[13px] text-mut">
            {lang}
          </span>
        ))}
      </div>
      <div
        className="reveal mt-14 rounded-[14px] border border-line bg-s1/80 px-5 py-[18px]"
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
    </header>
  );
}
