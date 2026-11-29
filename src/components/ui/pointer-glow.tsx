"use client";

import type { ComponentPropsWithoutRef, PointerEvent } from "react";

function setPointerVars(el: HTMLElement, e: PointerEvent) {
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - rect.left}px`);
  el.style.setProperty("--y", `${e.clientY - rect.top}px`);
}

export function PointerGlow(props: ComponentPropsWithoutRef<"article">) {
  return <article {...props} onPointerMove={(e) => setPointerVars(e.currentTarget, e)} />;
}

export function SpotlightGrid(props: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      {...props}
      onPointerMove={(e) => {
        e.currentTarget.querySelectorAll<HTMLElement>(".spotlight-card").forEach((card) => setPointerVars(card, e));
      }}
    />
  );
}
