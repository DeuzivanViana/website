"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const STAGGER_MS = 70;

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)").forEach((el) => {
      const group = el.closest("[data-stagger]");
      if (group) {
        const index = Array.from(group.querySelectorAll(".reveal")).indexOf(el);
        el.style.transitionDelay = `${(index % 4) * STAGGER_MS}ms`;
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
