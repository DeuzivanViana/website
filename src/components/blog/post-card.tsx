import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { formatShortDate } from "@/lib/format";

export function PostCard({ post, featured = false }: { post: PostMeta; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`flex w-full flex-col gap-2.5 rounded-[14px] border border-line bg-s1 text-left transition-colors hover:border-line-hover hover:bg-s1-hover ${
        featured
          ? "h-full justify-end bg-[radial-gradient(120%_90%_at_100%_0%,color-mix(in_srgb,var(--color-acc)_10%,transparent),transparent_55%)] p-[clamp(24px,3.5vw,36px)]"
          : "p-[22px]"
      }`}
    >
      <span className="flex flex-wrap gap-2.5 font-mono text-[13px] text-mut">
        <time dateTime={post.date}>{formatShortDate(post.date)}</time>
        <span>{post.readingMinutes} min read</span>
        <span>#{post.topic}</span>
      </span>
      <h3
        className={`font-semibold text-balance ${
          featured
            ? "text-[clamp(24px,3vw,32px)] leading-[1.15] tracking-[-0.025em]"
            : "text-[19px] leading-[1.3] tracking-[-0.01em]"
        }`}
      >
        {post.title}
      </h3>
      <p className={`text-mut ${featured ? "text-base" : "text-[15px]"}`}>{post.description}</p>
      {featured && <span className="mt-1.5 text-sm text-acc">Read post →</span>}
    </Link>
  );
}
