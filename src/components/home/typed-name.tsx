"use client";

import { useEffect, useState } from "react";

export function TypedName({ text }: { text: string }) {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = setTimeout(() => setLength(text.length), 0);
      return () => clearTimeout(id);
    }
    let i = 0;
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setLength(i);
      if (i < text.length) id = setTimeout(tick, 90 + Math.random() * 90);
    };
    id = setTimeout(tick, 500);
    return () => clearTimeout(id);
  }, [text]);

  return (
    <h1 className="mt-7 mb-[22px] min-h-[1em] text-[clamp(52px,11vw,120px)] leading-none font-semibold tracking-[-0.045em]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, length)}</span>
      <span
        aria-hidden="true"
        className="ml-[0.06em] inline-block h-[0.82em] w-[0.07em] animate-blink bg-acc align-[-0.04em]"
      />
    </h1>
  );
}
