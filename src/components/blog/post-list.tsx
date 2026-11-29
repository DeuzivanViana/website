"use client";

import { useState } from "react";
import type { PostMeta } from "@/lib/blog";
import { PostShowcase } from "./post-showcase";

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function PostList({ posts }: { posts: PostMeta[] }) {
  const [topic, setTopic] = useState("all");
  const topics = ["all", ...new Set(posts.map((p) => p.topic))];
  const visible = posts.filter((p) => topic === "all" || p.topic === topic);

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter posts by topic">
        {topics.map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
            {capitalize(t)}
          </button>
        ))}
      </div>
      <PostShowcase posts={visible} />
    </>
  );
}
