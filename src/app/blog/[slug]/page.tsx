import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getAdjacentPost, getAllPosts, getPostBySlug, toMeta } from "@/lib/blog";
import { formatLongDate } from "@/lib/format";
import { CopyLinkButton } from "@/components/blog/copy-link-button";
import { MdxContent } from "@/components/blog/mdx-content";
import { PostCard } from "@/components/blog/post-card";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { JsonLd } from "@/components/ui/json-ld";
import { Tags } from "@/components/ui/tags";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return {};

  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [siteConfig.url],
      tags: post.tags,
      locale: post.lang === "pt" ? "pt_BR" : siteConfig.locale,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();

  const next = getAdjacentPost(post.slug);
  const url = absoluteUrl(`/blog/${post.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: `${url}/opengraph-image`,
        inLanguage: post.lang,
        keywords: post.tags.join(", "),
        wordCount: post.content.split(/\s+/).filter(Boolean).length,
        author: { "@type": "Person", name: siteConfig.author.name, url: siteConfig.url },
        publisher: { "@type": "Person", name: siteConfig.author.name, url: siteConfig.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="wrap">
      <JsonLd data={jsonLd} />
      <ReadingProgress />
      <div className="mx-auto flex max-w-[680px] items-center justify-between gap-3 pt-6">
        <Link
          href="/blog"
          className="inline-flex min-h-10 items-center rounded-lg border border-line px-3.5 text-sm text-mut hover:border-line-hover hover:text-ink"
        >
          ← All posts
        </Link>
        <CopyLinkButton />
      </div>
      <article lang={post.lang} className="mx-auto max-w-[680px] pt-10 pb-24">
        <header>
          <div className="flex flex-wrap gap-3 font-mono text-[13px] text-mut">
            <time dateTime={post.date}>{formatLongDate(post.date)}</time>
            <span>{post.readingMinutes} min read</span>
            <span>#{post.topic}</span>
          </div>
          <h1 className="mt-4 mb-[18px] text-[clamp(32px,5vw,46px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance">
            {post.title}
          </h1>
          <p className="mb-9 border-b border-line pb-8 text-xl leading-[1.55] text-mut">{post.description}</p>
        </header>
        <div className="prose-post">
          <MdxContent source={post.content} format={post.format} />
        </div>
        <footer className="mt-10">
          <Tags items={post.tags} prefix="#" />
          {next && (
            <div className="mt-12 border-t border-line pt-7">
              <small className="mb-2.5 block text-[13px] text-mut">Next post</small>
              <PostCard post={toMeta(next)} />
            </div>
          )}
        </footer>
      </article>
    </main>
  );
}
