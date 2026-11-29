import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { siteConfig } from "@/config/site";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 200;

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  topic: string;
  tags: string[];
  lang: string;
  readingMinutes: number;
};

export type Post = PostMeta & { content: string; format: "md" | "mdx" };

type Frontmatter = Omit<PostMeta, "slug" | "readingMinutes" | "lang"> & { lang?: string } & { draft?: boolean };

function readPost(file: string): (Post & { draft: boolean }) | null {
  const slug = file.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const fm = data as Frontmatter;

  if (!fm.title || !fm.description || !fm.date) {
    throw new Error(`Post "${file}" is missing title, description or date.`);
  }

  const words = `${fm.description} ${content}`.split(/\s+/).filter(Boolean).length;

  return {
    slug,
    title: fm.title,
    description: fm.description,
    date: fm.date,
    updated: fm.updated,
    topic: fm.topic ?? "notes",
    tags: fm.tags ?? [],
    lang: fm.lang ?? siteConfig.language,
    readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    draft: Boolean(fm.draft),
    content,
    format: file.endsWith(".md") ? "md" : "mdx",
  };
}

export const getAllPosts = cache((): Post[] => {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => /\.mdx?$/.test(file))
    .map(readPost)
    .filter((post): post is Post & { draft: boolean } => post !== null && !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
});

export function getPostBySlug(slug: string) {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getAdjacentPost(slug: string) {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index < 0 || posts.length < 2) return undefined;
  return posts[(index + 1) % posts.length];
}

export function toMeta(post: Post): PostMeta {
  const { slug, title, description, date, updated, topic, tags, lang, readingMinutes } = post;
  return { slug, title, description, date, updated, topic, tags, lang, readingMinutes };
}
