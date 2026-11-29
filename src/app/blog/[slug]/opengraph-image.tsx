import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { formatLongDate } from "@/lib/format";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Blog post cover";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function PostOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPostBySlug((await params).slug);
  return renderOgImage({
    eyebrow: "~/blog",
    title: post?.title ?? "Blog",
    footer: post ? `${formatLongDate(post.date)} · ${post.readingMinutes} min read` : undefined,
  });
}
