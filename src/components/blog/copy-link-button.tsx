"use client";

import { useState } from "react";

export function CopyLinkButton() {
  const [label, setLabel] = useState("Copy link");

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLabel("Link copied");
    } catch {
      setLabel("Could not copy");
    }
    setTimeout(() => setLabel("Copy link"), 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-10 cursor-pointer rounded-lg border border-line px-3.5 text-sm text-mut hover:border-line-hover hover:text-ink"
    >
      {label}
    </button>
  );
}
