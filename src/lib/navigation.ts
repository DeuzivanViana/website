"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";

export function useSectionNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  return useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (pathname === "/" && target) {
        target.scrollIntoView();
        history.replaceState(null, "", `#${id}`);
      } else {
        router.push(`/#${id}`);
      }
    },
    [pathname, router],
  );
}
