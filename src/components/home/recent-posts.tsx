import Link from "next/link";
import { getAllPosts, toMeta } from "@/lib/blog";
import { PostShowcase } from "@/components/blog/post-showcase";
import { SectionHeader } from "@/components/ui/section-header";

const RECENT_COUNT = 3;

export function RecentPosts() {
  const posts = getAllPosts().map(toMeta);

  return (
    <section id="blog" className="py-[72px]">
      <SectionHeader name="blog" aside="Thoughts, lessons and whatever is on my mind" />
      <div className="reveal">
        <PostShowcase posts={posts.slice(0, RECENT_COUNT)} />
      </div>
      <div className="reveal mt-6">
        <Link href="/blog" className="btn">
          All posts →
        </Link>
      </div>
    </section>
  );
}
