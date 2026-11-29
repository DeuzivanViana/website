"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { useShortcutLabel } from "@/lib/use-platform";
import { useCommandMenu } from "./command-menu";

const links = [
  { href: "/#tools", label: "Tools" },
  { href: "/#projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/#now", label: "Now" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { open } = useCommandMenu();
  const shortcut = useShortcutLabel();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-10 border-b bg-bg/80 backdrop-blur-md transition-colors duration-300 ${scrolled ? "border-line" : "border-transparent"}`}
    >
      <div className="wrap flex h-[60px] items-center gap-6">
        <Link href="/" className="flex items-center gap-2 font-mono text-sm font-medium">
          <i className="size-2 rounded-full bg-acc shadow-[0_0_12px_var(--color-acc)]" />
          {siteConfig.domain}
        </Link>
        <div className="ml-auto hidden gap-[22px] text-sm text-mut md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          onClick={open}
          aria-label="Open command menu"
          className="ml-auto flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border border-line bg-s1 px-2.5 py-[7px] text-[13px] text-mut hover:border-line-hover hover:text-ink md:ml-0"
        >
          Search <kbd>{shortcut}</kbd>
        </button>
      </div>
    </nav>
  );
}
