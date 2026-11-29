import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getAllPosts, toMeta } from "@/lib/blog";
import { PostList } from "@/components/blog/post-list";
import { JsonLd } from "@/components/ui/json-ld";

const description = "Notes on building software, vibe coding, simulations, hardware and learning in public.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: `Blog · ${siteConfig.name}`, description },
};

export default function BlogPage() {
  const posts = getAllPosts().map(toMeta);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteConfig.name} · Blog`,
    description,
    url: absoluteUrl("/blog"),
    inLanguage: siteConfig.language,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.date,
    })),
  };

  return (
    <main className="wrap pt-[clamp(56px,10vh,110px)] pb-[72px]">
      <JsonLd data={jsonLd} />
      <p className="font-mono text-[15px] text-mut">
        ~/<b className="font-medium text-ink">blog</b>
      </p>
      <h1 className="mt-4 mb-3 text-[clamp(36px,6vw,56px)] leading-[1.05] font-semibold tracking-[-0.035em]">
        Writing
      </h1>
      <p className="mb-10 max-w-[560px] text-lg text-pretty text-mut">{description}</p>
      <PostList posts={posts} />
    </main>
  );
}
