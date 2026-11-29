"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useShortcutLabel } from "@/lib/use-platform";

export function Footer() {
  const shortcut = useShortcutLabel();

  return (
    <footer className="wrap">
      <div className="flex flex-wrap justify-between gap-3 pt-10 pb-[60px] text-[13px] text-mut">
        <span>
          © {new Date().getFullYear()} {siteConfig.author.name}
        </span>
        <span className="flex flex-wrap gap-4">
          <Link href="/rss.xml" className="hover:text-ink">
            RSS
          </Link>
          <span>
            Handmade · press <kbd>{shortcut}</kbd>
          </span>
        </span>
      </div>
    </footer>
  );
}
