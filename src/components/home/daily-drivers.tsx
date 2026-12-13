import Image from "next/image";
import { toolImage } from "@/data/images";
import { tools } from "@/data/tools";
import type { Tool, ToolExample, ToolScreens } from "@/data/types";
import { githubUrl } from "@/lib/format";
import { PointerGlow } from "@/components/ui/pointer-glow";
import { SectionHeader } from "@/components/ui/section-header";
import { Tags } from "@/components/ui/tags";
import { CodeImagePreview } from "./code-image-preview";

function Screenshot({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  const { src, width, height } = toolImage(name);
  return <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="block h-auto w-full" />;
}

function DesktopWindow({ name, alt }: { name: string; alt: string }) {
  return (
    <div className="w-full overflow-hidden rounded-[10px] border border-line bg-black shadow-[0_30px_60px_#0008]">
      <div className="flex h-[26px] items-center gap-1.5 border-b border-line bg-s2 px-2.5">
        <i className="size-2 rounded-full bg-line-hover" />
        <i className="size-2 rounded-full bg-line-hover" />
        <i className="size-2 rounded-full bg-line-hover" />
      </div>
      <Screenshot name={name} alt={alt} sizes="(max-width: 860px) 90vw, 560px" />
    </div>
  );
}

function Phone({ name, alt }: { name: string; alt: string }) {
  return (
    <div className="phone">
      <Screenshot name={name} alt={alt} sizes="210px" />
    </div>
  );
}

function ToolStage({ name, screens }: { name: string; screens: ToolScreens }) {
  switch (screens.kind) {
    case "window":
      return <DesktopWindow name={screens.image} alt={`${name} desktop app`} />;
    case "phones":
      return (
        <div className="phones flex w-full items-end justify-center py-2.5">
          {screens.images.map((image, i) => (
            <Phone key={image} name={image} alt={`${name} screen ${i + 1}`} />
          ))}
        </div>
      );
    case "combo":
      return (
        <div className="combo relative w-full pr-[16%]">
          <DesktopWindow name={screens.window} alt={`${name} running a program`} />
          <Phone name={screens.phone} alt={`${name} code editor`} />
        </div>
      );
    case "code-image":
      return <CodeImagePreview />;
  }
}

function ToolExamples({ name, examples }: { name: string; examples: ToolExample[] }) {
  return (
    <div className="border-t border-line pt-7 min-[861px]:col-span-2">
      <p className="mb-5 text-[13px] text-mut">
        <span className="text-ink">Example projects in {name}</span> · built and run on the phone
      </p>
      <ul className="grid list-none grid-cols-2 gap-x-4 gap-y-7 p-0 md:grid-cols-4">
        {examples.map((example) => {
          const { src, width, height } = toolImage(example.image);
          return (
            <li key={example.name} className="text-center">
              <div className="example-phone mx-auto w-full max-w-[170px] overflow-hidden rounded-[18px] border-4 border-[#26262a] bg-black shadow-[0_18px_40px_#0009]">
                <Image
                  src={src}
                  alt={`${example.name}: ${example.summary}`}
                  width={width}
                  height={height}
                  sizes="170px"
                  className="block h-auto w-full"
                />
              </div>
              <h4 className="mt-3.5 text-[15px] font-medium">{example.name}</h4>
              <p className="font-mono text-xs text-acc">{example.stack}</p>
              <p className="mx-auto mt-1 max-w-[200px] text-[13px] text-pretty text-mut">{example.summary}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  const repo = githubUrl(tool.repo);
  return (
    <PointerGlow className="tool-card reveal relative grid items-center gap-[clamp(24px,4vw,56px)] overflow-hidden rounded-[18px] border border-line bg-s1 p-[clamp(22px,3.5vw,40px)] min-[861px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div>
        <div className="mb-3.5 flex flex-wrap items-center gap-2">
          <span className="status border-acc/40 bg-acc/8 text-acc">in daily use</span>
          <span className="rounded-full border border-vibe/25 bg-vibe/5 px-[9px] py-0.5 font-mono text-xs whitespace-nowrap text-vibe">
            ✦ vibe coded
          </span>
        </div>
        <h3 className="text-[clamp(26px,3.4vw,34px)] leading-[1.1] font-semibold tracking-[-0.03em]">{tool.name}</h3>
        <p className="mt-2.5 mb-4 text-[17px] text-pretty text-ink">{tool.summary}</p>
        <p className="mb-[18px] font-mono text-[13px] text-mut">
          v{tool.version} · {tool.platform}
        </p>
        <ul className="feature-list mb-[18px] grid list-none gap-2 p-0">
          {tool.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <Tags items={tool.tags} />
        <div className="mt-5 flex flex-wrap gap-2.5">
          {tool.liveUrl ? (
            <a className="btn btn-primary min-h-10 text-sm" href={tool.liveUrl}>
              Open app ↗
            </a>
          ) : (
            <a className="btn btn-primary min-h-10 text-sm" href={`${repo}/releases`}>
              Download
            </a>
          )}
          <a className="btn min-h-10 text-sm" href={repo}>
            Source ↗
          </a>
        </div>
      </div>
      <div
        className="relative flex items-center justify-center min-[861px]:min-h-[300px]"
        aria-label={`Screenshots of ${tool.name}`}
      >
        <ToolStage name={tool.name} screens={tool.screens} />
      </div>
      {tool.examples && <ToolExamples name={tool.name} examples={tool.examples} />}
    </PointerGlow>
  );
}

export function DailyDrivers() {
  return (
    <section id="tools" className="py-[72px]">
      <SectionHeader name="daily-drivers" aside="Tools I built with AI and use every day" />
      <div className="grid gap-[18px]">
        {tools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </section>
  );
}
