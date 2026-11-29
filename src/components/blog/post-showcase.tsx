import type { PostMeta } from "@/lib/blog";
import { PostCard } from "./post-card";

export function PostShowcase({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return <p className="text-mut">No posts yet.</p>;
  const [first, ...rest] = posts;

  return (
    <div className="grid gap-3.5 min-[861px]:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <PostCard post={first} featured />
      {rest.length > 0 && (
        <div className="grid gap-3.5">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
