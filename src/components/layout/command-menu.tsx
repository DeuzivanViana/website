"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { tools } from "@/data/tools";
import type { PostMeta } from "@/lib/blog";
import { githubUrl } from "@/lib/format";
import { useSectionNavigation } from "@/lib/navigation";

type Command = {
  group: string;
  icon: string;
  label: string;
  keywords: string;
  run: () => void;
};

type CommandMenuContextValue = { open: () => void };

const CommandMenuContext = createContext<CommandMenuContextValue | null>(null);

export function useCommandMenu() {
  const ctx = useContext(CommandMenuContext);
  if (!ctx) throw new Error("useCommandMenu must be used inside CommandMenuProvider.");
  return ctx;
}

export function CommandMenuProvider({ posts, children }: { posts: PostMeta[]; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const goToSection = useSectionNavigation();

  const commands = useMemo<Command[]>(() => {
    const external = (url: string) => () => {
      window.location.href = url;
    };
    return [
      { group: "Navigate", icon: "#", label: "Go to top", keywords: "home start", run: () => router.push("/") },
      { group: "Navigate", icon: "#", label: "Daily-driver tools", keywords: "tools vibe coded apps", run: () => goToSection("tools") },
      { group: "Navigate", icon: "#", label: "Projects", keywords: "work portfolio", run: () => goToSection("projects") },
      { group: "Navigate", icon: "#", label: "What I am doing now", keywords: "now current", run: () => goToSection("now") },
      { group: "Navigate", icon: "#", label: "Blog", keywords: "blog posts writing articles", run: () => router.push("/blog") },
      { group: "Navigate", icon: "#", label: "Notes and changelog", keywords: "notes log updates", run: () => goToSection("notes") },
      { group: "Navigate", icon: "#", label: "Contact", keywords: "email reach", run: () => goToSection("contact") },
      ...posts.map((post) => ({
        group: "Blog posts",
        icon: "¶",
        label: post.title,
        keywords: `${post.topic} ${post.tags.join(" ")} post blog`,
        run: () => router.push(`/blog/${post.slug}`),
      })),
      ...tools.map((tool) => ({
        group: "Tools",
        icon: "✦",
        label: tool.name,
        keywords: `${tool.tags.join(" ")} vibe coded daily`,
        run: external(githubUrl(tool.repo)),
      })),
      ...projects.map((project) => ({
        group: "Projects",
        icon: "›",
        label: project.name,
        keywords: `${project.tags.join(" ")} ${project.status}${project.handcrafted ? " handcrafted" : ""}`,
        run: project.repo ? external(githubUrl(project.repo)) : () => goToSection("projects"),
      })),
      {
        group: "Actions",
        icon: "@",
        label: "Send a message",
        keywords: "email contact form write",
        run: () => {
          goToSection("contact");
          setTimeout(() => document.getElementById("contact-name")?.focus({ preventScroll: true }), 400);
        },
      },
      { group: "Actions", icon: "↗", label: "Open GitHub", keywords: "github code", run: external(siteConfig.links.github) },
      { group: "Actions", icon: "~", label: "Subscribe via RSS", keywords: "rss feed subscribe", run: external("/rss.xml") },
    ];
  }, [posts, router, goToSection]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <CommandMenuContext.Provider value={value}>
      {children}
      {isOpen && <CommandPalette commands={commands} onClose={close} />}
    </CommandMenuContext.Provider>
  );
}

function CommandPalette({ commands, onClose }: { commands: Command[]; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.keywords} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  const activeIndex = Math.min(selected, Math.max(0, results.length - 1));

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    return () => previous?.focus?.();
  }, []);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const run = (index: number) => {
    const command = results[index];
    if (!command) return;
    onClose();
    setTimeout(command.run, 30);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown" && results.length) {
      e.preventDefault();
      setSelected((activeIndex + 1) % results.length);
    } else if (e.key === "ArrowUp" && results.length) {
      e.preventDefault();
      setSelected((activeIndex - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(activeIndex);
    }
  };

  let lastGroup = "";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[14vh] pb-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-[580px] animate-pop overflow-hidden rounded-[14px] border border-line bg-s1 shadow-[0_30px_80px_#000c]">
        <div className="flex items-center gap-2.5 border-b border-line px-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-none text-mut" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            placeholder="Type a command or search…"
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            className="h-[54px] flex-1 border-0 bg-transparent text-base text-ink outline-none"
          />
          <kbd>Esc</kbd>
        </div>
        <div ref={listRef} id="command-list" role="listbox" className="max-h-[340px] overflow-auto p-1.5">
          {results.length === 0 ? (
            <div className="p-7 text-center text-sm text-mut">No results</div>
          ) : (
            results.map((command, i) => {
              const header = command.group !== lastGroup ? command.group : null;
              lastGroup = command.group;
              const active = i === activeIndex;
              return (
                <div key={`${command.group}-${command.label}`}>
                  {header && <div className="px-2.5 pt-2.5 pb-1.5 text-xs text-mut">{header}</div>}
                  <div
                    role="option"
                    aria-selected={active}
                    onClick={() => run(i)}
                    onMouseMove={() => !active && setSelected(i)}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg p-2.5 text-sm ${active ? "bg-s2" : ""}`}
                  >
                    <span className="grid size-[26px] place-items-center rounded-md border border-line bg-s2 font-mono text-xs text-acc">
                      {command.icon}
                    </span>
                    <span className={`flex-1 ${active ? "text-white" : "text-ink"}`}>{command.label}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div className="flex gap-4 border-t border-line px-4 py-2.5 text-xs text-mut">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>Enter</kbd> open
          </span>
        </div>
      </div>
    </div>
  );
}
